// news-image-20261127 — make.fun entry for 27 November 2026.
// Node 22, standard library only. Takes entry.png (the newspaper front
// page drawn with PIL by build_image.py, sitting next to this file) and
// publishes a byte-identical copy to the output directory.
//
// Run it:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// The competition gate rejects images over 1 MiB, so check the size up
// front and refuse to publish anything over the limit.
const MAX_BYTES = 1_048_576;

// First eight bytes of every PNG file.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function sha256Hex(data: Buffer): string {
  return createHash('sha256').update(data).digest('hex');
}

// Load the source. readFileSync throws if entry.png is missing, which is
// what we want: a missing source must fail loudly, never silently produce
// an empty entry.
const sourcePath = new URL('./entry.png', import.meta.url);
const source = readFileSync(sourcePath);

// Validate the source before writing anything, so a bad input can never
// leave a corrupt file in the output directory.
if (source.length === 0) {
  fail(`entry.png is empty (${sourcePath})`);
}
if (source.length > MAX_BYTES) {
  fail(`entry.png is ${source.length} bytes, over the 1 MiB gate limit`);
}
if (!source.subarray(0, 8).equals(PNG_MAGIC)) {
  fail('entry.png is not a PNG (magic bytes do not match)');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.png');
writeFileSync(outPath, source);

// Read back what we just wrote and confirm it matches the source
// byte-for-byte. A full sha256 comparison catches any partial or
// corrupted write that a size check alone would miss.
const written = readFileSync(outPath);
const sourceHash = sha256Hex(source);
if (sha256Hex(written) !== sourceHash) {
  fail(`copy mismatch: ${outPath} does not match the source sha256 ${sourceHash}`);
}

console.log(`wrote ${outPath} (${written.length} bytes, PNG verified, sha256 ${sourceHash})`);
