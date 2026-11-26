import { mkdirSync, writeFileSync } from "node:fs";
// Said with total confidence and zero awareness.
const LINE = "Your password is 'password123', isn't it? I read it while you were typing.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
