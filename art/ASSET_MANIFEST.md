# Last Login art manifest

Counts: **143** image assets. **120** are Gemini panels across **30** grids and **11** paste batches grouped by who is in the photo. Batches can be shorter than 6. A Dani batch attaches `art/gemini-in/dani-myspace-angle.jpg`. Owen at 9 attaches `art/gemini-in/owen-9th-birthday.jpg`. Bands, props, rooms, graphics, Tom, and the famous accounts attach nothing. **12** panels are already in `art/gemini-in` (`done`). **108** panels are `prompted`. **1** wallpaper is a separate 16:9 still at `art/gemini-in/wallpaper-hills.jpg` (`ll/wallpaper-hills`). **22** assets are `code-drawn`.

Status words: `done` means the file is already in `art/gemini-in`. `prompted` means a grid prompt exists and the file is not in yet. `needs prompt` means no prompt yet. `code-drawn` means SVG, pixel art, or CSS in the app.

Paste batches live in `scripts/grid_prompts.txt`. Slice with:

```bash
python3 ../joist/scripts/gemini_grid_helper.py \
  --index scripts/grid_index.json \
  --slice ~/Downloads/gemini-grids-last-login
```

Shirt and poster lettering is allowed in the scene. Captions and grid ids stay out of the image. The game draws OurSpace chrome, contact maps, and tiled layout backgrounds.

## Done (in art/gemini-in)

| id | where | source | status |
|---|---|---|---|
| ll/dani-myspace-angle | Dani's profile pic, Pics | Gemini photo grid `grid-dani-1` | done |
| ll/dani-mirror-belt | Dani Pics, My Pictures | Gemini photo grid `grid-dani-1` | done |
| ll/dani-frosty-barn | Dani Pics | Gemini photo grid `grid-dani-1` | done |
| ll/dani-bedroom-bed | Dani Pics | Gemini photo grid `grid-dani-1` | done |
| ll/dani-converse-stars | Dani Pics | Gemini photo grid `grid-dani-2` | done |
| ll/dani-skateland-front-row | Dani Pics | Gemini photo grid `grid-dani-2` | done |
| ll/dani-floor-flyer | Dani Pics, Lamplight flyer photo | Gemini photo grid `grid-dani-2` | done |
| ll/dani-desk-crt | Dani Pics | Gemini photo grid `grid-dani-2` | done |
| ll/dani-owen-photobooth | Corkboard, Dani Pics, My Pictures | Gemini photo grid `grid-dani-3` | done |
| ll/owen-9th-birthday | Dani Pics, My Pictures | Gemini photo grid `grid-dani-3` | done |
| ll/dani-owen-dino-costumes | Dani Pics | Gemini photo grid `grid-dani-3` | done |
| ll/dani-asleep-couch | Dani Pics | Gemini photo grid `grid-dani-3` | done |

## Prompted photo grids

Every other panel in `scripts/grid_index.json` is `prompted`. That includes Owen, Mari, Jared, Cody, Brynn, Wade, Kelsey, the three local bands, the family, Jo, the room, Tom, and the famous accounts:

| id | where | source | status |
|---|---|---|---|
| ll/tom-shoulder | Tom's profile pic | Gemini photo grid `grid-tom-1` | prompted |
| ll/tom-whiteboard | Tom Pics | Gemini photo grid `grid-tom-1` | prompted |
| ll/tom-smile | Tom Pics | Gemini photo grid `grid-tom-1` | prompted |
| ll/tom-desk | Tom Pics | Gemini photo grid `grid-tom-1` | prompted |
| ll/dani-high-angle | Dani Pics, extreme high angle | Gemini photo grid `grid-selfie-1` | prompted |
| ll/mari-high-angle | Mari Pics | Gemini photo grid `grid-selfie-1` | prompted |
| ll/brynn-coontails | Brynn Pics, coontails | Gemini photo grid `grid-selfie-1` | prompted |
| ll/prop-bows | prop still | Gemini photo grid `grid-selfie-1` | prompted |
| ll/tasha-high-angle | Tasha, not yet on her profile row | Gemini photo grid `grid-selfie-2` | prompted |
| ll/kelsey-high-angle | Kelsey, not yet on her profile row | Gemini photo grid `grid-selfie-2` | prompted |
| ll/prop-sidekick | Sidekick still | Gemini photo grid `grid-props-1` | prompted |
| ll/prop-razr | Razr still | Gemini photo grid `grid-props-1` | prompted |
| ll/prop-nano | nano still | Gemini photo grid `grid-props-1` | prompted |
| ll/prop-skull-polish | skull nail-polish bottle | Gemini photo grid `grid-props-1` | prompted |
| ll/prop-belt | studded belt | Gemini photo grid `grid-selfie-2` | prompted |
| ll/prop-converse | star and checkered Converse | Gemini photo grid `grid-selfie-2` | prompted |

