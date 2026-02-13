# CLAUDE.md

## Project Context
This is a React Native (Expo) take-home coding challenge: a swipeable message list with gesture-driven actions. The developer is an experienced Staff iOS Engineer writing React Native for the first time. Prioritize clean, readable code over cleverness.

## Tech Stack
- Expo SDK (latest)
- TypeScript (strict)
- react-native-reanimated for animations
- react-native-gesture-handler for gestures
- FlatList for the list

## Architecture
Feature-based Clean Architecture. See PLAN.md for full details.

- **Hooks own logic.** Gesture math, coordination state, and animation logic live in custom hooks — not in components.
- **Components are thin.** They compose hooks and render JSX. Minimal logic in component bodies.
- **Context for coordination.** A `SwipeCoordinationProvider` manages which row is currently open. Rows consume this context to know when to close.
- **Constants are centralized.** Spring configs, thresholds, dimensions go in `constants.ts`.

## File Structure
```
src/
  features/messages/components/   — MessageList, SwipeableRow, SwipeActions
  features/messages/hooks/        — useSwipeGesture, useSwipeCoordination, useDeleteAnimation
  features/messages/models/       — Message type + mock data factory
  features/messages/constants.ts  — animation configs, thresholds
  app/index.tsx                   — screen entry point
  shared/theme.ts                 — colors, spacing
```

## Conventions
- Use `useSharedValue`, `useAnimatedStyle`, `withSpring`, `withTiming` from Reanimated
- Use `Gesture.Pan()` from Gesture Handler (v2 API)
- Wrap root in `<GestureHandlerRootView>`
- All animated values use Reanimated shared values, not React state
- Prefer `runOnJS` for callbacks from gesture handlers to React state
- Type everything — no `any`
- Name files in PascalCase for components, camelCase for hooks
- Keep comments concise — explain *why*, not *what*

## Scoring Priorities (implement in this order)
1. Gesture correctness (6 pts) — clamp, snap, velocity, no stuck states
2. Coordination (6 pts) — one open at a time, close on scroll/tap, stable in FlatList
3. Animation quality (4 pts) — smooth springs, clean delete collapse
4. Code quality (4 pts) — separation, minimal hacks, comments

## Common Pitfalls to Avoid
- Don't use `Animated` from React Native — use Reanimated exclusively
- Don't use `PanResponder` — use Gesture Handler
- Don't fight FlatList scroll with gestures — use `activeOffsetX` to let vertical scroll win
- Don't use React state for animation values — use shared values
- Don't forget `GestureHandlerRootView` at the app root