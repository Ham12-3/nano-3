# Canary Wharf: The Descent - Shot, Sightline & Continuity Plan

A scroll-driven 4K 2.5D parallax microsite. The camera starts at the edge of the
atmosphere above the Thames, drops through the cloud deck, comes down past the
glass towers one firm at a time (HSBC, Citi and KPMG, J.P. Morgan, Barclays,
State Street and EY, Revolut), lands at street level and then wanders through
the places people actually go: the roof garden, the winter ice rink, the park,
Wood Wharf, the quay. It closes on West India Quay at dusk.

Independent visual guide. Not affiliated with Canary Wharf Group or any firm
named. No corporate logos or signage appear in any generated image; each tower
is shown as architecture and named by address, with its occupant in plain prose.

## Identity

- **Style Anchor:** "medium-format aerial and architectural photograph, crisp
  early-morning winter light from the left, silver-blue glass, brushed steel,
  pale granite paving, deep Thames teal water, clean cold haze"
  (later street chapters warm toward afternoon; finale is blue hour with amber windows).
- **Type:** Archivo (expanded widths) for the monumental cover title and
  headlines, Inter for body. Self-hosted woff2.
- **Palette tokens:** ink `#0E1A24`, paper `#F3F6F8`, steel `#9FB3C2`,
  Thames teal `#1F4E5A`, beacon amber `#E8A33C`. No pure black or white.
- **Chrome:** nothing at `p = 0`. After scroll starts: wordmark top-left and two
  buttons top-right, **Plan a visit** and **Getting here**, each a native `<dialog>`.
- **Firm beats:** each tower chapter shows the address in small caps-free text
  under the headline (e.g. "8 Canada Square") so towers are never mistaken for
  brand pages.

## Scenes (13 chapters, the camera only ever moves DOWN or FORWARD)

Outgoing scenes travel up and off the top; a real horizontal element (cloud
deck, roof parapet, floor slab, glass canopy, dock edge) sweeps up through the
frame to hide each swap. Incoming plate is `clip-path` masked inside the band.
No crossfades.

### Act 1: The atmosphere

| # | Chapter | z-scene | z-mid | z-near | Exit |
|---|---------|---------|-------|--------|------|
| 1 | **Cover: above the weather** | 30 km up at dawn, curved horizon, sunlit cloud sea, Thames estuary through one gap | Crisp cumulus towers rising from the bottom edge, overlapping the base of the giant **CANARY WHARF** title | Darker cloud crest lower-left, blurs as we sink | Cloud-deck band rises through frame |
| 2 | **Below the cloud base** | Isle of Dogs river loop from ~2,000 m, tower cluster small and sharp, Greenwich across the water | Low cumulus puffs bottom-left | Underside of the cloud base along the top edge, lifting off | Pure tilt into the cluster |
| 3 | **The skyline at eye level** | 250 m up: One Canada Square's pyramid centred, neighbours flanking | Roof plant of a nearer tower bled off bottom-right | Glass curtain-wall edge on the left border | Roof-parapet band |

### Act 2: Coming down past the towers

| # | Chapter | z-scene | z-mid | z-near | Exit |
|---|---------|---------|-------|--------|------|
| 4 | **HSBC, 8 Canada Square** | The 200 m tower at mid-height in morning sun, reflections of One Canada Square in its glass | Nearer facade corner bled off the right | Window-cleaning cradle edge top-left | Floor-slab band |
| 5 | **Citi and KPMG, 25 and 15 Canada Square** (2 beats, scene pans between them) | Looking across Canada Square: 25 Canada Square tower and the lower 15 Canada Square block | Tree canopy of Canada Square Park bled off the bottom | Steel terrace balustrade bottom-left | Floor-slab band |
| 6 | **J.P. Morgan, 25 Bank Street** | Bank Street towers above the water of South Dock, ~80 m | Nearer glass fin wall bled off the left | Hanging winter planting / balcony edge top-right | Floor-slab band |
| 7 | **Barclays, State Street and EY, Churchill Place** (3 beats, scene pans across the plaza) | Churchill Place: 1 Churchill Place, 20 Churchill Place, 25 Churchill Place around their plaza | Plaza plane trees bled off the bottom | Granite parapet top edge of a nearby podium, bottom-right | Glass-canopy band |
| 8 | **Revolut, YY London, 30 South Colonnade** | The refurbished tower from street level looking up, crisp sky | Cyclist-free colonnade columns bled off the right | Overhead colonnade soffit along the top | Glass-canopy band (we step under cover) |

