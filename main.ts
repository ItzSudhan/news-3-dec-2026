// News of Thursday 3 December 2026 in one picture.
// The picture (entry.png) is rendered ahead of time from layout/map.html by render.sh and committed;
// this program only copies those exact bytes to the output directory, so every run writes the same file.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(source, join(outDir, 'entry.png'));

// Warn (never fail) if the committed picture is past the gate's limits: 1 MiB, 1024x1024, PNG or JPEG.
const bytes = readFileSync(source);
const isPng = bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
if (bytes.length > 1048576) console.error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
if (!isPng && !isJpeg) console.error('entry.png is neither a PNG nor a JPEG');
if (isPng && (bytes.readUInt32BE(16) > 1024 || bytes.readUInt32BE(20) > 1024)) {
  console.error(`entry.png is ${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}, over 1024x1024`);
}
