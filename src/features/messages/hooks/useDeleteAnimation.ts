import { useSharedValue, useAnimatedStyle, withTiming, Easing, runOnJS } from 'react-native-reanimated';
import { useCallback } from 'react';

type UseDeleteAnimationOpts = {
  onDeleteAnimationEnd?: () => void;
};

export type UseDeleteAnimationResult = {
  deleteAnimatedStyle: ReturnType<typeof useAnimatedStyle>;
  animateDelete: () => void;
};

export function useDeleteAnimation(opts: UseDeleteAnimationOpts = {}): UseDeleteAnimationResult {
  const height = useSharedValue<number>(72);
  const opacity = useSharedValue<number>(1);

  const deleteAnimatedStyle = useAnimatedStyle(() => ({
    height: height.value,
    opacity: opacity.value,
    overflow: 'hidden',
  }));

  const animateDelete = useCallback(() => {
    const onEnd = opts.onDeleteAnimationEnd;

    opacity.value = withTiming(0, {
      duration: 300,
      easing: Easing.out(Easing.cubic),
    });

    height.value = withTiming(
      0,
      {
        duration: 300,
        easing: Easing.out(Easing.cubic),
      },
      (finished) => {
        if (finished && onEnd) {
          runOnJS(onEnd)();
        }
      }
    );
  }, [opts.onDeleteAnimationEnd]);

  return {
    deleteAnimatedStyle,
    animateDelete,
  };
}

export default useDeleteAnimation;
