⏺ Likely cause: tasks is null when TaskList renders.

Line 18 calls tasks.map(...), and calling .map on null throws

this exact TypeError. The usual reason is that the list starts as

null — for example, an empty localStorage key parsed straight

into state — before any tasks exist.

    Files to inspect first:

    - TaskList.tsx, around line 18, where .map is called.

    - Wherever tasks comes from: the state, hook, or store that reads the

    saved tasks.

    Smallest next step: Log tasks just before the .map call and reload

    the page.

    Confirm it is null, not an empty array.

Verify before changing: Check that null is the real state on

first load, and that the value comes from the localStorage read

and not from somewhere else.
