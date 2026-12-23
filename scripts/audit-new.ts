// Fails on high advisories that the working tree has and <base> does not.
//
//     bun scripts/audit-new.ts <base git revision>

import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

type Advisory = { url: string; severity: string; title: string };
type Report = Record<string, Advisory[]>;

const AUDITED =
  /^(bun\.lock|package\.json|(apps|packages)\/[^/]+\/package\.json)$/;

export function newAdvisories(base: Report, head: Report) {
  return Object.entries(head).flatMap(([name, advisories]) =>
    advisories
      .filter(
        ({ url, severity }) =>
          (severity === "high" || severity === "critical") &&
          !base[name]?.some((known) => known.url === url)
      )
      .map((advisory) => ({ name, ...advisory }))
  );
}

function audit(cwd: string): Report {
  const { status, stdout, stderr } = spawnSync("bun", ["audit", "--json"], {
    cwd,
    encoding: "utf8",
  });
  // 1 means "found something"; a registry outage must not read as a clean tree.
  if ((status !== 0 && status !== 1) || !stdout.startsWith("{")) {
    throw new Error(`bun audit failed in ${cwd}:\n${stderr}`);
  }
  return JSON.parse(stdout) as Report;
}

function auditRevision(revision: string): Report {
  const git = (...args: string[]) =>
    execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 << 20 });
  const dir = mkdtempSync(path.join(tmpdir(), "audit-base-"));
  try {
    const files = git("ls-tree", "-r", "--name-only", revision).split("\n");
    for (const file of files.filter((f) => AUDITED.test(f))) {
      mkdirSync(path.join(dir, path.dirname(file)), { recursive: true });
      writeFileSync(path.join(dir, file), git("show", `${revision}:${file}`));
    }
    return audit(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const [base] = process.argv.slice(2);
  if (!base) throw new Error("usage: bun scripts/audit-new.ts <base>");

  const found = newAdvisories(auditRevision(base), audit(process.cwd()));
  for (const { name, severity, title, url } of found) {
    console.error(`${name} (${severity}): ${title}\n  ${url}`);
  }
  if (found.length > 0) process.exit(1);
  console.log(`No high advisories that ${base} does not already have`);
}
