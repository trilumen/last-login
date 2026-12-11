# Joist changes Last Login needs

Last Login imports Joist and does not fork it. The 2006 computer is drawn in this repo because HarborOS has no skin hook. These are the engine changes that would let a later pass move the shell back onto HarborOS without breaking Locked Thread, Next of Kin, Jury Room, or Contents Unknown.

## 1. A skin on HarborOS and Lantern

`HarborConfig` can set a wallpaper, apps, and sites. Title bars, the taskbar, and the browser chrome are hardcoded to the Harbor palette (`engine/theme/tokens.ts`, `engine/harbor/Window.tsx`, `engine/harbor/Taskbar.tsx`, `engine/lantern/Browser.tsx`). Built-in apps are named Lantern, Locker, and FieldNotes inside `HarborOS.tsx`.

A skin object, ignored by the four Public Record games when it is absent, would cover:

- Title bar, taskbar, start button, and window colors
- Browser chrome (toolbar, address well, status bar) so Internet Voyager can replace Lantern
- A tray slot for a line of text (the OurSpace countdown)
- Optional product name in the start menu (Panes XP)

Until that exists, `src/os/Stage.tsx` is the desktop. The game still uses Joist's clock, save store, `Picture` placeholders, and `@joist/audio`.

## 2. Photo looks for 2006 cameras

`Treatment` in `engine/case/types.ts` and `engine/media/looks.tsx` knows phone-flash, film-1990s, scan, and the other Public Record looks. It does not know `digicam`, `razr`, `webcam`, `disposable-scan`, or `photobooth`, and it has no per-photo quirks.

`src/photo/PhotoLook.tsx` draws those looks on top of a clean `Picture`, which is the same idea as `LookOverlay`: Gemini art stays clean and the game adds the camera. Moving the overlays into `looks.tsx` would let every game share them. Suggested `Treatment` values, all optional so existing photos stay as they are:

- `digicam` — harsh flash, red-eye dots, vignette, orange date stamp
- `razr` — tiny frame, blocky JPEG squares
- `webcam` — purple or green wash, scan lines
- `disposable-scan` — warm wash, dust
- `photobooth` — thick white border, flat contrast

Quirks (`motion-blur`, `tilt`, `thumb`, `no-stamp`, `missed-focus`, `underexposed`) can stay a game-side list. They are not a single look.

## 3. A purchase path that is not Public Record

`GameId` is the four Public Record games. `setupPurchases` always treats Case Club (`case_club`) as ownership, and `Paywall` offers Case Club plus the Public Record terms URLs. Last Login is a separate game with the entitlement `last_login_full`.

This repo calls RevenueCat only from `game/purchases.ios.ts`, and only for that entitlement. A Joist helper that takes an entitlement id and does not imply Case Club would let the game delete that file. Do not add `last-login` to `GameId` if that also turns on Connected stamps.

## 4. What this game deliberately does not use

- `setupConnections` and Connected stamps
- Case Club
- The shared Public Record keychain group
- Supabase saves (progress stays on the phone, via `createSavedStore`)

The story clock is Joist's `useClock`, started by the game with rate `0` and moved with `advance()`. That matches the note in the Joist README: a game that does not mount HarborOS can run the clock itself.
