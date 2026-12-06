# Collector scene

The left side loads an uncompressed GLB containing the gramophone, table and the cat's placement anchor. Three.js hides the anchor's legacy voxel meshes and adds the editable smooth tabby model, which idles seated and switches to a four-paw gait for record deliveries. The right side uses a separate, large four-tier oak floor stand. The tabletop shelf, Naruto figure, baseball bat and all card displays have been removed from the GLB and poster. No decoder changes are required. The gramophone assembly is scaled uniformly by 1.18; the bell and rolled lip receive a further 10% enlargement. The original pivot rest rotations and record radius of 1.02 local units are preserved.

## Camera and record overlay

Orthographic camera position `(-7, 7, 12)`, target `(0.85, 0.75, 0)`, half-width `5.6`, aspect `6:5`, near/far `0.1 / 35`. Blender uses an orthographic scale of `11.2` with the equivalent Z-up transform. Poster: 1800 × 1500, transparent WebP.

Projected record bounds: left `27.0770%`, top `46.4836%`, width `22.7084%`, height `10.8879%`. These are applied to both the hit target and fallback record. WebGL continues to calculate the flying record's landing pose dynamically.

## Nodes and materials

Preserved: `Record Pivot`, `Tonearm Pivot`, `Horn mount`, `Horn mounting collar`, `Horn stem`, `Horn ferrule`, `Scalloped satin-black horn`, `Rolled scalloped bell lip`, plus their existing children and badge details. Horn PBR materials retain their `Horn |` prefixes.

New gramophone roots: Gramophone assembly, Collector table and Tabby Cat. The runtime cat has named head, tail, torso and four leg controls. In its seated idle pose, a forepaw reaches the pickup handle, follows the tonearm swing and withdraws. Record retrieval switches the cat to all fours for a walking start, crouched leaps, landings and mouth-held carrying. Reduced-motion mode places the tonearm immediately and keeps the cat still. The desktop table column is wider, and the camera is closer, making the scene roughly 25% larger. Full exported gramophone node names are in `collector-scene-nodes.json`.

The separate `Floor record stand` has four stepped bins, solid wedge side panels, front retaining lips and small feet. It is modeled in Blender and exported as `record-stand.glb`; the page uses its transparent render plus a foreground rail render, with accessible album buttons projected into the bins. `record-stand-layout.json` contains affine projections for one to four albums per row. The page uses three columns, with twelve current records arranged 3 / 3 / 3 / 3. Sleeves have horizontal clearance and a visible gap between tiers. The existing record selection, flight and playback controls are preserved. Covers lift vertically on hover, keyboard focus and selection, staying behind the retaining lips. Album title, artist and status appear in a separate caption below the stand. Vinyl extraction and return also move upward rather than sideways.

The rack uses oak veneer. All images are at most 1024 pixels on either axis. No lights or cameras are exported in either GLB. The rack's rendered images are 1500 x 1500 and do not require an additional WebGL context.

## Files and rebuilding

- `public/hobbies/gramophone.glb`: 2,944,404 bytes, 61,745 triangles.
- `public/hobbies/gramophone.webp`: 76,950 bytes.
- `public/hobbies/gramophone.blend`: editable source, ignored by Git, about 7.4 MB. The saved scene includes poster lighting, camera and the parked arm; export is performed before those poster-only changes.
- `public/hobbies/record-stand.glb`: 107,800 bytes, 2,116 triangles; editable `record-stand.blend` is ignored by Git. `record-stand.webp` and `record-stand-front.webp` provide the layered display.
- `.local/hobbies-source/original.glb`: original input, ignored by Git. Keep this backup to rebuild; do not use the generated output as input.
- Run Blender with `--background --python scripts/build-collector-scene.py`, then `--background --python scripts/verify-collector-scene.py` from the repository root. Local portable Blender is at `C:/tmp/portfolio-blender/blender-4.5.3-windows-x64/blender.exe`.

## Verification

Blender reimport passed required node names, absence of the removed tabletop shelf and figure, unchanged pivot rest rotations, vertical spin/swing axes, and absence of exported cameras/lights. TypeScript checking passed. The actual hobbies page loaded the GLB in Three.js; selecting Team landed the record on the platter and moved the tonearm. Pointer shine and idle animation ran without console errors. The scene and transparent poster were visually inspected in the 6:5 frame. The new floor stand was inspected at desktop and 390px mobile widths without horizontal overflow. Lighting differs slightly between the Cycles poster and the page's existing environment.

The page's unrelated duplicate placeholder-list keys were corrected during browser validation. Imported textures are now disposed when the scene unmounts.


The tabby now uses darker brown/charcoal fur and a single exposed-surface voxel tail (no overlapping coplanar faces). Tail sway has a roughly 9.7-second period. Sleeve fronts are 0.90 scene units wide, with vinyl peeking above them and the tucked portion clipped behind the bin fronts. The sleeve, flight and platter share vinyl-texture.ts. Record flights follow a centre-based cubic arc; a browser endpoint check measured 0.31px centre error, 0.11px width error and 0.07px height error relative to the projected slot. The React/WebGL handoff occurs before paint and holds the first spinning frame.
