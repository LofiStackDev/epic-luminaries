import { useEffect, useRef } from 'react'
import { Mesh, Program, Renderer, Triangle, Vec3 } from 'ogl'
import { prefersReducedMotion, signal } from '../voice'

/*
 * Audio-reactive ring of light. Shader adapted from the 21st.dev
 * "Voice Powered Orb" (isaiahbjork), recoloured to the Epic Luminaries gold
 * leaf and driven by the shared voice `signal.level` instead of its own mic.
 * The centre stays transparent so a portrait can sit inside the ring.
 */

const vert = /* glsl */ `
  precision highp float;
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }
`

const frag = /* glsl */ `
  precision highp float;
  uniform float iTime;
  uniform vec3 iResolution;
  uniform float level;
  uniform float rot;
  varying vec2 vUv;

  vec3 hash33(vec3 p3) {
    p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
    p3 += dot(p3, p3.yxz + 19.19);
    return -1.0 + 2.0 * fract(vec3(p3.x + p3.y, p3.x + p3.z, p3.y + p3.z) * p3.zyx);
  }
  float snoise3(vec3 p) {
    const float K1 = 0.333333333;
    const float K2 = 0.166666667;
    vec3 i = floor(p + (p.x + p.y + p.z) * K1);
    vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
    vec3 e = step(vec3(0.0), d0 - d0.yzx);
    vec3 i1 = e * (1.0 - e.zxy);
    vec3 i2 = 1.0 - e.zxy * (1.0 - e);
    vec3 d1 = d0 - (i1 - K2);
    vec3 d2 = d0 - (i2 - K1);
    vec3 d3 = d0 - 0.5;
    vec4 h = max(0.6 - vec4(dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)), 0.0);
    vec4 n = h * h * h * h * vec4(dot(d0, hash33(i)), dot(d1, hash33(i + i1)), dot(d2, hash33(i + i2)), dot(d3, hash33(i + 1.0)));
    return dot(vec4(31.316), n);
  }
  vec4 extractAlpha(vec3 c) {
    float a = max(max(c.r, c.g), c.b);
    return vec4(c.rgb / (a + 1e-5), a);
  }

  const vec3 goldHi  = vec3(0.941, 0.831, 0.541); // #F0D48A
  const vec3 gold    = vec3(0.831, 0.659, 0.294); // #D4A84B
  const vec3 umber   = vec3(0.180, 0.110, 0.030);
  const float innerRadius = 0.62;
  const float noiseScale = 0.65;

  float light1(float i, float a, float d) { return i / (1.0 + d * a); }
  float light2(float i, float a, float d) { return i / (1.0 + d * d * a); }

  vec4 draw(vec2 uv) {
    float ang = atan(uv.y, uv.x);
    float len = length(uv);
    float invLen = len > 0.0 ? 1.0 / len : 0.0;
    float n0 = snoise3(vec3(uv * noiseScale, iTime * 0.5)) * 0.5 + 0.5;
    float r0 = mix(mix(innerRadius, 1.0, 0.4), mix(innerRadius, 1.0, 0.6), n0);
    float d0 = distance(uv, (r0 * invLen) * uv);
    float v0 = light1(1.0, 10.0, d0);
    v0 *= smoothstep(r0 * 1.05, r0, len);
    float cl = cos(ang + iTime * 2.0) * 0.5 + 0.5;
    float a = iTime * -1.0;
    vec2 pos = vec2(cos(a), sin(a)) * r0;
    float d = distance(uv, pos);
    float v1 = light2(1.5, 5.0, d);
    v1 *= light1(1.0, 50.0, d0);
    float v2 = smoothstep(1.0, mix(innerRadius, 1.0, n0 * 0.5), len);
    float v3 = smoothstep(innerRadius, mix(innerRadius, 1.0, 0.5), len);
    vec3 col = mix(gold, goldHi, cl);
    col = mix(umber, col, v0);
    col = (col + v1 * goldHi) * v2 * v3;
    col *= 0.85 + level * 0.6;
    return extractAlpha(clamp(col, 0.0, 1.0));
  }

  void main() {
    vec2 fragCoord = vUv * iResolution.xy;
    vec2 center = iResolution.xy * 0.5;
    float size = min(iResolution.x, iResolution.y);
    vec2 uv = (fragCoord - center) / size * 2.0;
    float s = sin(rot), c = cos(rot);
    uv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);
    float hover = clamp(level * 1.2, 0.0, 1.0);
    uv.x += hover * 0.032 * sin(uv.y * 10.0 + iTime * 2.0);
    uv.y += hover * 0.032 * sin(uv.x * 10.0 + iTime * 2.0);
    vec4 col = draw(uv);
    gl_FragColor = vec4(col.rgb * col.a, col.a);
  }
`

export function GoldOrb({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer: Renderer
    try {
      renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: true, dpr: Math.min(window.devicePixelRatio || 1, 2) })
    } catch {
      el.classList.add('orb-fallback')
      return
    }
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    el.appendChild(gl.canvas)

    const program = new Program(gl, {
      vertex: vert,
      fragment: frag,
      transparent: true,
      uniforms: {
        iTime: { value: 0 },
        iResolution: { value: new Vec3(1, 1, 1) },
        level: { value: 0 },
        rot: { value: 0 },
      },
    })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })

    const resize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h)
      program.uniforms.iResolution.value.set(gl.canvas.width, gl.canvas.height, gl.canvas.width / gl.canvas.height)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    const still = prefersReducedMotion()
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)

    let raf = 0
    let last = 0
    let rot = 0
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (t - last) * 0.001)
      last = t
      if (!visible) return
      const lv = signal.level
      rot += dt * (0.25 + lv * 1.6)
      program.uniforms.iTime.value = still ? 2.0 : t * 0.001
      program.uniforms.level.value = lv
      program.uniforms.rot.value = still ? 0 : rot
      renderer.render({ scene: mesh })
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      if (el.contains(gl.canvas)) el.removeChild(gl.canvas)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [])

  return <div ref={host} className={`orb ${className ?? ''}`} aria-hidden="true" />
}
