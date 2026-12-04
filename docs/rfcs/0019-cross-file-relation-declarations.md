---
title: "RFC 0019: Cross-file declarations in the relation check"
status: implemented
owner: principal (template maintainer)
---

# RFC 0019: Cross-File Declarations in the Relation Check

## Status

**Implemented (2026-11-29).** Amends RFC 0005 §5.2–§5.3 and RFC 0015 §4.5.

## Problem

Found in the showcase bundle of a CAA. `manifest.json` reports every check as passed. `checks/verdicts.json` marks nine arguments as `relations: "fail"`, and the gallery draws them with dotted borders. Each of the nine has only a warning, for example:

```
<Denial Objection>: (5) -> [AFA7]: Z3 could not decide
  ((error "line 5 column 39: unknown constant geo")
```

1. **The attacked claim's symbols are undeclared.** The attacking file restates [AFA7] with the formula from AFA7's own file, `(=> (forced geo cat) (shouldChoose geo))`. The constants and functions in it are declared only in that other file. Yet `argdown-reconstruction.md` already requires a symbol to carry the identical declaration line and the same meaning wherever it is used. So the missing declarations can be found unambiguously in the other argument files.
2. **A Z3 error is reported as "could not decide".** `Z3Service.checkSat` returns `status: "unknown"` for any Z3 error. An undeclared name or a malformed inline formula therefore shows up as `formalization.relation-unknown` (a `warning`), with advice that doesn't fit: "simplify the formulas".
3. **The exporter turns warnings into `fail`.** `verdicts()` fails an argument's `relations` on any `formalization.*` warning. That covers `relation-unknown` (undecided), `relation-unchecked` (skipped because the tree or syntax check failed) and `gloss-missing` (unrelated to relations). The verdict schema has no value for "undecided".

## Decision

### D1. Z3 errors are errors

`checkSat` returns `status: "error"` with the Z3 message when Z3 rejects the script. `"unknown"` now means only that Z3 couldn't decide or timed out. The relation checker reports an error as a new `formalization.relation-error` (`error`):

> `(5) -> [AFA7]: Z3 rejected the query (unknown constant geo); declare the symbol in this file, or check the inline formula`

`relation-unknown` stays a `warning`, for real undecided results.

### D2. The relation check uses the other argument files' declarations

Before the relation check of an argument file, the symbols it doesn't declare itself are filled in from the other argument files:

- **Index.** Each declaration line in `reconstructions/*.argdown` (every statement member's `declarations`) is filed under the symbol it declares: the second token of the line, as in `(declare-const geo Option)` or `(declare-sort Option)`. If two lines declare the same symbol differently, that symbol is left out of the index; the guideline forbids this.
- **Use.** The relation check passes Z3 this file's declarations, plus the indexed lines for every symbol this file doesn't declare. A local declaration always wins. Unused declarations don't affect the result, so nothing has to be resolved per formula or per dependency.
- **Scope.** The index is used only in the relation check. Validity, relevance and syntax checks stay per argument (`argdown-reconstruction.md`: "Each argument is checked on its own").
- **Wiring.** `reconstruction.ts` builds the index once per command from `reconstructionFiles` and passes it as an option on the Argdown request. `RelationCheckerPlugin` reads it from the request. When one argument is checked (`ARG`), the index still covers all files.

A symbol that is declared nowhere, or declared inconsistently, still makes Z3 fail. That gives `relation-error` (D1), and the error names the symbol.

An imported declaration lets Z3 decide, but the outcome depends on the formulas. If the attacking premise shares no vocabulary with the attacked claim, the attack is now found `sat` and reported as `relation-fails`. That's correct: the formulas don't express the attack.

### D3. Verdict `unknown` in the bundle

`relations` in `checks/verdicts.json` takes `pass | fail | unknown | skipped`. The value comes from the argument's `formalization.*` results, in this order:

| Results | `relations` |
|---|---|
| any `error` (`relation-fails`, `relation-error`, `formula-clash`) | `fail` |
| `relation-unchecked` `warning` (tree or syntax check failed) | `skipped` |
| `relation-unknown` | `unknown` |
| otherwise (`info`, `gloss-missing`) | `pass` |

`validity` and `relevance` stay as they are. The bundle schema goes from 1 to 2. In the gallery, `unknown` doesn't get the failing (dotted) style.

## Changes

| File | Change |
|---|---|
| `harness/toolkit/src/lib/z3-service.ts` | `checkSat`: `status: "error"` on Z3 errors (D1) |
| `harness/toolkit/src/lib/validation-types.ts` | add `formalization.relation-error` |
| `harness/toolkit/argdown-plugins/relation-checker-plugin.ts` | `relation-error`; local declarations plus the index from the request (D2) |
| `harness/toolkit/src/reconstruction.ts` | build the declaration index, pass it to the request (D2) |
| `harness/toolkit/src/showcase/schema.ts`, `export.ts` | `unknown` value, table D3, `SCHEMA = 2` |
| tests | relation checker: an attack on a claim formalized in another file (decided via the index; conflicting declaration gives `relation-error`); showcase: the verdict table |
| `method/guidelines/argdown-reconstruction.md` | inline relation targets may omit declarations that another argument file already has |
| `harness/skills/validate-inferences`, `revise-validity-relevance` | add a `relation-error` row: declare the symbol or fix the inline formula |
| RFC 0005 §5.3, RFC 0015 §4.5 | amendment notes pointing here |

**Release.** A minor bump: `relation-error` can fail `formalization validate` where the old warning didn't. Once the fix is in, re-exporting an existing CAA resolves undeclared-symbol warnings like the ones above without editing it. A bundle is immutable, so the result is a new release (`showcase-3`).

## Out of scope

- Checking inline relation-target formulas in the syntax validator. D1 already reports their problems precisely.
- Changing the `validity` or `relevance` verdicts.

## Log

| Date | Change |
|---|---|
| 2026-11-29 | Draft |
| 2026-11-29 | Approved and implemented as specified; fixtures `relations_cross_{home,attack,conflict}.argdown` |
