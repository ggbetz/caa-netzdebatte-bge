import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { argdown } from "@argdown/node";
import { describe, expect, it } from "vitest";
import { loadArgdown } from "../src/core/project.ts";

/** Node title → its group path ("A > A1"), "-" outside all groups. */
function groups(map: any): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (ns: any[], g?: string): void => ns.forEach((n) =>
    n.children ? walk(n.children, g ? `${g} > ${n.labelTitle}` : n.labelTitle) : (out[n.title] = g ?? "-"));
  walk(map.nodes);
  return out;
}

/** A project with nested sections in map.argdown and the reconstructions included after it. */
function fixture(): string {
  const dir = mkdtempSync(join(tmpdir(), "caa-sections-"));
  mkdirSync(join(dir, "arguments"));
  writeFileSync(join(dir, "map.argdown"),
    "# A\n\n<a1>: x.\n  +> [c]: c.\n\n## A1\n\n<a2>: y.\n  -> [c]\n\n# B\n\n<b1>: z.\n  +> [d]: d.\n");
  writeFileSync(join(dir, "arguments/a2.argdown"), "<a2>\n\n(1) q\n----\n(2) [r]: r.\n  -> [c]\n");
  writeFileSync(join(dir, "arguments/a1.argdown"), "<a1>\n\n(1) p\n----\n(2) [c]\n");
  writeFileSync(join(dir, "main.argdown"), "@include(map.argdown)\n@include(arguments/a2.argdown)\n@include(arguments/a1.argdown)\n");
  return join(dir, "main.argdown");
}

const EXPECTED = { a1: "A", c: "A", a2: "A > A1", b1: "B", d: "B", r: "-" };

describe("map sections (#16)", () => {
  it("the fixture reproduces the bug in plain Argdown", async () => {
    const r: any = await argdown.runAsync({ inputPath: fixture(), process: ["load-file", "parse-input", "build-model", "build-map"], logLevel: "error" } as any);
    expect(groups(r.map).a1).toBe("B");
  });

  it("reconstructed arguments keep the section map.argdown gives them; nested sections stay apart", async () => {
    expect(groups((await loadArgdown(fixture(), ["build-map"])).map)).toEqual(EXPECTED);
  });

  it("main.argdown groups like map.argdown alone, apart from nodes only in reconstructions", async () => {
    const main = fixture();
    const alone = groups((await loadArgdown(join(main, "..", "map.argdown"), ["build-map"])).map);
    expect(alone).toEqual(Object.fromEntries(Object.entries(EXPECTED).filter(([t]) => t !== "r")));
  });

  it("the model's sections are the map's, with nodes only in reconstructions outside them", async () => {
    const m = await loadArgdown(fixture());
    expect(m.sections.map((s: any) => [s.title, s.children.map((c: any) => c.title)])).toEqual([["A", ["A1"]], ["B", []]]);
    expect(m.arguments.a2.section.title).toBe("A1");
    expect(m.statements.r.section ?? null).toBeNull();
  });
});
