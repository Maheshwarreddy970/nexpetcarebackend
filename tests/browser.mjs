import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const origin = process.env.BASE_URL;
assert.equal(process.env.NEXPETCARE_LOCAL_DEMO, "1", "Run with yarn test:browser");
assert.equal(origin, "http://127.0.0.1:35481");
const dash = "/dashboard/auto-detailing/qa-test";
(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : { channel: "chrome" }),
    headless: true,
  });
  const p = await browser.newPage({ viewport: { width: 1380, height: 890 } });
  try {
    p.setDefaultTimeout(8000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message.slice(0, 150)));
    const goto = async (path) => {
      const res = await p.goto(origin + path);
      assert.equal(res.status(), 200);
      await p.waitForTimeout(300);
    };
    const button = (name) => p.getByRole("button", { name, exact: true });
    const click = (name) => button(name).click();
    const input = (name) => p.getByLabel(name, { exact: true });
    const frame = () => p.frameLocator("iframe").first();
    const checkWidth = async (value) => {
      await p.waitForFunction(
        (width) =>
          document.querySelector(".section-size strong")?.textContent ===
          String(width),
        value,
      );
    };
    await goto("/");
    await p.locator("#templates").scrollIntoViewIfNeeded();
    const classic = p.locator(".template-link").filter({ hasText: "Classic" });
    await classic
      .frameLocator("iframe")
      .getByText("Clean is only the beginning.")
      .waitFor();
    await click("Edit Heading");
    await p.waitForFunction(
      () =>
        document.activeElement
          ?.closest("[data-field]")
          ?.getAttribute("data-field") === "heading",
    );
    await p.getByRole("textbox", { name: "Heading" }).fill("A trip of our own");
    await p.getByRole("link", { name: "Open editor" }).click();
    await frame().getByText("A trip of our own").waitFor();
    await click("Assets");
    await button("Cover").waitFor();
    await click("Layers");
    await click("Insert text");
    assert.equal(await p.locator(".layer-row").count(), 5);
    await click("Undo");
    assert.equal(await p.locator(".layer-row").count(), 4);
    await p.setViewportSize({ width: 390, height: 844 });
    await click("Phone");
    await click("Inspector");
    await checkWidth(390);
    await p.setViewportSize({ width: 1380, height: 890 });
    console.log(
      "gallery thumbnails, field navigation, insert, sample transfer and mobile inspection passed",
    );
    await goto("/root-admin/add-client");
    await input("Admin password").fill(process.env.ROOT_ADMIN_PASSWORD);
    await click("Sign in");
    await input("Business name").fill("QA test");
    await input("Client email").fill("qa@example.com");
    await p.getByRole("button", { name: /Create website/ }).click();
    await p.locator("code").first().waitFor();
    const code = await p.locator("code").first().innerText();
    assert.equal(code.length, 32);
    await goto("/");
    await click("Sign in");
    await input("Site ID").fill("qa-test");
    await input("Access code").fill(code);
    await p.locator("dialog").getByRole("button", { name: "Sign in" }).click();
    await p.waitForURL(origin + dash);
    assert.equal(
      (await p.context().cookies()).filter((c) => c.name === "nexpetcare_root")
        .length,
      0,
    );
    await p.getByRole("link", { name: "Edit Home", exact: true }).click();
    await frame().locator("#hero").waitFor();
    await checkWidth(1200);
    const zoom = button("Actual size");
    const initialZoom = await zoom.innerText();
    await click("Zoom in");
    assert.ok(parseInt(await zoom.innerText(), 10) > parseInt(initialZoom, 10));
    await click("Actual size");
    assert.equal(await zoom.innerText(), "100%");
    await click("Fit to canvas");
    assert.equal(await zoom.innerText(), initialZoom);
    await click("Responsive preview");
    assert.equal(await frame().locator(".selection-box").count(), 0);
    await click("Exit preview");
    await frame().locator(".selection-box").waitFor();
    console.log(
      "provisioning, owner login, separation, zoom and preview passed",
    );
    await input("Heading").fill("A private change");
    await frame().getByText("A private change").waitFor();
    await p.getByLabel("Text size").selectOption("text-lg");
    await p.waitForTimeout(180);
    const font = await frame()
      .locator("h1")
      .evaluate((node) => getComputedStyle(node).fontSize);
    console.log("overridden heading size", font);
    assert.equal(font, "18px");
    await click("Phone");
    await p.locator('iframe[title="Phone preview"]').waitFor();
    assert.equal(
      await frame()
        .locator("html")
        .evaluate((n) => n.clientWidth),
      390,
    );
    await checkWidth(390);
    await click("Tablet");
    await p.locator('iframe[title="Tablet preview"]').waitFor();
    assert.equal(
      await frame()
        .locator("html")
        .evaluate((n) => n.clientWidth),
      768,
    );
    await checkWidth(768);
    await click("Desktop");
    await frame().locator("#services").click();
    await button("Services").waitFor();
    assert.equal(await button("Services").getAttribute("aria-pressed"), "true");
    await p
      .locator('[title="Drag to reorder"]')
      .first()
      .dragTo(p.locator(".layer-row").nth(1));
    assert.match(await p.locator(".layer-row").first().innerText(), /Services/);
    await click("Undo");
    assert.match(await p.locator(".layer-row").first().innerText(), /Hero/);
    await click("Redo");
    assert.match(await p.locator(".layer-row").first().innerText(), /Services/);
    await click("Add section");
    const from = await button("Question").boundingBox(),
      dest = await frame().locator("#services").boundingBox();
    await p.mouse.move(from.x + 15, from.y + 10);
    await p.mouse.down();
    await p.mouse.move(dest.x + 90, dest.y + 30, { steps: 22 });
    await p.mouse.move(dest.x + 100, dest.y + 40, { steps: 4 });
    await p.mouse.up();
    await p.waitForTimeout(300);
    assert.equal(await p.locator(".layer-row").count(), 5);
    await click("Save draft");
    await button("Draft saved").waitFor();
    await p.reload();
    await frame().getByText("A private change").waitFor({ state: "attached" });
    const live = async (path) => (await p.request.get(origin + path)).text();
    assert.doesNotMatch(await live("/qa-test"), /A private change/);
    await click("Publish");
    await p.getByText("Published", { exact: true }).waitFor();
    assert.match(await live("/qa-test"), /A private change/);
    console.log(
      "responsive widths, canvas selection, drag/drop, undo, draft, publication passed",
    );
    await goto(dash);
    await click("New page");
    await input("Title").fill("Fleet");
    await click("Create and edit");
    await p.waitForURL(`${origin}${dash}/edit/fleet`);
    await click("Cover");
    await input("Heading").fill("Fleet care");
    await click("Publish");
    await p.getByText("Published", { exact: true }).waitFor();
    assert.match(await live("/qa-test/fleet"), /Fleet care/);
    await goto(dash);
    await click("Blog");
    await click("New post");
    await input("Title").fill("Our work");
    await click("Create and edit");
    await p.waitForURL(`${origin}${dash}/edit/our-work`);
    await input("Body").fill("Ready for the road.");
    await click("Publish");
    await p.getByText("Published", { exact: true }).waitFor();
    assert.match(await live("/qa-test/blog/our-work"), /Ready for the road/);
    await p
      .getByRole("navigation", { name: "Site pages" })
      .getByRole("link", { name: "Home" })
      .click();
    await p.waitForURL(`${origin}${dash}/edit/home`);
    await goto("/qa-test/contact");
    await input("Your name").fill("Visitor");
    await input("Email").fill("visitor@example.com");
    await input("Message").fill("Paint care request");
    await click("Send message");
    await p.getByText(/Your message has been sent/).waitFor();
    await goto(dash);
    await p.getByRole("button", { name: /Inbox/ }).click();
    await p.getByText("Paint care request").waitFor();
    await click("Settings");
    await p
      .getByRole("combobox", { name: "Heading font" })
      .selectOption("serif");
    await p.getByRole("combobox", { name: "Navigation" }).selectOption("dark");
    await click("Update business details");
    await p.getByText("Business details published.").waitFor();
    await goto("/qa-test");
    assert.equal(
      await p.locator(".tenant-site").getAttribute("data-header"),
      "dark",
    );
    console.log("blank page, post, private inbox and settings passed");
    for (const path of [
      "/",
      dash,
      `${dash}/edit/home`,
      "/preview?template=blank",
      "/qa-test",
      "/qa-test/contact",
      "/qa-test/blog",
    ]) {
      await goto(path);
      for (const width of [320, 375, 640, 768, 980, 1024, 1280, 1600]) {
        await p.setViewportSize({ width, height: 840 });
        await p.waitForTimeout(60);
        const measured = await p.evaluate(() =>
          Math.max(
            document.body.scrollWidth,
            document.documentElement.scrollWidth,
            document.querySelector(".editor-top")?.scrollWidth || 0,
          ),
        );
        assert.ok(
          measured <= width + 1,
          `Horizontal overflow on ${path} at ${width}px, measured ${measured}px`,
        );
      }
    }
    assert.equal(errors.length, 0, errors.join(","));
    console.log("viewport audit complete");
  } catch (e) {
    console.error("Failure", p.url(), e.message.slice(0, 550));
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
