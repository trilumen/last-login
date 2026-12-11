# Last Login

A 2006 found-computer mystery by Tom Rose (TriLumen). Owen Mercer boots his missing sister's family PC the week OurSpace shuts down.

The story and the design live in `docs/STORY-BIBLE.md` and `docs/DESIGN.md`. This build is the opening of one continuous run, through the free payoff (her profile's Last Login line). It is not split into chapters.

## Run it

The game reads the Joist engine from the folder next door.

```bash
# from the directory that contains both repos
git clone https://github.com/trilumen/joist.git
git clone https://github.com/trilumen/last-login.git
cd last-login
npm install
npm run web
```

Or double-click `Open preview.command` on a Mac.

`npm run check` is the TypeScript check (`tsc` against `tsconfig.check.json`).

The preview is landscape. On a phone-shaped window, widen the browser.

### Duo postures

A small toggle sits in the corner of the preview:

| Button | Layout |
|---|---|
| laptop | Her monitor on top, a 2006 keyboard on the bottom |
| open | The full desktop |
| outer | Owen's phone, the Duo's outer screen |
| phone | A regular iPhone: the desktop, Phone on the taskbar |

The trackpad does nothing. Touch the screen. The keyboard types into whichever field is focused.

You can also open the preview with a query, which is what the screenshots use:

- `?fold=table` stands the preview up like a laptop (Sully's fold preview)
- `?fold=book` puts a vertical crease down the middle
- `?posture=laptop` `open` `outer` `phone` forces a screenshot layout
- `?shot=boot` `login` `desktop` `ourspace` `bim` `phone` `paywall` `deleted`
- `?hud=0` hides the toggle

On a real Duo, `modules/hinge` is the native module (angle, posture, split, reserved regions). The design doc names Apple's `ArrangementView`, `reservedRegions`, `onHingeChange`, and `DeviceHinge`. Those exact symbols are not called yet: this environment could not confirm them, so the Swift file talks to a `HingeSource` protocol and returns "not a Duo." The JS side falls back to the toggle. See the note in `modules/hinge/ios/HingeModule.swift`.

### The opening

1. The tower boots into Panes XP. The login hint is "my #1 (lowercase, no spaces)." The corkboard strip is the clue.
2. Her desktop: stickies, Wavamp, files, Paint, Mines.
3. Internet Voyager opens OurSpace. Her public profile shows the song. The password is the song plus a birthday. His license is in the phone's wallet.
4. Top 8, comments, bulletins, and the page she made him at nine.
5. BIM: buddy list, away messages, a few saved logs.
6. The header **Last Login: 11/2/2011** is the free payoff. The clock stops until the unlock.

Marcus is the hint system, on the phone. Ask him what PC4PC means. He will not type the password for you.

The tray always shows `OurSpace will be shutting down in …`. Time moves only when Owen opens something, reads, searches, or cracks a password. Costs are in `game/content/costs.ts`. Two side profiles are on a deletion schedule (`tesslayouts`, `warhawkdrumline06`). Dani and her Top 8 are marked critical and cannot be deleted. `npx tsx scripts/check-schedule.ts` checks that.

Reset in the corner wipes the save on this browser.

## Art

Grid prompts live next to Joist's helper format:

- `scripts/grid_prompts.txt`
- `scripts/grid_index.json`

The first three grids (`grid-dani-1`, `grid-dani-2`, `grid-dani-3`) match panels Tom already has. The rest cover the story bible's shot list. Output paths are `/Users/trose/Developer/last-login/art/gemini-in/<name>.jpg` at 1024×1024. Art keys in the game are `ll/<name>`.

`scripts/grid_prompts.txt` is grouped by who is in the photo. A batch can be shorter than 6. Start a new Gemini chat for each batch and attach only the photo that batch names, or attach nothing. The block at the top of the batch tells Gemini to make every grid in that batch in one reply, in the listed order, without waiting to be asked for the next one. It also tells Gemini to write each grid's id in bold in the chat right above that image (for example **grid-mari-1**) and never to put any text inside the images.

Save each image as `<grid_id>.png`, then from this folder:

```bash
python3 ../joist/scripts/gemini_grid_helper.py \
  --index scripts/grid_index.json \
  --slice ~/Downloads/gemini-grids-last-login
```

Then:

```bash
npm run art
```

That runs Joist's `sync-art.js` with prefix `ll` and rewrites `game/art.generated.ts`. Until a file exists, the picture is a placeholder with its art key. Each photo's `camera` and `quirks` are applied in `src/photo/PhotoLook.tsx`. The full list is `art/ASSET_MANIFEST.md`.

The desktop uses `art/gemini-in/wallpaper-hills.jpg` (`ll/wallpaper-hills`) when that file has been synced. Until then it draws the hill fallback. `?wallpaper=dani` prefers `ll/dani-desktop-wallpaper` once that file exists.

OurSpace profiles share one 2006 table. `layout.style: 'html'` is a custom theme. Omitted style is the white and blue stock page. Tom (`/tom`) is the founder on the stock layout.

## Duo fold

The hinge is the same module Sully uses in `trilumen/permitlogic-ai`: `modules/fold/ios/FoldModule.swift` and `components/Fold.tsx`. It reads the iOS 27.1 division reserved region and reports a crease. Postures are `flat`, `table` (laptop), and `book`. In the web preview, `?fold=table` or `?fold=book` tries a layout. `?posture=laptop|open|outer|phone` still forces a screenshot layout.

## Audio

Keys only, no copyrighted audio. Profile songs on OurSpace say "This song is no longer available" on purpose. Wavamp plays `Porchlight.mp3` and the rest of her playlist when files exist.

Drop recordings here:

- `audio/clips/` — songs and the LemonWire mislabel (`porchlight`, `summer`, `condensation`, `xoxo`, `lemonwire-mislabel`)
- `audio/sfx/` — `startup-chime`, `bim-door-open`, `bim-door-close`
- `audio/voice/` — her recording, later

```bash
npm run audio
```

A missing file stays silent and the player says which key it wanted. Use Pixabay Music only if the license covers a game, CC0, CC BY (with credit), or something made in GarageBand. Not the YouTube Audio Library, and not a free AI-music tier.

`app.json` installs `expo-audio` with no microphone permission and no background audio. That has to be in the first App Store build. An update cannot add it later.

## What Tom sets up

The EAS project id is his. This repo does not invent one.

```bash
npx eas-cli login
npx eas-cli init
```

`eas init` writes the project id into `app.json`. Channels are already in `eas.json`: `preview` and `production`. Updates:

```bash
npm run ship-update
```

An App Store build needs a copy of the engine inside this folder, because Expo's servers do not have `../joist`:

```bash
npm run build-ios
```

That runs Joist's `pack-engine.js` into `joist-engine/` and then `eas build`. Commit `joist-engine/` with that build. Day-to-day `npm run web` uses the live engine next door.

**RevenueCat.** A separate entitlement, `last_login_full`. Not Case Club, and not the Public Record keychain group. Put the iOS public SDK key in `EXPO_PUBLIC_REVENUECAT_IOS_KEY`. `game/purchases.ios.ts` configures RevenueCat and unlocks the game if that entitlement is active. The web preview has a dev unlock on the payoff card so the clock can be tested. The price, the product, and the App Store listing are Tom's.

Progress stays on the device (`createSavedStore`). There is no Supabase save in this game.

## Joist

If the 2006 chrome should move back onto HarborOS, the notes are in `JOIST-CHANGES.md`. Nothing in this repo patches Joist.
