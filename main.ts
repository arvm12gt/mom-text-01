import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "EMMA DONT TELL DAD I BACKED INTO HIS TRUCK AGAIN. WHY ARE 14 PEOPLE IN THIS CHAT. WHY IS DAD TYPING";

function writeEntry(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${line.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

writeEntry(LINE);
console.log(LINE);
