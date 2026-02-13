import React, { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { SwipeCoordinationProvider, useSwipeCoordination } from '../hooks/useSwipeCoordination';
import SwipeableRow from './SwipeableRow';
import generateMockMessages from '../models/Message';

const InnerList: React.FC = () => {
  const [data, setData] = useState(() => generateMockMessages(15));
  const { closeActiveRow } = useSwipeCoordination();

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((msg) => msg.id !== id));
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <SwipeableRow message={item} onDelete={handleDelete} />}
      ItemSeparatorComponent={() => <View style={styles.sep} />}
      onScrollBeginDrag={() => {
        closeActiveRow();
      }}
    />
  );
};

export const MessageList: React.FC = () => {
  return (
    <SwipeCoordinationProvider>
      <View style={styles.container}>
        <InnerList />
      </View>
    </SwipeCoordinationProvider>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f6f6' },
  sep: { height: 1, backgroundColor: '#eee' },
});

export default MessageList;
