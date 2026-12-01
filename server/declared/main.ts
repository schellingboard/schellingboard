import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { resetRepositories } from "@/db/container";
import { unitOfWork } from "@/server/kernel/unit-of-work";
import { initMailer, isMailerConfigured } from "@/utils/mailer";
import { realNow } from "@/utils/real-clock";

import { applyDeclaredConfig } from "./apply";
import {
  type DeclaredConfig,
  DeclaredConfigError,
  parseDeclaredConfig,
} from "./config";
import { passwordsOf, readDeclared } from "./files";

const USAGE = `Usage: schellingboard-apply [--check] FILE...

Applies JSON files that declare the site's events and people. Later files are
merged into earlier ones. --check tries them on an empty database instead,
without reading any password file.`;

async function apply(config: DeclaredConfig) {
  initMailer();
  await applyDeclaredConfig(config, unitOfWork, {
    now: realNow(),
    passwords: passwordsOf(config, process.env.CREDENTIALS_DIRECTORY ?? ""),
    canMail: isMailerConfigured(),
  });
}

async function check(config: DeclaredConfig) {
  const dir = mkdtempSync(path.join(tmpdir(), "schellingboard-"));
  process.env.DATABASE_URL = `file:${path.join(dir, "check.db")}`;
  try {
    await applyDeclaredConfig(config, unitOfWork, {
      now: realNow(),
      passwords: new Map(
        Object.keys(config.people).map((key) => [key, "placeholder"])
      ),
      // The email may be in a file that only the running site has.
      canMail: "unknown",
    });
  } finally {
    resetRepositories();
    rmSync(dir, { recursive: true, force: true });
  }
}

const args = process.argv.slice(2);
const checking = args[0] === "--check";
const files = checking ? args.slice(1) : args;
try {
  if (files.length === 0) throw new DeclaredConfigError(USAGE);
  const config = parseDeclaredConfig(files.map(readDeclared));
  await (checking ? check(config) : apply(config));
} catch (error) {
  if (!(error instanceof DeclaredConfigError)) throw error;
  console.error(error.message);
  process.exitCode = 1;
}
