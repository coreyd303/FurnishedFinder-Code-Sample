import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { runOnJS } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

import type { Message } from '../models/Message';
import useSwipeGesture from '../hooks/useSwipeGesture';
import useDeleteAnimation from '../hooks/useDeleteAnimation';
import { SwipeActions } from './SwipeActions';
import { useSwipeCoordination } from '../hooks/useSwipeCoordination';

type Props = {
  message: Message;
  onDelete?: (id: string) => void;
};

export const SwipeableRow: React.FC<Props> = ({ message, onDelete }) => {
  const { id, senderName, preview } = message;

  const { register, unregister, setActiveRow, activeRowId, closeActiveRow } = useSwipeCoordination();

  const { translateX, gesture, animatedStyle, isOpen, open, close } = useSwipeGesture({
    onOpen: () => {
      setActiveRow(id);
    },
    onClose: () => {
      // if this row was active, clear active row
      if (activeRowId === id) setActiveRow(null);
    },
  });

  const { deleteAnimatedStyle, animateDelete } = useDeleteAnimation({
    onDeleteAnimationEnd: () => {
      if (onDelete) onDelete(id);
    },
  });

  useEffect(() => {
    register(id, close);
    return () => unregister(id);
  }, [id, register, unregister, close]);

  // If activeRowId is null or another row is active, close this one (but only if it's open)
  useEffect(() => {
    if ((activeRowId === null || activeRowId !== id) && isOpen.value) {
      close();
    }
  }, [activeRowId, id, close, isOpen]);

  const handleArchive = () => {
    // placeholder - real logic would be passed down
    close();
  };

  const handleDelete = () => {
    close();
    animateDelete();
  };

  const onTap = useCallback(() => {
    closeActiveRow();
  }, [closeActiveRow]);

  // tap gesture to close any open row when user taps anywhere on a row
  const tap = Gesture.Tap()
    .maxDuration(250)
    .maxDistance(10)
    .onEnd(() => {
      runOnJS(onTap)();
    });

  // Compose gestures so a pan (swipe) wins over tap/quick touch
  const composed = Gesture.Race(gesture, tap);

  return (
    <Animated.View style={deleteAnimatedStyle}>
      <View style={styles.container}>
        <SwipeActions onArchive={handleArchive} onDelete={handleDelete} />

        <GestureDetector gesture={composed}>
          <Animated.View style={[styles.row, animatedStyle]}>
            <View>
              <Text style={styles.sender}>{senderName}</Text>
              <Text style={styles.preview}>{preview}</Text>
            </View>
          </Animated.View>
        </GestureDetector>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 72,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  row: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  sender: {
    fontWeight: '700',
    marginBottom: 4,
  },
  preview: {
    color: '#444',
  },
});

export default SwipeableRow;
