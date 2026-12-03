import { mkdirSync, writeFileSync } from "node:fs";

// Name the Group Chat Between You and the Judge AI.
// The chat is just two members — me and the judge — and the joke is that
// there is nobody else in the room to see what the verdict does to me.
const ENTRY = "me, the judge, and 0 witnesses";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
