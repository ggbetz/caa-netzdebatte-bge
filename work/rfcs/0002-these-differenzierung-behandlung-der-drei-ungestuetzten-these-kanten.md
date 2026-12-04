---
title: "RFC 0002: These-Differenzierung: Behandlung der drei ungestuetzten These-Kanten"
status: accepted
owner: governance-steward
---

# Context

Nach dem Reconciliation-Schritt (M4, `work/reconstructions/map.argdown`, Kommentar „M4-Ausstand“) sind die Rekonstruktionen grün, aber drei These-Kanten in der Map sind nicht groundbar, weil der Rekonstrukteur die zugehörigen Entailment-Deklarationen verweigert hat: Die Relationen halten für die Claims *so wie sie formuliert sind* nicht.

1. `[BGE als soziales Buergerrecht] +> [Opielka-These]` — der Bürgerrecht-Claim ist deskriptiv („ist ein Grundrecht“, `corpus/position_opielka.md:17`), der These-Claim normativ („sollte … sichern“). Die Is-Ought-Lücke plus die Differenz „existenzsicherndes Einkommen“ vs. „unmittelbare Teilhabe am gesellschaftlichen Reichtum“ macht eine Entailment-Deklaration unmöglich.
2. `[Butterwegge-These] -> [Opielka-These]` — die Butterwegge-These ist eine viergliedrige Mängel-Liste (Zerstörung, Ungerechtigkeit, Nicht-Finanzierbarkeit, zu Unrecht erfolgte Entkopplung; RFC 0001 D6), die Opielka-These eine normative Forderung. Not-both-true ist nicht gesichert: Opielka selbst räumt Unvollkommenheit ein und empfiehlt das BGE dennoch (`corpus/position_opielka.md:21`: „Mit einem Grundeinkommen wird nicht Milch und Honig fließen. Aber Sicherheit.“).
3. `[BGE zerstoert die Wohlfahrtsstaatsarchitektur] +> [Butterwegge-These]` — ein einzelner Konjunkt kann die viergliedrige Konjunktion der Butterwegge-These nicht implizieren.

Betroffen: `work/reconstructions/map.argdown` (Mapper), die Rekonstruktionsdateien `rechtebasierte-begruendung.argdown` und `konstruktionsbruch.argdown` sowie das ausstehende Brücken-Argument `<Butterwegges Gesamturteil>` (Rekonstrukteur), und die Annotations-Relationen in `work/annotations/position_opielka.yml` bzw. `position_butterwegge.yml`, die die Map spiegeln müssen (Alignment: gespiegelte Relationen).

Konsistenz mit RFC 0001: D1/D6 (Hauptthesen als aggregierende Zusammenfassungs-Claims) bleiben unangetastet; dieser RFC entscheidet nur, *wie* die Kanten zu den Thesen groundbar werden.

# Proposal

**Vier Hauptthesen-Claims bleiben wortlautgetreu erhalten (Option b für alle drei Kanten), die Kanten werden ersetzt bzw. gestrichen.** Die Variante „These-Claims umformulieren/splitten“ (Option a) wurde geprüft und verworfen (s. u.). Konkret:

## Kante 1: Brücken-Argument statt direkter Kante

Die direkte Kante `[BGE als soziales Buergerrecht] +> [Opielka-These]` wird gestrichen und durch ein *konstruiertes Brücken-Argument* `<Grundrechte sichern>` (Arbeitstitel; Mapper benennt final) ersetzt:

- Prämissen: (1) `[BGE als soziales Buergerrecht]` (gleiche Aussage, gleicher Claim-Knoten), (2) implizite normative Brückenprämissen im Stil des praktischen Syllogismus.
- Texturanker für die Brückenprämissen: `corpus/position_opielka.md:21` — „wir brauchen soziale Grundrechte für alle Menschen, die dauerhaft in Deutschland leben. Das Grundrecht auf ein Einkommen gehört dazu“ (normativ, lizenziert explizit die Prämisse „Grundrechte auf Einkommen sind zu sichern“); ergänzend `:17` („… wird … allen Bürgern als Grundrecht garantiert“).
- Konklusion: `[Opielka-These]` (gleiche Aussage).

