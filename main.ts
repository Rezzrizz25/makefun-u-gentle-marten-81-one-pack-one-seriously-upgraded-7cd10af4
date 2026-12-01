// One Pack, One Seriously Upgraded Bowl
// make.fun bounty: u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
// Writes the upgraded instant-noodle recipe to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 1000 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Satay-Lime Noodles, Jammy Egg
One pack chicken-flavour instant noodles. Broth boost: 1 tbsp peanut butter, 1 tsp chilli crisp, 1 tsp soy sauce, juice of 1/2 lime. Protein: 1 egg + 60g tinned chickpeas, rinsed. Veg: 30g spinach, 1 spring onion, sliced. Toppings: 1 tsp sesame seeds, chilli crisp.
1. Snap a corner off the dry block; fry 30 sec in 1 tsp hot oil till golden.
2. Boil 500ml water. Add egg; boil 6.5 min. Cool in cold water, peel, halve.
3. In the same water cook noodles 2 min on medium, stirring.
4. Stir in the sachet, peanut butter, chilli crisp, soy and lime; whisk smooth.
5. Add chickpeas and spinach; cook 1 min till spinach wilts. Rest 1 min off heat.
6. Bowl up; top with egg, spring onion, sesame and crunchy shards.
Variations: swap peanut butter for tahini and double the lime; swap chickpeas for tinned tuna.
Tips: noodles 2 min only - they finish in the hot broth, springy not soggy. Balance richness with lime, not salt. Keep crunchy toppings on top so they stay crisp.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
