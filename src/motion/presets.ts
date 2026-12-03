export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const motionDurations = {
  entrance: 0.65,
  scroll: 0.55,
  stagger: 0.08,
} as const;

export const scrollViewport = {
  once: true,
  margin: '-72px' as const,
};

export const entranceTransition = (delay = 0) => ({
  duration: motionDurations.entrance,
  delay,
  ease: MOTION_EASE,
});

export const scrollTransition = (delay = 0) => ({
  duration: motionDurations.scroll,
  delay,
  ease: MOTION_EASE,
});