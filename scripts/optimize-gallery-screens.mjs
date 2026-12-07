import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourceRoot = "public/project-screens";
const outputRoot = "public/project-screens-optimized";

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return files(entryPath);
    return entry.name.endsWith(".webp") ? [entryPath] : [];
  }));
  return nested.flat();
}

const sourceFiles = await files(sourceRoot);
for (const [index, input] of sourceFiles.entries()) {
  const relativePath = path.relative(sourceRoot, input);
  const output = path.join(outputRoot, relativePath);
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(input)
    .rotate()
    .resize({ width: 2048, height: 2048, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, effort: 5, smartSubsample: true })
    .toFile(output);
  console.log(`${index + 1}/${sourceFiles.length} ${relativePath}`);
}
