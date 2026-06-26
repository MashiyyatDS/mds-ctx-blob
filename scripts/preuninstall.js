#!/usr/bin/env node

/**
 * Preuninstall script for context-blob.
 *
 * Removes the plugin registration at .claude/skills/context-blob/
 * but preserves the contexts/ directory (user data).
 */

const fs = require("fs");
const path = require("path");

function findProjectRoot() {
  let dir = process.cwd();
  const nmIndex = dir.replace(/\\/g, "/").lastIndexOf("/node_modules");
  if (nmIndex !== -1) {
    return dir.substring(0, nmIndex);
  }
  return dir;
}

function cleanGitignore(projectRoot) {
  const gitignorePath = path.join(projectRoot, ".gitignore");
  if (!fs.existsSync(gitignorePath)) return;

  let content = fs.readFileSync(gitignorePath, "utf-8");

  const marker = "# context-blob plugin (auto-generated)";
  const endMarker = "# /context-blob";

  const blockRegex = new RegExp(
    `\\n?${marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\s\\S]*?${endMarker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\n?`,
    "g"
  );
  const cleaned = content.replace(blockRegex, "\n");

  if (cleaned !== content) {
    fs.writeFileSync(gitignorePath, cleaned.replace(/\n{3,}/g, "\n\n").trim() + "\n");
  }
}

function main() {
  const projectRoot = findProjectRoot();
  const packageDir = path.resolve(__dirname, "..");

  // Skip if running in development mode
  if (path.resolve(packageDir) === path.resolve(projectRoot)) {
    return;
  }

  console.log("context-blob: Removing plugin registration...");

  // Remove plugin directory
  const pluginDir = path.join(projectRoot, ".claude", "skills", "context-blob");
  if (fs.existsSync(pluginDir)) {
    fs.rmSync(pluginDir, { recursive: true, force: true });
    console.log("  Removed .claude/skills/context-blob/");
  }

  // Clean .gitignore
  cleanGitignore(projectRoot);
  console.log("  Cleaned .gitignore");

  console.log("\ncontext-blob: Plugin removed.");
  console.log("Your contexts/ directory has been preserved.\n");
}

main();
