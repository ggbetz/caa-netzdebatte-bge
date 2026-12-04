---
title: "RFC 0001: Zentrale Claims und Interpretationsentscheidungen des Pilot-Slices"
status: accepted
owner: governance-steward
---

# Context

`work/spec.md` (Documentation) verlangt, dass die anfängliche Identifikation der zentralen Claims und die Wahl zwischen plausiblen Lesarten eines zentralen Arguments in einem RFC dokumentiert werden. Der Pilot-Slice (M2-Skizze, `work/reconstructions/map.argdown`: 9 Argumente, 1 Zusammenhangskomponente) hat beide Entscheidungen bereits getroffen; dieser RFC hält sie schriftlich fest. Betroffen sind die beiden Positionsdokumente `corpus/position_opielka.md` und `corpus/position_butterwegge.md`.

# Proposal

Keine Änderung an Zielen, Targets oder Standards — rein dokumentierend (clarifying/record-keeping, nicht brechend). Festgehalten wird:

## 1. Zentrale Claims (4, wie in Map und Synopsis übereinstimmend)

| Claim | Quelle | Korpus-Beleg |
|---|---|---|
| `[Opielka-These]` — allgemeines, gleiches Grundeinkommen sichert allen Mitgliedern unmittelbare Teilhabe am gesellschaftlichen Reichtum | Opielka Hauptthese (zusammenfassend) | `corpus/position_opielka.md:7` (Leitfrage), `:5` und `:21` (Fazit) |
| `[BGE als soziales Buergerrecht]` — Grundeinkommen als Grundrecht auf existenzsicherndes Einkommen, unabhängig von Leistung und Herkunft | Opielka Kernthese (A.3) | `corpus/position_opielka.md:17` |
| `[BGE zerstoert die Wohlfahrtsstaatsarchitektur]` — BGE zerstört die auf Sozialversicherungen gegründete Architektur | Butterwegge Kernthese (B.1) | `corpus/position_butterwegge.md:9` |
| `[Butterwegge-These]` — zusammenfassend: Zerstörung, Ungerechtigkeit, Nicht-Finanzierbarkeit, zu Unrecht Entkoppelt | Butterwegge Hauptthese (B.1–B.3) | `corpus/position_butterwegge.md:5`, `:9`, `:13`, `:15`, `:17`, `:21` |

Map und Synopsis (`work/synopsis.md`, Abschnitte A und B sowie Label-Vokabular) benennen dieselben vier Claims; **keine Inkonsistenz festgestellt**.

## 2. Interpretationsentscheidungen, die die Map bereits verkörpert

**D1 — Opielkas Hauptthese als zusammenfassender Claim.** `[Opielka-These]` bündelt Leitfrage (Z. 7), Kernthese (Z. 17) und Fazit (Z. 21); `[BGE als soziales Buergerrecht]` bleibt als eigener Kern-Claim erhalten und stützt die Hauptthese. *Verworfen:* nur `[BGE als soziales Buergerrecht]` als alleiniger zentraler Claim — der Text rahmt die Bürgerrechts-These in eine gesamtgesellschaftliche Teilhabe-Frage (Z. 7) und ein Fazit (Z. 21), die der engere Claim nicht abdeckt.

**D2 — Opielkas A.2 als pragmatisches Alternativen-Argument.** `<Alternativen-Argument>` liest Z. 11 (Strukturinnovation vs. Fortschreibung der Workfare-Agenda) als pragmatisches Argument (BGE als einzige realistische Alternative). *Alternative:* normatives Hauptargument. *Grund:* Z. 11 stellt die Alternative als politisch/ethisch gebotene Gestaltungsfrage, nicht als Selbstzweck-Norm. In der Map als Hypothese markiert (Synopsis, offene Frage 2); bleibt revisable bis zur Rekonstruktion.

**D3 — Selektionsproblematik als Widerlegung, nicht als Konzession.** `<Selektionsproblematik ist unspezifisch>` liest Opielkas Antwort auf den Migrations-Einwand (Z. 21: „das gilt für jede gute Sozialpolitik") als Entkräftung. *Alternative:* Konzession (Z. 21 räumt mit „Vermutlich dürfte …" schärfere Zuwandererprüfung ein). *Grund:* Wohlwollens-Prinzip — Opielkas Schluss („Schritt um Schritt weltweit erkämpft", Rechte-Beleg) ist nur als Widerlegung stark lesbar. In der Map als Hypothese markiert (Synopsis, offene Frage 3).

**D4 — Butterwegges Arbeitsthese (B.3) stützt die Architektur-These (provisorisch).** `<Arbeit als Status- und Sinnquelle>` ist in der Map als Unterstützung von `[BGE zerstoert die Wohlfahrtsstaatsarchitektur]` eingehängt; der Map-Kommentar hält offen, dass sie eher den Entkopplungs-Einwand stützt (Z. 21 enthält beides: Kopplungsthese und soziologisches Argument). Synopsis, offene Frage 4 (deskriptiv vs. normativ) bleibt offen. Bei der Rekonstruktion zu prüfen; ggf. Split des gebündelten Arguments.

**D5 — Opielkas Umsetzbarkeit als Entkräftung.** `<Umsetzbarkeit>` (Z. 21: „nicht einfach, aber lösbar") wirkt in der Map gegen `<Beduerftigkeitspruefung bleibt>`; Valenz/Ziel in der Rekonstruktion zu prüfen (Map-Hypothese).

**D6 — `[Butterwegge-These]` als aggregierter Zusammenfassungs-Claim (B.1–B.3).** Analog D1; Beleg Z. 5 (Vorspann fasst Ungerechtigkeit und Utopie zusammen) und die Einzelpassagen Z. 9–21.

# Method basis

- **Follows** `method/background/critical_thinking/kapitel01.md:261-287`: zentrale Thesen als interpretierbare Hypothese wählen (Kriterien: Wortlaut-Passung, erstes Gründe-Lesen, inferentielle Kohärenz; „Hen-Ei-Problem"); was in die Kartenmitte rückt, bestimmt der systematische interest bzw. die Frage des Textes. D1/D6 folgen dem Kohärenz-Kriterium, D2/D3/D4 folgen dem Prinzip des Wohlwollens (`kapitel01.md:1190-1203`) und den Strategien für konkurrierende Lesarten (`kapitel01.md:638-701`).

# Implications

- `work/spec.md`: keine Änderung; die Documentation-Anforderung ist damit erfüllt.
- `work/plan.md`: Rekonstruktionsaufgaben für die offenen Punkte D2–D5 (Valenz/Ziel prüfen; ggf. Argument-Split bei D4) als Rekonstrukteur-Aufträge vermerken.
- CUE-Constraints: keine.
- Artefakte: Map und Synopsis bleiben unverändert (Mapper/Synoptiker besitzen sie); die Hypothesen-Markierungen in der Map decken sich mit diesem RFC.

# Decision

**Accepted** (2026-12-04, governance-steward). Dokumentiert die im Pilot-Slice bereits vollzogenen Entscheidungen; nicht brechend, daher ohne Principal-Votum gemäß Spec akzeptiert. D2–D5 bleiben bis zur Rekonstruktion revisable; Änderungen daran wären über Folge-RFCs zu dokumentieren, sofern sie zentrale Argumente betreffen.
