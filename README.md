# jimmy-doodle.com

![Jimmy, a fluffy white goldendoodle, on a cartoon beach at sunset](public/share.jpg)

The website of Jimmy, a goldendoodle with 12 names. He wrote the words himself. Mostly.

## Things to try

- Boop his nose. Ten boops start the zoomies.
- Throw the tennis ball. He brings it back.
- Spin the wheel of names, or tap one.
- Pick a channel in TV bark patrol. News puts him to sleep. Dogs do not.
- Drag across an empty spot for a paw trail, and tap the moon at the bottom.
- Visit around January 11, his birthday, for the hat and confetti.

## How it is made

One page, built with [Astro](https://astro.build), with plain CSS and one small script. No cookies and no trackers. The cartoons are drawn in code, in `src/data/art.js`. Animations calm down for anyone who asked their device for less motion.

Before each build, `tools/check.mjs` stops everything if a photo still holds hidden data (place, time, camera) or if a page holds an email address or a phone number.

## Looking after it

| I want to | Do this |
|---|---|
| See it on this computer | `npm install` once, then `npm run dev` |
| Add a nickname | Add one line to `src/data/names.json`. `story` is what Jimmy says about it. The counter and wheel update themselves |
| Change a caption | Edit `src/data/photos.txt` |
| Add a photo | Put the original in `Downloads/jimmy-photos`, add one line to `src/data/photos.txt`, run `npm run photos` |
| Use an edited photo | Save it as `Downloads/jimmy-edited/<photo id>.png`. `npm run photos` uses it instead of the original |
| Change other words | Edit `src/pages/index.astro` |
| Change what is on TV | Edit `LINES` in `src/scripts/site.js` |
| See his birthday early | Add `#birthday` to the address |
| Keep a name off the site | Add it to `private-words.txt`. That file is never uploaded. The build stops if the word shows up |
| Build the finished files | `npm run build` (they land in `dist/`) |

The check cannot see faces, tags or house numbers, so look at every new photo yourself. Captions never name a place.

## Photos

The photos and the book cover are ours. Please enjoy them here and don't reuse them.
