# Can wire a route → controller → Inertia page

Completed lesson 0001's hands-on task. All four bugs in the draft were fixed: namespace, `Inertia\Response`, `Route::get` instead of `Route::inertia`, and the `use` in web.php. `/rooms` renders from the controller. The quiz score wasn't reported, so treat lesson 0001's recall as unverified and re-test it with spaced questions in 0002.

**Evidence:** repo state on 2026-12-02 (`RoomController.php`, `routes/web.php`, `pages/rooms/Index.vue`).
**Implications:** ready for route parameters, `<Link>` and Wayfinder. `Index.vue` has two root elements (h1 + ul). Fix it in 0002 under the project's single-root rule.
