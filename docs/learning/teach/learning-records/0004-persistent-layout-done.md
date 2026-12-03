# Persistent layout done; prefers controller-based Wayfinder imports

Completed lesson 0003: `AppLayout.vue` exists, both room pages use `defineOptions({ layout: AppLayout })`, and `Show.vue` types `id: number`. They placed the layout at `resources/js/lib/layouts/` (not `layouts/`), and switched both pages to `@/actions/App/Http/Controllers/RoomController` imports on their own.

**Evidence:** repo state on 2026-12-03. The debug `console.log` and draft input are still in the layout, and `Index.vue` also prints `page.props.name`, so cleanup wasn't finished. No quiz score reported.
**Implications:** ready for Eloquent (lesson 0004: rooms table, model/factory/seeder, route model binding). Point at `@/lib/layouts` in examples. Remind them to drop the debug log when they touch the layout again.
