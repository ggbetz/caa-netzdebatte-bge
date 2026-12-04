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

*Label:* complete

*Legend:* nascent (initialization) → growing (building toward first viable prototype) → mature (iterating with fallback) → complete (stable)

# Order and Slicing

**Order** (fixed): synopsis → sections → map → annotations → reconstructions → formalization. The map leads: annotations mark the mapped arguments and claims and follow its relations. Change the order only by RFC.

**Slicing** (your choice, unless the charter sets it): run this order on one slice at a time, or each step on the whole corpus before the next, or one pilot slice first and then the whole corpus. Prefer slices for a long corpus of loosely connected texts, the whole corpus for a short or tightly interlocked one.

*Slicing:* Pilot slice first — the two position documents (`position_opielka.md`, `position_butterwegge.md`), per charter Round 3 ("Pilot-Slice zuerst") and spec Scope Requirements; background documents sections-only, exception spans where mapped (none needed).

# Project Milestones

Each milestone covers a part of the corpus (a slice or the whole corpus); name it in the milestone line. A milestone counts as reached only when the named validators show no errors for that part (definition of done — attach validator output when marking complete). Validators check all of `work/`; errors outside the milestone's part don't block it.

**Adapting milestones.** Revise milestones freely — reword, split, merge, add, re-sequence, redefine what counts as reaching one. They're your tool for tracking progress toward the spec. Three limits: never edit `work/spec.md` (if it needs to change, propose an RFC via the governance-steward — `invariants.md §4`); keep the artifact order above; and keep milestones honest — reaching one must mean real progress on actual spec requirements, so that finishing them all means the spec is met. Milestones measure coverage, not freeze points: reaching the reconstruction or formalization milestones may reopen the synopsis, annotations or map, and such revision tasks belong in the plan like any other.

**Restructuring milestones.** An accepted major revision opens one: `R<n> <what changes>`, with the current `just all-stats` and the numbers you expect to drop. While it is open, validate checks may be red; lint stays green. It closes when `just all-validate` is green again and the review-lead confirms the finding is resolved; a consolidation pass follows.

- [x] **M0** Project initialized (corpus normalization checked, working files in place, slicing chosen) — `just corpus-lint` green (0 errors, 0 warnings); charter exists (work/rfcs/0000-project-charter.md), follow-ups applied to this plan
- [x] **M1** Corpus surveyed and sectioned: coarse synopsis (work/synopsis.md, German, positions-focused), sections-only annotation files for all 11 corpus files (48 sections) — synopsis/annotation lint+validate green; 2 synopsis-lint warnings are the documented English-skeleton-headings deviation
- [x] **M2** Argument map of the pilot slice (the two position documents) — map-lint/validate green
- [x] **M3** Annotations of the pilot slice, aligned with the map; background documents remain sections-only — annotation/alignment validators green; 3 cross-file map edges not mirrorable at annotation level (schema limit, documented)
- [x] **M4** Reconstructions of all 13 main arguments of the pilot slice, no formalization yet — reconstruction lint/validate green
- [x] **M5** Formalization of select key arguments (spec `formalize: selected`): Finanzierungsdilemma, Rechtebasierte Begruendung; rest deliberately not, per selection rationale — formalization lint/validate green
- [x] **M6** Baseline CAA coverage for entire corpus (positions covered argumentatively; background sections-only) — all-validate green; consolidation pass done (8 review minors + comment bulk fixed)
- [x] **M7** Consolidated CAA with baseline quality — all-validate green; review-lead answered all 32 `all-evaluate` judgment questions (31/32 affirmative at review time, the one minor fixed); consolidation done (M6 pass + M7 near-duplicate merge); flaw gate met (no Accumulation/Near-duplicates/Comment bulk after the closing batch)
- [x] **M8** CAA fully meeting the RRS in spec.md — against the full rationality standard — review-lead confirmed: all inferences deductively valid (formalized Z3-proven; unformalized tree-checked and informally confirmed), no redundant premises (historic gesamturteil idle premise removed), 19 implicit premises all marked/plausible/attributable, dialectical functions correct per RFC 0001–0003, 32/32 judgment questions affirmative, flaw gate met; all-validate green (0 errors, 2 documented synopsis warnings)

- [x] **R1** Restructuring: map reconciled with the reconstructions (D4 split, all edges grounded; is-ought/compatibility declarations dropped) — closed: all-validate green, review-lead confirmed; minors fixed
- [x] **R2** Restructuring: map connectivity after honest-grounding drops — outcome: no textually licensed reconnection exists; RFC 0003 accepted (connectivity goal qualified: connected cores + documented isolated components); review-lead confirmed closed

---

# Current Sprint

<!-- Active work: 2-4 tasks you're working on right now -->

(none — all milestones M0–M8 closed; project complete)

# Backlog

<!-- Longer-term ideas and milestone-related work -->

- If new corpus evidence licenses a relation into the documented isolated components (Umsetzbarkeit cluster, Ausgrenzungs branch, Selektions subcluster), reopen the map per RFC 0003; otherwise no further reconnection attempts.
- Optional (only on principal request): map the retired O:21-Fazit candidate ("Milch und Honig … Aber Sicherheit") as a constructed bridge argument — retired in M6, see decisions log.

---

**Decisions log** (one line each):
- Slicing: pilot slice = two position documents, background sections-only (charter Round 3); spec scope = positions only for annotations/map/reconstructions; auxiliary material (e.g. Butterwegge B:7 Nutznießer) omittable per spec.
- Synopsis lint: 2 warnings expected (English skeleton headings vs. German artifacts) — accepted deviation, documented.
- Central claims and interpretation choices D1–D6 recorded in RFC 0001 (accepted); D2–D5 resolved during reconstruction (D2 pragmatic Alternativen-Argument, D3 Selektionsproblematik = Widerlegung, D4 split of Butterwegge B.3, D5 Umsetzbarkeit = Entkräftung).
- D2 governance check: D2 read at scheme level (pragmatic Alternativen-Argument); gloss "einzige realistische Alternative" is a summary, not verbatim premise wording; M6-weakened premise (1) instantiates D2; no RFC amendment.
- RFC 0002 (accepted): thesis claims kept verbatim; thesis-level claim-claim edges dropped/replaced by bridge arguments (`<Grundrechte sichern>`, `<Butterwegges Gesamturteil>`); `[Soziale Ausgrenzung bleibt]` is not a thesis conjunct.
- RFC 0003 (accepted): connectivity goal qualified — honest grounding outweighs formal connectivity; Einwandbehandlung subclusters and Ausgrenzungs branch are documented isolated components; further reconnection attempts on hold unless new corpus evidence licenses a relation.
- M6 consolidation: O:21 Fazit candidate RETIRED (evaluative coda already represented by [Opielka-These]); "Buerrecht" spelling unified; comment bulk cleaned.
- M5 formalization: Finanzierungsdilemma relevance revision (justice sub-chain redundant, excised — represented by <Gießkannengerechtigkeits-Einwand>); Rechtebasierte Begruendung implicit premise (2) restated at the level of the Regelung; no RFC needed.
- M7 merge: near-duplicate pair resolved — [Allgemein-bedingungsloses BGE nicht verwirklichbar] survives (annotation/map-aligned; systematic lift licensed by Beduerftigkeitspruefung premise (5)); [Abstufungsvariante …] retitled/removed; paraphrase +> dropped; serial edge grounds as same-statement.
- M8 closing: map.argdown comment numbering residues fixed; main.argdown title set (quoted — unquoted `: ` breaks front-matter parse silently, see work/LESSONS_LEARNED.md).
