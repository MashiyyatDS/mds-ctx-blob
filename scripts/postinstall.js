#!/usr/bin/env node

/**
 * Postinstall script for context-blob.
 *
 * 1. Creates contexts/ directory with .gitkeep
 * 2. Registers the plugin at .claude/skills/context-blob/ via symlinks
 * 3. Updates .gitignore to ignore symlinked paths
 */

const fs = require("fs");
const path = require("path");

// When run as postinstall from npm, the working directory is the package dir
// inside node_modules. We need to find the project root.
function findProjectRoot() {
  let dir = process.cwd();

  // If we're inside node_modules, walk up to find the project root
  const nmIndex = dir.replace(/\\/g, "/").lastIndexOf("/node_modules");
  if (nmIndex !== -1) {
    return dir.substring(0, nmIndex);
  }

  return dir;
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function createSymlink(target, linkPath) {
  // Remove existing symlink/junction if present
  if (fs.existsSync(linkPath)) {
    const stat = fs.lstatSync(linkPath);
    if (stat.isSymbolicLink()) {
      fs.unlinkSync(linkPath);
    } else {
      // It's a real directory (maybe from a previous copy fallback), remove it
      fs.rmSync(linkPath, { recursive: true });
    }
  }

  try {
    if (process.platform === "win32") {
      // Use junction on Windows (no admin rights needed)
      fs.symlinkSync(target, linkPath, "junction");
    } else {
      fs.symlinkSync(target, linkPath, "dir");
    }
    return true;
  } catch {
    // Fallback: copy the directory
    try {
      fs.cpSync(target, linkPath, { recursive: true });
      return true;
    } catch (copyErr) {
      console.error(`  Failed to link or copy ${target}: ${copyErr.message}`);
      return false;
    }
  }
}

function updateGitignore(projectRoot, lines) {
  const gitignorePath = path.join(projectRoot, ".gitignore");
  let content = "";

  if (fs.existsSync(gitignorePath)) {
    content = fs.readFileSync(gitignorePath, "utf-8");
  }

  const marker = "# context-blob plugin (auto-generated)";
  const endMarker = "# /context-blob";

  // Remove existing context-blob block if present
  const blockRegex = new RegExp(
    `${marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\s\\S]*?${endMarker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\n?`,
    "g"
  );
  content = content.replace(blockRegex, "");

  // Append new block
  const block = `\n${marker}\n${lines.join("\n")}\n${endMarker}\n`;
  content = content.trimEnd() + "\n" + block;

  fs.writeFileSync(gitignorePath, content);
}

function main() {
  const projectRoot = findProjectRoot();
  const packageDir = path.resolve(__dirname, "..");

  // If running directly in the package dir (development), skip registration
  if (path.resolve(packageDir) === path.resolve(projectRoot)) {
    console.log("context-blob: Running in development mode, skipping plugin registration.");
    return;
  }

  console.log("context-blob: Setting up plugin...");

  // 1. Create contexts/ directory
  const contextsDir = path.join(projectRoot, "contexts");
  ensureDir(contextsDir);
  const gitkeep = path.join(contextsDir, ".gitkeep");
  if (!fs.existsSync(gitkeep)) {
    fs.writeFileSync(gitkeep, "");
  }
  console.log("  Created contexts/ directory");

  // 2. Register plugin at .claude/skills/context-blob/
  const pluginDir = path.join(projectRoot, ".claude", "skills", "context-blob");
  ensureDir(pluginDir);

  // Create plugin.json in the plugin dir
  const pluginManifestSrc = path.join(packageDir, ".claude-plugin", "plugin.json");
  const pluginManifestDir = path.join(pluginDir, ".claude-plugin");
  ensureDir(pluginManifestDir);
  fs.copyFileSync(pluginManifestSrc, path.join(pluginManifestDir, "plugin.json"));

  // Symlink skills/, hooks/, scripts/
  const dirsToLink = ["skills", "hooks", "scripts"];
  for (const dir of dirsToLink) {
    const target = path.join(packageDir, dir);
    const link = path.join(pluginDir, dir);
    if (fs.existsSync(target)) {
      createSymlink(target, link);
      console.log(`  Linked ${dir}/`);
    }
  }

  // 3. Update .gitignore
  updateGitignore(projectRoot, [
    ".claude/skills/context-blob/skills",
    ".claude/skills/context-blob/hooks",
    ".claude/skills/context-blob/scripts",
  ]);
  console.log("  Updated .gitignore");

  // 4. Print instructions
  console.log("\ncontext-blob: Plugin registered successfully!");
  console.log("\nAvailable commands:");
  console.log("  /context-blob:context-save    — Save a new context");
  console.log("  /context-blob:context-load    — Load a context by name");
  console.log("  /context-blob:context-list    — List all contexts");
  console.log("  /context-blob:context-delete  — Delete a context");
  console.log("  /context-blob:context-search  — Search contexts");
  console.log("\nContexts are auto-loaded based on your working directory.");
  console.log("Context files are stored in contexts/*.json\n");
}

main();
