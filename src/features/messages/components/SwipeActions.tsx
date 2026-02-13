import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SWIPE_CLAMP } from '../constants';

type Props = {
  onArchive?: () => void;
  onDelete?: () => void;
};

export const SwipeActions: React.FC<Props> = ({ onArchive, onDelete }) => {
  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={styles.actions}>
        <Pressable style={[styles.action, styles.archive]} onPress={onArchive}>
          <Text style={styles.actionText}>Archive</Text>
        </Pressable>
        <Pressable style={[styles.action, styles.delete]} onPress={onDelete}>
          <Text style={styles.actionText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: SWIPE_CLAMP,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  actions: {
    flexDirection: 'row',
    height: '100%',
  },
  action: {
    width: SWIPE_CLAMP / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  archive: {
    backgroundColor: '#4b9ce2',
  },
  delete: {
    backgroundColor: '#e24b4b',
  },
  actionText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default SwipeActions;
