# India atlas

The atlas renders all 28 states and eight union territories as individual SVG paths. Its checked-in geometry is sufficient to build and run the site offline. The map uses the Indian territorial representation and remains a generalised discovery illustration for the private pitch.

## Provenance

DataMeet India community supplied the underlying boundaries. The geoBoundaries gbOpen release for India ADM1 records the licence as **Creative Commons Attribution 2.5 India** and the boundary ID as `IND-ADM1-93758946`. Map attribution and a licence link appear below each atlas.

- [Dataset metadata](https://www.geoboundaries.org/api/current/gbOpen/IND/ADM1/)
- [Pinned simplified GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/IND/ADM1/geoBoundaries-IND-ADM1_simplified.geojson)
- [DataMeet state boundaries](https://projects.datameet.org/maps/states/)
- [CC BY 2.5 India](https://creativecommons.org/licenses/by/2.5/in/)

Reviewed 8 December 2026. The release metadata dates the source update to 11 November 2024 and the build to 6 November 2026. The metadata also gives 2011 as the underlying boundary year. The actual downloaded feature collection includes Telangana, Ladakh, Jammu and Kashmir and the merged Dadra and Nagar Haveli and Daman and Diu. It has 36 unique first-level features. The pinned download has SHA-256 `c9a7c06e804b1c9693953d2be6375f26f452ba5ae799a9d407641bcd71b3f2f5`.

## Transform

`scripts/prepare-atlas.py` projects each polygon and interior ring onto a regional equirectangular drawing, simplifies vertices at display scale, preserves small island rings with a smaller tolerance and rounds to one tenth of a drawing unit. The resulting `public/atlas/india.json` stores paths, bounds and label anchors. No attraction coordinates are plotted. The mainland and both island groups share one projection. The island names act as additional tap targets. Search also reaches small territories.

To reproduce the local artefact, download the pinned source and run `python scripts/prepare-atlas.py path/to/geoBoundaries-IND-ADM1_simplified.geojson` with NumPy and OpenCV installed. Updating boundaries requires a fresh source, licence and visual review.

## Review before publication

The feature set, northern extent, Arunachal Pradesh, island groups and broad outlines were compared to the Survey of India reference. The dataset extends to 37.08°N in Ladakh and includes the Indian-claimed northern outline. At national scale, cartographic simplification affects coasts, small enclaves and shared edges. The derivative has no Survey of India authentication. The client should check the then-current Survey of India political map and obtain geographic approval before public use. Navigation and travel-access decisions require local information.

- [Survey of India state and union territory outline](https://surveyofindia.gov.in/UserFiles/files/1_16-state%20boundary-1-o%282%29.pdf)
- [Survey of India reference available on Commons](https://commons.wikimedia.org/wiki/File:States_of_India_(Survey_of_India).svg)

## Terrain and depth

The north-up map combines a 2600 × 2660 pre-rendered relief with vector state boundaries and text. The relief uses elevation samples reprojected onto the same drawing as the interactive paths. Terrain shadows and rock colours are illustrative. The extruded base and raised selection are design effects. Heights are exaggerated for legibility.

Terrain Tiles was accessed on 2026-12-14 from [the Registry of Open Data on AWS](https://registry.opendata.aws/terrain-tiles/). The terrain source is Mapzen Terrarium at zoom 7. Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. Global ETOPO1 terrain data from the U.S. National Oceanic and Atmospheric Administration. [Source credits and terms](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).

Run `node scripts/atlas-relief.mjs` from the project root to rebuild `public/atlas/relief.webp` after a boundary change. The script fetches elevation tiles on first use and caches them in `.qa/terrain`. The site build and browser use only the final local file.

## Interaction

- The atlas has a fixed north-up view. Select a state, territory or island name to open its guide. The raised surface sits above a stationary hit target.
- Search matches names, featured places and region names. Choose a result or press Enter to select the first match.
- Focus enters the map with one Tab stop. Arrow keys browse alphabetically. Enter or Space selects. Escape clears the selection while the map has focus.
- `?state=rajasthan` opens the same guide directly. History navigation restores the selection.
