// The Worst Excuse for Replying k to a Three-Paragraph Message
// Entry: one funny one-line excuse, written to /output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, not only whitespace, single line.
import { writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";

// The excuse: specific (cat on the keyboard), vivid (a heartfelt reply
// drafted, one survivor), punchline-shaped (the only survivor was k).
// Why this beats a generic line: it names a concrete scene, escalates
// (read twice, drafted a reply), then twists to a one-letter survivor.
const ENTRY =
  "I read all three paragraphs twice, drafted a heartfelt reply, then my cat sat on the keyboard and the only survivor was k.";

const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (chars < 1 || chars > 280) throw new Error(`char count ${chars} out of gate 1-280`);
if (ENTRY.trim().length === 0) throw new Error("entry is only whitespace");
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
const md5 = createHash("md5").update(ENTRY, "utf8").digest("hex");
console.log(`chars=${chars} bytes=${bytes} md5=${md5}`);
console.log(ENTRY);
