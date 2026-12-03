# Notes

**Next lesson: [`lessons/0006-container-conventions.html`](lessons/0006-container-conventions.html)** (set by the learner on 2026-12-03). Start the next session there.

- **Before writing or editing any lesson, read `STYLE.md`** (typography numbers, components, chunking rules, publish checklist).

- Workspace lives in `docs/learning/teach/`; the Markdown course in `docs/learning/NN-*/` is the backbone. Lessons follow its order and link to it for depth.
- Learner is new to PHP/Laravel. Bridge from JS/Vue where it helps (arrays ↔ objects, namespaces ↔ module paths). Confirm the JS background.
- Every Artisan command runs as `lerd artisan ...` (Postgres only reachable inside lerd's network).
- Repo state at start (2026-12-02): `RoomController.php` is a commented-out draft with bugs (no namespace, wrong `Response` import); `/rooms` route commented out with `Route::inertia` + controller array (wrong). Lesson 0001 uses these as the bug hunt.
- Quizzes: equal-length options, vary correct position.
- Learner asks sharp "why/how does this scale" questions (Wayfinder imports). Answer those in chat, then fold the durable part into the cheat sheet.
- Learner doesn't report quiz scores; infer progress from repo state. Keep spaced-retrieval questions in every lesson.
- Learner's route param was `{id}`; lesson 0004 switches it to `{room}` with route model binding.
- Layout lives at `resources/js/lib/layouts/AppLayout.vue` (learner's choice). Learner prefers `@/actions/...` controller imports for Wayfinder.
- Course gap (found 2026-12-03): the backbone uses tinker, the query builder, joins, raw SQL and container/facade "magic" without teaching them. Bridge lessons 0005 (query builder + tinker), 0006 (container, injection, facades, conventions), 0008 (whereHas/withCount vs joins), 0009 (raw SQL, bindings, EXPLAIN) fill it; 0007 is backbone module 02 §4/§7. After 0009, resume the backbone at module 03.
- Learner asked for these explicitly ("I don't know these stuff of the laravel framework"). Explain framework internals with the vendor source line, not just the docs; they asked "how does it know" twice.
- New models need `lerd composer dump-autoload` before tinker resolves their short name (tinker aliases from the classmap). Tell the learner when a lesson creates a model.
- lerd dump capture is on with passthrough off: `dd()`/`dump()` output goes to lerd's dump viewer, and the browser gets an empty 200. Lessons should point at lerd, not the browser.
- Lessons 0005–0009 were written ahead of repo state on 2026-12-03 (0007 creates messages/room_user, and 0008/0009 depend on them). Re-check them against the repo when the learner reaches each one.
