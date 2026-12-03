import { mkdirSync, writeFileSync } from "node:fs";

// Name the Group Chat Between You and the Judge AI.
// The chat is just two members — me and the judge — and the joke is that
// there is nobody else in the room to see what the verdict does to me.
const ENTRY = "me, the judge, and 0 witnesses";

// The brief allows 1-140 chars; refuse to write an entry outside it
// rather than submitting an invalid name.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`Entry must be 1-140 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
