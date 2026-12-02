# Notes

- Workspace lives in `docs/learning/teach/`; the Markdown course in `docs/learning/NN-*/` is the backbone. Lessons follow its order and link to it for depth.
- Learner is new to PHP/Laravel. Bridge from JS/Vue where it helps (arrays ↔ objects, namespaces ↔ module paths). Confirm the JS background.
- Every Artisan command runs as `lerd artisan ...` (Postgres only reachable inside lerd's network).
- Repo state at start (2026-12-02): `RoomController.php` is a commented-out draft with bugs (no namespace, wrong `Response` import); `/rooms` route commented out with `Route::inertia` + controller array (wrong). Lesson 0001 uses these as the bug hunt.
- Quizzes: equal-length options, vary correct position.
- Learner asks sharp "why/how does this scale" questions (Wayfinder imports). Answer those in chat, then fold the durable part into the cheat sheet.
- Learner doesn't report quiz scores; infer progress from repo state. Keep spaced-retrieval questions in every lesson.
- Learner's route param is `{id}` (not `{room}` as in the backbone course). Use `{id}` in examples until module 02 switches to route model binding.
