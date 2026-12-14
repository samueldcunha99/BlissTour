# Pitch build verification

Reviewed on 14 December 2026 against the production static build using Microsoft Edge on Windows.

## Functional coverage

- Astro generated 57 HTML pages, including the custom 404. The source build also contains the photography credits HTML and XML sitemap.
- Type checking and linting passed. Direct HTTP checks covered 57 visitor routes including credits, all 36 destination guides, all six day-by-day journeys and all six journal articles. The link sweep reached 487 internal paths. Internal page and asset links and same-page anchors were checked. An unknown route returned HTTP 404.
- All 36 directory selections updated the corresponding map shape, persistent panel, URL and destination link. The suite also exercised orbit, horizontal dragging, tilt, switching to the flat view, arrow keys, Space, Enter, browser history, island selection, attraction search, no-result recovery, region filtering and reset.
- Browser checks exercised page turns, landscape view, journal links, full-screen scroll chapters, seasonal notes, all interest filters, journey filtering, mobile navigation and Escape, form errors, travel timing, prefilled journeys and destinations, clipboard copying and editing.
- Screens at 360, 390, 768, 1024, 1440 and 1920 pixels were checked for horizontal overflow across ten representative page types, including the longest destination name. The mobile island control was tested with a touch event. The suite exercises reduced-motion settings.
- No browser console errors or failed resource responses remained during the successful run. Axe found zero automated WCAG A/AA violations in the home, mobile home, atlas, journal, article, destination, both postcard faces and planner views tested. Keyboard and visual checks complement that sample. This is a pitch review, not an accessibility certification.

## Guide and journey interactions

`node scripts/editions.mjs` tests all six expanding panels, the homepage interest preview, the planner preview, and all six day links on Kerala by water. It checks keyboard selection of the three cover prints and gallery controls on a desktop and a phone viewport. It scrolls to the stops in every guide and verifies that all 108 full-size images decode. The suite also runs axe on the journey listing, itinerary, Experiences and About.

## Compass edition

`node scripts/compass.mjs` tests the six compasses at 1440 and 390 pixels wide with reduced motion. It checks the label, image and destination of every stop, activation by keyboard, opening a day from the lens, adding two days to the trip brief and including both in the output. The same test checks photo gallery navigation and focus restoration after Escape.

Visual inspection covered ten desktop positions along Kerala by water, ten portrait positions along the Kerala guide and fifteen desktop positions through the homepage with reduced motion. A separate check scanned the 36 destination and six itinerary headings at five fixed viewport widths for split words and overflow. The two gallery label corrections were verified with axe. The lens and gallery interaction screenshots are in the local `.qa` directory.

## Photography and souvenir cards

All 36 destination covers use a responsive set with a 960-pixel version and a 1920-pixel version. Where the available photograph permits, a larger rendition up to 2880 pixels wide is included. Kerala uses a different composition in portrait orientation. The Bagru article uses the original 1280-pixel artisan photograph on one side of the opening spread.

The separate `node scripts/photographs.mjs` run checks all 36 guides at 1900 by 919 and 360 by 780 pixels. It decodes the cover selected by the browser, checks the actual WebP width, opens and flips the souvenir, checks for overflow, closes it with Escape and checks focus restoration. For Kerala it also saves and decodes both JPEGs, 2160 by 1440 and 2160 by 2600 pixels. The download is the picture side, including the source and licence.

## Visual inspection

Reviewed all three pop-up scenes, landscape mode, full-bleed chapters, the raised atlas, destination covers, journal pages, planner, journey and interest views and the expanded mobile menu. Adjusted the camera to keep island groups in frame and verified the state bounds at 36 rotation angles and three tilt settings across widths of 390, 768, 1024 and 1440 pixels. Rechecked book depth and binding, portrait crops, contrast, tablet calls to action and the scene selectors at laptop heights.

In an additional touch simulation at 390 x 844 with 2x pixel density, a horizontal swipe turned the book and a horizontal drag rotated the map without committing a selection. A vertical swipe beginning on the map scrolled the page.

## Motion sample

`node scripts/motion.mjs` exercises five consecutive turns in approximately four seconds, a burst of interrupted page changes, landscape mode and three scroll positions. It verifies the presence and layout of the book binding, stacked paper and moving leaf. The performance sample covers the five turns after loading.

| Headless Edge viewport | Median animation callback interval | 95th percentile | Intervals above 33.5 ms | Main thread long tasks |
| --- | ---: | ---: | ---: | ---: |
| 1440 x 900 | 3.3 ms | 3.4 ms | 2 of 1,166 | 0 |
| 390 x 844 with 4x CPU slowdown | 3.3 ms | 6.7 ms | 2 of 1,021 | 0 |

The table uses an isolated run. During concurrent browser testing, the simulated mobile run registered two long tasks of 59 and 82 ms. Animation callback timestamps measure browser scheduling. Actual display frame rate and GPU delivery depend on the device. These tests used headless Edge with simulated phone input. Physical phone and Safari testing remain open.

## Loading measurements

Three cold-cache local production loads per route. Chromium DevTools emulated a 390 × 844 viewport at 2× density, 4× CPU slowdown, 1.6 Mbps downstream, 750 kbps upstream and 100 ms latency. These are local laboratory samples and exclude real hosting and field conditions. Metrics reflect the initial viewport before scrolling.

| Route | Median largest contentful paint | Median cumulative layout shift | Initial transfer |
| --- | ---: | ---: | ---: |
| Home | 0.772 s | 0.011 | 898 kB |
| Explore India | 0.464 s | 0.014 | 692 kB |
| Kerala | 1.908 s | 0.001 | 345 kB |

Home LCP ranged from 0.736 to 1.644 seconds, Explore India from 0.444 to 0.492 seconds and Kerala from 1.904 to 1.928 seconds. The locally served Latin weight file for Mona Sans reduced initial transfer by about 97 kB per cold load in these three tests. The cover prints supply a preview until the full-size gallery approaches the viewport or a print is selected. The postcard print asset is requested on opening the souvenir and is excluded from the initial measurement. LCP marks the largest eligible content element. Other artwork can continue loading after that point. Repeat with `node scripts/measure.mjs`. The test records LCP and layout shifts using browser performance observers and counts transferred bytes from navigation and resource timings. It does not measure field INP or certify Core Web Vitals.

## Remaining review

Operator identity, contact channels, travel products and final editorial, geographic and legal approvals remain open. The trip brief remains local to the tab until copied. The project README contains the client confirmation checklist.

