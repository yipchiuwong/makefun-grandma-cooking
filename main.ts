import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "It's very... modern, sweetheart - in my day we called this 'the dog gets a treat tonight.'";
writeFileSync(out + "/entry.txt", entry + "\n");
