// News-image entry for Saturday 5 December 2026 (Node 22, standard
// library only, async style).
//
// The finished picture is entry.png beside this file: a one-page
// newspaper front page summing up the day's world news, drawn by
// draw_image.py in the same session that wrote this program. All this
// program does is copy that picture into the grader's output directory
// and refuse to hand over a picture that breaks the gate (at most
// 1 MiB, at most 1024 by 1024 pixels). It reads the PNG header itself
// instead of trusting the file extension.
//
// Run it locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFile, mkdir, readFile, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// Read the width/height out of the PNG IHDR chunk (bytes 16-23).
function pngDimensions(head) {
  if (head.length < 24 || !head.subarray(0, 8).equals(PNG_MAGIC)) {
    return null;
  }
  if (head.toString('ascii', 12, 16) !== 'IHDR') {
    return null;
  }
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
}

async function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, 'entry.png');
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const target = join(outDir, 'entry.png');

  let info;
  try {
    info = await stat(source);
  } catch {
    console.error('main.ts: entry.png is missing from the repository');
    process.exit(1);
  }
  if (info.size === 0) {
    console.error('main.ts: entry.png is empty');
    process.exit(1);
  }
  if (info.size > MAX_BYTES) {
    console.error(
      `picture cap: entry.png is ${info.size} bytes (max ${MAX_BYTES})`,
    );
    process.exit(1);
  }

  const head = await readFile(source).then((buf) => buf.subarray(0, 24));
  const dims = pngDimensions(head);
  if (dims === null) {
    console.error('main.ts: entry.png is not a PNG file');
    process.exit(1);
  }
  if (dims.width > MAX_SIDE || dims.height > MAX_SIDE) {
    console.error(
      `picture cap: entry.png is ${dims.width}x${dims.height} pixels ` +
        `(max ${MAX_SIDE}x${MAX_SIDE})`,
    );
    process.exit(1);
  }

  await mkdir(outDir, { recursive: true });
  await copyFile(source, target);
  console.log(
    `main.ts: wrote entry.png (${info.size} bytes, ` +
      `${dims.width}x${dims.height})`,
  );
}

await main();
