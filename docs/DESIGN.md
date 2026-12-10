# Last Login — game design

A found-computer mystery by Tom Rose (Thomas Rose / TriLumen). Cleaned up from the Dec 10, 2026 design doc and updated the same day: the game is one continuous run against an OurSpace shutdown, not a set of chapters.

## Overview

| | |
|---|---|
| Title | Last Login. Subtitle in the boot screen: Last Login: A 2006 Mystery |
| Genre | Story mystery. A found computer and, later, a found phone |
| Setting | December 2026. Dani Mercer's family computer, untouched in the way that matters since October 13, 2006, and the 2006 web still cached on it |
| Player | Owen Mercer, her younger brother, 29. He was 9 when she left. He grew up on TheYearbook and never had a MySpace |
| Platform | iPhone, landscape. Optimized for the iPhone Duo. Not iPad-first |
| Money | The opening is free and ends on a payoff. The rest is one unlock, entitlement `last_login_full`. No Case Club |
| Engine | Joist (Harbor clock, saves, pictures, sound). The 2006 desktop is drawn in this repo. See `JOIST-CHANGES.md` |

Owen finds the beige tower in Dani's room while cleaning out the house after their mother dies. OurSpace is deleting inactive accounts. He has about seven in-game days, and the clock moves only when he does something.

## Locked decisions

- A story you can binge, not a daily puzzle.
- Exploring a made-up 2006 internet is a core part of the fun.
- The player is the missing girl's younger brother.
- The clock is the shutdown, measured in story time, not real time and not "Day 1 of 7" on screen.
- Passwords come from clues. Each one opens more of her world.
- iPhone landscape, with Duo hinge postures.
- The outer screen is a phone: Owen's, in 2026. Dani's flip phone is found later in the run.
- Windows open maximized. The taskbar switches apps. Touch the screen. There is no fake cursor.
- Profiles, comments, bulletins, logs, and photos are data, so the cast can grow to 50–100 profiles without new UI code.
- Every site and app name is a parody. No real trademarks, no real bands, no real songs.
- Photos are generated clean. The game adds the camera look per photo.
- Music is free or made for the game. Profile songs on OurSpace say "this song is no longer available." The mp3s play from her desktop player.
- The year on her computer stays 2006. No Tumblr, Formspring, iPhone, Like button, or hashtags in those scenes.

## How the run is paced

There are no chapter breaks and no "Day N" label in the interface.

**Countdown.** A tray line, and a banner on OurSpace, always reads like `OurSpace will be shutting down in 6d 14h`. It starts at about seven days (`SHUTDOWN_MINUTES` in `game/content/costs.ts`). Logging in does not save a flagged account. That line is on the site banner so the clock stays real after Owen gets in.

**Action clock.** `useClock` from Joist runs at rate 0. Opening an app, a page, a file, or a log, searching, and cracking a password call `advance()` with the minutes in `COSTS`. Staring at the screen spends nothing. Tune every cost in that one file.

**Deletions.** Profiles can carry `deletesAtMinute`. When story time passes it, the page becomes "This profile is no longer available." Side accounts can be lost for good. Profiles marked `critical: true` are never removed, so the path through the mystery cannot softlock. `scripts/check-schedule.ts` checks that rule, including Dani's Top 8.

**Discoveries, not days.** The beats that used to be sketched as seven days are gates. A gate opens when Owen finds something, or when the clock crosses a threshold (a text, a shutdown email). The two twists stay discovery-triggered: the anonymous commenter was Owen, and Jo Rex has been on his TheYearbook since 2011.

**Free portion.** It ends when he reads Last Login: 11/2/2011 on her profile, which is after the dinosaur page she made him. The clock pauses there and resumes after the unlock.

**The rest of the run** continues in the same save after the unlock: Coldmail's deeper mail, PicBucket, the zip of BIM logs, LiveDiary, the Razr, the evidence package, the archive, the voice recording, Jo Rex, the purge, and the March 3 epilogue. Wren Lake PD rewinds. The reporter and the state investigators are the two true endings.

## Premise

In October 2006, Danielle Lynn Mercer, 16, leaves her house in Wren Lake, Ohio, at midnight and does not come back. The police call her a runaway. Owen is 9. Twenty years later their mother has died and he is in the untouched room. The full story, cast, and passwords are in `docs/STORY-BIBLE.md`.

Real-world clock inspiration: in a 2019 server migration, MySpace lost years of uploaded music. That is why her profile player is empty and `Porchlight.mp3` is still on the hard drive.

## Sites and apps

Every name is a parody.