In der Map: `[BGE als soziales Buergerrecht] <+ <Grundrechte sichern>` und `[Opielka-These] <+ <Grundrechte sichern>`; die direkte Claim-Claim-Kante entfällt. Damit bleibt die Struktur von RFC 0001 D1 (Bürgerrecht stützt die Hauptthese) inhaltlich erhalten, wird aber groundbar.

*Verworfene Variante:* Split von `[Opielka-These]` in einen deskriptiven Kern + eine normative Forderung. Ein deskriptiver Teilhabe-Kern („ein allgemeines, gleiches Grundeinkommen macht den Reichtum allen zugänglich“ — als Aussage bereits Prämisse (5) von `<Alternativen-Argument>`) würde von `[BGE als soziales Buergerrecht]` ebenfalls *nicht* impliziert („ist ein Grundrecht“ ↛ „macht Reichtum zugänglich“); der Split erzeugte einen schwebenden Knoten, ohne eine der drei Kanten zu grounden. Die Umformulierung der Opielka-These in eine deskriptive These wurde ebenfalls verworfen: Sie wäre die Konklusion des `<Alternativen-Argument>` (praktischer Syllogismus, RFC 0001 D2) nicht mehr und würde die Leitfrage-Fassung (Z. 7, „Ist es ratsam …“) verfehlen.

## Kante 2: Streichung, keine Umleitung

Die direkte Kante `[Butterwegge-These] -> [Opielka-These]` wird gestrichen. Die Opposition der beiden Positionen wird auf Argument-Ebene getragen, wo sie tatsächlich kontradiktorisch greift — z. B. greift `<Beduerftigkeitspruefung bleibt>` bereits `[BGE als soziales Buergerrecht]` an (in `beduerftigkeitspruefung-bleibt.argdown` deklariert). Eine Umleitung über ein Abwägungs-Argument („die Nachteile überwiegen, also nicht einführen“) wurde verworfen: Butterwegges Text schließt eine solche comparative Konklusion nicht (`corpus/position_butterwegge.md:5–21` — er diagnostiziert Zerstörung, Ungerechtigkeit und Utopie-Dimension, fordert aber keine explizite Nicht-Einführung); sie würde eine Prämisse über den Text hinaus stärken. Die beiden Hauptthesen stehen als unverbundene Wurzel-Claims; der Zusammenhang der Map bleibt über die vorhandenen Angriffs-Kanten zwischen den Argumenten der Positionen gewahrt.

## Kante 3: Route über `<Butterwegges Gesamturteil>`

Die direkte Kante `[BGE zerstoert die Wohlfahrtsstaatsarchitektur] +> [Butterwegge-These]` wird gestrichen; der Architektur-Claim wird *Prämisse* des bereits geplanten Brücken-Arguments `<Butterwegges Gesamturteil>` (RFC 0001 D6): `[BGE zerstoert die Wohlfahrtsstaatsarchitektur] <+ <Butterwegges Gesamturteil>`. Der Gist des Gesamturteils führt den Zerstörungs-Konjunkt bereits als erste Prämisse; das Brücken-Argument aggregiert ihn mit `[BGE waere ungerecht]`, `[BGE nicht zugleich finanzierbar und gerecht]` und `[Soziale Ausgrenzung bleibt]` zur Konjunktion `[Butterwegge-These]`. Grounding läuft über „gleiche Aussage“ (der Claim tritt als Prämisse in der Rekonstruktionsdatei des Gesamturteils auf).

*Verworfene Variante:* Umformulierung von `[Butterwegge-These]` zu einer schwächeren These, die der einzelne Konjunkt trägt. Das würde RFC 0001 D6 (Aggregat-Claim B.1–B.3, Wortlaut der Einzelpassagen Z. 9/13/15/21) brechen, obwohl ein groundbarer Aggregations-Pfad (`<Butterwegges Gesamturteil>`) längst vorgesehen ist.

## Einstufung

Nicht brechend (clarifying auf Inhaltsebene): Es ändern sich keine Ziele, Targets oder Standards des `work/spec.md`; es handelt sich um eine interpretative Entscheidung über die Struktur der Map und ihrer gespiegelten Annotationen, wie sie die Documentation-Anforderung in ein RFC verlangt. Die vier These-Claims, ihre Wortlaute und die Zentralitätseinstufungen aus RFC 0001 bleiben unverändert.

# Method basis

