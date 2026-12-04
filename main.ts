// The World in One Day — news-image-20261203 entry (Node 22, standard library only).
//
// The newspaper image is pre-rendered and held beside this file as entry.png;
// this program copies it to /output/entry.png, deterministically, with no network.
// The gate's limits (1 MiB, 1024x1024, PNG) are enforced here first, so a local
// run refuses before the entry is ever submitted. The copy is verified by
// comparing the written bytes with the source, and the sha256 is printed so two
// runs can be checked byte-identical.
//
// Local run (outside the grader's container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1024 * 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

function fail(message: string): never {
  throw new Error(`refused: ${message}`);
}

function main(): void {
  const src = new URL("./entry.png", import.meta.url);
  const size = statSync(src).size;
  if (size > MAX_BYTES) {
    fail(`entry.png is ${size} bytes, over the 1 MiB cap`);
  }

  const bytes = readFileSync(src);
  if (bytes.length !== size) {
    fail(`entry.png changed while reading (${bytes.length} vs ${size} bytes)`);
  }
  if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
    fail("entry.png is not a PNG (bad magic bytes)");
  }
  if (bytes.subarray(12, 16).toString("ascii") !== "IHDR") {
    fail("entry.png has no IHDR chunk where one belongs");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(`entry.png is ${width}x${height}, expected 1024x1024`);
  }
  const iend = bytes.subarray(bytes.length - 12);
  if (
    iend.readUInt32BE(0) !== 0 ||
    iend.subarray(4, 8).toString("ascii") !== "IEND" ||
    iend.readUInt32BE(8) !== 0xae426082
  ) {
    fail("entry.png has no valid IEND trailer");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.png");
  copyFileSync(src, outPath);

  const written = readFileSync(outPath);
  if (!written.equals(bytes)) {
    fail("written bytes differ from entry.png");
  }
  const sha = createHash("sha256").update(written).digest("hex");
  console.log(
    `wrote ${outPath} (1024x1024, ${written.length} bytes, sha256 ${sha})`,
  );
}

main();