### Act 3: Exploring at street level

| # | Chapter | z-scene | z-mid | z-near | Exit |
|---|---------|---------|-------|--------|------|
| 9 | **Crossrail Place Roof Garden** | Garden paths under the timber lattice, light through slats | Tree-fern planting bed bled off bottom-left | Timber lattice aperture across top and right (zoom forward through it) | Zoom through the opening |
| 10 | **The winter ice rink, Canada Square Park** | December evening rink with skaters, towers lit above | Rink barrier and skate bench bled off the bottom | String-light bough top-left | Pure lateral pan |
| 11 | **Jubilee Park and the station canopy** | Lawns and water rills, Foster's curved glass Jubilee line canopy | Granite bench bled off bottom-right | Plane-tree boughs top-left | Dock-edge band |
| 12 | **Wood Wharf on the water** | Newer neighbourhood on the dock, floating pontoons, cafes, residential towers | Moored boat bled off the bottom-left | Timber pontoon rail bottom-right | Dock-edge band |
| 13 | **Finale: West India Quay at dusk** | Blue hour, Georgian warehouses (Museum of London Docklands) with lit restaurants, towers glowing behind | Moored barge / bollards bled off the bottom | Iron chain and lamp post along the right edge | End: Plan a visit, Getting here |

## Copy (draft, 4-8 word headlines, facts checked Dec 2026)

1. CANARY WHARF + "Start 30 kilometres up. Land on the dock."
2. "A river bend that rebuilt London" - West India Docks closed 1980, the first tower opened 1991.
3. "235 metres of steel, since 1991" - One Canada Square, César Pelli.
4. "HSBC's home for two decades" - 8 Canada Square; HSBC moves to St Paul's in 2027 and the tower is being reimagined.
5. "Citi and KPMG share the square" - 25 Canada Square; KPMG's UK HQ at 15 Canada Square. Note PwC has picked One Eden (33 Canada Square).
6. "J.P. Morgan's London trading floors" - 25 Bank Street.
7. "Barclays, State Street and EY next door" - 1, 20 and 25 Churchill Place.
8. "The fintech that moved in" - Revolut's HQ at YY London, 30 South Colonnade.
9. "A garden on top of a station" - Crossrail Place, over the Elizabeth line.
10. "Skate under the towers this winter" - Canada Square Park rink.
11. "Lunch on the lawn, the Tube underneath" - Jubilee Park, Jubilee line.
12. "The newest neighbourhood floats" - Wood Wharf.
13. "Stay for the evening on the quay" - West India Quay, Museum of London Docklands (free).

## Image budget (Google Flow, Nano Banana 3, 2K downloads upscaled to 3840x2160)

- 13 scenes x 3 planes = 39 layers (chapters 2 and 10 may drop to 2 planes if a third crowds)
- 4 reusable transition bands (cloud deck, floor slab, glass canopy, dock edge)
- **~42 images planned, ~50 with re-rolls**

## Build

- `index.html`, `styles.css`, `app.js`, `assets/` (layers + fonts). No framework.
- Fixed stage over a scroll spacer, shared 16:9 overscan container (8%).
- Pure reversible state from scroll progress `p`; pointer parallax on fine pointers only;
  reduced-motion support; `<= 6` active 4K textures at once; lazy warm-decode.
- QA hooks `?p=`, `?screenshot=1`, `?reducedMotion=1`, then `qa_capture.mjs`
  across 1440x900, 1366x768, 390x844 with pixel-contrast checks.
