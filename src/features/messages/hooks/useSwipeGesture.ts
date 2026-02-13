import { Gesture } from 'react-native-gesture-handler';
import { useCallback, useRef } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

import {
  SWIPE_CLAMP,
  SWIPE_SNAP_THRESHOLD,
  SWIPE_VELOCITY_THRESHOLD,
  SPRING_CONFIG,
} from '../constants';

type UseSwipeGestureOpts = {
  onOpen?: () => void;
  onClose?: () => void;
};

export type UseSwipeGestureResult = {
  translateX: SharedValue<number>;
  gesture: ReturnType<typeof Gesture.Pan>;
  animatedStyle: ReturnType<typeof useAnimatedStyle>;
  isOpen: SharedValue<boolean>;
  open: () => void;
  close: () => void;
};

export function useSwipeGesture(opts: UseSwipeGestureOpts = {}): UseSwipeGestureResult {
  const { onOpen, onClose } = opts;

  const translateX = useSharedValue<number>(0);
  const isOpen = useSharedValue<boolean>(false);
  const startX = useSharedValue<number>(0);

  // Store callbacks in refs so gesture handler always calls the latest version
  const onOpenRef = useRef(onOpen);
  const onCloseRef = useRef(onClose);
  onOpenRef.current = onOpen;
  onCloseRef.current = onClose;

  // Simple animated style consumers can use
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  // Stable wrappers for gesture handler to call via runOnJS
  const fireOpen = useCallback(() => {
    onOpenRef.current?.();
  }, []);

  const fireClose = useCallback(() => {
    onCloseRef.current?.();
  }, []);

  // helpers
  const open = useCallback(() => {
    translateX.value = withSpring(-SWIPE_CLAMP, SPRING_CONFIG);
    isOpen.value = true;
    onOpenRef.current?.();
  }, []);

  const close = useCallback(() => {
    translateX.value = withSpring(0, SPRING_CONFIG);
    isOpen.value = false;
    onCloseRef.current?.();
  }, []);

  const gesture = Gesture.Pan()
    .activeOffsetX([-10, 10]) // require horizontal movement to start, lets vertical scroll win
    .onStart((e) => {
      startX.value = translateX.value;
    })
    .onUpdate((e) => {
      const next = startX.value + e.translationX;
      // clamp between -SWIPE_CLAMP and 0
      translateX.value = Math.max(-SWIPE_CLAMP, Math.min(0, next));
    })
    .onEnd((e) => {
      const absX = Math.abs(translateX.value);

      const passedDistance = absX >= SWIPE_SNAP_THRESHOLD;
      const fastFlickLeft = e.velocityX <= -SWIPE_VELOCITY_THRESHOLD;

      if (passedDistance || fastFlickLeft) {
        // snap open
        translateX.value = withSpring(-SWIPE_CLAMP, SPRING_CONFIG);
        isOpen.value = true;
        runOnJS(fireOpen)();
      } else {
        // snap closed
        translateX.value = withSpring(0, SPRING_CONFIG);
        isOpen.value = false;
        runOnJS(fireClose)();
      }
    });

  return {
    translateX,
    gesture,
    animatedStyle,
    isOpen,
    open,
    close,
  };
}

export default useSwipeGesture;
