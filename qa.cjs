const pw = require("playwright"),
  assert = require("node:assert/strict"),
  sharp = require("sharp");
async function test(engine, width, height) {
  const b = await pw[engine].launch(
    engine === "chromium"
      ? { channel: "chrome", args: ["--enable-unsafe-swiftshader"] }
      : {},
  );
  try {
    const p = await b.newPage({
      viewport: { width, height },
      reducedMotion: width === 768 ? "reduce" : "no-preference",
    });
    p.setDefaultTimeout(8000);
    p.on("pageerror", (e) => console.error(engine, e.message));
    await p.goto("http://localhost:3102", { waitUntil: "networkidle" });
    const snap = async (name) =>
      sharp(await p.screenshot())
        .resize(width > 900 ? 600 : 300)
        .png()
        .toFile(engine + name + ".png");
    if (width < 1024) await p.click("#menu");
    await p.click('nav a[href="#how"]');
    await p.waitForTimeout(1300);
    await p.click(".tour .switch");
    await p.waitForTimeout(500);
    assert.equal(await p.getAttribute(".tour .switch", "aria-pressed"), "true");
    await snap("tour");
    console.log(engine, "WebGL", await p.locator("canvas").count());
    await p.fill("#savings input[type=number]", "10");
    assert.equal(await p.inputValue("input[type=range]"), "10");
    assert.match(await p.innerText(".result h2"), /120/);
    await p.evaluate(() => document.querySelector("#savings").scrollIntoView());
    await snap("bill");
    await p.locator("#solutions .row").nth(2).click();
    await p.waitForSelector('#solutions .cta:has-text("Battery Storage")');
    await p.click("#solutions .cta");
    await p.waitForFunction(
      () => document.querySelectorAll("fieldset input")[2].checked,
    );
    await p.click("form button");
    assert(await p.locator("form:invalid").count());
    for (const [i, v] of [
      "A",
      "a@example.com",
      "0412345678",
      "4000",
      "200",
    ].entries())
      await p.locator("form input").nth(i).fill(v);
    await p.click("form button");
    await p.waitForSelector("#quote [role=status]");
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    console.log(engine, width, "passed");
  } finally {
    await b.close();
  }
}
Promise.all([
  test("chromium", 1440, 900),
  test("firefox", 768, 1024),
  test("webkit", 390, 844),
]).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
