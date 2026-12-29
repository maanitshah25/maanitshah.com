import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";

test("the resume page matches the PDF", () => {
  const pdf = readFileSync(new URL("../public/resume.pdf", import.meta.url));
  const preview = JSON.parse(readFileSync(new URL("../app/resume/resume.json", import.meta.url), "utf8"));
  assert.equal(
    preview.sha256,
    createHash("sha256").update(pdf).digest("hex"),
    "resume.pdf changed. Run: osascript -l JavaScript scripts/resume-preview.js"
  );
});
