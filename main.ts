import { mkdirSync, writeFileSync } from "node:fs";

// The entry: exactly one emoji showing what the wallet looks like today,
// picked from 18 candidates by a pairwise knockout scored on the bounty's
// brief (funniest, most painfully accurate, instantly understood by every
// trader). "Blow up" is the trader's own word for losing everything, so the
// dynamite reads instantly: the account blew up.
// Runner-up, beaten on the brief's first criterion (the empty jar is
// universally understood but any wallet can be empty; only a trader's
// wallet blows up): "🫙"
const LINE = "🧨";

// Gate self-check: the file must be exactly one emoji and nothing else.
// A single grapheme cluster, extended pictographic, no other characters.
function verifyLine(line: string): void {
  const segments = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(line)];
  if (segments.length !== 1) {
    throw new Error(`entry must be exactly one emoji, got ${segments.length} grapheme clusters`);
  }
  if (!/^\p{Extended_Pictographic}$/u.test(line)) {
    throw new Error("entry must be a single pictographic emoji");
  }
  if ([...line].length !== 1) {
    throw new Error("entry must be a single code point (no ZWJ sequence, no variation selector)");
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
