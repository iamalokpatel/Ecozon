import test from "node:test";
import assert from "node:assert/strict";
import { isValidEmail, normalizeEmail } from "./validate.js";

test("accepts common and standards-compliant email forms", () => {
  for (const email of [
    "shopper@example.com",
    "first.last+orders@sub.example.co.uk",
    "o'hara@example.museum",
    "user@xn--bcher-kva.example",
  ]) {
    assert.equal(isValidEmail(email), true, email);
  }
});

test("rejects malformed, oversized, and non-public email domains", () => {
  for (const email of [
    "",
    "not-an-email",
    "user..name@example.com",
    ".user@example.com",
    "user.@example.com",
    "user@-example.com",
    "user@example-.com",
    "user@example.c",
    "user@localhost",
    "user@@example.com",
    `${"a".repeat(65)}@example.com`,
    `user@${"a".repeat(64)}.example`,
    `${"a".repeat(243)}@example.com`,
  ]) {
    assert.equal(isValidEmail(email), false, email);
  }

  assert.equal(isValidEmail(null), false);
  assert.equal(isValidEmail(123), false);
});

test("normalizes whitespace and case without accepting non-string values", () => {
  assert.equal(normalizeEmail("  Shopper+Orders@Example.COM  "), "shopper+orders@example.com");
  assert.equal(normalizeEmail(null), "");
});
