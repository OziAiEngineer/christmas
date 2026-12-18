# Santa Call & Christmas Cards brand guidelines

**Product.** A family app for December: make photo cards, write letters, get a call from Santa, follow the sleigh.
**Character.** Handmade, postal, a little mischievous.
**World.** The North Pole post office: cold paper, navy ink, one post-box red.
**Signature.** The perforated stamp edge. Anything a person makes or picks is printed on a stamp, and finished post gets the postmark. Nothing else uses either one.

## Colour (source: `src/theme.ts`)

| Role | Hex | Use |
|---|---|---|
| Page | #F3F6F9 | Every daytime screen |
| Card | #FFFFFF | Raised surfaces, stamps |
| Ink | #14213D | Headings, text, postmark |
| Ink 2 / Muted | #46536B / #5F6C84 | Body / notes |
| Post-box red | #C4281F | The one main action, the selected tab, the day count |
| Night | #0D1730 | Phone calls and the map only |
| Lamp | #F4C95D | The route on the map, the star on the icon |

Red never fills a background except on the app icon and splash. The illustrations bring the rest of the colour.

## Type

Bricolage Grotesque 600 for titles, Figtree 400 to 600 for everything else. Caveat is handwriting: only for words a person or Santa "wrote".
These fonts have Latin letters only. Arabic, Urdu, Hindi, Japanese, Chinese, Korean and Russian use the device's own font at the same sizes and weights, without tighter letter spacing.

## Voice

Plain, warm, short. Sentence case, no exclamation marks in the interface. Only Santa may say "Ho ho ho!".
Santa is never a threat: the nice list has no "naughty" result, and a worried child is sent to a grown-up.

| Say | Not |
|---|---|
| Santa is going to ring | Call scheduled successfully! |
| That photo did not open. Please try a different one | Error loading image |

## Logo

The stamp with the pine tree, tilted 7 degrees left, on post-box red. Keep a quarter of its width clear on every side. No gradient, shadow or other background colour.
Files: `assets/icon.png`, `store/icon-512.png`, `store/feature-graphic.png`. All are drawn by `tools/brand/render.mjs`.
