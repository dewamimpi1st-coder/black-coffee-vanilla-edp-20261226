// Inspired-by Black Opium: a 20g eau de parfum, coffee over vanilla.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Ingredient = { grams: number; name: string };

const formula: Ingredient[] = [
  { grams: 16.4, name: "perfumer's alcohol" },
  { grams: 1.1, name: "black coffee absolute" },
  { grams: 0.85, name: "vanilla absolute" },
  { grams: 0.35, name: "jasmine absolute" },
  { grams: 0.3, name: "orange blossom" },
  { grams: 0.25, name: "pear accord" },
  { grams: 0.1, name: "pink pepper oil" },
  { grams: 0.35, name: "patchouli" },
  { grams: 0.3, name: "cedarwood" },
];

let total = 0;
for (const item of formula) total += item.grams;
if (Math.abs(total - 20) > 0.001) throw new Error(`batch sums to ${total}g, not 20g`);
const coffee = formula.find((i) => i.name === "black coffee absolute")?.grams ?? 0;
const vanilla = formula.find((i) => i.name === "vanilla absolute")?.grams ?? 0;
if (coffee <= vanilla) throw new Error("coffee must stay darker than the vanilla");

const weighed = formula.map((i) => `${i.grams}g ${i.name}`).join(", ");
const recipe =
  `20g eau de parfum, coffee dark over vanilla: ${weighed}. ` +
  "Blend base notes first, then heart, then top; seal, macerate 3 weeks " +
  "cool/dark shaking every 2 days, chill-filter, rest 1 week. " +
  "Patch test 48h, avoid sun on sprayed skin, flammable until dry.";

if (recipe.length > 1000) throw new Error(`recipe is ${recipe.length} characters, cap is 1000`);
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, recipe, "utf8");
console.log(recipe);
console.log(`(${recipe.length} characters, written to ${target})`);
