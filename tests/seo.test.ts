import { test } from "node:test";
import assert from "node:assert/strict";
import { site } from "../data/profile.ts";
import { pageMetadata, shareImage } from "../data/seo.ts";

const meta = pageMetadata({ title: "Work", description: "Selected work.", path: "/work" });

test("canonical and og:url point at the page, not the home page", () => {
  assert.deepEqual(meta.alternates, { canonical: "/work" });
  assert.equal(meta.openGraph?.url, "/work");
});

test("share title and description are the page's own", () => {
  assert.equal(meta.title, "Work");
  assert.equal(meta.openGraph?.title, `Work · ${site.name}`);
  assert.equal(meta.openGraph?.description, "Selected work.");
  assert.equal(meta.twitter?.title, `Work · ${site.name}`);
  assert.equal(meta.twitter?.description, "Selected work.");
});

test("keeps the site-wide Open Graph fields the layout would otherwise lose", () => {
  assert.equal(meta.openGraph?.siteName, site.name);
  assert.equal(meta.openGraph?.locale, "en_GB");
  assert.equal(meta.twitter && "card" in meta.twitter && meta.twitter.card, "summary_large_image");
});

test("every page carries the 1200x630 share image", () => {
  assert.deepEqual(meta.openGraph?.images, [shareImage]);
  assert.deepEqual(meta.twitter?.images, [shareImage]);
  assert.equal(shareImage.url, "/og.png");
  assert.equal(shareImage.width / shareImage.height, 1200 / 630);
});

test("rejects a relative path", () => {
  assert.throws(() => pageMetadata({ title: "X", description: "Y", path: "work" }), /must start with/);
});
