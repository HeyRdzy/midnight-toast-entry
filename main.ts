import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Midnight Honey-Chilli Toast: 1 thick slice white sourdough. You need just 4 pantry things: 1 tbsp salted butter, 1 tbsp runny honey, 1/2 tsp chilli flakes, 1 pinch flaky sea salt. Melt the butter in a small pan over low heat until it foams and turns nutty golden, then bloom the chilli flakes in it for 30 seconds. Lay the bread in and fry 2 minutes a side until the edges are crisp and the centre stays soft. Lift it out, drizzle the honey over, then the salt. Sweet honey, warm chilli heat and nutty brown butter melt into crunchy, salty, golden toast — eat it hot, before the honey soaks in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
