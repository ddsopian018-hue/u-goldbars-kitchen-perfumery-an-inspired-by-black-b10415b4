/* Last Train Espresso: complete eight-note pyramid, coffee:vanilla 3:2, 20g batch, 4-week maceration + 7-day cure. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Last Train Espresso — inspired-by Black Opium, 20.00g batch, 15% perfume oils.
Weigh into an amber bottle on a 0.01g scale: perfumer's alcohol 17.00g; coffee absolute 0.90g; vanilla absolute 0.60g; patchouli oil 0.35g; cedarwood oil 0.30g; jasmine absolute 0.30g; orange-blossom absolute 0.25g; pear accord 0.20g; pink-pepper oil 0.10g. Total 20.00g.
Coffee outweighs vanilla 3:2, so it stays black and bitter, not a sweet cafe drink; jasmine, orange blossom and pear lift it, while patchouli and cedar hold the dark base.
Mix: add patchouli, cedar, vanilla, then coffee to the alcohol; swirl 2 minutes. Add jasmine and orange blossom; swirl. Add pear and pink pepper last; cap and roll gently.
Macerate 4 weeks in the dark at 18-22C, rolling daily in week 1, then weekly. Cure 7 more days, chill 24h, coffee-filter if hazy.
Patch-test one spray inside the elbow; wait 24-48h, stop if red, itchy or burning. Flammable; keep from eyes, broken skin and children. Original, unaffiliated.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