- **Follows** `method/guidelines/argdown-mapping.md:200-208` (`[MAP-EDGES-GROUNDABLE]`): Fix-Tabelle verlangt für die Is-Ought-Lücke ein Brücken-Argument mit textlich attribuierbarer verbindender Prämisse und verbietet, einen Grund über den Text hinaus zu stärken; `method/background/critical_thinking/kapitel02.md:492-508` (praktischer Syllogismus als gültige Brücke von deskriptiven zu normativen Konklusionen) und `Section-IV_D_ACCURACY.md:77` (Brückenprämissen müssen plausibel attribuierbar sein — hier durch Opielka Z. 21 lizenziert).
- **Follows** `method/guidelines/argdown-reconstruction.md:156,178` (`[RECON-GROUNDING-RELATIONS]`): `[S] -> [T]` nur, wenn not-both-true gesichert ist; ein Grund, der nur gegen T zählt, ist kein Angriff. Zur Abgrenzung Widerlegung vs. Abwägung: `method/background/critical_thinking/kapitel01.md:338-349` (der Text selbst trennt „vom Tisch“-Widerlegung von der Einräumung eines Mangels bei gleichzeitiger Empfehlung) und `kapitel02.md:519-527` (Abwägung erfordert eine explizite comparative Konklusion).
- **Follows** `method/background/critical_thinking/kapitel03.md:673-709` (Begründungsverbund): Konjunktive Zusammenfassungs-Thesen werden durch ein drittes Aggregations-Argument rekonstruiert, das die Teil-Konklusionen als Prämissen nimmt — genau die Route über `<Butterwegges Gesamturteil>`; `method/guidelines/argdown-mapping.md:173-183` (`[MAP-RELATIONS-VIA-CLAIMS]`): Teil-Konklusions-Claims speisen das Aggregat, jede Kante braucht ihr eigenes Grounding; keine Teil-Implikations-Kanten.

# Implications

## pro Rolle

- **Mapper** (`work/reconstructions/map.argdown`):
  1. Kante `[Opielka-These] <+ [BGE als soziales Buergerrecht]` entfernen (M4-Ausstand-Kommentar auflösen).
  2. Neues Argument `<Grundrechte sichern>` (Gist: „Weil ein Grundeinkommen jedem Mitglied ein Recht auf ein existenzsicherndes Einkommen gewaehrt und Grundrechte auf Einkommen zu sichern sind, sollte die Gesellschaft allen Mitgliedern unmittelbare Teilhabe am gesellschaftlichen Reichtum sichern.“) einhängen: `[BGE als soziales Buergerrecht] <+ <Grundrechte sichern>`; `[Opielka-These] <+ <Grundrechte sichern>`. Konstruiertes Argument — kein `annotation_ids`-Block (kein Span im Text; der Annotator annotiert keine erfundenen Spans).
  3. Kante `[Butterwegge-These] -> [Opielka-These]` entfernen (M4-Ausstand-Kommentar streichen); Map-Kommentar vermerkt, dass die Positions-Opposition auf Argument-Ebene getragen wird.
  4. Kante `[Butterwegge-These] <+ [BGE zerstoert die Wohlfahrtsstaatsarchitektur]` entfernen; stattdessen `[BGE zerstoert die Wohlfahrtsstaatsarchitektur] <+ <Butterwegges Gesamturteil>` als Prämissen-Kante ergänzen (M4-Ausstand-Kommentar auflösen).
- **Rekonstrukteur** (`work/reconstructions/arguments/`):
  1. Neue Datei `grundrechte-sichern.argdown`: Rekonstruktion des Brücken-Arguments mit `[BGE als soziales Buergerrecht]` als gleichlautender Prämisse, impliziten Brückenprämissen (Anker `corpus/position_opielka.md:21`, ggf. `:17`), Konklusion `[Opielka-These]` (gleiche Aussage wie in der Map).
  2. `<Butterwegges Gesamturteil>` rekonstruieren (ausstehend): `[BGE zerstoert die Wohlfahrtsstaatsarchitektur]` als gleiche Aussage-Prämisse neben `[BGE waere ungerecht]`, `[BGE nicht zugleich finanzierbar und gerecht]`, `[Soziale Ausgrenzung bleibt]`; die in der Map vermerkte Prüfung, ob `[Soziale Ausgrenzung bleibt]` zur Aggregation gehört (RFC 0001 D4), bleibt Aufgabe der Rekonstruktion; die Konklusion ist der Aggregat-Claim `[Butterwegge-These]` (Wortlaut identisch).
  3. In `rechtebasierte-begruendung.argdown` und `konstruktionsbruch.argdown`: keine Entailment-Deklarationen zu den These-Claims anfügen (die Relationen halten nicht; das Grounding läuft über die Brücken).
