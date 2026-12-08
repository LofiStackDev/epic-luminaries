/**
 * Gradient edition background: large soft light fields (gold, amber, rose,
 * violet, indigo) drifting slowly over deep velvet. Pure CSS transforms on
 * gradient layers, so it costs almost nothing to animate.
 */
export function GradientField() {
  return (
    <div className="gfield" aria-hidden="true">
      <span className="gf gf-1" />
      <span className="gf gf-2" />
      <span className="gf gf-3" />
      <span className="gf gf-4" />
      <span className="gf gf-5" />
      <span className="gf-veil" />
    </div>
  )
}
