/**
 * Shared bed poses for the 3D model and the SVG schematic fallback.
 * back/knee/tilt in degrees, lift 0 (485 mm) → 1 (710 mm).
 * tilt > 0 = Trendelenburg (head end down), tilt < 0 = reverse Trendelenburg.
 */
export type Pose = { back: number; knee: number; lift: number; tilt: number }

export const NEUTRAL: Pose = { back: 0, knee: 0, lift: 0.25, tilt: 0 }

export const POSES: Record<'backrest' | 'knee' | 'height' | 'trend' | 'reverse', Pose> = {
  backrest: { back: 62, knee: 0, lift: 0.25, tilt: 0 },
  knee: { back: 0, knee: 22, lift: 0.25, tilt: 0 },
  height: { back: 0, knee: 0, lift: 1, tilt: 0 },
  trend: { back: 0, knee: 0, lift: 0.55, tilt: 11 },
  reverse: { back: 0, knee: 0, lift: 0.55, tilt: -11 },
}

export const STEP_POSES: Pose[] = [POSES.backrest, POSES.knee, POSES.height, POSES.trend, POSES.reverse]

/** Hero "showroom" pose: backrest and knee slightly raised so the bed reads as an ICU bed. */
export const HERO_POSE: Pose = { back: 38, knee: 12, lift: 0.4, tilt: 0 }