- **Annotator** (`work/annotations/`):
  1. `position_opielka.yml`: `C-bge-soziales-buergerrecht.supports: [C-opielka-these]` entfernen (Kante 1); Kommentar ergänzen, dass die Unterstützung künftig über `<Grundrechte sichern>` läuft (grenzüberschreitende Argument-Kante nicht annotierbar, wie bei den bestehenden Text-übergreifenden Kanten gehandhabt). `A-alternativen-argument.supports: [C-opielka-these]` bleibt.
  2. `position_butterwegge.yml`: `C-bge-zerstoert-architektur.supports: [C-butterwegge-these]` entfernen (Kante 3); `A-konstruktionsbruch.supports: [C-bge-zerstoert-architektur]` bleibt. Kommentare zu den ausstehenden Umziehungen (A-giesskannengerechtigkeit/A-finanzierungsdilemma auf die Schluss-Claims, sobald deren Spans existieren) unverändert weiterführen.
  3. Für Kante 2 existiert keine annotierte Gegenstück (grenzüberschreitende Angriffe sind im Annotationsschema nicht ausdrückbar) — keine Änderung.
  4. Der Annotator darf weiterhin keine Spans für `<Grundrechte sichern>` oder `<Butterwegges Gesamturteil>` erfinden; deren annotation_ids bleiben ausstehend, bis ein Span-Anker im Text festgelegt wird (falls vorhanden; sonst konstruierte Argumente ohne Span).

## Spec, Plan, Constraints

- `work/spec.md`: keine Änderung. Die Textbezogenheit („traceable to passages in primary texts“) bleibt gewahrt: Die Brückenprämissen beider Gesamturteile sind über ihre Prämisen-Claims bzw. Opielka Z. 21 ankerbar. Keine Änderung an Scope/Scale/Exactness/Accuracy — damit ist der check-spec-consistency-Befund: keine Inkonsistenz der Parameter-Abschnitte mit den Alignment Requirements (R1: konstruierte Argumente dürfen über die Annotationen hinausgehen; R3: Text-abweichende Map-Relationen werden in den Annotationen mit geändert — hier umgesetzt durch die Annotator-Punkte oben; R4: Kanten zu noch nicht rekonstruierten Argumenten (`<Butterwegges Gesamturteil>`) warten; R5/R6: keine Feinheits-Konflikte).
- `work/plan.md`: Umsetzungsaufträge (Mapper/Rekonstrukteur/Annotator, wie oben) vom project-manager eintragen.
- CUE-Constraints: keine Änderung.

## Validator-Relevanz

- Nach Umsetzung löst `just alignment-validate` die drei `M4-Ausstand`-Einträge auf: Kante 1 wird über „gleiche Aussage“ (Prämisse von `<Grundrechte sichern>`) gegründet, sobald die Brücken-Rekonstruktion existiert; bis dahin gilt sie als unchecked (`relations-unchecked`, erwartet).
- Kante 2 entfällt endgültig; sie erscheint nicht mehr als Ausstand.
- Kante 3 wartet bis zur Rekonstruktion von `<Butterwegges Gesamturteil>` und ist dann über „gleiche Aussage“ gegründet.
- `just annotation-validate` benötigt die Annotator-Änderungen (2x `supports` entfernen), sonst schlägt die Relationen-Spiegelung fehl, sobald die Map aktualisiert ist. Empfohlene Reihenfolge: Map + Rekonstruktion des Brücken-Arguments (Mapper/Rekonstrukteur), dann Annotationen (Annotator), dann `just all-validate`.

# Decision

**Accepted** (2026-12-04, governance-steward). Nicht brechend, daher ohne Principal-Votum gemäß Spec (`approve_breaking_changes: false`) akzeptiert. Die vier These-Claims bleiben wortlautgetreu (RFC 0001 D1/D6); die drei Kanten werden wie im Proposal behandelt. Die Umsetzung ist Aufgabe von Mapper, Rekonstrukteur und Annotator; der project-manager trägt die Aufträge in `work/plan.md` ein.