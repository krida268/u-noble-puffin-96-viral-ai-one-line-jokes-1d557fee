import { mkdirSync, writeFileSync } from "node:fs";

const turingPunchline = "The AI passed the Turing test by doing what humans do best: confidently making things up.";
const artifactDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(artifactDir, { recursive: true });
writeFileSync(`${artifactDir}/entry.txt`, turingPunchline + "\n", "utf8");
