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

- `?posture=laptop`
- `?posture=open`
- `?posture=outer`
- `?posture=phone`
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

Prompts and the slice index, in Joist's 2×2 grid format:

- `art/prompts/last_login_grid_prompts.txt`
- `art/prompts/last_login_grid_index.json`

Generate a square image per grid, save it as `<grid_id>.png`, then from this folder:

```bash
python3 ../joist/scripts/gemini_grid_helper.py \
  --index art/prompts/last_login_grid_index.json \
  --slice ~/Downloads/last-login-grids
```

Slices land in `art/gemini-in/`. Finished art can also live in `art/final`. Then:

```bash
npm run art
```

That runs Joist's `sync-art.js` with prefix `ll` and rewrites `game/art.generated.ts`. Until a file exists, the picture is a placeholder with its art key. Each photo's `camera` and `quirks` in the profile data are applied in `src/photo/PhotoLook.tsx`. Do not bake date stamps or flash into the Gemini image.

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
