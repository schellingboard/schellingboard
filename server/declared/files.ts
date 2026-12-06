import { readFileSync } from "node:fs";
import path from "node:path";

import { type DeclaredConfig, DeclaredConfigError } from "./config";

function read(file: string): string {
  try {
    return readFileSync(file, "utf8");
  } catch (error) {
    throw new DeclaredConfigError(
      `Cannot read ${file}: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

export function readDeclared(file: string): unknown {
  const text = read(file);
  if (!text.trim())
    throw new DeclaredConfigError(`${file}: the file is missing or empty`);
  try {
    return JSON.parse(text);
  } catch {
    // The parser's own message quotes the file, which may be a secret.
    throw new DeclaredConfigError(`${file} is not valid JSON`);
  }
}

/** The initial passwords by person key; relative files are looked up in `dir`. */
export const passwordsOf = ({ people }: DeclaredConfig, dir: string) =>
  new Map(
    Object.entries(people).flatMap(([key, { initialPasswordFile: file }]) =>
      file === undefined
        ? []
        : [[key, read(path.resolve(dir, file)).replace(/\r?\n$/, "")] as const]
    )
  );
