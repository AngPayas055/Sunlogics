# Sunlogics · independent proposal

Use Node 22. From frontend run npm ci, then npm run dev and open http://localhost:3000. For production run npm run build and npm start. Select frontend as the Vercel root with the Next.js preset. No credentials required.

The opening scene uses original AI-generated WebP art and CSS lighting. The scroll tour uses a separate procedural Three.js model with illustrative energy paths. No external models or textures are required. Reduced motion fixes the camera. A static image sits behind the scene during loading and on rendering failure.

Company background and service categories come from https://sunlogics.com.au/ and its About Us page. Gallery images are concepts. The form only changes local UI state. Calculator assumptions are in app/Forms.tsx and visible in the calculator.

For a Chrome smoke test start production with npm start -- -p 3098 then run node check.cjs. Requires Chrome installed. Review the three screenshots and console output. Check other browser engines and physical devices before publishing.

## Refined homepage checks

Run npm run lint, npm run typecheck and npm run build. Start with npm start -- -p 3102. With installed Chrome and Playwright Firefox and WebKit (npx playwright install firefox webkit), run node qa.cjs. This exercises the calculator, mobile navigation, day/night view, service handoff, form validation and demo confirmation at three sizes. WebKit approximates Safari. For new fallback renders, run a development server on 3101 and use node capture.cjs.

The tour uses an illustrative hybrid DC-coupled system. Readings are instantaneous kW examples ignoring conversion losses. The calculator separately models daily energy in kWh including battery round-trip losses. Neither predicts site-specific outcomes.
