import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { portrait } from '../data'
import { GL, THEME } from '../theme'
import { prefersReducedMotion, signal, voiceState } from '../voice'

/*
 * Gold particle hologram of a luminary. Each portrait is sampled into ~24k
 * points (brightness becomes depth relief), and switching luminaries flies
 * every particle from the old face to the new one. A scan band sweeps the
 * face, the voice level ripples it, and the pointer tilts it.
 * The hologram centres itself on `anchor`, a DOM box inside the hero.
 */

const N = 24000
const RES = 168
const HEAD = 3.3 // world-units tall

type Cloud = { pos: Float32Array; col: Float32Array }
const cache = new Map<string, Promise<Cloud>>()

// palette follows the active edition (gold for Gilded, blue/violet for Aurora)
const GOLD = new THREE.Color(GL.mid)
const GOLD_HI = new THREE.Color(GL.hi)
const UMBER = new THREE.Color(GL.deep).lerp(new THREE.Color(GL.mid), 0.35)

function sample(img: string): Promise<Cloud> {
  if (cache.has(img)) return cache.get(img)!
  const p = (async () => {
    const el = new Image()
    el.crossOrigin = 'anonymous'
    el.src = portrait(img, RES)
    await el.decode()
    const c = document.createElement('canvas')
    c.width = c.height = RES
    const g = c.getContext('2d', { willReadFrequently: true })!
    g.drawImage(el, 0, 0, RES, RES)
    const d = g.getImageData(0, 0, RES, RES).data
    const cand: number[] = []
    for (let y = 0; y < RES; y++) {
      for (let x = 0; x < RES; x++) {
        const i = (y * RES + x) * 4
        const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255
        const nx = (x / RES) * 2 - 1
        const ny = 1 - (y / RES) * 2
        const rad = Math.hypot(nx * 1.05, ny * 0.95)
        if (rad > 1) continue
        const mask = Math.min(1, Math.max(0, (1 - rad) / 0.32))
        const w = Math.pow(lum, 0.9) * mask
        if (w < 0.08) continue
        cand.push(nx, ny, lum, w)
      }
    }
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    const count = cand.length / 4
    const tmp = new THREE.Color()
    const half = HEAD / 2
    for (let k = 0; k < N; k++) {
      let j = 0
      for (let tries = 0; tries < 12; tries++) {
        j = Math.floor(Math.random() * count)
        if (Math.random() < cand[j * 4 + 3] * 1.15) break
      }
      const nx = cand[j * 4]
      const ny = cand[j * 4 + 1]
      const lum = cand[j * 4 + 2]
      const jx = (Math.random() - 0.5) * (2 / RES)
      const jy = (Math.random() - 0.5) * (2 / RES)
      pos[k * 3] = (nx + jx) * half
      pos[k * 3 + 1] = (ny + jy) * half
      pos[k * 3 + 2] = (lum - 0.45) * 0.75 + (Math.random() - 0.5) * 0.04
      if (lum > 0.62) tmp.copy(GOLD).lerp(GOLD_HI, (lum - 0.62) / 0.38)
      else tmp.copy(UMBER).lerp(GOLD, lum / 0.62)
      // cool hues read darker than gold under additive blending, so lift Aurora a little
      const b = (0.35 + lum * 0.85) * (THEME === 'aurora' ? 1.4 : 1)
      col[k * 3] = tmp.r * b
      col[k * 3 + 1] = tmp.g * b
      col[k * 3 + 2] = tmp.b * b
    }
    return { pos, col }
  })()
  cache.set(img, p)
  return p
}

export function preloadPortraits(imgs: string[]) {
  imgs.forEach((i) => sample(i).catch(() => {}))
}

