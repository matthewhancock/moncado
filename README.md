# Moncado

A static design gallery for the kitchen and galley, primary suite, and wet room.

[Open the site](https://matthewhancock.github.io/moncado/) · [Primary suite](https://matthewhancock.github.io/moncado/#suite) · [Wet room](https://matthewhancock.github.io/moncado/#bath)

## Run locally

Open `index.html` directly in a current browser or serve this directory with a static web server. No build, server-side code, tracking, or API keys are required. GitHub Pages serves the root of the `main` branch. All asset links are relative to the site directory.

## Browse

- Switch rooms using the main navigation. Use the arrow keys, swipe, or select a thumbnail to change the rendering. The expand button shows the full image.
- **Plans** opens the drawings and the interactive kitchen elevations. Kitchen options persist in the current browser when local storage is available.
- **Gallery** collects the current renderings and model views. **Design studies** keeps model-based suite layouts and earlier bath options separate.
- Choose **Walkthrough** for an MP4, or **Explore in 3D** in the suite or wet room for a guided route and free movement. The 3D pages require WebGL 2 and the browser's DecompressionStream API. A Blender scene is available at the bottom of each room.

## Update

`rooms.js` holds the room descriptions, ordered views, drawing references and timestamps. Each image entry refers to a full WebP and a matching `.small.webp` under `media/`. The room folders also hold drawings, Blender downloads, MP4s and standalone 3D pages. The tours contain compressed scene data and load only on demand. Keep filename case consistent when adding assets.

Only publish imagery exported from the dimensioned 3D models. Include matching thumbnails and keep finish illustrations out of the published media directory. Use the drawings for dimensions. Perspective views depend on camera position, and the models follow the project sketch. Dimensions need field verification. The suite walkthrough and interactive tour continue into the current wet room. The kitchen walkthrough uses the wider galley option shown in its plan. The suite plan shows the compact galley.
