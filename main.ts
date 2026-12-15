import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I was ready on time, but my cat sat on my shoes and legally that made them her property until negotiations concluded.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(entry.length);
