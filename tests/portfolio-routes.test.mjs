import assert from "node:assert/strict";
import { test } from "node:test";
import content from "../src/data/portfolio-content.json" with { type: "json" };
import { getAdjacent, resolveLegacyHash, searchEntries } from "../src/lib/portfolio-routes.ts";
import { contactSchema } from "../src/lib/contact-schema.ts";

const slugs = content.projects.map(({ slug }) => slug);

test("maps old section hashes to their new pages", () => {
  assert.equal(resolveLegacyHash("#projects", slugs), "/work");
  assert.equal(resolveLegacyHash("#skills", slugs), "/stack");
  assert.equal(resolveLegacyHash("#contact", slugs), "/contact");
});

test("maps old project hashes to project pages", () => {
  assert.equal(resolveLegacyHash("#forgemesh", slugs), "/work/forgemesh");
});

test("ignores empty, unknown and inherited hashes", () => {
  for (const hash of ["", "#", "#main", "#constructor"]) {
    assert.equal(resolveLegacyHash(hash, slugs), null);
  }
});

test("finds entries by label or keyword regardless of case and word order", () => {
  const entries = [
    { label: "Stack", href: "/stack", keywords: "RabbitMQ Redis" },
    { label: "Customer Portal", href: "/work/customer-portal", keywords: "Chargebee" },
  ];

  assert.deepEqual(searchEntries(entries, " rabbitmq ").map(({ href }) => href), ["/stack"]);
  assert.deepEqual(searchEntries(entries, "portal customer").map(({ href }) => href), ["/work/customer-portal"]);
  assert.equal(searchEntries(entries, "").length, 2);
  assert.equal(searchEntries(entries, "nothing here").length, 0);
});

test("returns neighbouring items and stops at both ends", () => {
  const items = [{ slug: "a" }, { slug: "b" }, { slug: "c" }];

  assert.deepEqual(getAdjacent(items, "b"), { previous: items[0], next: items[2] });
  assert.deepEqual(getAdjacent(items, "a"), { previous: undefined, next: items[1] });
  assert.deepEqual(getAdjacent(items, "c"), { previous: items[1], next: undefined });
  assert.deepEqual(getAdjacent(items, "missing"), { previous: undefined, next: undefined });
});

test("every project has a unique, URL-safe slug", () => {
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/);
});

test("accepts a contact message without a phone number", () => {
  const valid = { name: "Test Person", email: "test@example.com", phoneNumber: "", message: "Hello there, Anish." };

  assert.equal(contactSchema.safeParse(valid).success, true);
  assert.equal(contactSchema.safeParse({ ...valid, phoneNumber: "+971 50 000 0000" }).success, true);
});

test("rejects malformed contact messages", () => {
  const valid = { name: "Test Person", email: "test@example.com", phoneNumber: "", message: "Hello there, Anish." };

  for (const change of [{ name: " " }, { email: "nope" }, { phoneNumber: "123" }, { message: "Hi" }, { message: "x".repeat(5001) }]) {
    assert.equal(contactSchema.safeParse({ ...valid, ...change }).success, false);
  }
});
