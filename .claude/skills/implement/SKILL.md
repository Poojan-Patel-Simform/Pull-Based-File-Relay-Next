---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

Implement the work described by the user in the spec or tickets.

If the user passes a ticket reference, fetch it (and its spec, if any) from the issue tracker and state its title before starting. If the reference is ambiguous, ask.

Call the Skill tool with "tdd" where possible, at pre-agreed seams.

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Never commit, stage, or push changes yourself. Leave all work uncommitted in the working tree; the user will review the code and commit it.

Once done, call the Skill tool with "code-review" to review the work. Apply any fixes to the working tree, still without committing.
