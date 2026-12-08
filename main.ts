import { mkdirSync, writeFileSync } from "node:fs";

// The joke is a counted self-contradiction: the boss outlaws reply-all,
// then commits the offence 14 times himself before lunch — and blames
// everyone else for the unread inbox his own spam created.
const entry =
  "He banned reply-all, then sent 14 reply-alls before lunch and asked why nobody reads his emails.";

// Gate: the entry must be 1–280 characters, not only whitespace.
if (entry.length < 1 || entry.length > 280 || entry.trim().length === 0) {
  throw new Error(
    `Entry must be 1-280 non-blank characters, got ${entry.length}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
