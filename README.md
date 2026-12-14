# Bliss Tours

A private travel-atlas pitch for exploring India. The site is built with Astro and TypeScript and produces static HTML for every destination, journey and journal story. Photography, boundary geometry, fonts and scripts are served locally.

## Run locally

Use Node.js 24.16 or later in the 24.x series. The checked-in lockfile records the tested dependencies. From this directory run:

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd run preview
```

Open **http://127.0.0.1:4321**. During editing, use `npm.cmd run dev` for live updates. On macOS and Linux use `npm` in place of `npm.cmd`. The current pitch preview uses [port 4322](http://127.0.0.1:4322/). To recreate it, run `npm.cmd run build` and then `npm.cmd run preview -- --port 4322`.

## Routes and pitch walkthrough

| Route | What to try |
| --- | --- |
| `/` | Follow the folded paper plane as it leaves the book. Turn the pages with the scene buttons, arrows or a horizontal swipe. Switch to landscape view. The postmark on the Bagru print opens a Rajasthan postcard. Choose one of the six expanding journeys. Scroll through three full-screen scenes, explore the seasons and start a trip brief. |
| `/explore` | Select a place on the north-up relief map or search for a place, attraction or region. Focus a map shape, use the arrows to browse and Enter or Space to select. Try `/explore?state=lakshadweep` for an island territory. |
| `/destinations/[slug]` | Select a print on the cover to open the matching stop. Use the arrows or swipe the photograph. The layered window illustration responds to the pointer, and a ticket connects the guide with its itinerary or planner. Activate the paper-plane postmark, turn the postcard over to read local notes, and save the front as a JPEG. All 36 guides include attractions, culture, food, season and trip-length notes, related places and a planner link. Rajasthan, Kerala, Himachal Pradesh, Goa, Maharashtra and Meghalaya have longer features, a linked journal story and a day-by-day journey. |
| `/journeys` | Filter six illustrative itineraries by theme. |
| `/journeys/[slug]` | Choose a day number to follow the route in photographs. Explore the daily route, travel assumptions and illustrative inclusions, then carry the route into the planner. |
| `/experiences` | Select one of seven interests or open a shareable filter such as `?interest=mountains`. |
| `/journal`, `/journal/[slug]` | Read six illustrated features with chapter navigation and links to their local guides. |
| `/about` | Read the proposed positioning and the scope of this pitch edition. |
| `/plan` | Preview, edit and copy a brief. The form accepts a destination, additional places, travel timing, party size, budget, interests and a contact method. |
| `/privacy`, `/images/credits.html` | Read the draft privacy notice and the photo credits with source and licence links. |
| `/sitemap.xml`, `/robots.txt` | Local route inventory and private indexing configuration. Unknown routes return the custom 404. |

A short client walkthrough is **Home → Explore India → Rajasthan → Rajasthan in ochre → Plan my journey**. Search “Jaipur” in the atlas to reach the same guide through its attraction list.

## Content and asset editing

- `src/data/destinations.ts` holds the typed state and territory records, local attractions, cultural notes, seasonal guidance and editorial sources. Slugs also identify the map features and destination photographs.
- `src/data/field.ts` associates 108 stops and 13 detail photographs with the [field photography register](public/images/field.json). The files in `public/images/field/` have a full and a small version. `PlaceBook.astro` uses the cover prints as previews and loads the full images on approach or selection.
- `StoryWindow.astro` draws the four layered landscapes. `RoutePass.astro` shows the guide or journey ticket. `JourneyShelf.astro` handles the six expandable homepage journeys and `Daybook.astro` assigns pictures to days.
- `src/data/journeys.ts` holds the six sample itineraries, feature photos, daily stops and planning assumptions. The day count is derived from the itinerary.
- `src/data/journal.ts` holds the six articles, chapter text, related destinations, photography and sources.
- `src/data/interests.ts` defines the interest navigation. Destination interest assignments power the results.
- `src/components/Season.astro` contains the four seasonal features, source links and review month.
- `src/components/Atlas.astro`, `src/components/atlas.ts` and `src/styles/atlas.css` implement the atlas. Its interactive paths use `public/atlas/india.json` over a local high-resolution terrain render. See [map provenance and update procedure](docs/ATLAS.md).
- `src/components/PopUpAtlas.astro` builds the layered book, perspective, moving camera, folding cut-outs and page turns. `src/components/Passages.astro` controls the full-screen landscape sequence.
- `src/components/Hero.astro`, `src/pages/index.astro`, `src/layouts/Layout.astro` and `src/styles/site.css` contain the opening sequence, page composition, navigation and visual system.
- `src/data/client.ts` centralises proposed branding, contact channels, socials, enquiry endpoint and domain. These operational fields are unset. The planner is a browser-only demo and enabling delivery would require an explicitly authorised integration.
- `src/data/photography.ts` selects responsive images and the crop for each guide. [Large-format photographs](public/images/plates.json) records the original source, attribution, licence and available WebP widths. New photos for seven guides have their own entries in the visible credits. The smaller atlas images and book cut-outs retain their existing sources.
- `scripts/prepare-plates.mjs` is an optional Sharp conversion tool. The generated WebPs are already in `public/images/plates/`. To regenerate the set, supply the licensed source images named by key with the `.jpg` extension, at least 1920 pixels wide, and run `node scripts/prepare-plates.mjs path/to/sources`. Keep the matching originals and credits together. Check sizes, focal points and attribution after replacing any source.
- `src/components/Postcard.astro` and `src/components/postcard.ts` create the two-sided souvenir. JPEGs are drawn locally after the visitor opens the postmark. The print carries the source title, photographer, licence, adaptation note and source address. No personal data is required.
- The [photography register](public/images/credits.json) records the photographer, original title, source page, licence, local file, dimensions, accessibility description and derivative changes. When replacing an image, supply a locally optimised full image and thumbnail, then update the register and [visible credits](public/images/credits.html). Maintain licence and attribution requirements for each derivative.
- `public/objects/` holds the three paper textures and the four licensed photographic cut-outs. See the [adaptation credits](public/objects/credits.json) and `scripts/prepare-popup.py`. The lightweight WebP renditions in `public/objects/small/` include 650px-wide page illustrations, portrait backgrounds and 156px-wide scene selectors. Refresh these when changing art.
- `public/brand/` contains editable vector artwork for the primary, reverse and monochrome logos, wordmark, travel stamp, monogram and favicon. The wordmark uses outlined lettering so the artwork stays portable.
- Bodoni Moda, Mona Sans and Instrument Serif are bundled from Fontsource. Departure Mono is served from the local toolkit. Font licences are in `public/licenses/`.

## Compass edition

The [creative brief](scrollcraft/BRIEF.md) records the visual direction. On a journey, select a place in the bottom rail, use the arrow keys, or swipe the compass. Follow its centre to the corresponding day. **Add to brief** marks any number of days. **Plan with my picks** carries their numbers to the planner, which validates the requested days against that itinerary. The resulting copy includes the day titles. No personal fields are placed in a URL.

On a guide, choose a photograph on the cover, then **View photos**. The viewer preserves the original aspect ratio. Arrow keys, buttons and swiping change the photograph. Escape restores focus.

## Design decisions

The opening pairs Jaipur's Hawa Mahal with a backdrop of Lake Pichola in Udaipur. Turning the page opens a houseboat in Kerala or the mountain shore of Pangong Lake. Each pop-up has its own folding elements and a guide link. Landscape view reveals the underlying photograph and updates its place caption.

The book uses CSS perspective and the Web Animations API. The interactive map uses stacked vector layers under a second perspective camera. Both respond to input without a permanent animation loop. The full-screen landscapes use native scrolling. Visitors who prefer reduced motion get direct changes with manual scene selection. Destination and journey covers extend to both edges of the screen.

Astro builds the guides and itineraries ahead of time. Small browser scripts power the atlas, filters, gallery, mobile navigation and planner. The site requires no paid service, API key, database or external font request.

## Verification

```powershell
npm.cmd run check
npm.cmd run lint
npm.cmd run build
npm.cmd test
node scripts/editions.mjs
node scripts/compass.mjs
node scripts/photographs.mjs
node scripts/motion.mjs
node scripts/measure.mjs
```

The browser suite starts its own loopback preview on port 4391 and closes it on completion. On Windows it uses installed Microsoft Edge. On other platforms install the matching Chromium browser with `npx playwright-core install chromium`, or set `BROWSER_PATH` to a Chromium executable. Set `TEST_BASE_URL` to test an existing preview. Screenshots and the axe report are written to the ignored `.qa/` directory.

The interactive guide suite uses port 4399. The photograph, motion and cold-load scripts start their own production previews on ports 4396, 4397 and 4398 respectively. Run them separately for repeatable measurements. See [test scope and measured results](docs/VERIFICATION.md).

## Client confirmations before launch

- Approve the legal entity, trading name, logo and brand assets, company story, audience, business address and official contact and social channels.
- Confirm the actual regions served, offered itineraries, availability process, inclusions, pricing, budget bands and booking responsibilities.
- Approve picture choices and credits, editorial claims, proposed routes and seasonal guidance. Check current local access and transport before making operational commitments.
- Obtain approval for the geographic representation against the current official map. The licensed, generalised discovery map has no official authentication.
- Supply approved privacy, cancellation and booking terms, and agree how enquiries are delivered, stored and deleted.
- Confirm domain, hosting, analytics preferences and publication approval. The local sitemap uses the loopback origin until a domain is supplied. Every page carries a noindex directive and the robots file disallows crawling. Keep the pitch on loopback or behind actual access control when sharing privately.

