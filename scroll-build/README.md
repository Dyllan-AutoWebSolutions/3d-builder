# Scroll build component

A picture sequence that builds as the visitor scrolls. Plain HTML, CSS and JavaScript plus GSAP.

## Put it on another site
1. Copy the `scroll-build` folder into the site.
2. Add `<link rel="stylesheet" href="scroll-build/scroll-build.css">` in the head.
3. Add `<section id="house-build"><h1 class="sb__headline">Your headline</h1></section>` where it should appear. The headline sits over the first picture and fades as the build starts. Leave it out if you don't want one.
4. Before `</body>`, load in this order: `vendor/gsap.min.js`, `vendor/ScrollTrigger.min.js`, `scroll-build.js`, `house-build.settings.js`.

No parent element may have `overflow: hidden`, or the section will not stay pinned. Use it once per page.

## Change it for a client
Headline: in the page. Stage text, colours, button link, scroll length (phones have their own, under `phone`) and image folder: `house-build.settings.js`.

## How the pictures load
- `frames/desktop` and `frames/mobile`: light pictures used while scrolling.
- `sharp/` inside each: the full-quality version of each picture. Only the one on screen is loaded, when scrolling stops. Skipped if the visitor has data saver on.
- `plate.avif`: sky and mountains, which never move, sent once.

## Make a new build (roofing, solar, renovation)
1. Make clips from a camera that never moves. Save the chosen frames as `000.png`, `001.png` and so on, at 1920x1080.
2. Put the 4K stills in their own folder, named after the frame they match (`000.jpg`, `029.jpg`). Optional, but the stage stops are far sharper with them.
3. Run `node export-frames.mjs <png-folder> <output-folder> <stills-folder>` (needs FFmpeg, about 5 minutes). It replaces the `desktop` and `mobile` folders in the output folder.
   `TOP` in that script is the height above which nothing moves. Set it for the new scene.
   Pictures too soft or too heavy? Lower `crf` is sharper and heavier.
4. Update `frames` and each stage's `frame` number in the settings file.
