const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage();
    await p.goto(process.argv[2] || "http://localhost:3103", {
      waitUntil: "networkidle",
    });
    for (const [width, height] of [
      [1366, 640],
      [1280, 600],
      [1024, 500],
      [960, 540],
      [1440, 768],
      [390, 844],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      await p.waitForTimeout(450);
      for (let step = 0; step < 6; step++) {
        await p.evaluate((i) => {
          const el = document.querySelector("#how");
          scrollTo(
            0,
            scrollY +
              el.getBoundingClientRect().top +
              ((el.offsetHeight - innerHeight) * i) / 5,
          );
        }, step);
        await p.waitForFunction(
          (n) =>
            document
              .querySelector(".tour small")
              .textContent.endsWith(String(n)),
          step + 1,
          { timeout: 3000 },
        );
        const [y, top, bottom] = await p.evaluate(() =>
          [".tour", ".tour small", ".tour .switch"].map(
            (s, i) =>
              document.querySelector(s).getBoundingClientRect()[
                i === 2 ? "bottom" : "top"
              ],
          ),
        );
        assert(
          Math.abs(y) < 2 && top >= 74 && bottom <= height,
          JSON.stringify({ width, height, step, y, top, bottom }),
        );
      }
      console.log(width, height, "all stages passed");
    }
  } finally {
    await b.close();
  }
})();
