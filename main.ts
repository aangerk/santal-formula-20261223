// Kitchen Perfumery: The Inspired-by Santal 33 Formula — one concise,
// original DIY fragrance formula. Writes the entry to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Dry Sandalwood Ledger (50.0g; inspired by Santal 33's public notes, not its formula)
Top: cardamom oil 0.4g, violet-leaf accord 0.3g, pink pepper 0.2g.
Heart: iris accord 0.8g, papyrus accord 0.6g, Hedione 0.7g, violet (ionone) accord 0.5g.
Base: Australian sandalwood oil 2.8g, Virginia cedarwood 1.2g, ambroxan 10% in DPG 0.6g, leather accord (styrax/IBQ) 0.5g, Iso E Super 0.4g.
Fragrance 0.9+2.6+5.5=9.0g + perfumer's alcohol 41.0g = 50.0g (18% EDP, ~550 0.1ml sprays). Base is 61% of fragrance: sandalwood leads, cardamom/iris keep it green-dry.
Stay within supplier IFRA limits; never neat. Tare a dark 100ml spray bottle on a 0.01g scale; pipette base, then heart, then top, swirling 10s per layer. Add alcohol slowly, cap, label/date, shake 30s; keep from flame/eyes/children.
Macerate 21 days at 18-22°C, dark, shake daily week 1, then twice weekly; if leather shouts, rest 7 more days.
Patch test: one spray on inner forearm; wait 24-48h; if red/itchy/sore, wash off and stop.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-1000 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 1000) throw new Error(`gate: ${chars} chars, need 1-999`);
  if (!text.trim()) throw new Error("gate: whitespace only");

  // Formula arithmetic in integer tenths of a gram, so no float drift:
  // top 0.9g + heart 2.6g + base 5.5g = 9.0g fragrance; + 41.0g alcohol
  // = 50.0g total, and 9.0 / 50.0 is exactly 18%. Layer shares of the
  // fragrance: top 10%, heart 29%, base 61% (rounded).
  const topTenths = 4 + 3 + 2;
  const heartTenths = 8 + 6 + 7 + 5;
  const baseTenths = 28 + 12 + 6 + 5 + 4;
  const fragranceTenths = topTenths + heartTenths + baseTenths;
  if (topTenths !== 9) throw new Error("top must total 0.9g");
  if (heartTenths !== 26) throw new Error("heart must total 2.6g");
  if (baseTenths !== 55) throw new Error("base must total 5.5g");
  if (fragranceTenths !== 90) throw new Error("fragrance must total 9.0g");
  if (fragranceTenths + 410 !== 500) throw new Error("bottle must total 50.0g");
  if (fragranceTenths * 100 !== 500 * 18) throw new Error("strength must be 18%");
  if (Math.round((baseTenths / fragranceTenths) * 100) !== 61) {
    throw new Error("base share must round to 61%");
  }

  const required = [
    "inspired by Santal 33's public notes, not its formula",
    "Top: cardamom oil 0.4g, violet-leaf accord 0.3g, pink pepper 0.2g.",
    "Heart: iris accord 0.8g, papyrus accord 0.6g, Hedione 0.7g, violet (ionone) accord 0.5g.",
    "Base: Australian sandalwood oil 2.8g, Virginia cedarwood 1.2g, ambroxan 10% in DPG 0.6g, leather accord (styrax/IBQ) 0.5g, Iso E Super 0.4g.",
    "Fragrance 0.9+2.6+5.5=9.0g + perfumer's alcohol 41.0g = 50.0g (18% EDP, ~550 0.1ml sprays).",
    "pipette base, then heart, then top, swirling 10s per layer",
    "Macerate 21 days at 18-22°C",
    "Patch test: one spray on inner forearm; wait 24-48h",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
