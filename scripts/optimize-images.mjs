import { access, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const roots = [
  { path: "assets", quality: 90 },
  { path: "public/project-screens", quality: 86 },
];

async function imageFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return imageFiles(entryPath);
    return /\.(png|jpe?g)$/i.test(entry.name) ? [entryPath] : [];
  }));
  return nested.flat();
}

for (const root of roots) {
  const files = await imageFiles(root.path);
  for (const input of files) {
    const parsed = path.parse(input);
    const output = path.join(parsed.dir, `${parsed.name}.webp`);
    try {
      await access(output);
      continue;
    } catch {
      // No optimized file exists yet.
    }

    await sharp(input)
      .rotate()
      .resize({ width: 2560, withoutEnlargement: true })
      .webp({ quality: root.quality, effort: 6, smartSubsample: true })
      .toFile(output);
  }
}
