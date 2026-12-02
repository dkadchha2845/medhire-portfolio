import type { CSSProperties } from 'react'
import type { Pose } from './poses'

/**
 * Side-view line drawing of the motorized ICU bed. Used as the 3D poster while three.js
 * loads, and as the still images for the reduced-motion / no-WebGL stepper. Each moving part
 * is a CSS-transformed group, so changing `pose` animates it smoothly.
 */
const T = 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)'
const part = (transform: string, origin: string): CSSProperties => ({
  transform,
  transformOrigin: origin,
  transformBox: 'view-box',
  transition: T,
})

export function BedSchematic({
  pose,
  className = '',
  title,
  stroke = 'var(--color-green-900)',
  accent = 'var(--color-green-700)',
}: {
  pose: Pose
  className?: string
  title?: string
  stroke?: string
  accent?: string
}) {
  // Platform rests at y=150; full lift raises it 34 units.
  const PY = 150
  const lift = -34 * pose.lift
  return (
    <svg
      viewBox="0 0 400 250"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      fill="none"
      stroke={stroke}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {title ? <title>{title}</title> : null}
      {/* floor */}
      <path d="M20 236H380" strokeOpacity={0.25} strokeDasharray="2 6" />
      {/* castors + base */}
      <circle cx={96} cy={224} r={11} />
      <circle cx={304} cy={224} r={11} />
      <path d="M96 213V203M304 213V203" />
      <rect x={70} y={196} width={260} height={10} rx={5} />
      {/* lift columns (scale with height) */}
      <g style={part(`scaleY(${1 - lift / 40})`, `200px 196px`)}>
        <rect x={128} y={156} width={14} height={40} rx={3} />
        <rect x={258} y={156} width={14} height={40} rx={3} />
      </g>

      {/* everything above the lift */}
      <g style={part(`translateY(${lift}px)`, `200px ${PY}px`)}>
        <g style={part(`rotate(${-pose.tilt}deg)`, `200px ${PY}px`)}>
          {/* frame */}
          <rect x={58} y={PY} width={284} height={8} rx={4} fill="var(--color-white)" />
          {/* head panel */}
          <rect x={48} y={PY - 66} width={12} height={84} rx={6} fill="var(--color-white)" />
          {/* foot panel */}
          <rect x={340} y={PY - 50} width={12} height={66} rx={6} fill="var(--color-white)" />
          {/* foot-end side rail */}
          <path d={`M244 ${PY - 4}V${PY - 30}H318V${PY - 4}`} strokeOpacity={0.7} />

          {/* seat */}
          <rect x={172} y={PY - 16} width={40} height={14} rx={4} fill={accent} stroke={accent} />
          {/* backrest (pivots at the seat) */}
          <g style={part(`rotate(${pose.back}deg)`, `172px ${PY - 9}px`)}>
            <rect x={64} y={PY - 16} width={106} height={14} rx={6} fill={accent} stroke={accent} />
            <path d={`M84 ${PY - 4}V${PY - 30}H158V${PY - 4}`} strokeOpacity={0.7} />
          </g>
          {/* thigh + calf */}
          <g style={part(`rotate(${-pose.knee}deg)`, `214px ${PY - 9}px`)}>
            <rect x={214} y={PY - 16} width={56} height={14} rx={5} fill={accent} stroke={accent} />
            <g style={part(`rotate(${pose.knee * 1.35}deg)`, `272px ${PY - 9}px`)}>
              <rect x={272} y={PY - 16} width={64} height={14} rx={6} fill={accent} stroke={accent} />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}
