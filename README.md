# Moncado

A static design gallery for the house, kitchen and galley, primary suite, wet room and optional second floor.

[Open the site](https://matthewhancock.github.io/moncado/) · [Kitchen](https://matthewhancock.github.io/moncado/#kitchen) · [Primary suite](https://matthewhancock.github.io/moncado/#suite) · [Wet room](https://matthewhancock.github.io/moncado/#bath) · [Second floor](https://matthewhancock.github.io/moncado/#upstairs)

## Run locally

Open `index.html` directly in a current browser or serve this directory with a static web server. No build, server-side code, tracking, or API keys are required. GitHub Pages serves the root of the `main` branch. All asset links are relative to the site directory.

## Browse

- Switch rooms using the main navigation. Use the arrow keys, swipe, or select a thumbnail to change the rendering. The expand button shows the full image.
- **Plans** opens the drawings and the interactive kitchen elevations. Kitchen options persist in the current browser when local storage is available.
- **Gallery** collects the current renderings and model views. **Design studies** keeps smaller suite options, earlier layouts and earlier finishes separate.
- Choose **Walkthrough** for an MP4, or **Explore in 3D** in the suite or wet room for a guided route and free movement. The 3D pages require WebGL 2 and the browser's DecompressionStream API. A Blender scene is available at the bottom of the kitchen, suite and wet room pages. The house and second floor have still views and plans only.

## Update

`rooms.js` holds the room descriptions, ordered views, drawing references and timestamps. The first room listed is the opening page. `duration`, `tour` and `blend:false` control which buttons a room shows, and `note` adds a caveat under its description. Each image entry refers to a full WebP and a matching `.small.webp` under `media/`. The room folders also hold drawings, Blender downloads, MP4s and standalone 3D pages. The tours contain compressed scene data and load only on demand. Keep filename case consistent when adding assets.

Only publish imagery exported from the dimensioned 3D models. Include matching thumbnails and keep finish illustrations out of the published media directory. Use the drawings for dimensions. Perspective views depend on camera position, and the models follow the project sketch. Dimensions need field verification. The still views are path traced and show the current finishes. The walkthroughs, 3D tours and Blender downloads predate them: the suite and wet room versions show the earlier colors and a window where the deck doors now go, and the kitchen versions show the 72″ island and a wider galley. The suite plan shows the current galley. This site is public, so publish design content only.
