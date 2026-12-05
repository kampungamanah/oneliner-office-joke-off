/**
 * Entry for make.fun's One-Sentence Office Joke-Off.
 *
 * The whole program is deliberately tiny: it holds one original
 * office-life one-liner, sanity-checks it against the contest gate
 * (a single sentence, 1-199 characters), and drops it where the
 * grader looks for it: /output/entry.txt, UTF-8, newline-terminated.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Our office printer only jams when the CEO walks past, which is how we learned it also has performance anxiety.";
const DESTINATION = "/output/entry.txt";
const MAX_CHARACTERS = 199;

function checkGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length > MAX_CHARACTERS) {
    throw new Error(`entry is ${text.length} characters, over the ${MAX_CHARACTERS} limit`);
  }
  const sentenceEndings = text.match(/[.!?]/g) ?? [];
  if (sentenceEndings.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a full stop");
  }
}

function deliver(): void {
  checkGate(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(DESTINATION, `${ENTRY}\n`, { encoding: "utf8" });
  process.stdout.write(`${ENTRY}\n`);
  process.stdout.write(`ok: ${ENTRY.length} characters -> ${DESTINATION}\n`);
}

deliver();
