import test from "node:test";
import assert from "node:assert/strict";
import { errorMiddleware } from "./errorMiddleware.js";

const invokeErrorMiddleware = (error) => {
  const response = {
    headersSent: false,
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
  const originalConsoleError = console.error;
  console.error = () => {};

  try {
    errorMiddleware(error, {}, response, () => {});
  } finally {
    console.error = originalConsoleError;
  }

  return response;
};

test("does not expose internal messages for unexpected server errors", () => {
  const response = invokeErrorMiddleware(
    new Error("database credentials must not be sent to clients")
  );

  assert.equal(response.statusCode, 500);
  assert.deepEqual(response.body, { message: "Something went wrong." });
});

test("returns conflict for duplicate-key errors without exposing indexed values", () => {
  const response = invokeErrorMiddleware({
    code: 11000,
    keyValue: { email: "private@example.com" },
  });

  assert.equal(response.statusCode, 409);
  assert.deepEqual(response.body, {
    message: "A record with these details already exists.",
  });
});

test("returns field-level validation messages without raw error objects", () => {
  const response = invokeErrorMiddleware({
    name: "ValidationError",
    errors: {
      email: { message: "Please provide a valid email address.", value: "invalid" },
    },
  });

  assert.equal(response.statusCode, 400);
  assert.deepEqual(response.body, {
    message: "Validation error.",
    errors: { email: "Please provide a valid email address." },
  });
});
