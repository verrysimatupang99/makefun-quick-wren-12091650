import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

const setup = "At the food bank, I told my former teacher, \"These are for the widow next door.\"";
const turn = "She pretended to believe me, slipped in the coffee I'd been eyeing,";
const ending = "and said, \"Tell her hello.\"";
const story = `${setup} ${turn} ${ending}`;

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, story, "utf8");
