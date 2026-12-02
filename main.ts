// The Midnight Toast Recipe Contest — entry program.
// Writes one short toast recipe to /output/entry.txt: a single slice of
// bread and four ordinary pantry ingredients (salted butter, honey,
// chilli flakes, flaky sea salt), browned butter as the twist, done in
// about two minutes with no special equipment.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = [
  "Midnight Brown-Butter Hot-Honey Toast",
  "",
  "Toast one thick slice of white bread until golden. Melt a knob of salted butter in a pan until it foams and smells nutty, then fry the toast in it for 30 seconds a side.",
  "Drizzle with honey, scatter chilli flakes and a pinch of flaky sea salt. Sweet, salty, warm, with a slow chilli hum — gone in four bites.",
].join("\n");

// Gate: UTF-8 text of 1-600 characters.
if (RECIPE.length < 1 || RECIPE.length > 600) throw new Error(`bad length: ${RECIPE.length}`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE + "\n");
console.log(`wrote ${outDir}/entry.txt (${RECIPE.length} chars)`);
