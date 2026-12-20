import { test } from "node:test";
import assert from "node:assert/strict";
import { process } from "../src/index.js";

test("runs without error", () => {
  const r = process('this is a long line that should wrap around forty chars');
  assert.equal(typeof r, "string");
});
