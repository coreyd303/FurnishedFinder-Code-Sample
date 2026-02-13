# SwipeActionsList

A React Native swipeable message list with gesture-driven row actions built with Expo, Reanimated, and Gesture Handler.

## Run Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Prebuild native modules:
   ```bash
   npx expo prebuild
   ```

3. Run on iOS simulator:
   ```bash
   npx expo run:ios
   ```

For Android, use `npx expo run:android`.

## Architecture

**Feature-based Clean Architecture** — the `src/features/messages/` folder isolates all message-list logic:
- **Hooks own animation & coordination logic** — `useSwipeGesture`, `useDeleteAnimation`, and `useSwipeCoordination` handle state, gestures, and timing
- **Thin presentational components** — `SwipeableRow`, `SwipeActions`, and `MessageList` compose hooks and render JSX
- **Context for one-open-at-a-time coordination** — `SwipeCoordinationProvider` ensures only one row is swiped open; rows react to state changes via `useEffect` rather than direct function calls, breaking circular dependencies
- **Constants centralized** — spring configs, swipe thresholds, and velocity limits in `constants.ts`

## Features

✓ Smooth swipe-to-reveal animations (Reanimated springs)  
✓ Pan gesture with clamping, distance-based & velocity-based snap thresholds  
✓ Tap anywhere to close open row (Gesture.Race prevents interference with pan)  
✓ Scroll begins → close active row  
✓ Delete with smooth collapse + fade animation (300ms)  
✓ One open row at a time  
✓ TypeScript throughout

## Future Improvements

- **Archive functionality** — add Archive button logic with server sync
- **Haptic feedback** — trigger haptics on gesture state changes (e.g., when row opens)
- **Accessibility** — add semantic labels, announce row actions for VoiceOver/TalkBack
- **Unit tests** — test gesture thresholds, snap logic, and edge cases
- **Design tokens** — extract colors, spacing, and typography to a dedicated theme file
- **Undo-delete toast** — show dismissible toast on delete with undo option

## File Structure

```
src/features/messages/
  ├── components/
  │   ├── MessageList.tsx        — FlatList with coordination provider
  │   ├── SwipeableRow.tsx       — composable gesture + animation row
  │   ├── SwipeActions.tsx       — Archive/Delete action buttons
  ├── hooks/
  │   ├── useSwipeGesture.ts     — Pan gesture, snap, velocity thresholds
  │   ├── useSwipeCoordination.tsx — single-open-at-a-time state management
  │   ├── useDeleteAnimation.ts  — collapse + fade delete animation
  ├── models/
  │   ├── Message.ts             — Message type + 15 mock messages
  ├── constants.ts               — swipe clamp, snap threshold, spring config
App.tsx                           — root entry, wraps in GestureHandlerRootView
```

## Key Design Decisions

- **Refs + refs for callback coordination** — `useSwipeGesture` stores callbacks in refs so the gesture handler always invokes the latest version, avoiding stale closures
- **State + ref mirroring** — `useSwipeCoordination` uses both state (for component re-renders) and a ref (for callbacks) to track activeRowId, ensuring consistency without stale closures
- **Gesture.Race for conflict avoidance** — pan and tap composed with Race lets the more deliberate gesture (pan) win, preventing tap-close from interfering with swipe mechanics
- **Animation completion before removal** — delete animation runs for 300ms before the item is filtered from FlatList, so users see the collapse

## Tech Stack

- **Expo SDK 54** — managed React Native development
- **React Native 0.81.5**
- **react-native-reanimated 4.1.1** — 60fps animations, worklets
- **react-native-gesture-handler 2.28.0** — native gesture handling
- **TypeScript 5.9** — strict type safety
