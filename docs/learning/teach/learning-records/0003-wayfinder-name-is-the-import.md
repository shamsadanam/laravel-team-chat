# Wayfinder: the route name *is* the import path (misconception corrected)

The learner called `show('rooms.show', room.id)` from `@/routes/rooms`, which mixed up Wayfinder with PHP's `route('rooms.show', …)` helper and built `/rooms/rooms.show`. After the explanation (name → folder + function; first arg = route params), they fixed the link and completed lesson 0002: `/rooms/{id}` route, `show()` with `abort_if`, a shared private `rooms()` method, and `Show.vue`.

**Evidence:** repo state on 2026-12-02. Follow-up questions showed real engagement with the design: route-name vs controller imports, and how imports scale (answered with `import * as rooms`).
**Implications:** they understand PHP-side routing well. Still open: `Show.vue` types `room.id` as `string` (it's a JSON number), and both pages still have two root elements. Lesson 0003 fixes both inside the layout work. Quiz scores still aren't reported, so keep including spaced questions.
