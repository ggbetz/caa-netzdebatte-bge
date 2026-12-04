/**
 * Sections (groups) of the map as the mapper wrote it, not as the
 * reconstructions leave them (argunauts-starter#16).
 *
 * Argdown's ModelPlugin moves an argument into whichever heading is current
 * where its premise-conclusion structure is read. `@include` pastes files in
 * as text, so with the reconstructions included after map.argdown every
 * reconstructed argument lands in the map's last section.
 *
 * Fix, as in debatelab/argunauts-atlas@8e9b92a: parse the entrypoint a second
 * time without its `@include(arguments/….argdown)` lines (`mapOnlyModel`) and,
 * in the `map-sections` step after `build-model`, give every argument and
 * statement the section it has there, or none. The section objects are
 * reused, so their ids, nesting and data ({isGroup}, {isClosed}) carry over.
 * Nodes and edges still come from the full model. Argdown's own regroup is not
 * used: it gives nested sections colliding ids and drops heading data.
 *
 * Plugin position: AFTER `build-model`, BEFORE `build-map`. No-op unless the
 * request carries `mapOnly` (the map-only model).
 */
import { readFileSync } from "node:fs";
import { argdown, IncludePlugin } from "@argdown/node";

/** An @include of a reconstruction: a line `@include(arguments/….argdown)`. */
const RECONSTRUCTION_INCLUDE = /^[ \t]*@include\((?:\.\/)?arguments\/[^)]*\)[ \t]*$/gm;

/** Whether the Argdown text includes reconstructions, i.e. is an entrypoint like main.argdown. */
export function includesReconstructions(text: string): boolean {
  return new RegExp(RECONSTRUCTION_INCLUDE.source, "m").test(text);
}

// `load-map-only`: like `load-file`, but drops the reconstruction includes before resolving the others.
argdown.addPlugin({
  name: "LoadMapOnlyPlugin",
  run(request: any) {
    request.input = readFileSync(request.inputPath, "utf8").replace(RECONSTRUCTION_INCLUDE, "");
  },
} as any, "load-map-only");
argdown.addPlugin(new IncludePlugin(), "load-map-only");

/** The model of `file` without its reconstructions. Not memoized: files change between calls in tests. */
export function mapOnlyModel(file: string): Promise<any> {
  return argdown.runAsync({ inputPath: file, process: ["load-map-only", "parse-input", "build-model"], logLevel: "error" } as any);
}

// `map-sections`: every argument and statement gets the section it has in the map-only model, or none.
argdown.addPlugin({
  name: "MapSectionsPlugin",
  run(request: any, response: any) {
    const m = request.mapOnly;
    if (!m) return;
    response.sections = m.sections ?? [];
    for (const a of Object.values<any>(response.arguments ?? {})) a.section = m.arguments?.[a.title]?.section ?? null;
    for (const s of Object.values<any>(response.statements ?? {})) s.section = m.statements?.[s.title]?.section ?? null;
  },
} as any, "map-sections");
