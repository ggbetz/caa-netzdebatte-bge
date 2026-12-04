/** Template commands: `rfc new`, `plan init`, `lessons init` (instantiate files from method/templates/). */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { report, UsageError } from "./core/diagnostics.ts";
import { loadSpec, type Args, type Command } from "./core/project.ts";

const TEMPLATES = "method/templates";

const template = (name: string) => readFileSync(join(TEMPLATES, name), "utf8");

function rfcNew({ paths, positionals }: Args) {
  const title = positionals.join(" ").trim();
  if (!title) throw new UsageError("rfc new: missing TITLE");
  const dir = join(paths.root, "rfcs");
  const taken = existsSync(dir) ? readdirSync(dir).map((f) => Number(/^(\d{4})-/.exec(f)?.[1] ?? -1)) : [];
  const number = String(Math.max(0, ...taken) + 1).padStart(4, "0");
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "untitled";
  const file = join(dir, `${number}-${slug}.md`);
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, template("rfc.md").replaceAll("{{NUMBER}}", number).replaceAll("{{TITLE}}", title));
  return report("rfc", "new", [{ id: "rfc.created", file, severity: "info", message: `created RFC ${number}` }]);
}

/** Copies a template to `<root>/<target>`, refusing to overwrite without --force. `name` may depend on the project (args). */
function copier(artifact: string, name: string | ((args: Args) => string), target: string) {
  return (args: Args) => {
    const { paths, force } = args;
    const file = join(paths.root, target);
    if (existsSync(file) && !force) {
      return report(artifact, "init", [{ id: "init.exists", file, severity: "error", message: "refusing to overwrite (use --force)" }]);
    }
    const source = typeof name === "string" ? name : name(args);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, template(source));
    return report(artifact, "init", [{ id: "init.copied", file, severity: "info", message: `copied from ${TEMPLATES}/${source}` }]);
  };
}

/** The plan template of the spec's profile (systematic without a spec). */
function planTemplate({ paths }: Args) {
  const { profile } = loadSpec(paths);
  if (!["systematic", "exegetic", "constructive"].includes(profile)) throw new UsageError(`plan init: unknown profile '${profile}' in spec.md`);
  return `plan-${profile}.md`;
}

export const commands: Record<string, Command> = {
  "rfc new": { usage: "rfc new TITLE", help: "create the next numbered RFC in rfcs/ from the template", writes: true, run: rfcNew },
  "plan init": {
    usage: "plan init [--force]",
    help: "create plan.md from the template of the spec's profile (RFC 0018)",
    writes: true,
    run: copier("plan", planTemplate, "plan.md"),
  },
  "lessons init": {
    usage: "lessons init [--force]",
    help: "create LESSONS_LEARNED.md from the template",
    writes: true,
    run: copier("lessons", "lessons.md", "LESSONS_LEARNED.md"),
  },
};