const vert = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aFromC;
  attribute vec3 aToC;
  attribute vec3 aDir;
  attribute float aRand;
  uniform float uProgress;
  uniform float uTime;
  uniform float uLevel;
  uniform float uScan;
  uniform float uSize;
  uniform float uThink;
  varying vec3 vColor;
  varying float vAlpha;

  float ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }

  void main() {
    float p = ease(clamp(uProgress * 1.55 - aRand * 0.55, 0.0, 1.0));
    vec3 pos = mix(aFrom, position, p);
    pos += aDir * sin(p * 3.14159) * (0.5 + aRand * 1.1);
    pos += aDir * 0.014 * sin(uTime * 1.4 + aRand * 50.0);
    float sw = uThink * 0.55 * sin(uTime * 2.2 + aRand * 6.2831);
    float cs = cos(sw), sn = sin(sw);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;
    pos += aDir * uThink * 0.08 * sin(uTime * 5.0 + aRand * 20.0);
    float r = length(pos.xy);
    pos.z += sin(r * 9.0 - uTime * 7.0) * uLevel * 0.16;
    float scan = smoothstep(0.11, 0.0, abs(pos.y - uScan));
    vColor = mix(aFromC, aToC, p) * (1.0 + scan * 2.2 + uLevel * 0.7);
    vAlpha = 0.9;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = uSize * (1.0 + scan * 0.9) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

const frag = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor * a, a * vAlpha);
  }
