# GTADB map notices

GTA VI Map Tiles and GTA VI Landmarks Data — GTADB.ORG and all contributors, including the Yanis community-map contributors. Source: <https://map.gtadb.org/> and <https://github.com/rolux/gtadb.org>.

Data and image license: **Creative Commons Attribution 4.0 International**. License: <https://creativecommons.org/licenses/by/4.0/>. The upstream `LICENSE-DATA` is kept at `/maps/taish-leonida-v3/LICENSE-DATA.txt`, and details of the changes at `/maps/taish-leonida-v3/source.json`.

Changes: on 1 January 2027 Taish Gaming traced the "day" tiles into its own vector shapes, simplified them for each zoom level, chose new colours, and added labels, hill shading and a satellite look. The picture tiles are no longer served. Area and street names are written near the median position of the landmarks filed under them, so a label's position is approximate. Landmark data: filtered public fields, normalized positions and stable IDs.

The geography is Rockstar Games' own. Taish Gaming is an independent fan site and claims only the drawing. The realistic look is made entirely by the scripts in `scripts/leonida-map/satellite`: ground, trees, roofs, sea and cars are generated, not photographed or captured from the game. Building heights, trees and cars are decoration.

The scripts that made the shapes are in `scripts/leonida-map/`.

The source projection constants and format were consulted from upstream code released under the following MIT license. Taish's interface and React map controls are implemented in this repository.

MIT License

Copyright (C) 2025-2026 GTADB.ORG

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
