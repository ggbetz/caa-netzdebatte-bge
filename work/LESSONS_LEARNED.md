---
title: Lessons Learned Documentation
owner: project-manager
---

## Lessons

<!-- One short entry per lesson, newest first. Record only insights that
generalize beyond a single task: mistake patterns, convention gaps,
validator blind spots. Format: date, one-line lesson, one-line
consequence ("therefore, from now on ..."). -->

- 2026-12-04 · German artifacts vs. English lint skeletons — therefore, from now on, treat `synopsis-lint` skeleton warnings as expected and document them; consider accepting German headings in the boilerplate.
- 2026-12-04 · Large-file writes garble under output limits — therefore, from now on, write large maps/annotations in small, verified increments rather than one-shot writes.
- 2026-12-04 · Route multi-owner batches by artifact ownership up front — therefore, from now on, check the ownership map (invariants §1) per item before batching; a mid-batch refusal (mapper on main.argdown) costs a full round trip.
- 2026-12-04 · Unquoted `: ` in `===` front-matter values silently breaks the merged Argdown model — therefore, from now on, quote any front-matter value containing a colon; the symptom is a misleading cascade of `alignment.unknown-label` for labels that exist, with `map-lint` still green.
- 2026-12-04 · Always load the role's `read-*` skill before reading artifacts, even for short targeted files (M8 review-lead skipped it — process note) — therefore, from now on, load first, read second, in every delegation.

## Tooling and method feedback

- 2026-12-04 · reconstructor · costly
  - situation: `formalization-validate` relevance errors name redundant premises as "Untitled 1/2/…" with position numbering and don't explain the redundancy semantics (individually dispensable over all inferences); diagnosing took trial-and-error.
  - workaround: reconstruct the check logic by iterative runs.
  - suggestion: document relevance-check semantics in `validate-inferences` and report the actual statement text.
- 2026-12-04 · reconstructor · nice-to-have
  - situation: `reconstruction-validate ARG` title matching behaves substring-like (e.g. "Rechtebasierte Begruendung" matched 2 files) and output doesn't name the files.
  - workaround: use exact file names instead of titles.
  - suggestion: exact-title matching + file list in output.
- 2026-12-04 · reconstructor · nice-to-have
  - situation: delegates cannot run `git diff` to prove their edits didn't introduce errors during consolidation passes.
  - workaround: verify edit sites by reading; plausible but not provable.
  - suggestion: a read-only diff recipe for validation roles.
- 2026-12-04 · reconstructor, project-manager · nice-to-have
  - situation: `reconstruction-lint`/`reconstruction-validate` accept only one FILE/ARG argument per call despite the `[FILE...|ARG]` signature (a two-argument call errors); a silent front-matter parse failure cost several runs (unquoted `: ` in main.argdown title → 21 misleading `alignment.unknown-label` errors, `map-lint` still green).
  - workaround: one call per file; bisect the title by trying variants.
  - suggestion: honor the multi-file signature; surface `===` front-matter parse failures as an explicit error (file+line) in map-lint/alignment-validate instead of cascading into unknown-label.
- 2026-12-04 · project-manager · nice-to-have
  - situation: delegation instructions named skills outside the delegate's role skill set (`read-argdown` for annotator, `read-annotation` for mapper) — the skill loader refused them.
  - workaround: delegates fell back to `read`/`file-grep` navigation; work succeeded.
  - suggestion: per-role skill availability should match the cross-role navigation needs of the alignment workflow, or the PM's skill lists per role should be role-filtered.
- 2026-12-04 · annotator · costly
  - situation: the annotation schema resolves relation targets only within one annotation file; cross-document support/attack relations in the map cannot be mirrored as span relations.
  - workaround: map-only edges with explanatory comments in the YAML; alignment ignores those asymmetries.
  - suggestion: a cross-file relation reference mechanism (e.g. `file#label` targets) in the annotation schema.

<!-- Feature requests for the boilerplate ... Format:
- date · reporting role · impact (blocking | costly | nice-to-have)
  - situation: what blocked or was cumbersome (recipe/skill, case, error id)
  - workaround: what was done instead, or "none"
  - suggestion: the improvement that would have helped
-->

- 2026-12-04 · review-lead · nice-to-have
  - situation: `map-inspect` shows only edges as Argdown derives them from reconstructions; verifying relations as written in map.argdown required reading the file directly (critic pass hit the same issue).
  - workaround: direct read.
  - suggestion: `just map-inspect --raw` view of the written relations.
- 2026-12-04 · review-lead · nice-to-have
  - situation: `annotation-stats` reports no span-overlap information; near-duplicate spans must be found by reading.
  - workaround: manual reading.
  - suggestion: overlap report in `annotation-stats`.
- 2026-12-04 · review-lead, reconstructor · nice-to-have
  - situation: no recipe lists which "CR an den Mapper"-style comments are resolved vs. open; stale-comment sweep was manual; `reconstruction-validate ARG` output doesn't name the files checked. `file-grep` cannot take a pattern starting with `-` (arg parsing).
  - workaround: manual; leading-dash patterns need a prefix like `[^-]`.
  - suggestion: a stale-comment sweep recipe / per-run file list; accept leading-dash patterns.
- 2026-12-04 · annotator, mapper · costly
  - situation: `read` display garbles files with very long single-line paragraphs (corpus markdown, annotation YAML, long Argdown writes) — text from different lines appears interleaved/duplicated; files themselves are intact (verified via `file-grep`).
  - workaround: verify via `file-grep`; multiple rewrites cost several agents time.
  - suggestion: fix read-side display/truncation of very long lines.
- 2026-12-04 · annotator · nice-to-have
  - situation: `synopsis-lint` checks for English skeleton headings ("Central thesis", "Argumentative outline"), but the spec requires all artifacts in German — 2 permanent warnings.
  - workaround: document the warnings as expected.
  - suggestion: let the lint accept profile/spec-configured heading languages.
