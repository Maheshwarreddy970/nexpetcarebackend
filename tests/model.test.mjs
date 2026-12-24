import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
import test from "node:test";
import { generate } from "../scripts/templates.mjs";
import {
  blankPage,
  insertBlock,
  draftKey,
  customHostname,
  definePage,
  duplicateSection,
  reconcilePage,
  removeSection,
  reorderSection,
  restoreSection,
  sectionKind,
  sectionOrder,
  slugify,
  starterPage,
  validatePage,
  visible,
} from "../src/lib/model.ts";

const block = (fields, enabled = true) => ({ fields, enabled, styles: {} });
const seed = {
  label: "Test",
  description: "Test template",
  pages: {
    home: {
      enabled: true,
      title: "Home",
      description: "",
      sections: {
        hero: block({ heading: "Original", image: "" }),
        more: block({ body: "" }),
      },
    },
  },
};
const Component = () => null;
const template = {
  industry: "test",
  slug: "test",
  seed,
  pages: { home: definePage({ default: Component }, "home", seed) },
};

test("template generator discovers new industry, template and pages without editing imports", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "nexpetcare-templates-"));
  try {
    const folder = path.join(dir, "example", "classic");
    mkdirSync(folder, { recursive: true });
    for (const file of [
      "seed.ts",
      "home.tsx",
      "about.tsx",
      "IGNORED.tsx",
      "helper.ts",
    ])
      writeFileSync(path.join(folder, file), "");
    const output = generate(dir);
    assert.match(output, /example\/classic\/home/);
    assert.match(output, /example\/classic\/about/);
    assert.doesNotMatch(output, /IGNORED|helper/);
    assert.ok(output.indexOf('"home":') < output.indexOf('"about":'));
    rmSync(path.join(folder, "home.tsx"));
    assert.throws(() => generate(dir), /requires home/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
test("existing edits stay, new sections default off, and home cannot be hidden", () => {
  const initial = starterPage(template, "home");
  assert.equal(
    template.pages.home.definition.sections.hero.fields.image,
    "image",
  );
  assert.equal(visible(initial.sections.more), false);
  const edited = {
    ...initial,
    enabled: false,
    sections: {
      hero: { ...initial.sections.hero, fields: { heading: "Edited" } },
    },
  };
  const result = reconcilePage(template, "home", edited);
  assert.equal(result.enabled, true);
  assert.equal(result.sections.hero.fields.heading, "Edited");
  assert.equal(result.sections.hero.fields.image, "");
  assert.equal(result.sections.more.enabled, false);
});
test("section ordering is stable and ignores duplicate and unknown values", () => {
  const initial = starterPage(template, "home");
  assert.deepEqual(
    sectionOrder({ ...initial, order: ["more", "unknown", "more"] }),
    ["more", "hero"],
  );
});
test("style and URL validation accepts approved choices and rejects deceptive URLs/classes", () => {
  const input = starterPage(template, "home");
  input.sections.hero.styles = { heading: "text-lg rounded-xl" };
  assert.equal(
    validatePage(template, "home", input).sections.hero.styles.heading,
    "text-lg rounded-xl",
  );
  input.sections.hero.fields.image = "javascript:alert(1)";
  assert.throws(() => validatePage(template, "home", input), /HTTPS/);
  input.sections.hero.fields.image = "";
  input.sections.hero.styles = { heading: "fixed inset-0" };
  assert.throws(() => validatePage(template, "home", input), /supported/);
});
test("URL naming helpers handle vanity hosts and slugs", () => {
  assert.equal(slugify("  Apex Shield / Studio! "), "apex-shield-studio");
  assert.equal(customHostname("studio.example.com"), true);
  assert.equal(customHostname("a.localhost"), false);
  assert.equal(customHostname("https://example.com"), false);
});

test("section copies keep their layout and survive deleting and restoring the original", () => {
  const initial = starterPage(template, "home");
  const copy = duplicateSection(initial, "hero", "copy-test");
  assert.equal(sectionKind(copy, "copy-test"), "hero");
  assert.deepEqual(sectionOrder(copy), ["hero", "copy-test", "more"]);
  const sorted = reorderSection(copy, "copy-test", "more");
  assert.deepEqual(sectionOrder(sorted), ["hero", "more", "copy-test"]);
  const removed = removeSection(sorted, "hero");
  const saved = validatePage(template, "home", removed);
  assert.equal(saved.sections.hero, undefined);
  assert.equal(saved.sections["copy-test"].fields.heading, "Original");
  const restored = restoreSection(
    saved,
    "hero",
    template.pages.home.definition,
  );
  assert.equal(restored.sections.hero.enabled, false);
  assert.deepEqual(sectionOrder(restored), ["more", "copy-test", "hero"]);
});

test("library sections retain only permitted fields and validate every link and image", () => {
  const page = insertBlock(
    starterPage(template, "home"),
    "block-split",
    "copy-library",
    "hero",
  );
  assert.equal(sectionOrder(page)[0], "copy-library");
  const section = page.sections["copy-library"];
  section.fields.heading = "Custom section";
  section.fields.ignored = "unknown";
  const result = validatePage(template, "home", page);
  assert.equal(
    result.sections["copy-library"].fields.heading,
    "Custom section",
  );
  assert.equal(result.sections["copy-library"].fields.ignored, undefined);
  section.fields["button-link"] = "javascript:alert(1)";
  assert.throws(() => validatePage(template, "home", page), /HTTPS/);
  section.fields["button-link"] = "/about";
  section.fields.image = "data:text/html,abc";
  assert.throws(() => validatePage(template, "home", page), /HTTPS/);
  assert.equal(insertBlock(page, "constructor", "copy-unsupported"), page);
});
test("blank pages are private and template draft keys cannot collide with custom pages", () => {
  const blank = blankPage("New");
  assert.equal(blank.enabled, false);
  assert.equal(sectionOrder(blank).length, 0);
  assert.notEqual(
    draftKey("classic", "home", false),
    draftKey("studio", "home", false),
  );
  assert.equal(
    draftKey("classic", "news", true),
    draftKey("studio", "news", true),
  );
  assert.notEqual(
    draftKey("classic", "news", true),
    draftKey("classic", "news", false),
  );
});
