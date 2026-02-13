import React from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import MessageList from './src/features/messages/components/MessageList';

export default function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <MessageList />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
