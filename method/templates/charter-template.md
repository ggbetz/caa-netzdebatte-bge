---
title: "RFC 0000: Project Charter"
status: living
owner: governance-steward
---

<!-- Template for work/rfcs/0000-project-charter.md. Instantiated by the
onboarding agent (onboard-project skill) when the principal tailors the
boilerplate spec; an absent charter means the shipped systematic defaults
are in effect. Records how the project specification was set: which
profile, which deviations (the principal's answers, verbatim), which
sources were compiled, and which conflicts the principal adjudicated.
Every spec parameter's provenance is traceable from here. After
onboarding, the governance-steward owns this file; revisions of onboarding
decisions go through RFCs and are recorded here. -->

# RFC 0000: Project Charter

This charter records the onboarding decisions behind `work/spec.md`. The
spec itself is authoritative for what the rules *are*; this charter records
*where they came from* and *what was considered*.

The principal's interview answers are recorded here **verbatim** — the
charter is the audit trail of onboarding; there is no other record of the
interview. The onboarding agent's close-out check requires a Section
Decision row per parameter section and a Compiled Sources entry per
source; a decision without a recorded answer fails it.

## Profile

- Chosen profile: <systematic | exegetic | constructive> (<YYYY-MM-DD>)
- Corpus at onboarding time: <files in corpus/, one line on genre/size>

## Section Decisions

One row per parameter section of the spec.

| Section | Decision | Principal's answer (verbatim) | Rationale |
|---|---|---|---|
| goals | profile default \| deviation \| compiled from <source-id> | keep \| "<their words>" | <one line> |
| rationality-standard | ... | ... | ... |
| documentation | ... | ... | ... |
| scope | ... | ... | ... |
| scale | ... | ... | ... |
| exactness | ... | ... | ... |
| accuracy | ... | ... | ... |

## Compiled Sources

One subsection per source processed with `compile-method-source`. Foreign-
format originals (non-Argdown examples, book sections) are referenced here,
and only here — never from agent-facing spec text.

### S1: <method/background/... , section/lines>

- Type: textbook-section | positive-example | negative-example
- Rules adopted (rule → spec placement, anchor):
  1. <one-line rule> → `spec.md ## <section>` — anchor: "<short quote>" (<locator>)
- Conflicts adjudicated: <profile default or prior rule> vs. <this source> → principal ruled <...> ("<their words>")
- Rejected/deferred extractions: <...>

## Follow-ups for the Plan

<!-- What this interview changes in the plan template of the chosen profile
(`method/templates/plan-<profile>.md`, created by `plan-init`). The
project-manager applies these entries at M0 and checks them off in
`work/plan.md`, not here. Leave the section empty (write "None.") if the
profile's template stands as is. Two kinds of entries, each with its basis
(a Section Decision row, a Compiled Sources entry, or a spec clause):

- Milestone changes: drop, reorder, redefine or add a milestone.
  Example (systematic template): "Drop M4 and M5 (reconstructions,
  formalization) — spec goals: no logical reconstructions (Section
  Decision: goals)."
- Tasks, in plan.md format:
  `- [ ] <verb phrase> (agent: <role>; milestone: M<n>) — <basis>`
  Example: "- [ ] Compile S2 once the synopsis exists (agent:
  governance-steward; milestone: M1) — Compiled Sources S2, deferred."

A slicing preference of the principal goes in as one more entry:
"Slicing: <one slice at a time | whole corpus step by step | pilot slice
first> — <basis>". -->

None.
