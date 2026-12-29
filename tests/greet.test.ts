import { strictEqual } from "node:assert/strict";
import { test } from "node:test";
import { greet, hello, version } from "../src/index.ts";

test("greet returns a personalized greeting", () => {
  strictEqual(greet("Ada"), "Hello, Ada!");
});

test("greet trims surrounding whitespace and preserves internal spaces", () => {
  strictEqual(greet("  Ada Lovelace  "), "Hello, Ada Lovelace!");
});

test("greet handles an empty name", () => {
  strictEqual(greet(""), "Hello, stranger!");
});

test("greet handles whitespace-only names", () => {
  strictEqual(greet("  \t\n  "), "Hello, stranger!");
});

test("existing exports retain their values", () => {
  strictEqual(hello, "world");
  strictEqual(version, "1.1.0");
});
