#!/usr/bin/env node

/**
 * Auto-load context hook for Claude Code.
 *
 * Triggered on UserPromptSubmit. Reads hook input from stdin, scans contexts/
 * for matching contexts based on the current working directory, and outputs
 * matching context content as additionalContext.
 */

const path = require("path");
const { findContextsDir, readAllContexts, matchesDirectory } = require("./context-manager");

async function main() {
  let input;
  try {
    input = await readStdin();
  } catch {
    process.exit(0);
  }

  let hookData;
  try {
    hookData = JSON.parse(input);
  } catch {
    process.exit(0);
  }

  const cwd = hookData.cwd || process.cwd();
  const contextsDir = findContextsDir(cwd);
  if (!contextsDir) {
    process.exit(0);
  }

  const projectRoot = path.dirname(contextsDir);
  const contexts = readAllContexts(contextsDir);
  if (contexts.length === 0) {
    process.exit(0);
  }

  const matching = contexts.filter((ctx) =>
    matchesDirectory(ctx.directory, cwd, projectRoot)
  );

  if (matching.length === 0) {
    process.exit(0);
  }

  const sections = matching.map((ctx) => {
    return `## [context-blob: ${ctx.name}] (${ctx.type})\n${ctx.content}`;
  });

  const output = {
    additionalContext: sections.join("\n\n---\n\n"),
  };

  process.stdout.write(JSON.stringify(output));
}

function readStdin() {
  return new Promise((resolve, reject) => {
    let data = "";
    process.stdin.setEncoding("utf-8");
    process.stdin.on("data", (chunk) => (data += chunk));
    process.stdin.on("end", () => resolve(data));
    process.stdin.on("error", reject);

    // Timeout after 3 seconds
    setTimeout(() => {
      if (!data) reject(new Error("stdin timeout"));
    }, 3000);
  });
}

main().catch(() => process.exit(0));
