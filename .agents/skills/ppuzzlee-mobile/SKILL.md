---
name: ppuzzlee-mobile
description: Build or review ppuzzlee React Native screens, navigation, gestures, animation, accessibility, and rendering performance.
---

# Mobile changes

Keep Expo Router default exports at route entry points. Keep reusable behavior with the feature and preserve hook order when grouping state, derived values, effects, and event handlers. Convert pointer coordinates to engine cells at the view boundary and commit the same semantic commands from touch and alternative controls. Keep frame-by-frame feedback local to the interaction surface.

Use [accessibility and performance](../../../docs/accessibility.md) when designing controls. Expose meaningful names, roles, selected and disabled states. Test interaction outcomes by role in Jest where risk warrants it. Check keyboard operation, focus, contrast and reflow where applicable, and distinguish automated evidence from VoiceOver and TalkBack device checks. Measure a reproducible performance issue before optimizing. Record which devices and settings were exercised.
