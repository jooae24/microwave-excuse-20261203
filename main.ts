// microwave-excuse-20261203: the funniest one-line excuse a microwave gives
// when it stops heating food but keeps spinning, in the appliance's own voice.
// Gate: 1-280 characters, one line, the excuse itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 280;
const ENTRY =
  "I kept spinning because the heating element quit and nobody told the plate, which still believes in us.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A doubled space reads as a typo, not an excuse.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief demands one line with no second sentence doing the work for it.
if (/\.\s/.test(ENTRY)) {
  throw new Error("entry should be a single sentence");
}
if (!/spinning|plate/i.test(ENTRY)) {
  // The brief demands the microwave's excuse for spinning without heating.
  throw new Error("entry should read as the microwave's excuse");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
