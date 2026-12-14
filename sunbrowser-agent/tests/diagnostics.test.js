"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const {
  isSkoolUrl,
  parseSafeUrl,
  sanitizeUrl
} = require("../src/diagnostics");

test("diagnostics are scoped to the two Skool origins", () => {
  assert.equal(isSkoolUrl("https://www.skool.com/z4-clients/classroom/abc?secret=1"), true);
  assert.equal(isSkoolUrl("https://files.skool.com/video/abc?token=secret"), true);
  assert.equal(isSkoolUrl("https://example.com/"), false);
});

test("diagnostic URLs drop query strings and fragments", () => {
  assert.equal(
    sanitizeUrl("https://www.skool.com/z4-clients/classroom/abc?md=private#section"),
    "https://www.skool.com/z4-clients/classroom/abc"
  );
  assert.deepEqual(parseSafeUrl("not a url"), {
    origin: "",
    pathname: "",
    safe: ""
  });
});
