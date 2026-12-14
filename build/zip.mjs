/**
 * Creates the downloadable package: release/furniro-v<version>.zip
 *
 *   furniro/
 *   ├── out/         ready-to-deploy static site (upload to any static host)
 *   └── ...          full source to customize and rebuild (pnpm install && pnpm dev)
 *
 * Run `pnpm build` first (`pnpm zip` does).
 */
import fs from 'node:fs';
import path from 'node:path';
import { ZipArchive } from 'archiver';

const root = path.resolve(import.meta.dirname, '..');
const { name, version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

// build output, dependencies, design mocks and local junk stay out of the source part of the zip
const SKIP = new Set(['node_modules', '.next', 'out', 'release', 'design', '.git', '.DS_Store', 'next-env.d.ts']);
const SKIP_EXT = ['.tsbuildinfo', '.log'];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name) || entry.name.startsWith('.env') || SKIP_EXT.some((e) => entry.name.endsWith(e))) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(path.relative(root, full));
  }
  return files;
}

const outDir = path.join(root, 'out');
if (!fs.existsSync(path.join(outDir, 'index.html'))) {
  console.error('out/ is missing. Run `pnpm build` first (or use `pnpm zip`).');
  process.exit(1);
}

const sourceFiles = walk(root);
const releaseDir = path.join(root, 'release');
const zipFile = path.join(releaseDir, `${name}-v${version}.zip`);
fs.mkdirSync(releaseDir, { recursive: true });

const output = fs.createWriteStream(zipFile);
const archive = new ZipArchive({ zlib: { level: 9 } });
output.on('close', () => {
  const mb = (archive.pointer() / 1024 / 1024).toFixed(1);
  console.log(`✓ ${path.relative(root, zipFile)} (${sourceFiles.length} source files + out/, ${mb} MB)`);
});
archive.on('warning', (err) => console.warn(err));
archive.on('error', (err) => {
  throw err;
});
archive.pipe(output);
for (const file of sourceFiles) archive.file(path.join(root, file), { name: `${name}/${file}` });
archive.directory(outDir, `${name}/out`);
await archive.finalize();
