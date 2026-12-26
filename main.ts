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

function validateFormula(items: Ingredient[]): void {
  const seen = new Set<string>();
  let total = 0;
  for (const item of items) {
    if (seen.has(item.name)) throw new Error(`duplicate ingredient: ${item.name}`);
    seen.add(item.name);
    if (!Number.isFinite(item.grams) || item.grams <= 0) {
      throw new Error(`bad weight for ${item.name}`);
    }
    total += item.grams;
  }
  if (Math.abs(total - 20) > 0.001) throw new Error(`batch sums to ${total}g, not 20g`);
  const gramsOf = (name: string): number =>
    items.find((i) => i.name === name)?.grams ?? 0;
  if (gramsOf("perfumer's alcohol") <= total / 2) {
    throw new Error("alcohol must carry the batch");
  }
  if (gramsOf("black coffee absolute") <= gramsOf("vanilla absolute")) {
    throw new Error("coffee must stay darker than the vanilla");
  }
}

validateFormula(formula);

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
