import { mkdirSync, writeFileSync } from "node:fs";

const entry = "WARNING: Human outsources its apology to me, then signs it 'from the heart'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// Steady output, written once.
