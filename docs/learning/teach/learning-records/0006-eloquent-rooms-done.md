# Lesson 0004 done, stretch included

Rooms come from Postgres. `show(Room $room)` uses route model binding, and the learner did the slug stretch: route `{room:slug}`, `Index.vue` links with `show(room.slug)`.

**Evidence:** repo state on 2026-12-03.
**Implications:** ready for 0005. `Show.vue` types `description: string`, but the column is nullable (`string | null`), and `slug` is missing from the prop type. Mention this in passing; 0005 doesn't depend on it. Lessons 0007+ should link with `show(room.slug)`, not `room.id`.