`

export function HoloPortrait({ img, anchor }: { img: string; anchor: RefObject<HTMLElement | null> }) {
  const host = useRef<HTMLDivElement>(null)
  const api = useRef<{ morph: (img: string) => void } | null>(null)

  useEffect(() => {
    const el = host.current!
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
    } catch {
      el.classList.add('holo-fallback')
      return
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    renderer.setPixelRatio(dpr)
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 9)
    const rig = new THREE.Group()
    scene.add(rig)
    const head = new THREE.Group()
    rig.add(head)

    /* particles */
    const geo = new THREE.BufferGeometry()
    const to = new Float32Array(N * 3)
    const from = new Float32Array(N * 3)
    const toC = new Float32Array(N * 3)
    const fromC = new Float32Array(N * 3)
    const dir = new Float32Array(N * 3)
    const rand = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      const v = new THREE.Vector3().randomDirection()
      dir.set([v.x, v.y, v.z], i * 3)
      rand[i] = Math.random()
      // start as a wide nebula so the first face "assembles"
      const r = 3 + Math.random() * 4
      from.set([v.x * r, v.y * r * 0.7, v.z * r - 1], i * 3)
      fromC.set([0.5, 0.36, 0.12], i * 3)
    }
    geo.setAttribute('position', new THREE.BufferAttribute(to, 3))
    geo.setAttribute('aFrom', new THREE.BufferAttribute(from, 3))
    geo.setAttribute('aToC', new THREE.BufferAttribute(toC, 3))
    geo.setAttribute('aFromC', new THREE.BufferAttribute(fromC, 3))
    geo.setAttribute('aDir', new THREE.BufferAttribute(dir, 3))
    geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1))
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10)
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uLevel: { value: 0 },
        uScan: { value: 2 },
        uSize: { value: 22 * dpr },
        uThink: { value: 0 },
      },
    })
    head.add(new THREE.Points(geo, mat))

    /* orbit rings + dust */
    const ringMat = new THREE.LineBasicMaterial({ color: 0xd4a84b, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending })
    const rings: THREE.LineLoop[] = []
    ;[
      [2.15, 1.25, 0.2],
      [2.45, 1.45, -0.35],
      [2.8, 1.32, 0.6],
    ].forEach(([r, tilt, yaw]) => {
      const pts = Array.from({ length: 160 }, (_, i) => {
        const a = (i / 160) * Math.PI * 2
        return new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)
      })
      const loop = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMat)
      loop.rotation.set(tilt, yaw, 0)
      rig.add(loop)
      rings.push(loop)
    })
    // satellites riding the rings
    const satGeo = new THREE.BufferGeometry()
    const sats = new Float32Array(3 * 3)
    satGeo.setAttribute('position', new THREE.BufferAttribute(sats, 3))
    const satMat = new THREE.PointsMaterial({ color: 0xfff1c4, size: 0.09, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    const satPts = new THREE.Points(satGeo, satMat)
    rig.add(satPts)

    const dustGeo = new THREE.BufferGeometry()
    const dust = new Float32Array(900 * 3)
    for (let i = 0; i < 900; i++) {
      dust.set([(Math.random() - 0.5) * 16, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 8 - 2], i * 3)
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dust, 3))
    const dustPts = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xd4a84b, size: 0.022, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
    )
    scene.add(dustPts)

    /* layout: centre the head on the anchor box */
    let W = 1
    let H = 1
    const layout = () => {
      W = el.clientWidth
      H = el.clientHeight
      if (!W || !H) return
      renderer.setSize(W, H, false)
      camera.aspect = W / H
      camera.updateProjectionMatrix()
      const viewH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
      const viewW = viewH * camera.aspect
      const a = anchor.current?.getBoundingClientRect()
      const c = el.getBoundingClientRect()
      if (a && a.width) {
        const cx = a.left + a.width / 2 - c.left
        const cy = a.top + a.height / 2 - c.top
        rig.position.set((cx / W - 0.5) * viewW, -(cy / H - 0.5) * viewH, 0)
        const s = Math.min((a.height / H) * viewH, (a.width / W) * viewW) / (HEAD * 1.3)
        rig.scale.setScalar(s)
      }
    }
    const ro = new ResizeObserver(layout)
    ro.observe(el)
    if (anchor.current) ro.observe(anchor.current)
    layout()

    /* morphing */
    const still = prefersReducedMotion()
    let progress = 0
    let target = 0
    let currentImg = ''
    const posAttr = geo.getAttribute('position') as THREE.BufferAttribute
    const fromAttr = geo.getAttribute('aFrom') as THREE.BufferAttribute
    const toCAttr = geo.getAttribute('aToC') as THREE.BufferAttribute
    const fromCAttr = geo.getAttribute('aFromC') as THREE.BufferAttribute
    let loaded = false
    const morph = (img: string) => {
      if (img === currentImg) return
      currentImg = img
      sample(img)
        .then((cloud) => {
          if (img !== currentImg) return
          if (loaded) {
            from.set(to)
            fromC.set(toC)
          }
          to.set(cloud.pos)
          toC.set(cloud.col)
          posAttr.needsUpdate = fromAttr.needsUpdate = toCAttr.needsUpdate = fromCAttr.needsUpdate = true
          progress = still ? 1 : 0
          target = 1
          loaded = true
        })
        .catch(() => el.classList.add('holo-fallback'))
    }
    api.current = { morph }

    /* pointer */
    const mouse = new THREE.Vector2()
    const onMove = (e: PointerEvent) => {
      mouse.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)

    const timer = new THREE.Timer()
    let raf = 0
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      timer.update(now)
      if (!visible) return
      const dt = Math.min(timer.getDelta(), 0.05)
      const t = timer.getElapsed()
      // morph by wall-clock time so slow devices still finish on schedule
      if (progress < target) progress = Math.min(target, progress + Math.min(timer.getDelta(), 0.5) / 2.1)
      mat.uniforms.uProgress.value = progress
      mat.uniforms.uTime.value = still ? 0 : t
      mat.uniforms.uLevel.value = Math.max(0, signal.level - 0.12)
      const thinking = voiceState().mode === 'thinking' ? 1 : 0
      mat.uniforms.uThink.value += (thinking - mat.uniforms.uThink.value) * 0.06
      mat.uniforms.uScan.value = still ? 9 : 1.9 - ((t * 0.42) % 1) * 3.8
      if (!still) {
        head.rotation.y += (mouse.x * 0.42 + Math.sin(t * 0.3) * 0.08 - head.rotation.y) * 0.05
        head.rotation.x += (mouse.y * 0.22 - head.rotation.x) * 0.05
        rings.forEach((r, i) => (r.rotation.y += dt * (0.08 + i * 0.05) * (i % 2 ? -1 : 1)))
        rings.forEach((r, i) => {
          const a = t * (0.5 + i * 0.22) + i * 2
          const rad = [2.15, 2.45, 2.8][i]
          const v = new THREE.Vector3(Math.cos(a) * rad, 0, Math.sin(a) * rad).applyEuler(r.rotation)
          sats.set([v.x, v.y, v.z], i * 3)
        })
        satGeo.getAttribute('position').needsUpdate = true
        dustPts.rotation.y = t * 0.015
      }
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      api.current = null
    }
  }, [anchor])

  useEffect(() => {
    api.current?.morph(img)
  }, [img])

  return <div ref={host} className="holo" aria-hidden="true" />
}
