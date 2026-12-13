import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I added 400 lines of config to print hello world because a one-line program would expose that my job security was the only feature.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
