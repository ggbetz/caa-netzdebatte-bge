---
title: "RFC 0000: Project Charter"
status: living
owner: governance-steward
---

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

- Chosen profile: systematic (2026-12-04)
- Corpus at onboarding time: 11 files in `corpus/` (~10,400 words), bpb
  *Netzdebatte "Zukunft der Arbeit"* (2015–2016): 2 position documents
  (`position_opielka.md`, pro basic income; `position_butterwegge.md`,
  contra basic income) and 9 background documents (editorial, glossary,
  BGE model overview, opinion and feature pieces, press review). Corpus
  language: German.
- Principal's framing answers (verbatim): "Please help me to set up this
  caa project. The corpus is in German, and I want all the analysis
  artifacts to be in German, too. The profile is systeamtic; the corpus
  contains background material and positions. Survey the entire corpus,
  but the reconstruction proper should strictly focus on the position
  documents. Background material in the corpus may be used to make
  references in the position's argumentation explicit, or to clarify
  content in the position's argumentation."

## Section Decisions

One row per parameter section of the spec.

| Section | Decision | Principal's answer (verbatim) | Rationale |
|---|---|---|---|
| goals | deviation | "Keep + Deutsch/Positions-Fokus (Empfohlen)"; revised after first approval round: "the map and argumentative annotations, too, should focus on the position documents!" | Baseline plus two additions: all analysis artifacts (synopsis, annotations, map, reconstructions, RFCs) in German; corpus split into positions vs. background, the whole argumentative analysis (annotations, map, reconstructions) focuses the position documents |
| rationality-standard | profile default | "Keep (Empfohlen)" | Deductive validity in classical logic; no redundant premises |
| documentation | profile default | "Keep (Empfohlen)" | Major decisions in RFCs, minor ones optional |
| scope | deviation | "Keep + Positions-Only (Empfohlen)"; revision: "the map and argumentative annotations, too, should focus on the position documents!" (confirmed: "Ja, so landen"); R1 adjudication: "Ausnahmespans für verwendete Passagen" | Annotations (spans) and map cover the position documents; background documents are covered by sections only, with exception spans for precisely those background passages that are mapped to make references explicit or clarify content; reconstructions strictly on `position_opielka.md` and `position_butterwegge.md` |
| scale | profile default | "Keep (Empfohlen)" | Extended-passage annotations, fine-scale map for key claims, fine-scale reconstruction for select key arguments |
| exactness | profile default | "Keep (Empfohlen)" | High precision throughout, less precise for non-key reconstructions |
| accuracy | profile default | "Keep (Empfohlen)" | Plausibility-first: systematic over exegetic accuracy |

Round 1 setup answers (verbatim): Sources — "Nein, keine";
`approve_breaking_changes` — "Nein (Standard)" (false);
`screening.enabled` — "Ja (Standard)" (true).

Consistency check (`check-spec-consistency`): rules R1–R6 all consistent
with the compiled sections; no conflicts adjudicated, no wording changes
needed.

## Compiled Sources

None. (No sources to compile; principal answered "Nein, keine".)

## Follow-ups for the Plan

Round 3 answers (verbatim): Plan — "Keep + Markierungen (Empfohlen)";
Slicing — "Pilot-Slice zuerst".

- Milestone change: Redefine M4 and M5 so that only arguments of the
  position documents (`position_opielka.md`, `position_butterwegge.md`)
  are reconstructed (M4) and formalized (M5) — spec `## Scope
  Requirements` (*Scope of Logical Reconstructions*); Section Decisions:
  goals, scope.
- Milestone change: M2 (argument map) and M3 (annotations) cover the
  position documents only; background documents receive sections (M1)
  and argument/claim spans only for those background passages that the
  map uses (exception spans, Section Decision: scope) — spec
  `## Scope Requirements` (*Scope of Annotations*, *Scope of Argument
  Map*).
- `- [ ] Write all analysis artifacts (synopsis, annotations, map,
  reconstructions, RFCs) in German (agent: annotator, mapper,
  reconstructor, governance-steward; milestone: M1) — Section Decision:
  goals.` (Applies to each role's artifacts from M1 onward.)
- Slicing: pilot slice first — Round 3 answer ("Pilot-Slice zuerst"); the
  natural pilot slice is the two position documents, per spec
  `## Scope Requirements`.
