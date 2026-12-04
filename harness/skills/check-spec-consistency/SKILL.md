---
name: check-spec-consistency
description: Check that the parameter sections of work/spec.md (scope, scale, exactness, accuracy) are compatible with its Alignment Requirements, which are immutable, and propose wording that resolves each conflict. Use before onboarding closes, and for every spec change that touches scope, scale, exactness or accuracy.
---

# Check Spec Consistency

The *Alignment Requirements* of `work/spec.md` belong to the framework: they
are immutable and not negotiable. Onboarding and RFCs change the parameter
sections, never them. A parameter section that asks for something alignment
rules out sets the artifacts against each other: the annotator, mapper and
reconstructor cannot all follow the spec, and their work keeps failing
alignment. Catch such conflicts in the spec, before content work depends on it.

## What alignment fixes

From *Alignment Requirements*:

1. **Labels.** A claim or argument has one label, used in annotations, map and
   reconstructions alike.
2. **Cross-references.** Every annotated argument and claim is linked to a map
   node, and that node links back to it.
3. **Mirrored relations.** Every annotated support or attack between two spans
   recurs in the map, as an edge of the same kind and direction between their
   nodes.
4. **Grounding.** Every map edge between reconstructed arguments, or between a
   reconstructed argument and a claim, follows from the logical relations
   declared in the reconstructions.
5. **Gists.** A map gist fits its argument's premise-conclusion structure.

## Rules for the parameter sections

### Annotations and map

**R1 Scope.** Arguments and claims are annotated only where the map reaches
(2). The parts of the texts beyond the map's scope can still be covered, with
sections (title and summary) and no argument or claim spans in them.

| Spec says | Verdict |
|---|---|
| Annotate arguments in all texts; map only the last section | Inconsistent: the arguments outside the last section have no node to link to |
| Cover all texts with sections; annotate arguments and claims, and map, only in the last section | Consistent |
| Annotate and map everything; reconstruct only the last section | Consistent |
| Annotate all texts; omit auxiliary material from the map | Consistent only if auxiliary material is covered by sections alone; say so |

The map may go beyond the annotations with nodes that are not taken from the
texts (constructed arguments). A node taken from the texts needs its
annotated spans.

**R2 Scale.** Annotated relations follow the map's granularity (3). Where the
map gathers several spans into one node, relations among those spans are not
annotated: they would need an edge from the node to itself. A spec that asks
for fine-grained annotated relations needs a map at least as fine in the same
places.

**R3 Accuracy.** The map may add relations that are not annotated, but it does
not drop or reverse an annotated one (3). A spec that lets the map depart from
the dialectic structure indicated in the text must say how annotations follow:
a textually indicated relation that the analysis rejects is revised or removed
in the annotations too, and the decision is documented.

| Spec says | Verdict |
|---|---|
| Mapped relations may deviate from the dialectic structure indicated in the text | Inconsistent as it stands: say that the annotated relation is revised with the map |
| Departures from the indicated structure are revised in the annotations as well and documented | Consistent |

### Map and reconstructions

**R4 Scope.** Reconstructions are of arguments in the map. The map may reach
beyond them: an edge with an argument not yet reconstructed waits. Once an
argument is reconstructed, its edges to claims must be grounded (4), even
where those claims lie outside the reconstructed part; its edges to
unreconstructed arguments wait until those are reconstructed.

**R5 Scale.** Map edges attach to an argument's final conclusion or premises
(4). Where a fine-grained reconstruction shows that an intermediate conclusion
bears on another argument, the argument is split and the map gets finer
there. A spec cannot require a coarse map in the same places where it
requires fine reconstructions whose inner steps carry dialectical relations.

**R6 Exactness.** A gist fits its reconstruction (5). A spec may permit coarse
gists only for arguments that are not reconstructed, or reconstructed
coarsely.

## Procedure

1. Read *Alignment Requirements*, then *Goals and Rationale*, *Scope
   Requirements*, *Scale Requirements*, *Exactness Requirements (Precision)*
   and *Accuracy Requirements*.
2. For each rule R1–R6, write down in one line what the spec commits each
   artifact to, and decide: consistent, inconsistent or ambiguous. Ambiguous
   wording counts: agents will read it either way.
3. For each inconsistent or ambiguous rule, draft wording that keeps the
   intent of the section and fits alignment. Usual fixes: argument and claim
   spans only within the map's scope, sections beyond it (R1); relation
   departures carried into the annotations (R3). Never edit *Alignment
   Requirements* or any other framework part.
4. Settle the change:
   - **Onboarding:** show the conflict and your wording to the principal and
     let them choose before you land it.
   - **Governance-steward:** a change that only resolves a conflict without
     changing the targets is clarifying; one that narrows or widens scope,
     scale, exactness or accuracy is breaking (`method/guidelines/invariants.md`
     §4).
5. Report a table with one row per rule: rule, what the spec says, verdict,
   proposed wording.
