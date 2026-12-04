---
title: "RFC 0018: Profile plan templates"
status: implemented
owner: principal (template maintainer)
---

# RFC 0018: Profile Plan Templates

## Status

**Implemented (2026-11-29).** The three plan templates were reviewed and approved one by one: exegetic, then systematic, then constructive.

## Problem

1. **One plan for every profile.** `just plan-init` copies `method/templates/plan.md` as is. It reads neither the spec nor the charter. Every project starts in the systematic order, whatever profile the principal chose.
2. **Onboarding doesn't plan.** The `onboard-project` skill doesn't say what goes into the charter's "Follow-ups for the Plan", and close-out doesn't check it. In practice the section holds only the template's one default checkpoint. Yet interviews regularly produce decisions that bear on the plan: a narrowed scope, a deferred section, a source to compile later, a checkpoint before a milestone, a profile that implies a different order.
3. **Two dimensions of a plan are implicit.** Plans mix up:
   - **artifact order:** which artifact is created before which (annotations, map, reconstructions, formalization), and
   - **slicing:** what each pass covers.
     - Depth-first: annotations, then map, then reconstructions on slice A, then the same on slice B.
     - Breadth-first: annotations across all slices, then the map across all, then reconstructions across all.

   The shipped plan runs one pilot slice end-to-end (M2–M3), then extends to the corpus (M5), but it presents neither choice as a choice. The project-manager can't tell what is fixed and what is up to it, and onboarding has no terms in which to record the principal's preference.

## Decision

### D1. Artifact order and slicing are named and separated

- **Artifact order** is fixed by the profile. It changes only by a charter follow-up or an RFC.
- **Slicing** is the project-manager's choice:
  - depth-first by slice, breadth-first by artifact, or a pilot slice followed by breadth-first;
  - decided by criteria stated in the plan template (corpus size and number of texts, how interconnected the arguments are, the need to test the whole sequence early);
  - recorded in the plan with its reason.

  A slicing preference in the charter overrides the criteria.
- **Milestones are worded by coverage, not by slice.** They then read correctly under every slicing strategy, and tasks name the concrete slices.

### D2. One plan template per profile

| Profile | Artifact order |
|---|---|
| exegetic | synopsis → sections → annotations → map → reconstructions → formalization |
| systematic | synopsis → sections → map → annotations → reconstructions → formalization |
| constructive | synopsis → sections → map → reconstructions → formalization → annotations |

Each template turns its order into milestones M2–M5 for the first coverage target. M0, M1 and M6–M8 are shared. Reconstruction tasks begin with a pilot of 1–3 key arguments, then batches.

`method/templates/plan-<profile>.md` for systematic, exegetic and constructive. `plan-init` copies the one named by `profile` in the spec front matter, defaulting to systematic. Each template has an "Order and slicing" section (D1).

### D3. Sections-first annotation in every profile

M1 is the synopsis plus a sections-only annotation file for every corpus file (`partition-into-sections`, titles and summaries from the synopsis outline, boundaries from the text). Marking arguments and claims and wiring relations come later. The stage-two spec check is a standard governance-steward task at M1 in every template, no longer a charter default. It tests scope and scale against the synopsis and clarifies them where needed. The plan builds in no interaction with the principal. A breaking change takes the usual RFC route, which waits for the principal only if the spec sets `approve_breaking_changes: true`.

### D4. Charter follow-ups carry this project's deviations

The charter's "Follow-ups for the Plan" holds only what this interview adds to the profile's template. There are two kinds of entry:
- **milestone changes:** drop, reorder or redefine, each with its basis (a spec clause or the principal's answer);
- **tasks** in `plan.md` format.

The onboarding agent writes the section and close-out checks it. The project-manager applies it at M0, after `plan-init`.

### D5. Validators stay profile-unaware

Order is expressed by which validators each milestone's done-criteria name, plus two conventions:
- sections-only annotation files from M1;
- no `annotation_ids` in the map until the annotation file has spans.

If a check ever needs relaxing, that gets an explicit spec field (like `formalize`), never a switch on the profile name.

## Validator findings

These come from runs on copies of `method/examples/censorship`, 2026-11-29.

| State | Result |
|---|---|
| Map and reconstructions, no annotation files | `annotation lint`: `files.missing-annotation`. Map, reconstruction and alignment checks pass if the map has no `annotation_ids` |
| Same, with `annotation_ids` in the map | additionally `alignment.missing-file` per node |
| Sections-only annotation file per corpus file | annotation lint and alignment pass; `annotation-render` needed for `rendering.missing` |
| No argument files (map only) | `all validate` passes; info `alignment.relations-unchecked` |
| Stub `work/` (no map arguments) | `argumentCount >= 1` fails, so `all-validate` can't be green before the map exists |

The validators read only `formalize` and `screening` from the spec. Annotation files are always required.

### D6. Onboarding precedes all project work

Since sections-only annotation files and the plan (now profile-dependent) appear early, onboarding's guard covers all project work. It refuses once `work/plan.md`, `work/synopsis.md`, annotation files or argument files exist, or once the map no longer holds its `[Stub]:` placeholder.

## Out of scope

- A spec without annotations. That would need a spec field read by `annotation lint`.

## Log

| Date | Change |
|---|---|
| 2026-11-29 | Draft |
| 2026-11-29 | Implemented: templates `method/templates/plan-{exegetic,systematic,constructive}.md` (old `plan.md` removed); `plan init` reads `profile` (`loadSpec`); charter "Follow-ups for the Plan" with format and examples; `onboard-project` Round 3 (plan, slicing), charter step and close-out check; project-manager applies follow-ups and records slicing; annotator may get sections-only tasks; `partition-into-sections` derives sections from the synopsis; `argdown-core.md` and `align-map`: no `annotation_ids` before annotation items exist; overview §4 |
