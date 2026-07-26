/**
 * Scroll → bottle pose keyframes for GSAP ScrollTrigger scrub.
 * Progress 0→1 maps across five equal story sections (Hero→Collection).
 *
 * | Progress   | Section / pose                         |
 * |------------|----------------------------------------|
 * | 0.00–0.18  | Hero — center, slow idle yaw           |
 * | 0.18–0.38  | Temperature — drift LEFT (copy right)  |
 * | 0.38–0.58  | Build — drift RIGHT (copy left)        |
 * | 0.58–0.78  | Everyday — center close-up / tilt      |
 * | 0.78–0.92  | Collection — ease up + scale down      |
 * | 0.92–1.00  | Parked / faded (footer outside scrub)  |
 */

/** DOM id wrapping Hero→Collection; ScrollTrigger scrub target. */
export const STORY_SCROLL_ID = "story-scroll";

export type BottlePose = {
  progress: number;
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotX: number;
  scale: number;
  /** Optional opacity for fade-out near CTA */
  opacity: number;
};

/**
 * Desktop storyboard keyframes (world units after model group scale).
 * Lateral X stays modest so the flask stays near the copy, not at the clip edge.
 * ScrollRig further scales X by viewport width.
 */
export const scrollKeyframes: BottlePose[] = [
  // Hero center idle — below headline / CTAs
  {
    progress: 0.0,
    x: 0,
    y: -1.05,
    z: 0,
    rotY: 0.45,
    rotX: 0.04,
    scale: 0.88,
    opacity: 1,
  },
  {
    progress: 0.1,
    x: 0,
    y: -1.0,
    z: 0,
    rotY: -0.3,
    rotX: 0.03,
    scale: 0.88,
    opacity: 1,
  },
  // Temperature — bottle LEFT (section mid ~0.30) — stay beside copy, not off-canvas
  {
    progress: 0.3,
    x: -0.62,
    y: -0.15,
    z: 0.08,
    rotY: 0.35,
    rotX: 0.02,
    scale: 0.92,
    opacity: 1,
  },
  // Build — bottle RIGHT (section mid ~0.50)
  {
    progress: 0.5,
    x: 0.62,
    y: -0.1,
    z: 0.05,
    rotY: -0.4,
    rotX: 0.08,
    scale: 0.92,
    opacity: 1,
  },
  // Everyday — center close-up (section mid ~0.70) — keep lid in frame
  {
    progress: 0.7,
    x: 0,
    y: -0.35,
    z: 0.35,
    rotY: 0.28,
    rotX: 0.12,
    scale: 1.05,
    opacity: 1,
  },
  // Collection — hand off to triple-color fan (single flask fades via blend)
  {
    progress: 0.72,
    x: 0,
    y: -0.2,
    z: 0,
    rotY: 0.15,
    rotX: 0.04,
    scale: 1.2,
    opacity: 1,
  },
  // Founder — park / clear the stage for the maker portrait
  {
    progress: 0.9,
    x: 0,
    y: -0.2,
    z: 0,
    rotY: 0,
    rotX: 0.02,
    scale: 0.9,
    opacity: 0,
  },
  {
    progress: 1.0,
    x: 0,
    y: -0.35,
    z: 0,
    rotY: 0,
    rotX: 0,
    scale: 0.7,
    opacity: 0,
  },
];

/**
 * How far sideways the flask may travel for a given viewport width.
 * Keeps the product near the copy on ultrawide and almost centered on phones.
 */
export function lateralTravelFactor(viewportWidth: number): number {
  if (viewportWidth < 640) return 0.2;
  if (viewportWidth < 768) return 0.32;
  if (viewportWidth < 1024) return 0.72;
  if (viewportWidth < 1280) return 0.88;
  if (viewportWidth < 1536) return 1;
  // Ultrawide: don't keep stretching into empty margins
  return 1.05;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpPose(a: BottlePose, b: BottlePose, t: number): BottlePose {
  return {
    progress: lerp(a.progress, b.progress, t),
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
    rotY: lerp(a.rotY, b.rotY, t),
    rotX: lerp(a.rotX, b.rotX, t),
    scale: lerp(a.scale, b.scale, t),
    opacity: lerp(a.opacity, b.opacity, t),
  };
}

/**
 * Sample a pose at scroll progress `p` in [0, 1].
 * `viewportWidth` scales lateral X so the flask stays near the copy.
 */
export function sampleBottlePose(
  p: number,
  options?: { viewportWidth?: number },
): BottlePose {
  const keys = scrollKeyframes;
  const progress = Math.min(1, Math.max(0, p));
  const width = options?.viewportWidth ?? 1280;
  const xScale = lateralTravelFactor(width);
  const mobile = width < 768;

  const adapt = (pose: BottlePose): BottlePose => ({
    ...pose,
    x: pose.x * xScale,
    z: pose.z * (mobile ? 0.75 : 1),
    scale:
      mobile && pose.progress >= 0.58 && pose.progress <= 0.78
        ? pose.scale * 0.88
        : pose.scale,
  });

  if (progress <= keys[0].progress) return adapt(keys[0]);
  if (progress >= keys[keys.length - 1].progress) {
    return adapt(keys[keys.length - 1]);
  }

  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (progress >= a.progress && progress <= b.progress) {
      const span = b.progress - a.progress || 1;
      const t = (progress - a.progress) / span;
      const s = t * t * (3 - 2 * t);
      return adapt(lerpPose(a, b, s));
    }
  }

  return adapt(keys[keys.length - 1]);
}

/** Idle Y-rotation amplitude (radians) applied on top of pose.rotY in ScrollRig. */
export const IDLE_YAW_AMPLITUDE = 0.08;
export const IDLE_YAW_SPEED = 0.35;
