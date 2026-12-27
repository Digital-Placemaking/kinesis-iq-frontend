# KinesisIQ Inc. public website

The public pages explain governed predictive intelligence. KinesisIQ identifies changing conditions and likely trajectories. Aporia evaluates the evidence behind predictions, recommendations and actions before execution. People make the final decision.

## Page and source map

| Route | Editorial source | Implementation |
| --- | --- | --- |
| `/` | KinesisIQ Home Page and the Predictive Enterprise Intelligence handout | The Toronto skyline leads to the supplied architecture graphic. Enterprise applications, evidence checks, deployments and research follow. Keep the authentication callback handler mounted. |
| `/about-us` | About Page and KINESISIQ + APORIA Handout V.2 | Compares reporting with foresight, follows events through to developing conditions, explains Aporia and lists applications and fieldwork. |
| `/how-it-works` | How It Works Page, Transportation with Architecture Diagram, Civic Predictive Intelligence and Predictive Enterprise Intelligence | Links to transportation, civic and enterprise use cases. The crossing scenario is illustrative. Its numbers are examples, independent of the Blue Water Bridge pilot. |
| `/contact` | Existing contact workflow | The query string `?interest=demo` selects a demo request. Both forms call `submitContactForm`. |
| `/demo/business-sentiment` | Simulated Toronto business survey | Primary demo from the header, footer and homepage. The survey has its own navigation. Responses added in the demo stay in memory. |
| `/demo` | Mobile survey demo | Uses the shared survey card in demo mode. The sample coupon and answers stay in memory. |
| `/demo/index` | All demos | Links to the business survey, mobile flow and reporting dashboard. |
| `/demo/reporting` | Existing dashboard and sample data | Keep dashboard statistics separate from real deployments and research findings. The compact phone preview intentionally shows fewer charts. |

The handout copy is edited for the web. Shared explanations appear once per page. Keep evidence qualifications and the distinction between city open data, a paid pilot and academic research. Check pilot status and permission for attributed quotations before publishing changes.

## Search visibility

The public host is `https://www.kinesisiq.ca`. The separate workspace at `https://app.kinesisiq.ca/` directs visitors to their organization's sign-in link and stays out of the public sitemap.

- Maintain titles, descriptions, social images and canonical paths in `lib/public-site.ts`. Each marketing page calls `publicMetadata`. Next.js generates `/sitemap.xml` from the same list and `/robots.txt` points to it.
- Only canonical marketing paths belong in that list. Demo requests use the contact canonical. Active tenant landing pages retain their own indexing policy. The root layout defaults to `noindex` so new operational pages stay out of search.
- Keep image descriptions in sync with the artwork. When replacing a linked diagram, preserve the original URL with a permanent redirect in `next.config.ts`.
- After `npm run build`, start the preview with `npm run start -- --hostname 127.0.0.1 --port 3147`. In another terminal, run `node --test tests/seo.integration.mjs`. Set `SEO_TEST_ORIGIN` to test another preview or the deployed site. The expected canonical host stays the same.

## Components and design

- `app/components/PublicLayout.tsx` selects the public routes. Tenant and admin screens manage their own chrome. Several include the shared footer directly.
- `app/components/marketing/Brand.tsx` supplies the shared navigation list and KinesisIQ Inc. wordmark.
- `Content.tsx` holds diagrams, native disclosure lists, Aporia, fieldwork and closing links. `Enterprise.tsx` is shared between Home and How It Works.
- `Skyline.tsx` and `waterfront.ts` use the [Toronto site](https://kinesisiq-toronto.breathtakingray6.chatgpt.site/) v8 artwork and animation. Keep `toronto-waterfront.webp` and `toronto.bin` together in `public/images/kinesisiq`. The image and point cloud share a 1.8 aspect ratio and the same camera origin. WebGL animates seven streams with pointer parallax and scroll-driven dispersion. Canvas 2D provides the fallback. Reduced motion shows the original still. The home page links to the derived OpenStreetMap data in `toronto.geo.json` (ODbL).
- `IntelligenceFlow.tsx` presents the same five stages at `#how` on Home and How It Works. The particle formations in `signal-flow.ts` illustrate events, measures, indicators, predictions and governed intelligence. The default walkthrough uses no sample dataset. The fallback for browsers without Canvas shows the same process.
- `Example.tsx` contains the optional crossing chart and its sample data. It opens only in the transportation section on How It Works.
- `marketing.css` scopes public typography and colour to KinesisIQ components. Use navy backgrounds, logo orange (`#f98600`) for text highlights and button fills. The mobile menu starts at 980px and columns stack at 800px.
- [Image sources and generation prompts](docs/art-direction.md) cover the artwork in `public/images/kinesisiq/`. The supplied diagrams open at their original resolution. Keep the adjacent text meaningful on its own.

## Running and checking

Use the project environment described in the README. The application proxy expects the Supabase configuration even on public routes. Contact delivery uses `RESEND_API_KEY`. Set `CONTACT_TO_EMAIL` to the approved sales inbox. When omitted, the existing recipient remains in effect. Verify sender and recipient configuration in Resend before using the form in production.

Run `npm ci`, then `npm run dev`. Use `npm run build` for a production compile and type check.

1. At phone and desktop widths, visit all public routes. Check the logo, menu, section anchors, demo and return link.
2. Check that the skyline lights continue moving past the five-second mark without a visible jump. Scroll down and back up to check the light trails stay aligned with the skyline. With reduced motion enabled, verify that the parallax and lights are both off.
3. Open full-size diagrams and expand the application examples. Scroll through all five stages in both directions and try the chapter links. Check that the crossing chart appears only after opening the transportation example. Check the pinned graphic on desktop and phone widths, including with reduced motion enabled.
4. Check both form modes and required fields. Use a configured test mailbox for delivery tests.
5. Confirm that admin sign-in has no public navigation and the demo has only one header and footer.
