import { describe, expect, it } from "vitest";
import os from "node:os";
import path from "node:path";
import fs from "node:fs";
import {
  openDb,
  initDb,
  insertCapsule,
  renderExport,
  compressWithValidation,
  createContext
} from "../../packages/core/src";

function tempDbPath(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sc-test-"));
  return path.join(dir, "db.sqlite");
}

describe("integration", () => {
  it("compress -> validate -> export -> save -> retrieve", async () => {
    const db = openDb(tempDbPath());
    initDb(db);
    const ctx = createContext(db, "Test Context");

    const input = {
      raw: "Must not remove 123. Use https://example.com. Goal: summarize.",
      target: "generic" as const,
      strength: "hard" as const
    };

    const result = await compressWithValidation(input);
    const row = insertCapsule(db, {
      contextId: ctx.id,
      title: "Test",
      capsule: result.capsule,
      rawSource: null,
      compressedPrompt: result.compressedText,
      target: input.target,
      strength: input.strength,
      tokenIn: result.tokenIn,
      tokenOut: result.tokenOut
    });

    const exported = renderExport(input.target, result.capsule);
    expect(exported).toContain("Objective");
    expect(row.compressed_prompt).toContain("Goal");
  });
});
