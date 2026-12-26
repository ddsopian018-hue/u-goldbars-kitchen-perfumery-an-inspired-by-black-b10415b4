/* Midnight Roast: gram-weighed 30g batch, 15% load, 4-week dark maceration, 24h patch test. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Midnight Roast - inspired-by Black Opium, 30g EDP batch, 15% fragrance load.
Weigh (0.01g scale): perfumer's alcohol (96% ethanol) 25.5g; coffee absolute, 10% dilution, 1.2g; vanilla oleoresin, 10%, 1.0g; orange blossom absolute, 10%, 0.5g; pear accord (isoamyl acetate 1% + ethyl maltol 1%) 0.4g; patchouli oil 0.3g; white musk (Galaxolide 50%) 0.6g; pink pepper oil 0.2g; benzoin resinoid, 10%, 0.3g. Total exactly 30.0g.
Method: dissolve benzoin+vanilla in alcohol, stir 2 min; add coffee, patchouli, musk; orange blossom, pear, pink pepper last (bright top notes). Funnel into amber spray bottle, filled to neck.
Macerate 3-4 weeks dark, 18-22C: shake gently daily week 1, then weekly; coffee-vanilla heart rounds out by week 3. Chill 24h, coffee-filter if hazy.
Patch test: 1 spray inner elbow, wait 24h; stop if redness/itch. Keep load under 15%, no phototoxic bergamot; avoid broken skin, eyes, pregnancy. Flammable. Original recipe, unaffiliated.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