Band promo photos already prompted: `ll/lamplight-*`, `ll/cassette-*`, `ll/sadie-*`, plus VFW and press grids `grid-lamplight-2`, `grid-cassette-2`, `grid-sadie-2`.

Famous accounts (invented, not real people), glam high-angle shots, no watermark in the Gemini image: `grid-famous-1` (`ll/rawrqueen-*`), `grid-famous-2` (`ll/sceneking-*`), `grid-famous-3` (`ll/glittergutz-*`).

Textless graphic grids. The game draws the names later:

| id | where | source | status |
|---|---|---|---|
| ll/logo-lamplight, ll/logo-cassette, ll/logo-sadie, ll/logo-wrenlake | Band and show logos | `grid-gfx-1`, textless | prompted |
| ll/cover-porchlight, ll/cover-summer, ll/cover-condensation, ll/cover-xoxo | Wavamp album art | `grid-gfx-2`, textless | prompted |
| ll/flyer-oct13-bg, ll/poster-lamplight-bg, ll/poster-cassette-bg, ll/ticket-warped-bg | Flyer, posters, lawn ticket | `grid-gfx-3`, textless | prompted |

The crooked flyer photo stays `ll/dani-floor-flyer`. Readable band names on logos and flyers are drawn in type, not by Gemini.

## Wallpaper

| id | where | source | status |
|---|---|---|---|
| ll/wallpaper-hills | Panes desktop, cover fit, every posture that shows the desktop | `art/gemini-in/wallpaper-hills.jpg` | done |
| ll/dani-desktop-wallpaper | Optional later beat. Load with `?wallpaper=dani` once the file exists | Gemini photo grid `grid-room-1` | prompted |
| desk-bliss-fallback | Desktop until a photo file exists | code-drawn SVG in `src/os/chrome.tsx` | code-drawn |

## Code-drawn

| id | where | source | status |
|---|---|---|---|
| icon-voyager, icon-wavamp, icon-bim, icon-docs, icon-pics, icon-recycle, icon-mail, icon-paint, icon-mines, icon-phone | Desktop, taskbar, Start menu | pixel glyphs in `src/os/chrome.tsx` | code-drawn |
| icon-panel, icon-search, icon-run | Start menu places column | pixel glyphs | code-drawn |
| start-flag, start-user-tile | Start button and Start header | SVG | code-drawn |
| tile-stars, tile-checker, tile-leopard, tile-nib, tile-teal | HTML'd OurSpace backgrounds. Nib is an original cute-gore character, not Gloomy Bear | SVG patterns in `src/apps/OurSpace.tsx` | code-drawn |
| contact-bat-heart | Dani's Contacting box | SVG image map, labels in type | code-drawn |
| ourspace-home | Logged-out homepage, login box, cool people, video, specials, footer | the profile template's chrome, plus photo thumbs | code-drawn |

## Profiles and where their pictures show

The shared template is `ProfilePage` in `src/apps/OurSpace.tsx`. Basic profiles are the white/blue stock layout. HTML'd profiles are Dani (stars, bat-heart contact), Mari (leopard), Brynn (Nib), Tess (checker), and Tasha (teal). Tom, Kelsey, Jared, Cody, lil rex, the bands, Wade, Rick, and the drumline stay basic.

BIM buddy rows are text plus away messages. Their faces are the same profile photos, not a second set of icons. PicBucket, LiveDiary, YouClip, and email attachments are not built yet. When they are, they reuse these keys instead of new shoots: backstage is `ll/mari-backstage`, the warped ticket is type, the nano is `ll/nano`.
