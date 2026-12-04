---
title: "RFC 0003: Anschlussfähigkeit der Karte: Qualifikation des Konnektivitätsziels"
status: accepted
owner: governance-steward
---

# Kontext

Das spec nennt als Ziel „a single, connected argument map" (`work/spec.md`, Goals, Ziffer 2). Dieses Ziel ist nicht maschinell geprüft (`just map-validate` besteht auch bei mehreren Komponenten); es ist ein Qualitätsziel.

Historie:

- RFC 0002 (akzeptiert) hat die These-Ebenen-Claim-Claim-Kanten (Sein-Sollen-Lücke, Aggregationslücke) aus der Karte entfernt.
- Der Review-Lead hat die daraufhin verbleibenden `->`/`><`-Deklarationen an den Nahtstellen Bürgerrecht/Umsetzbarkeit als Relationssetzungen per Dekret (is-ought gap, compatibility) gerügt; der R1-minor-Durchgang hat sie ehrlich entfernt.
- Dadurch fragmentierte die Karte in 5 Zusammenhangskomponenten.
- Der Rekonstrukteur hat daraufhin systematisch alle Wiederverbindungskandidaten geprüft (Claim-Angriffe, Undercuts, neue Einwand-Knoten, Butterwegge→Opielka-Verknüpfungen auf Argumentebene) mit Korpus-Zeilenbelegen (O:17, O:21; B:5–21) und **keinen** gefunden, den die Texte ohne eine über den Text hinausgehende Verstärkung lizenzieren (Details: R2-Bericht des Rekonstrukteurs; Synopsis, offene Fragen).
- Der Ausgrenzungs-Zweig ist bereits als dokumentierte Ausnahme geführt (Review-Lead hat dies aufrechterhalten).

# Antrag

Das spec-Ziel „single, connected argument map" wird **interpretativ qualifiziert** (kein spec-Textwechsel):

> Eine argumentativ verbundene Karte auf der Ebene der argumentativen Kerne der Positionen, mit den Einwandbehandlungs-Teilclustern (Migrations/Selektions, Umsetzbarkeit) und dem Ausgrenzungs-Zweig als dokumentierte, textuell isolierte Komponenten, für die die Primärtexte keine begründete Querverbindung lizenzieren.

Klassifikation: **klärend** (§4 der Invarianten). Ziele, Targets oder Standards ändern sich nicht; das Ziel bleibt im spec wörtlich stehen, das RFC dokumentiert die Auslegung und ihre Evidenz. Begründung: Ehrliches Grounding gemäß *Accuracy of Argument Map* wiegt formale Konnektivität auf; erfundene Relationen würden dieselben Accuracy-Regeln verletzen. Verworfen: Umschreiben gemappter Claims, um Relationen zu erzwingen — das würde These-Formulierungen anfassen, die RFC 0002 wörtlich festgelegt hat.

# Methodische Grundlage

- **Folgt** `method/guidelines/framework_of_reference/Section-IV_D_ACCURACY.md:51`: High accuracy verlangt, dass Kanten „not systematically omitted where the corpus clearly signals a relation, nor introduced where the corpus provides no plausible basis" sind; ebenso `method/guidelines/argdown-mapping.md:206,208` („Retarget or drop the edge: no faithful reading supports the relation"; „Never strengthen a reason beyond the text"). Konnektivität ist in den Guidelines nirgends als Qualitätsziel ausgewiesen (`Section-IV_D_ACCURACY.md:58–59`) — Ehrlichkeit des Groundings schlägt also formale Zusammenhangskomponenten.

# Auswirkungen

- `work/spec.md`: unverändert (siehe Konsistenzprüfung unten); das Qualitätsziel bleibt stehen, mit dem RFC als dokumentierter Auslegung.
- `work/plan.md`: Folgeauftrag an den Rekonstrukteur (optional, nicht blockierend): O:21 Fazit „Mit einem Grundeinkommen wird nicht Milch und Honig fließen. Aber Sicherheit." ist nicht gemappt — Kandidat für ein kleines, thesenstützendes Argument in einer späteren Konsolidierung.
- CUE-Constraints: keine Änderung; Konnektivität bleibt (wie bisher) nicht maschinell geprüft.
- Artefakte: keine Änderung; der Zustand der Karte (5 Komponenten) ist der entschiedene Zustand. Der Ausgrenzungs-Ausnahmestatus und die Einwandbehandlungs-Cluster sind in den bestehenden Dokumentationen (Review-Lead-Entscheidung, R2-Bericht) verzeichnet.

# Konsistenzprüfung des specs

`check-spec-consistency` (R1–R6 gegen die Parameter-Sektionen) durchgeführt:

| Regel | Spec sagt | Befund |
|---|---|---|
| R1 Scope | Map deckt Argumente/Claims der Positionsdokumente ab | konsistent — keine Änderung |
| R2 Scale | Fine-scale Kernclaims, gröbere aggregation erlaubt | konsistent |
| R3 Accuracy | Relationen folgen tatsächlichem (nicht intendiertem) Support/Attack; Abweichungen werden auch in Annotationen revidiert | konsistent — gerade diese Regel verlangt das Entfernen der per-Dekret-Kanten; hier sind keine textuell indizierten Relationen vorhanden, die revidiert werden müssten |
| R4 Scope | Reconstruction nur gemappter Argumente | konsistent (O:21-Kandidat liegt außerhalb, optional) |
| R5 Scale | Kanten an Schlusssatz/Prämissen | konsistent |
| R6 Exactness | Gists passen zur Reconstruction | konsistent |

**Verdict: konsistent.** Das Konnektivitätsziel steht in *Goals and Rationale* (Qualitätsziel), nicht in den Parameter-Sektionen; das RFC ändert keinen Parameter, daher ist kein spec-Textwechsel nötig. Alignment Requirements sind von der Entscheidung nicht berührt: Es werden keine annotierten Relationen fallengelassen oder umgekehrt — es gibt sie an diesen Nahtstellen (nach R1-minor) schlicht nicht.

# Entscheidung

**Akzeptiert** (`approve_breaking_changes: false`; klärende Änderung ohne Principal-Votum gemäß spec). Entschieden am 2026-12-04 durch governance-steward. Die Karte bleibt in ihren dokumentierten Zusammenhangskomponenten; weitere Wiederverbindungsversuche unterbleiben, solange kein neuer Korpus-Beleg eine Relation lizenziiert.
