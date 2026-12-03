import { mkdirSync, writeFileSync } from "node:fs";

// Drama Queen Houseplant: one line, in the voice of a houseplant nobody
// has watered, testifying against its owner in court. The setup is the
// open accusation — the defendant watered the lawn, washed the car, and
// bathed the dog, everyone but the plant. The punch is the numbered
// exhibit: an empty pot, still waiting since March. Absurd precision
// (three watered things, one named month) over a groan-worthy pun, and
// the neglect is unmistakable in the line itself. Gate: 1–140 chars;
// this line is 135. No trailing newline: the size tie-break counts
// every byte.
const ENTRY =
  "Your Honour, the defendant watered the lawn, washed the car, and bathed the dog \u2014 Exhibit A is my empty pot, still waiting since March.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
