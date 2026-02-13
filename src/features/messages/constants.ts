import { WithSpringConfig } from 'react-native-reanimated';

export const SWIPE_CLAMP = 120; // max horizontal reveal in px
export const SWIPE_SNAP_THRESHOLD = 0.45 * SWIPE_CLAMP; // when to snap open based on distance
export const SWIPE_VELOCITY_THRESHOLD = 800; // px/s - higher means faster flick required

export const SPRING_CONFIG: WithSpringConfig = {
  damping: 20,
  stiffness: 150,
  mass: 1,
  overshootClamping: true,
  restDisplacementThreshold: 0.5,
  restSpeedThreshold: 0.5,
};

export default {
  SWIPE_CLAMP,
  SWIPE_SNAP_THRESHOLD,
  SWIPE_VELOCITY_THRESHOLD,
  SPRING_CONFIG,
};
