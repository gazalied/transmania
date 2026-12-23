# Transmania

Kuis terminus dan peta Transjakarta berdasar snapshot GTFS 4 Oktober 2026.

## Run locally
Serve the `dist/` directory with any static HTTP server (e.g. `python3 -m http.server 8000 --directory dist`) or GitHub Pages. No build, server-side runtime, account or ChatGPT dependency is required.

- 237 routes, across BRT, inter-corridor, non-BRT and JakLingko categories.
- Three quiz modes: terminus, map drawing, or combined.
- Map rendering: Leaflet 1.9.4 (BSD-2-Clause) with OpenStreetMap tiles. OSRM's public driving endpoint optionally snaps drawings to roads; scoring falls back to raw geometry when unavailable. Internet connection is needed for tiles and road snapping.
- Route and endpoint data retain the original Transmania snapshot, not live transport service information. The original source credits PT Transportasi Jakarta GTFS ([download](https://gtfs.transjakarta.co.id/files/file_gtfs.zip)), CC BY 4.0. Data is unchanged after repackaging into smaller JSON files. OpenStreetMap attribution is displayed in the map itself.
- PT Sans is distributed locally; font and Leaflet license notices accompany their assets.

## Privacy
Answers, scores, and quiz state are held in browser memory. No ChatGPT sign-in, analytics, server database or user records. Map tiles are requested from OpenStreetMap; a user-drawn route is sent to the public OSRM service only upon map-answer submission.

## Verify
Run `node tests/verify.cjs` from the project root. This verifies the complete data snapshot and static assets and checks the core scoring functions.
