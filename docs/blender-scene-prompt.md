# Blender prompt: gramophone, record shelf and collector's table

Paste everything below the line into a Claude session that has the Blender
connector (Claude desktop app or local Claude Code), with this repo open so it
can read the files named in it.

---

## Goal

Upgrade the 3D scene on the `/hobbies` page of my portfolio (Next.js + three.js).
The scene is one `.glb` that the page loads at `public/hobbies/gramophone.glb`.
I want a bigger, more detailed gramophone sitting on a themed collector's table,
with a real record shelf beside it, all modeled in Blender and exported as one
web-ready `.glb` (or two: scene + shelf, see "Deliverables").

Style: sleek and modern. Keep the existing colour palette (charcoal and graphite
cabinet, dark satin horn, petrol-teal accents, warm off-white ink). Do not
introduce new colours or glowing/emissive effects. I want more texture and
physical detail, not a different look. No neon, no bloom, no light halos.

## What already exists (do not break this)

Open `public/hobbies/gramophone.glb` and `components/hobbies/gramophone-scene.ts`
first. The page code looks objects up **by name**, so these names must survive
exactly (Blender object names, which glTF exports as node names):

- `Record Pivot` (empty/parent that spins on its Y axis; children: paper label,
  `Pressed grooves`, printed label marks, `Printed label rings`, `Vinyl disc`).
  The page replaces the label art at runtime and hides `Pressed grooves`.
- `Tonearm Pivot` (parent that swings on Y; children: arm bearing, counterweight,
  curved pickup tube, cartridge, stylus). Rest angle is the model's authored
  rotation; the code adds an offset.
- Horn parts, which the code groups and sways: `Horn mount`,
  `Horn mounting collar`, `Horn stem`, `Horn ferrule`,
  `Scalloped satin-black horn`, `Rolled scalloped bell lip`.
- Horn materials must keep names starting with `Horn |` (for example
  `Horn | satin obsidian`, `Horn | black graphite interior`). The cursor shine
  lowers their roughness, so they must be standard PBR (Principled BSDF), not
  emissive or unlit.
- The platter record is projected onto the page at a fixed screen position
  (`.recordSlot` in `components/hobbies/record-player.module.css`: left 26.89%,
  top 61.16%, width 33.60%, height 15.55% of a 6:5 stage). If the platter moves
  or scales relative to the camera I will have to update those numbers, so
  either keep the platter where it is on screen, or tell me the new values.
- Camera: orthographic, position (-5.45, 6.1, 9), looking at (-0.08, 1.72, 0),
  half-width 3.05, aspect 6:5. Frame the new scene for a camera like this (you
  may change it, but then give me the exact numbers).
- Units: metres-ish scene units as in the current file (platter record radius
  matches `RECORD_RADIUS` in `gramophone-scene.ts`). Y up in the glTF.

## Changes to the gramophone

1. Scale the whole gramophone up about 15 to 20 percent.
2. Make the horn the star: a clearly bigger, deeper flared bell with the same
   scalloped, rolled-lip character, on a slightly thicker curved stem.
3. More detail and texture, sleek and modern:
   - brushed-metal anisotropic feel on horn collar, ferrule, rim and hardware
     (bake to a small roughness/normal texture, 1024px max)
   - fine knurling on the speed dial and control bezels
   - subtle machined seams and screw heads on the cabinet, inset panel lines
   - felt texture on the platter mat, soft rubber on the isolating feet
   - tonearm: wrapped grip section, tidy cable, counterweight with etched rings
   - small engraved maker's badge details (keep existing badge)
4. Keep all existing pivots, names and parenting. Do not apply transforms to
   `Record Pivot` or `Tonearm Pivot` in a way that changes their rest rotation.

## Record shelf (new, separate object)

Reference: a tiered, stepped record display, like a "record storage rack":
a wooden frame with four stepped tiers, each tier holding a row of sleeves
leaning back at about 15 to 20 degrees so every cover is visible, a low front
lip on each tier, and a deeper base with small casters or feet.

- Modern and clean: pale or mid oak veneer with visible grain, thin edges,
  slightly rounded corners. Keep it understated so the sleeves are the focus.
  (If a darker graphite finish suits the page better, offer it as an alternate
  material and tell me.)
