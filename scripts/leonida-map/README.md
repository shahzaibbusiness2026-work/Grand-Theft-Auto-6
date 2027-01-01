# How the Leonida map is made

1. `python scripts/import-community-map.py` downloads the GTADB tiles (CC BY 4.0) into `.map-source/`.
2. `detail.py` traces every tile at full detail and keeps a class map (`cl.dat`, `lum.dat`).
   Then `trace_fine.py` (with `fine_tiles.py`) traces again from GTADB's sharpest level, half a metre per pixel, and writes the
   final shapes, a cleaner class map and `b6.dat` (buildings and piers). It keeps only sea depth, hill tints and dirt tracks from step 2.
3. `simplify.py` builds the simpler zoom levels from that class map. Town streets thin out; country roads stay whole.
4. `relief.py` makes the soft hill shading.

Needs `numpy opencv-python pillow contourpy`. Copy the `out/` tiles into a **new** version folder under `public/maps/`
(files there are cached for a year) and update `src/lib/leonida-map-tiles.json`.

## Realistic view (`satellite/`)

1. `textures.py` and `trees.py` generate the ground, roof, sea and tree pictures from noise.
2. `detail.py g m t` works out buildings, shadows, trees, cars, lane marks and sea depth from the class map. One pixel is one metre.
   `airport.py` adds the runway paint, apron and grass at Vice City International, which the source shows in one flat colour.
   `square.py` straightens the traced building outlines into clean footprints and keeps round ones round.
3. `bake.cjs all` draws every square with `painter.js`, and `pictures.py` shrinks them into the zoomed-out levels.
   `src/lib/leonida-satellite.ts` is the same painter for the browser; change both together.

`pools.py` removes slivers of sea between ships and quays that look like pools. `score.py` compares our shapes with the source.

## Finds on the map

`node scripts/leonida-map/link-items.mjs` joins vehicles, weapons and collectibles to landmark positions.
Run it after changing `catalog-evidence.json` or the collectible guides. `-m` lists table rows without a pin.
