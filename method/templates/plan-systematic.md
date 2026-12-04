---
title: Dynamic Project Plan
owner: project-manager
profile: systematic
---

# How To Use This Plan

This plan defines current and near-term work. It grows iteratively — start with a few tasks, add more as work unfolds.

**Status markers**: `[ ]` planned, `[~]` delegated / in progress, `[x]` completed

**Task format**: One task per line, short verb phrase. Optional tags in parentheses:
- `agent:` project-manager | research-assistant | annotator | mapper | reconstructor | governance-steward | review-lead
- `milestone:` M0–M8, M<n>, R<n>

**As you work**: Mark progress, adapt dynamically, delete obsolete tasks (keep `[x]` tasks in place until their milestone is reached), reopen completed ones when later work warrants it, add new tasks or milestones, make generic tasks concrete with specific targets (file names, section IDs, page ranges).

# Current Project Phase

*Label:* nascent

*Legend:* nascent (initialization) → growing (building toward first viable prototype) → mature (iterating with fallback) → complete (stable)

# Order and Slicing

**Order** (fixed): synopsis → sections → map → annotations → reconstructions → formalization. The map leads: annotations mark the mapped arguments and claims and follow its relations. Change the order only by RFC.

**Slicing** (your choice, unless the charter sets it): run this order on one slice at a time, or each step on the whole corpus before the next, or one pilot slice first and then the whole corpus. Prefer slices for a long corpus of loosely connected texts, the whole corpus for a short or tightly interlocked one.

*Slicing:* <choice> — <reason>

# Project Milestones

Each milestone covers a part of the corpus (a slice or the whole corpus); name it in the milestone line. A milestone counts as reached only when the named validators show no errors for that part (definition of done — attach validator output when marking complete). Validators check all of `work/`; errors outside the milestone's part don't block it.

**Adapting milestones.** Revise milestones freely — reword, split, merge, add, re-sequence, redefine what counts as reaching one. They're your tool for tracking progress toward the spec. Three limits: never edit `work/spec.md` (if it needs to change, propose an RFC via the governance-steward — `invariants.md §4`); keep the artifact order above; and keep milestones honest — reaching one must mean real progress on actual spec requirements, so that finishing them all means the spec is met. Milestones measure coverage, not freeze points: reaching the reconstruction or formalization milestones may reopen the synopsis, annotations or map, and such revision tasks belong in the plan like any other.

**Restructuring milestones.** An accepted major revision opens one: `R<n> <what changes>`, with the current `just all-stats` and the numbers you expect to drop. While it is open, validate checks may be red; lint stays green. It closes when `just all-validate` is green again and the review-lead confirms the finding is resolved; a consolidation pass follows.

- [ ] **M0** Project initialized (corpus normalization checked, working files in place, slicing chosen) — `just corpus-lint` green; charter checked with `just file-glob work/rfcs '0000-project-charter.md'` (note the result here); if it exists, its "Follow-ups for the Plan" are applied to this plan (milestone changes made, tasks added)
- [ ] **M1** Corpus surveyed and sectioned: coarse synopsis, and a sections-only annotation file for every corpus file, titled from the synopsis — `just synopsis-lint`, `just annotation-lint`, `just annotation-validate` green
- [ ] **M2** Argument map of the first coverage target: key claims and central arguments, no `annotation_ids` yet — `just map-lint`, `just map-validate` green
- [ ] **M3** Annotations of the first coverage target, aligned with the map: mapped arguments and claims marked as spans, relations wired as in the map, `annotation_ids` added to the map — M2 validators plus `just annotation-lint`, `just annotation-validate`, `just alignment-validate` green
- [ ] **M4** Reconstructions of the main arguments in the first coverage target, no formalization yet — M3 validators plus `just reconstruction-lint`, `just reconstruction-validate` green
- [ ] **M5** Formalization of key arguments (spec `formalize`, scale and exactness requirements) — `just formalization-lint`, `just formalization-validate` green
- [ ] **M6** Baseline CAA coverage for entire corpus — `just all-validate` green
- [ ] **M7** Consolidated CAA with baseline quality — `just all-validate` green; the review-lead's report answers every judgment question of `just all-evaluate` with evidence, at baseline quality (a passing `all-evaluate` covers the checks only); consolidation pass done, and the review finds no Accumulation, Near-duplicates or Comment bulk flaw
- [ ] **M8** CAA fully meeting the RRS in spec.md — as M7, against the full RRS

