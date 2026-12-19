const { chromium } = require("playwright"),
  sharp = require("sharp");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1640, height: 1050 } });
    p.on("pageerror", (e) => console.log(e.message));
    await p.goto("http://localhost:3101/#how", { timeout: 90000 });
    await p.locator(".scene canvas").waitFor({ timeout: 60000 });
    for (const mode of ["day", "night"]) {
      await p.waitForTimeout(2000);
      await sharp(await p.locator(".scene").screenshot())
        .webp()
        .toFile("public/" + mode + ".webp");
      await sharp(await p.screenshot())
        .resize(740)
        .png()
        .toFile(mode + ".png");
      await p.locator(".tour .switch").click();
    }
  } finally {
    await b.close();
  }
})();
