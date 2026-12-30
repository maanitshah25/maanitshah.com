import assert from "node:assert/strict";
import { test } from "node:test";
import { stripDashes } from "./caesar-voice.ts";

const cases = [
  ["He's building ASAI — an athlete-performance platform.", "He's building ASAI, an athlete-performance platform."],
  ["He's building Straw—it does scheduling.", "He's building Straw, it does scheduling."],
  ["He grew up in Dubai – and loves it.", "He grew up in Dubai, and loves it."],
  ["He was there 2024–2026.", "He was there 2024 to 2026."],
  ["Yep. — He graduated.", "Yep. He graduated."],
  ["He's still working on it —", "He's still working on it."],
  ["— Signal\n– ASAI", "Signal\nASAI"],
  ["He likes music - a lot.", "He likes music, a lot."],
  ["Here: https://www.linkedin.com/in/maanit-shah", "Here: https://www.linkedin.com/in/maanit-shah"],
  ["Plain text stays the same.\nSo do line breaks.", "Plain text stays the same.\nSo do line breaks."],
];

for (const [input, expected] of cases) {
  test(JSON.stringify(input), () => assert.equal(stripDashes(input), expected));
}

test("no em or en dash survives in any position", () => {
  for (const dash of ["\u2012", "\u2013", "\u2014", "\u2015"]) {
    for (const text of [dash, `a${dash}b`, `a ${dash} b`, `1${dash}2`, `${dash}a`, `a${dash}`, `a.${dash}${dash}b`, `a${dash}\n${dash}b`, `1 ${dash}${dash} 2`]) {
      assert.doesNotMatch(stripDashes(text), /[\u2012-\u2015]/, JSON.stringify(text));
    }
  }
});
