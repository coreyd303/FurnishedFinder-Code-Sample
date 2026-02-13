# Swipe Actions List — Architecture Plan

## Overview
An Expo screen displaying 15 mock messages with swipe-to-reveal actions using Reanimated + Gesture Handler.

## Architecture: Feature-Based Clean Architecture

### Project Structure
```
src/
├── features/
│   └── messages/
│       ├── components/
│       │   ├── MessageList.tsx          # FlatList container
│       │   ├── SwipeableRow.tsx         # Gesture + animation wrapper
│       │   └── SwipeActions.tsx         # The revealed action buttons
│       ├── hooks/
│       │   ├── useSwipeGesture.ts       # Clamp, snap, velocity logic
│       │   ├── useSwipeCoordination.ts  # "Only one open" state mgmt
│       │   └── useDeleteAnimation.ts    # Collapse + fade animation
│       ├── models/
│       │   └── Message.ts              # Type definition + mock factory
│       └── constants.ts                # Thresholds, spring configs, dimensions
├── app/
│   └── index.tsx                       # Expo Router entry / screen
└── shared/
    └── theme.ts                        # Colors, spacing (if needed)
```

## Key Design Decisions

### Gesture Logic in Hooks, Not Components
- `SwipeableRow` is a thin composition layer
- All clamp/snap/velocity math lives in `useSwipeGesture`
- Mirrors the ViewModel/View separation pattern

### Coordination via React Context
- `SwipeCoordinationProvider` wraps the list
- Exposes `activeRowId` and `closeActiveRow()`
- When a row opens, it registers as active; previous row closes
- `FlatList.onScrollBeginDrag` calls `closeActiveRow()`

### Animation Configs as Constants
- Spring damping, stiffness, clamp distances, velocity thresholds in one file
- Enables fast tuning during development

## SOLID Mapping

| Principle | Application |
|---|---|
| **SRP** | Each hook has one job. `useSwipeGesture` = gesture math. `useSwipeCoordination` = which row is open. `useDeleteAnimation` = collapse + fade. |
| **OCP** | `SwipeActions` receives action configs as props. Spring configs are external constants. |
| **LSP** | `SwipeableRow` wraps any children — content-agnostic. |
| **ISP** | Hooks expose minimal APIs. Components receive only the props they need. |
| **DIP** | Rows depend on coordination abstraction (context), not concrete implementation. Mock data from factory function, not hardcoded. |

## Scoring-Driven Implementation Order

1. **Gesture correctness (6 pts)** — `useSwipeGesture` hook: clamp, snap, velocity threshold
2. **Coordination (6 pts)** — context provider, scroll/tap dismissal, one-row-open rule
3. **Animation quality (4 pts)** — spring tuning, delete collapse + fade
4. **Code quality (4 pts)** — readable separation, comments, README

## Requirements Checklist

- [x] Swipe left to reveal 2 actions
- [x] Clamp drag distance
- [x] Snap open/closed on release (distance or velocity)
- [x] Only one row open at a time
- [x] Delete animates out (collapse + fade)
- [x] Scroll interaction feels normal (no fighting gestures)
- [x] 15 mock messages displayed
- [x] README with run instructions + improvement notes
