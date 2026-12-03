# Asked for the framework internals the course skips

During lesson 0004, the learner hit two "magic" moments: `dd()` printed nothing (lerd dump capture), and `show(Room $room)` got an all-null model because the route still said `{id}`. They asked how binding knows to use `id`, then how to query by slug, then said they "don't know these stuff of the laravel framework" and asked for lessons on them, plus querying (Eloquent vs raw, joins).

**Evidence:** conversation on 2026-12-03. Lesson 0004 work is in progress (Room model, migration, factory, seeder done; `show(Room $room)` written; route still `{id}` at last check).
**Implications:** added bridge lessons 0005–0009. They want the "why" behind framework behaviour, so keep citing vendor source. Lesson 0004 had two factual errors that I corrected (belongsTo guesses the key from the method name; a mismatched binding gives an empty model, not a 404). Verify claims against vendor before publishing.