- Four tiers, five sleeves per tier would be 20; I have 10 records right now,
  so build it with 4 tiers and leave a few slots empty. Make sleeves separate
  objects named `Sleeve 01` ... `Sleeve 10` with a flat quad front face that
  uses its own material named `Sleeve art 01` ... `Sleeve art 10`, UV-mapped
  full-face and square (1:1), so I can swap each album image in the page code.
  Do not bake any album art; use a neutral placeholder.
- Put the shelf to the right of the gramophone on the same table, angled a
  little toward the camera, small enough that the whole scene still frames well.
- Name the root `Record Shelf`.

## Collector's table (new)

A sleek, modern desk or console table the gramophone and shelf sit on. Theme it
on me:

- Surface: dark walnut or matte graphite top with a thin metal edge and tapered
  legs. Subtle wood grain or fine matte texture, no gloss glare.
- Props, kept tasteful and not cluttered:
  - 2 Pokémon cards standing in small clear acrylic holders. Use these images as
    the card fronts: `public/about/rayquaza-c.webp` and
    `public/about/raikou-ex.webp`. Card ratio 63:88, slightly rounded corners,
    thin visible thickness.
  - 1 small tiered card display stand (clear acrylic, 3 slots) holding 3 sports
    cards. Use `public/about/james-wood.webp` for one; the other two can be
    neutral card backs.
  - 1 stylized Naruto figure: a small, clean, slightly low-poly collectible
    (about the height of a card stand), simple orange and black outfit, headband,
    on a round black base. Stylized, not a photo-real likeness. Keep triangle
    count modest (under about 8k).
  - 1 baseball bat leaning against the back or side of the table or the wall
    behind: natural wood barrel with a darker handle and grip tape, tilted about
    10 to 15 degrees, resting on the table edge or floor.
- Optional small touch if there is room: a coaster. Nothing else, and nothing glowing.

## Materials and lighting rules

- All materials Principled BSDF. No emission, no volumetrics, no light objects
  in the export (the page supplies its own lights and environment).
- Textures: max 1024x1024 each, combine where possible (ORM packing), use JPEG
  for colour and PNG only where alpha is needed. Total `.glb` under 5 MB.
- Keep material counts low. Reuse materials across similar parts.
- Name every object clearly. No `Cube.012` style leftovers on anything the page
  might care about.

## Technical export checklist

- Apply scale and rotation on static objects; do not apply them on the two
  pivots. Origins: gramophone at the world origin like the current file, table
  centred under it.
- Export glTF Binary (`.glb`), +Y up, include only visible mesh objects and
  empties, apply modifiers, no cameras, no lights, compression: Draco or
  meshopt if the page loader can read it (the page uses the standard
  `GLTFLoader`; if you use meshopt/Draco, also tell me what to add to
  `gramophone-scene.ts` to decode it).
- Also render a poster still from the final camera at 1800x1500, transparent
  background, saved as `public/hobbies/gramophone.webp` (this is the fallback
  image shown before WebGL loads and on weak devices).

## Deliverables

1. Updated `public/hobbies/gramophone.glb` (gramophone, table and props), or two
   files if the shelf is separate: `gramophone.glb` and `record-shelf.glb`.
2. New `public/hobbies/gramophone.webp` poster.
3. A short note listing: final node names, any changes to the camera numbers,
   any new `.recordSlot` percentages, the file sizes and triangle counts, and
   anything I need to change in `gramophone-scene.ts`.
4. The `.blend` source saved next to the exports (do not commit it if it is
   large; tell me where it is).

## Verify before you hand it back

- Re-import the `.glb` and confirm `Record Pivot`, `Tonearm Pivot` and the six
  horn parts exist with the right names and that the record spins and the arm
  swings about the right axes.
- Confirm the file loads in three.js without console errors, the scene fits the
  6:5 frame, and the platter lines up with the `.recordSlot` overlay.
- Check it still looks right with the page's hover shine on the horn and the
  idle sway (horn rotates a few thousandths of a radian about the foot of its
  stem, so the horn parts must hang together as one rigid group).