---

# Current Sprint

<!-- Active work: 2-4 tasks you're working on right now -->

- [ ] Run corpus normalization check (`just corpus-lint`, check only; if changes needed, stop and ask the principal to run `just corpus-fix`) (agent: project-manager; milestone: M0)
- [ ] Choose a slicing strategy and record it under "Order and Slicing" (agent: project-manager; milestone: M0)
- [ ] Create working stub for work/synopsis.md (agent: annotator; milestone: M0)

# Next Up

<!-- Queued for near future: 5-10 tasks for the upcoming cycles -->

- [ ] Survey primary corpus and record main themes (agent: research-assistant; milestone: M1)
- [ ] Draft coarse argumentative synopsis of whole corpus in work/synopsis.md (agent: annotator; milestone: M1)
- [ ] Partition every corpus file into sections only, titles and summaries from the synopsis outline (`partition-into-sections`) (agent: annotator; milestone: M1)
- [ ] Stage-two spec check: test `scope` and `scale` against the synopsis — can they be met, and are they concrete enough to choose the coverage targets? Clarify where needed, checking each change with `check-spec-consistency`; a breaking change goes the RFC route (agent: governance-steward; milestone: M1)
- [ ] Name the first coverage target (slice or whole corpus) in this plan (agent: project-manager; milestone: M2)
- [ ] Build the argument map of the first coverage target from the synopsis and the sections in work/reconstructions/map.argdown, replacing the stub placeholder; no `annotation_ids` until the annotations have spans (agent: mapper; milestone: M2)

# Backlog

<!-- Longer-term ideas and milestone-related work -->

- [ ] Mark the mapped arguments and claims as spans in the first coverage target and wire relations as in the map (agent: annotator; milestone: M3)
- [ ] Add `annotation_ids` to the map and align labels and references between annotations and map (agent: mapper; milestone: M3)
- [ ] Record the identification of the central claims, and any choice among plausible interpretations of a central argument, in an RFC (agent: governance-steward; milestone: M3)
- [ ] Draw only edges a reconstruction can back up: check the edges into the central claims and revise the map where needed (`argdown-mapping.md [MAP-EDGES-GROUNDABLE]`) (agent: mapper; milestone: M4)
- [ ] Pilot: reconstruct 1–3 key arguments of the first coverage target in work/reconstructions/arguments/, prioritizing inferential correctness and plausibility over textual fidelity; no formalization yet (agent: reconstructor; milestone: M4)
- [ ] Reconstruct the remaining main arguments of the first coverage target in batches of a few, carrying over what the pilot showed (agent: reconstructor; milestone: M4)
- [ ] Formalize select key arguments consistently, as appropriate for their systematic complexity (agent: reconstructor; milestone: M5)
- [ ] Define the next coverage targets beyond the first (agent: project-manager; milestone: M6)
- [ ] Extend map, annotations and reconstructions to the whole corpus, in the artifact order and the recorded slicing (agent: mapper, annotator, reconstructor; milestone: M6)
- [ ] Consolidation pass before closing M6: critic phase d via review-lead, then `consolidate-artifacts` per role on its own artifacts; clean up plan and lessons (agent: annotator, mapper, reconstructor, project-manager; milestone: M6)
- [ ] Refine CAA to be broadly consistent with work/spec.md (agent: reconstructor; milestone: M7)
- [ ] Consolidation pass before closing M7, and again after each R-milestone closes (as for M6) (agent: annotator, mapper, reconstructor, project-manager; milestone: M7)

---

**Example of making tasks concrete**: 
- Generic: "Name the first coverage target"
- Concrete: "First coverage target: ch. 2 §2.3–2.5 (pilot slice), recorded in this plan"
