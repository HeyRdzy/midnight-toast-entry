import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Midnight Marmalade-Chilli Toast: 1 thick slice white sourdough. You need just 4 pantry things: 1 tbsp salted butter, 1 tbsp bitter-orange marmalade, 1/2 tsp chilli flakes, 1 pinch flaky sea salt. Melt the butter in a small pan over low heat until it foams and turns nutty, then bloom the chilli in it for 30 seconds. Lay the bread in and fry 2 minutes a side until the edges crisp and the centre stays soft. Lift it out, spread the marmalade on, then the salt. Bitter orange cuts the rich brown butter, warm chilli hums underneath — crunchy, salty, golden toast, eat it hot before it soaks in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