| Role | Parody of | Name | Status |
|---|---|---|---|
| Social site | MySpace | OurSpace | Locked. Band pages live here |
| Scene boards | AbsolutePunk | AbsoluteScene | Locked. Later in the run |
| Photos | Photobucket | PicBucket | Playable after the unlock. Album `dont` is the insurance |
| Diary | Xanga, LiveJournal | LiveDiary | Playable after the unlock. Anonymous comments stand in for Formspring, which did not exist yet |
| Messenger | AIM | BIM (Buddy Instant Messenger) | Playable. The late logs are inside stuff.zip |
| Email | Hotmail | Coldmail | Playable. The security question is in the opening; the deep inbox and the evidence compose come after the unlock |
| File sharing | LimeWire | LemonWire | Playable. The mislabeled mp3 is in Wavamp. Cody's tape opens from the private album |
| Video | YouTube | YouClip | Not a separate site. Cody's tape plays as a LemonWire file |
| College network | Facebook | TheYearbook | Playable after the unlock. College-only until Sept 26, 2006, in the story |
| Operating system | Windows XP | Panes XP | The design doc's suggestion, used here |
| Browser | Internet Explorer 6 | Internet Voyager | The design doc's suggestion, used here |
| Music player | Winamp | Wavamp | The design doc's suggestion, used here |
| Search | a 2006 search box | Searchly | The design doc's suggestion, used here |
| Band host | PureVolume | PureSound | Still open. This build folds bands into OurSpace |

OurSpace scale for the full game: about 50–100 profiles, 10–15 of them load-bearing, the rest flavor and side secrets. The opening ships Dani, her Top 8, a couple of extra scene pages, and two accounts on a deletion schedule.

The computer also has My Documents, My Pictures, the Recycle Bin, Paint, and Mines. A sticky note and a monitor-bezel note are clues, not decoration.

## Platform

| Pose | What the player gets |
|---|---|
| Duo, laptop | Top half is her monitor. Bottom half is a 2006 keyboard and a trackpad that does nothing |
| Duo, fully open | The whole desktop |
| Duo, closed, outer screen | Owen's phone. Later, a swipe will toggle to Dani's Razr once he has charged it |
| Regular iPhone, landscape | The desktop. A Phone button on the taskbar opens his texts. The system keyboard and the field both work |

`modules/hinge` is the native module for angle, posture, split, and reserved regions. The design doc names `ArrangementView` `.split`, `reservedRegions`, `onHingeChange`, and `DeviceHinge`. Those symbols are not called yet; the Swift side is a protocol plus a mock, because the exact SDK could not be confirmed here. The web preview has a posture toggle: laptop, open, outer, phone. `?posture=` and `?shot=` jump there for screenshots.

UI rules: maximized windows, taskbar switching, direct touch, chunky targets, OurSpace pages about 800px wide with scroll and pinch (and + / −). Keep the taskbar clear of the home indicator.

## Art and audio

Photos are 2×2 Gemini grids. Prompts and the slice index are in `art/prompts/`. The prompt shape matches Joist's `scripts/gemini_grid_helper.py`: one square, four touching panels, the same style phrase in every panel, plain clean photos. The game adds the camera.

Each photo in data has a `camera` (`digicam`, `razr`, `webcam`, `disposable-scan`, `photobooth`) and optional `quirks`. Placeholders show the art key until a file exists. `npm run art` runs Joist's sync script with prefix `ll`.

Audio keys are wired and silent until a file exists. Sources: Pixabay Music if the license covers games, CC0 or CC BY with attribution, or GarageBand. No commercial AI-music tiers, no YouTube Audio Library. Profile songs on the site stay unavailable on purpose.

## Business and legal

The opening ends on the last-login payoff, with the clock stopped, and the rest is a one-time unlock. No weekly subscription and no paywall before that payoff. App Store category Entertainment. Ask for a rating after a solved stretch, later. Spanish and Portuguese later.

Not legal advice: parody names only, fictional people, no realistic violence, expect 17+ for mature themes and implied predatory behavior. A content note is on the boot screen. Self-harm is not part of this story.

## Competitors

The Golden Girl Case (Steam, coming) is a 2006 social-profile investigation. lily's world XD is the same feeling on Steam and, as of this writing, not really on iPhone.

## Still open

- Whether the subtitle on the store page is exactly "Last Login: A 2006 Mystery."
- Mom's thread is old texts. She died in November 2026. If Tom wanted a living mom texting in all caps, the timeline has to move.
- PureSound as its own site, or bands only on OurSpace. This build does the latter.
- A quick trademark pass on Panes, Voyager, Wavamp, and Searchly before the store listing.
- Case two, after this one ships.
