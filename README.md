<div align="center">

<img src="docs/assets/logo.png" alt="Argunauts logo" width="120"/>

# Argunauts: Die Debatte um das bedingungslose Grundeinkommen — Systematic CAA

[![ci](https://github.com/ggbetz/caa-netzdebatte-bge/actions/workflows/ci.yml/badge.svg)](https://github.com/ggbetz/caa-netzdebatte-bge/actions/workflows/ci.yml)
[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![Open in GitHub Codespaces](https://img.shields.io/badge/open%20in-Codespaces-24292f?logo=github)](https://codespaces.new/ggbetz/caa-netzdebatte-bge)
[![Built with argunauts-starter](https://img.shields.io/badge/built%20with-argunauts--starter-6f42c1)](https://github.com/debatelab/argunauts-starter)
[![View in argunauts-atlas](https://img.shields.io/badge/view_in-argunauts--atlas-3e8eaf)](https://debatelab.github.io/argunauts-atlas/caa/ggbetz-caa-netzdebatte-bge-showcase-1/)

</div>

## About this repository

A systematic comprehensive argumentation analysis of the **debate on the unconditional basic income** (*bedingungsloses Grundeinkommen*, BGE), drawn from the bpb dossier [*Netzdebatte "Zukunft der Arbeit"*](https://www.bpb.de/themen/medien-journalismus/netzdebatte/217516/zukunft-der-arbeit/) (2015–2016). The analysis focuses on the two position papers, one for and one against the BGE; the dossier's background texts serve only to make the positions' references explicit and to clarify their content. Corpus and all analysis artifacts are in German. Built with the [argunauts-starter template](https://github.com/debatelab/argunauts-starter).

**Sources.** Eleven texts in [`corpus/`](corpus/), taken verbatim from bpb.de, each with author, date, source URL and licence:

*Positions* (the object of the analysis):

- [`position_opielka.md`](corpus/position_opielka.md): Michael Opielka, "Was für ein Grundeinkommen spricht" (pro, 21.12.2015).
- [`position_butterwegge.md`](corpus/position_butterwegge.md): Christoph Butterwegge, "Das bedingungslose Grundeinkommen zerstört den Wohlfahrtsstaat" (contra, 21.12.2015).

*Background* (the dossier's "Hintergrund" section):

- [`background_editorial.md`](corpus/background_editorial.md): Netzdebatte Redaktion, "Editorial: Zukunft der Arbeit" (21.12.2015).
- [`background_fischer-drei-modelle.md`](corpus/background_fischer-drei-modelle.md): Ute Fischer, "Das Bedingungslose Grundeinkommen – Drei Modelle" (17.03.2016).
- [`background_morozov-silicon-valley.md`](corpus/background_morozov-silicon-valley.md): Evgeny Morozov, "Das Silicon Valley fordert ein Grundeinkommen – gut so!" (07.04.2016; first published in *Süddeutsche Zeitung*, 08.03.2016).
- [`background_presseschau.md`](corpus/background_presseschau.md): Netzdebatte Redaktion, "Presseschau: Das Bedingungslose Grundeinkommen" (04.02.2016).
- [`background_arbeit-per-click.md`](corpus/background_arbeit-per-click.md): Netzdebatte Redaktion, "Arbeit per Click: das Potenzial der Crowd nutzen" (interview with Jan Marco Leimeister, 19.01.2016).
- [`background_muench-umbrueche.md`](corpus/background_muench-umbrueche.md): Merlin Münch, "Umbrüche: Arbeit war gestern, oder?" (02.02.2016).
- [`background_nie-wieder-normal.md`](corpus/background_nie-wieder-normal.md): "Nie wieder 'normal' arbeiten!" (20.01.2016).
- [`background_post-arbeitsgesellschaft.md`](corpus/background_post-arbeitsgesellschaft.md): "Leben in der Post-Arbeitsgesellschaft" (25.01.2016).
- [`background_glossar.md`](corpus/background_glossar.md): "Glossar: Zukunft der Arbeit" (21.12.2015).

**What's in the debate.** Opielka argues for a guaranteed basic income as a social civil right: in a globalized welfare capitalism, social policy needs a human-rights foundation rather than ever tighter coupling of benefits to paid work; a basic income society is a rich society that makes its wealth accessible to all, and the right to an income belongs among the social rights the courts and most citizens already accept. Butterwegge argues that the BGE would destroy the welfare state: it breaks with the contribution-based social insurance architecture, follows the "watering-can principle" by paying equal sums to unequal people, faces a financing dilemma (either unaffordable and unjust towards the needy, or means-tested and so neither universal nor unconditional), and cannot overcome the social exclusion that comes with unemployment in a work-centred society. The background texts supply the dossier's context: three BGE models (Straubhaar/Althaus, the Linke's emancipatory model, Werner), Silicon Valley's interest in the BGE, crowd work, automation and demographic change.

**Setup.** The *systematic* profile in [`work/spec.md`](work/spec.md), tailored in onboarding; decisions and the principal's answers are recorded in the [project charter](work/rfcs/0000-project-charter.md). Changes from the profile defaults:

```diff
+The primary corpus is in German, and all analysis artifacts of this project (synopsis, annotations, argument map, logical reconstructions, RFCs) shall be written in German.
+
+The corpus contains two position documents (Opielka: pro basic income; Butterwegge: contra basic income) and nine background documents. The argumentative analysis (annotations, argument map, logical reconstructions) strictly focuses on the arguments of the position documents; background documents are used only to make references in the positions' argumentation explicit or to clarify its content.
```

Scope follows this focus instead of covering the whole corpus:

- *Annotations*: the position documents get argument and claim spans; background documents get sections only, except for precisely those passages whose claims or arguments are used in the map.
- *The map* covers the arguments and claims of the position documents; background material enters only where it makes the positions' references explicit or clarifies their content.
- *Reconstructions* are restricted to arguments of the two position documents; background arguments are not reconstructed.

Goals, rationality standard (deductive validity in classical logic), documentation, scale, exactness and accuracy (plausibility first) are the profile defaults. Formalization coverage is `selected`; breaking spec changes need no approval during the run; the run starts with a pilot slice of the two position documents.

**Results.** Complete run: `just all-validate` passes (0 errors, 2 warnings: the synopsis keeps the template's English skeleton headings, as documented), all milestones in [`work/plan.md`](work/plan.md) are closed, and the review-lead assessed the spec as met. The analysis is organized around four central claims ([RFC 0001](work/rfcs/0001-zentrale-claims-und-interpretationsentscheidungen-des-pilot-slices.md)): Opielka's thesis that a general, equal basic income should secure everyone a direct share in society's wealth, backed by his claim that a basic income is a social civil right and by an argument from the lack of alternatives (the only realistic alternative, continuing the workfare agenda, is unacceptable); and Butterwegge's verdict that the BGE destroys the welfare state's architecture, is unjust and cannot be both financeable and just, backed by the break with contribution-based social insurance, the "watering-can" objection, the financing dilemma, and the claim that means testing would return through the tax office. Where the texts state a thesis only as a summary, constructed bridge arguments (*Grundrechte sichern*, *Butterwegges Gesamturteil*) connect it to its reasons ([RFC 0002](work/rfcs/0002-these-differenzierung-behandlung-der-drei-ungestuetzten-these-kanten.md)). The [argument map](work/reconstructions/main.argdown) has 13 arguments and 13 claims with 20 support relations and 1 attack, in 5 connected components. All [13 arguments are reconstructed](work/reconstructions/arguments/); 2 (the financing dilemma and the rights-based argument) are formalized and checked with Z3. The 21 annotated spans all lie in the two position papers; the background texts are sectioned only, as the spec requires. After onboarding, the run took three unattended sessions (63 agent sessions, about 120 minutes) with GLM-5.3-Flash (low reasoning effort, medium for the review-lead); logs are in [`runs/`](runs/).

Known weaknesses, measured against the spec:

- **The map is fragmented, and the two positions do not meet.** The spec calls for "a single, connected argument map", and the debate is pro versus contra. Yet the map has 5 components and no relation between Opielka's and Butterwegge's arguments. Its only attack is internal to Opielka (his rebuttal of the migration objection he raises himself). His implementability claim, his migration cluster and Butterwegge's social-exclusion argument stand apart, and Opielka's closing point ("nicht Milch und Honig … Aber Sicherheit") is not mapped.
  - *Why:* This was a documented trade-off. The plausibility-first standard would have allowed constructed links, but the spec also requires mapped relations to reflect actual support and attack. [RFC 0002](work/rfcs/0002-these-differenzierung-behandlung-der-drei-ungestuetzten-these-kanten.md) drops the edge between the two theses, because Butterwegge draws no comparative conclusion. A systematic search found no cross-position link the texts license, and [RFC 0003](work/rfcs/0003-anschlussf-higkeit-der-karte-qualifikation-des-konnektivit-tsziels.md) qualifies the connectivity goal rather than forcing one.
  - *Reading:* The missing contact may be a finding about the debate: Opielka argues from rights and the lack of alternatives, Butterwegge from the welfare state's architecture, distributive justice and financing, so the two argue past each other.
- **Narrow choice of key arguments.** The spec requires careful formalization of the key arguments (`formalize: selected`). Only 2 of 13 are formalized, the financing dilemma and the rights-based argument. Opielka's argument from the lack of alternatives also backs a central claim but is not formalized. Its validity, like that of the other unformalized arguments, rests on informal review.

[![Argument map of the debate on the unconditional basic income](docs/assets/argument-map.png)](docs/assets/argument-map.png)

*Argument map rendered from [`work/reconstructions/main.argdown`](work/reconstructions/main.argdown), the map with the reconstructions folded in. Dark nodes are arguments, white nodes claims; green arrows are supports, red arrows attacks.*

**Licence note.** The corpus texts are taken from bpb.de and are not covered by this repository's AGPL-3.0 licence. Eight of them are published by the bpb under [CC BY-SA 3.0 DE](https://creativecommons.org/licenses/by-sa/3.0/de/); the editorial, the glossary and Morozov's article carry no licence notice on their pages and remain under their original copyright. Showcase bundles attached to this repository's GitHub releases (the analysis in `work/` and the run logs in `runs/`) are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), except for the corpus text they reproduce, which remains under its original terms.

---

A team of AI agents that analyses the argumentation in your texts. You put source texts in `corpus/`; the agents produce, in `work/`:

1. **Annotations**: the texts divided into sections, arguments and claims, with the supports and attacks between them.
2. **An argument map** in [Argdown](https://argdown.org): which arguments there are and how they support or attack each other.
3. **Reconstructions**: each argument as premises and conclusion, formalized and checked for validity with Z3.

All three are cross-linked with each other and with the text. The method is *comprehensive argumentation analysis* (CAA). The [system overview](docs/overview.md) shows the parts in figures. Finished analyses are on the [Argunauts Atlas](https://debatelab.github.io/argunauts-atlas/).


## Quickstart

> [!TIP]
> **Setting up with an AI coding agent?** Point it to [docs/setup.md](https://raw.githubusercontent.com/debatelab/argunauts-starter/main/docs/setup.md).

### 1. Create your repository

*Use this template → Create a new repository* on GitHub, or:

```sh
gh repo create <name> --template debatelab/argunauts-starter --private --clone
cd <name>
```

### 2. Add your API key

```sh
cp .env.example .env
```

Write your key into `OPENROUTER_API_KEY` in `.env` ([OpenRouter](https://openrouter.ai), the default provider). Never commit `.env`.

Another provider: declare it in `models.yaml`, or in `models.local.yaml` (gitignored) to leave the committed file unchanged, and put its key in `.env` ([environment.md](docs/environment.md#models)).

### 3. Open the environment

Choose one. All three install the same tools ([environment.md](docs/environment.md)).

| Environment | You need | Open |
|---|---|---|
| GitHub Codespaces | a GitHub account | *Code → Codespaces → Create codespace*; do step 2 in its terminal |
| Devcontainer | Docker, VS Code | *Reopen in Container* |
| Devbox | [Devbox](https://www.jetify.com/devbox) | nothing extra |

Then, in a terminal at the repository root:

```sh
devbox shell
just env-doctor
```

The first `devbox shell` installs everything and takes a few minutes. `env-doctor` must report no errors; if it says `node_modules missing`, run `just env-setup` and check again.

`devbox shell` reads `.env` only when it starts. After changing `.env`, leave the shell (`exit`) and start it again.

### 4. Add your texts

1. Delete the sample texts: `rm corpus/varnholt-*.md`. Every `*.md` file in `corpus/` is analysed.
2. Add one Markdown file per document, `corpus/<name>.md`: the exact source text, one paragraph per line, a blank line between paragraphs, `#` headings for title and sections.
3. Normalize and check:

   ```sh
   just corpus-fix
   just corpus-lint
   just corpus-stats
   ```

Don't change the corpus after the analysis has started: annotations point into it.

### 5. Optional: tailor the spec

The shipped spec runs the *systematic* profile. To change it, see [Tailoring the spec](#tailoring-the-spec). Check with `just spec-validate`.

### 6. Run the analysis

In the devbox shell:

```sh
opencode run --agent project-manager "Run the comprehensive argumentation analysis of the corpus without asking the user."
```

A session can end before the analysis is complete. Run the same command again: the project-manager picks up from `work/plan.md`.

To keep going until the analysis is complete (at most 20 sessions in a [ralph loop](https://ghuntley.com/loop/)):

```sh
for i in $(seq 20); do
  opencode run --agent project-manager "Run the comprehensive argumentation analysis of the corpus without asking the user."
  just all-validate && ! grep -qE '^- \[[ ~]\] \*\*[MR][0-9]' work/plan.md && break
done
opencode service stop
```

The loop stops when `all-validate` passes and `work/plan.md` has no open milestone. `opencode service stop` ends opencode's background service.

### 7. Check the results

```sh
just all-validate
just all-stats
```

The analysis is complete when `all-validate` passes and `work/plan.md` has no open milestone (`- [ ]` or `- [~]`).

| Path | Contents |
|---|---|
| `work/plan.md` | Plan and milestones |
| `work/annotations/` | Annotated texts |
| `work/reconstructions/map.argdown` | Argument map |
| `work/reconstructions/arguments/` | Reconstructions and formalizations |
| `work/LESSONS_LEARNED.md` | Problems the agents ran into |

## The agents

| Agent | Does |
|---|---|
| project-manager | Plans the run and delegates; never edits artifacts |
| annotator | Synopsis and annotations |
| mapper | Argument map |
| reconstructor | Reconstructions and formalizations |
| review-lead | Runs the checks and reviews quality |
| governance-steward | Spec, project constraints, RFCs |
| research-assistant | Looks things up in the method, docs and on the web |
| onboarding | Tailors the spec with you (optional) |

Each agent may read and write only its own files and run only its own [recipes](docs/recipes.md). The rules all agents follow are in [invariants.md](method/guidelines/invariants.md).

## Tailoring the spec

`work/spec.md` describes the analysis to produce: scope, depth, rationality standard. It ships complete (the *systematic* profile), so you can skip this step. To change it, switch to the **onboarding** agent in opencode (Shift+Tab) before the analysis starts. It interviews you, writes the spec and records your answers in `work/rfcs/0000-project-charter.md`. Later changes go through the governance-steward as RFCs.

By default the governance-steward records breaking spec changes as RFCs in `work/rfcs/` and goes on without asking you. To approve them before they apply, set `approve_breaking_changes: true` in the front matter of `work/spec.md`; an unattended run then waits for you at each one.

## Repository

| Path | Contents |
|---|---|
| `corpus/` | Your source texts |
| `work/` | The analysis: spec, plan, annotations, reconstructions |
| `models.yaml` | LLM providers and models ([environment.md](docs/environment.md#models)) |
| `method/` | Guidelines, schemas, templates and a worked example ([index](method/index.md)) |
| `harness/` | The machinery: agent definitions (`agents/`) and skills (`skills/`), independent of the agent framework; the checks behind the recipes (`toolkit/`, [README](harness/toolkit/README.md)); the generator of the opencode config (`adapters/`, [adapters.md](docs/adapters.md)) |
| `justfile` | The [recipes](docs/recipes.md) |
| `docs/` | [System overview](docs/overview.md), environment, recipes, adapters, [contributing](docs/contributing.md), design RFCs |

## License

[GNU Affero General Public License v3.0](LICENSE)
