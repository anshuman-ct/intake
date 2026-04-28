import fs from "fs/promises";
import path from "path";

const PROJECTS_BASE = "./projects";
const GLOBAL_ASSETS_BASE = "./projects/assets";

export async function createProjectDir(slug: string): Promise<void> {
  // Create per-project dir
  const dirPath = path.join(PROJECTS_BASE, slug, "assets");
  await fs.mkdir(dirPath, { recursive: true });
  // Also ensure global assets dir exists
  await fs.mkdir(GLOBAL_ASSETS_BASE, { recursive: true });
}

export async function writeDocFile(
  slug: string,
  docType: "BRD" | "PRD",
  content: string
): Promise<void> {
  // Write to per-project assets
  const projectFilePath = path.join(PROJECTS_BASE, slug, "assets", `${docType}.md`);
  await fs.writeFile(projectFilePath, content, "utf-8");
  
  // Also write to global assets with slug prefix to avoid collisions
  const globalFilePath = path.join(GLOBAL_ASSETS_BASE, `${slug}-${docType}.md`);
  await fs.writeFile(globalFilePath, content, "utf-8");
}

export async function deleteProjectDir(slug: string): Promise<void> {
  const dirPath = path.join(PROJECTS_BASE, slug);
  await fs.rm(dirPath, { recursive: true, force: true });
}

export async function writeOriginalFile(
  slug: string,
  filename: string,
  content: Buffer
): Promise<void> {
  // Write to per-project assets
  const projectFilePath = path.join(PROJECTS_BASE, slug, "assets", filename);
  await fs.writeFile(projectFilePath, content);

  // Also write to global assets
  const globalFilePath = path.join(GLOBAL_ASSETS_BASE, `${slug}-${filename}`);
  await fs.writeFile(globalFilePath, content);
}

export async function writeMarkdownFile(
  slug: string,
  filename: string,
  content: string
): Promise<void> {
  const markdownFilename = filename.replace(/\.[^.]+$/, ".md");
  
  // Write to per-project assets
  const projectFilePath = path.join(PROJECTS_BASE, slug, "assets", markdownFilename);
  await fs.writeFile(projectFilePath, content, "utf-8");

  // Also write to global assets
  const globalFilePath = path.join(GLOBAL_ASSETS_BASE, `${slug}-${markdownFilename}`);
  await fs.writeFile(globalFilePath, content, "utf-8");
}