# How the Leonida map is made

1. `python scripts/import-community-map.py` downloads the GTADB tiles (CC BY 4.0) into `.map-source/`.
2. `detail.py` traces every tile at full detail and keeps a class map (`cl.dat`, `lum.dat`).
3. `simplify.py` builds the simpler zoom levels from that class map. Town streets thin out; country roads stay whole.
4. `relief.py` makes the soft hill shading.

Needs `numpy opencv-python pillow contourpy`. Copy the `out/` tiles into a **new** version folder under `public/maps/`
(files there are cached for a year) and update `src/lib/leonida-map-tiles.json`.
