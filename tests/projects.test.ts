import { test } from "node:test";
import assert from "node:assert/strict";
import { projects } from "../data/projects.ts";

test("projects list is not empty", () => {
  assert.ok(projects.length > 0);
});

test("every project has a name, a GitHub url and a description", () => {
  for (const p of projects) {
    assert.equal(typeof p.name, "string");
    assert.ok(p.name.trim().length > 0, "name is empty");
    assert.match(p.url, /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/, `bad url for ${p.name}`);
    assert.equal(typeof p.description, "string");
    assert.ok(p.description.trim().length > 0, `description is empty for ${p.name}`);
  }
});

test("project names are unique", () => {
  const names = projects.map((p) => p.name);
  assert.equal(new Set(names).size, names.length);
});
