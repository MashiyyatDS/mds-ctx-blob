const fs = require("fs");
const path = require("path");

const CONTEXTS_DIR = "contexts";

/**
 * Find the contexts directory by walking up from cwd to find the project root
 * (where contexts/ exists).
 */
function findContextsDir(startDir) {
  let dir = startDir;
  while (true) {
    const candidate = path.join(dir, CONTEXTS_DIR);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
      return candidate;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}

/**
 * Read and parse all context JSON files from a contexts directory.
 * Returns an array of parsed context objects. Skips invalid files silently.
 */
function readAllContexts(contextsDir) {
  if (!fs.existsSync(contextsDir)) return [];

  const files = fs.readdirSync(contextsDir).filter((f) => f.endsWith(".json"));
  const contexts = [];

  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(contextsDir, file), "utf-8");
      const ctx = JSON.parse(raw);
      if (ctx.name && ctx.content) {
        contexts.push(ctx);
      }
    } catch {
      // Skip invalid files
    }
  }

  return contexts;
}

/**
 * Check if a context's directory pattern matches the given working directory.
 *
 * Rules:
 * - "*" matches everything
 * - Otherwise, cwd must start with the context's directory (resolved relative to project root)
 */
function matchesDirectory(contextDir, cwd, projectRoot) {
  if (!contextDir || contextDir === "*") return true;

  const normalizedCwd = path.resolve(cwd).replace(/\\/g, "/").toLowerCase();
  const resolvedContextDir = path
    .resolve(projectRoot, contextDir)
    .replace(/\\/g, "/")
    .toLowerCase();

  return normalizedCwd.startsWith(resolvedContextDir);
}

/**
 * Validate a context object against the expected schema.
 * Returns an array of error messages. Empty array means valid.
 */
function validateContext(ctx) {
  const errors = [];
  const namePattern = /^[a-z0-9][a-z0-9-]*[a-z0-9]$/;
  const validTypes = ["knowledge", "template", "snapshot"];

  if (!ctx.name) {
    errors.push("name is required");
  } else if (typeof ctx.name !== "string") {
    errors.push("name must be a string");
  } else if (ctx.name.length < 2 || ctx.name.length > 64) {
    errors.push("name must be 2-64 characters");
  } else if (!namePattern.test(ctx.name)) {
    errors.push(
      "name must be kebab-case (lowercase alphanumeric and hyphens, cannot start/end with hyphen)"
    );
  }

  if (!ctx.description) {
    errors.push("description is required");
  } else if (typeof ctx.description !== "string") {
    errors.push("description must be a string");
  } else if (ctx.description.length > 256) {
    errors.push("description must be 256 characters or fewer");
  }

  if (!ctx.type) {
    errors.push("type is required");
  } else if (!validTypes.includes(ctx.type)) {
    errors.push(`type must be one of: ${validTypes.join(", ")}`);
  }

  if (!ctx.content) {
    errors.push("content is required");
  } else if (typeof ctx.content !== "string") {
    errors.push("content must be a string");
  }

  if (ctx.tags && !Array.isArray(ctx.tags)) {
    errors.push("tags must be an array");
  }

  if (ctx.directory && typeof ctx.directory !== "string") {
    errors.push("directory must be a string");
  }

  return errors;
}

module.exports = {
  CONTEXTS_DIR,
  findContextsDir,
  readAllContexts,
  matchesDirectory,
  validateContext,
};
