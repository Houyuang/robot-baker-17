// robot-baker-17 — the wink, the apron handprint, the boot-shaped loaf.
// A tiny baker presents a sourdough that peaked on one side and gave up
// on the other; the picture is a fixed asset (robot-baker.png) and this
// program copies its exact bytes to the output entry, deterministically.
// Node standard library only; no network, no randomness, no re-encoding.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const candidates = [
  join(process.cwd(), "robot-baker.png"),
  join(scriptDir, "robot-baker.png"),
];
const assetPath = candidates.find((p) => existsSync(p));
if (!assetPath) {
  throw new Error("robot-baker.png not found beside cwd or main.ts");
}

const bytes = readFileSync(assetPath);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("robot-baker.png is not a whole PNG asset");
}
if (bytes.length > 1048576) {
  throw new Error("robot-baker.png exceeds the 1 MiB gate");
}
if (bytes.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("robot-baker.png has no IHDR chunk");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`robot-baker.png is ${width}x${height}, gate wants 1024x1024`);
}

// Flour on the apron, pride in the wink: ship the asset byte for byte.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), bytes);
