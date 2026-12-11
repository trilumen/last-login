#!/usr/bin/env python3
"""Write the Gemini 2x2 grid prompts for Last Login.

Outputs:
  scripts/grid_prompts.txt   messages to paste into Gemini, one chat at a time
  scripts/grid_index.json    slice index for ../joist/scripts/gemini_grid_helper.py
  art/ASSET_MANIFEST.md      every picture, its grid, and whether the game shows it yet

Edit the data below and rerun:  python3 scripts/generate_grids.py
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAC_OUT = "/Users/trose/Developer/last-login/art/gemini-in"
GRID_FOLDER = "~/Downloads/ll-grids-v2"
SIZE = 1024

SNAP = "An ordinary realistic snapshot taken in 2006 on a cheap compact digital camera, plain clean image quality."
PHONE = "An ordinary realistic phone photo taken in 2026, plain clean image quality."
GFX = "Flat artwork filling the whole panel, no lettering of any kind."

RULES = [
    "Each of the four photos is its own separate moment with its own background.",
    "Keep every face in the middle of its photo with clear space above the head and below the chin, because the top and bottom of each photo get trimmed.",
    "Everyone is fully dressed in everyday clothes. These are ordinary snapshots that friends and family took.",
    "Band names: every name in quote marks is printed exactly as written, letter for letter, and only on the one item it is attached to (that person's shirt, that poster, that sticker). Never mix words from two band names, and never move a name to another item.",
    "Rooms, crowds and friends should look real: other posters, flyers and band shirts are welcome. If any of them shows readable words, use only one of these band names, spelled exactly: \"MY CHEMICAL ROMANCE\", \"THE USED\", \"BRAND NEW\", \"SAOSIN\", \"SILVERSTEIN\". Otherwise keep the lettering too small or far away to read. Never invent a band name.",
    "A selfie is never a photo of someone holding up a camera. It is the view from the camera itself, so no camera or phone appears in it. Only a mirror selfie shows the camera, and only in the mirror.",
    "Plain image only: no date stamp, no red-eye, no vignette, no film grain, no frame or border. The game adds those itself.",
    "No captions, names or the grid id inside the image.",
]


def selfie(pron="her"):
    # A marker. panel_prompt moves the selfie wording to the front of the panel,
    # because Gemini reads the start of a panel as what kind of photo it is.
    return f"[[selfie:{pron}]]"


def selfie_lead(pron):
    they = "she" if pron == "her" else "he"
    return (f"A high-angle selfie, seen from the camera's own point of view. The camera is far above {pron} head in {pron} own "
            f"outstretched hand, pointing straight down at {pron} face, so {they} looks up into the lens with {pron} chin tucked "
            f"and eyes wide, {pron} face big in the middle of the photo and {pron} shoulders and the room falling away below. "
            f"The photo is what the camera sees, not a photo of someone taking a selfie: there is no camera, phone or hand "
            f"holding a camera anywhere in the photo.")


def mirror(pron="her"):
    they = "she" if pron == "her" else "he"
    return (f"This is a mirror selfie: {they} faces the mirror and the small silver camera shows only in the reflection, "
            f"held at chest height so it does not cover {pron} face.")


# ---------------------------------------------------------------------------
# Cast. Each chat's first message lists the people in it so faces stay fixed.
# ---------------------------------------------------------------------------
DANI = ("Danielle (Dani), a 16-year-old girl with pale skin, a round face, light freckles across her nose, "
        "jet-black hair with long side-swept bangs over her left eye and one hot-pink streak, and heavy black eyeliner")
DANI_SHORT = "Danielle (the same girl as in the earlier grids)"
OWEN = "Owen (Danielle's little brother, a skinny 9-year-old boy with messy light-brown hair and a gap in his front teeth)"
MARI = ("Mari (Danielle's best friend, a 15-year-old girl with warm brown skin, long dark wavy hair, a big pink hair bow, "
        "braces on her teeth and a bright yellow top. She looks nothing like Danielle: no bangs, no pink streak, no eyeliner)")
LINDA = "Linda, their mom, a tired kind woman in her mid-40s with brown hair pulled back in a clip"
GARY = "Gary, their dad, a broad man in his mid-40s with a thick brown mustache and a ball cap"

BRYNN = ("Brynn, a 16-year-old girl with olive skin, a long narrow face, dark brown eyes, teased black hair with a big crown, "
         "blonde-and-black raccoon-striped coontail extensions, two snakebite lip rings and a hot-pink bow")
KELSEY = "Kelsey, a tall sporty 18-year-old girl with tan skin, a high blonde ponytail and a sunburned nose"
JARED = "Jared, a lanky 19-year-old drummer with shaggy sandy-blond hair, light stubble and a small silver hoop in one ear"
NATE = "Nate, a 19-year-old singer and guitarist with dark curly hair and thick black-framed glasses"
SCOOT = "Scoot, an 18-year-old bassist, stocky, with a shaved head and a wide grin"
CODY = ("Cody, a thin 17-year-old boy with straight black hair to his chin, always carrying a camcorder, in a yellow and black "
        "jacket covered in band stickers")
WADE = "Wade, a 27-year-old man with short brown hair, a neat goatee and a black lanyard, noticeably older than the kids around him"
TASHA = "Tasha, an 18-year-old singer with deep brown skin, a choppy dark pixie cut with one electric-blue streak and a small nose stud"
SADIE_BAND = ("Tasha's two bandmates: Marcus, a tall guitarist with long red hair and freckles, and Devon, a short guitarist "
              "with bleached spiky hair")
CASSETTE = ("Cassette Funeral, four 19-year-old guys in a screamo band: the singer with a long black fringe and a thin face, "
            "a heavyset drummer with a buzz cut, a guitarist in a red beanie, and a bassist with a blond swoop and gauged ears")
RAWRQUEEN = ("Rawrqueen, an invented 19-year-old scene girl, not a real person: hot-pink and black coontails, "
             "a teased crown, a big black bow, heavy liner and snakebites")
SCENEKING = ("Sceneking, an invented 19-year-old scene boy, not a real person: swoopy platinum-blond hair with one blue streak, "
             "eyeliner and a lip ring")
GLITTERGUTZ = ("Glittergutz, an invented 18-year-old scene girl, not a real person: bright red teased hair with white "
               "raccoon-stripe extensions, a glittery green side bow, heavy liner and gauged ears")
TOM = ("Tom, the friendly 32-year-old founder of a small social website, an invented person who does not look like any real "
       "person: short dark hair, clean-shaven, a plain white t-shirt, an ordinary non-scene look")


def p(key, text, style=SNAP):
    return {"key": key, "text": text, "style": style}


# ---------------------------------------------------------------------------
# Chat 1: every photo with Danielle, plus Owen, Mari and the parents, so they
# all stay the same. No reference photo is attached; the chat itself is the
# reference, because Gemini sees its own earlier grids.
# ---------------------------------------------------------------------------
DANI_CHAT = {
    "name": "Dani and her family",
    "intro": [
        "This whole chat is about one girl, Danielle, and her family. Use the same face, hair and build for Danielle in every grid in this chat.",
        "Anyone else in a grid is a different person who looks clearly different from her. Never give another person Danielle's face, bangs, pink streak or eyeliner.",
        "Never add Danielle to a photo that does not name her.",
    ],
    "cast": [DANI, OWEN, MARI, LINDA, GARY],
    "grids": [
        ("v2-dani-1", [
            p("dani-myspace-angle", f"{DANI}, in a black zip hoodie with silver sharpie stars on the sleeves. Christmas lights on the wall behind her, and band flyers taped up, the biggest one reading \"HAWTHORNE HEIGHTS\". A small smirk, eyes up at the lens. {selfie()}"),
            p("dani-mirror-belt", f"{DANI}, in a Taking Back Sunday t-shirt, black skinny jeans and a white studded belt, standing in her cluttered bedroom. {mirror()}"),
            p("dani-desk-crt", f"{DANI}, sitting at a cluttered desk in front of a beige CRT computer whose screen glows pink and black, marker caps scattered around, turning to look back at the camera over her shoulder."),
            p("dani-bedroom-bed", f"{DANI}, sitting cross-legged on her twin bed tuning a black bass guitar, a poster printed with \"SENSES FAIL\" and a corkboard of photo-booth strips on the wall behind her."),
        ]),
        ("v2-dani-2", [
            p("dani-high-angle", f"{DANI_SHORT}, in a To Write Love on Her Arms t-shirt and a studded belt, lip rings in. {selfie()}"),
            p("dani-converse-stars", f"{DANI_SHORT}, sitting on bedroom carpet with one black Converse sneaker in her lap, drawing small black ink stars onto its white rubber toe cap with a pen. The stars are on the shoe, never on skin."),
            p("dani-frosty-barn", f"{DANI_SHORT}, behind the counter of a small-town walk-up ice cream stand at dusk, wearing a paper visor over her bangs, holding out a chocolate-dipped cone."),
            p("dani-skateland-front-row", f"{DANI_SHORT}, in an Underoath t-shirt, standing in the front row of an all-ages show inside a roller rink, colored rink lights overhead, her whole body in frame."),
        ]),
        ("v2-dani-3", [
            p("dani-owen-photobooth", f"A mall photo-booth strip of four small frames pinned to a corkboard. In every frame {DANI_SHORT} and {OWEN} squeeze into the booth making silly faces. The strip is the subject of the photo."),
            p("owen-9th-birthday", f"{OWEN}, in a green dinosaur hoodie, blowing out nine candles on a homemade dinosaur-shaped cake at a kitchen table, {DANI_SHORT} leaning in beside him laughing."),
            p("dani-owen-dino-costumes", f"Halloween in a living room. {DANI_SHORT} wears a homemade triceratops costume sewn from old blankets, and {OWEN} wears a green t-rex hoodie with felt spikes. Both roar at the camera."),
            p("dani-asleep-couch", f"{DANI_SHORT}, asleep on a plaid couch with a paperback open on her chest, and {OWEN} curled up at the other end of the couch holding a plastic dinosaur. A lamp is on."),
        ]),
        ("v2-owen-1", [
            p("owen-dino-hoodie", f"{OWEN}, alone, facing the camera against a plain blue school-portrait backdrop, wearing his green dinosaur hoodie with felt spikes on the hood, a big gap-toothed smile. Danielle is not in this grid."),
            p("owen-creek-path", f"{OWEN}, in his green dinosaur hoodie with a backpack, walking a leafy creek path after school in late afternoon light."),
            p("owen-drawing-teeth", f"{OWEN}, in his green dinosaur hoodie, at a kitchen table drawing rows of dinosaur teeth on notebook paper with a crayon."),
            p("owen-costume-tail", f"{OWEN}, in a living room, turning around to show off the stuffed felt tail of his homemade t-rex hoodie, looking back at the camera."),
        ]),
        ("v2-dani-4", [
            p("mari-sleepover", f"A sleepover on a bedroom floor with sleeping bags and christmas lights. {DANI_SHORT} and {MARI} sit side by side making peace signs, flash photo."),
            p("christmas-2005", f"A living room on Christmas morning 2005 in front of a decorated tree, the last photo with all four of them on a couch, smiling at the camera: {DANI_SHORT}, a year younger, in a Hawthorne Heights hoodie; {OWEN}, at 8, holding a toy dinosaur; {LINDA}; and {GARY}."),
            p("dani-floor-flyer", "No people. A hand-drawn show flyer lying crooked on bedroom carpet: black ink stars, a roller skate and a doodled lighthouse, with the lettering just soft scribbles you cannot read. A small silver digital camera beside it and the toes of black Converse at the edge of the frame."),
            p("dani-mall-fountain", f"{DANI_SHORT} and {MARI} sitting on the edge of a mall fountain, both holding orange smoothies, a Hot Topic storefront blurred behind them."),
        ]),
        ("v2-mari-1", [
            p("mari-high-angle", f"{MARI}, alone, with checkered Converse and a silver Razr flip phone in her other hand. {selfie()} Danielle is not in this grid."),
            p("mari-backstage", f"{MARI}, alone, in a bright hallway behind the stage at a roller rink, holding up a laminated all-ages show pass and smiling, a few band members carrying amps far down the hallway behind her."),
            p("mari-peace", f"{MARI}, alone, sitting on a bedroom floor among sleeping bags, making a peace sign, flash photo."),
            p("mari-mall", f"{MARI}, alone, in a mall corridor holding up a concert ticket stub and grinning, bright overhead lights."),
        ]),
        ("v2-dani-5", [
            p("dani-warped-lawn", f"{DANI_SHORT}, on a sunny festival lawn in summer, sunburned shoulders, a paper wristband, a Fall Out Boy t-shirt, tents and crowds behind her."),
            p("dani-walk-to-school", f"{DANI_SHORT} walking {OWEN} to school on an autumn sidewalk, his dinosaur backpack bouncing, leaves on the ground, both looking back at the camera."),
            p("dani-lake-dock", f"{DANI_SHORT}, in her starry black hoodie, sitting at the end of a wooden dock on a small lake at sunset, knees pulled up, looking back over her shoulder."),
            p("dani-cereal-face", f"{DANI_SHORT}, at a kitchen table early in the morning with bedhead and yesterday's eyeliner smudged, a bowl of cereal, pulling a face at the camera."),
        ]),
        ("v2-family-1", [
            p("maple-house", "No people. A modest two-story house on a maple-lined street in a small Ohio town, late afternoon, the porch light on, a front door and a mailbox."),
            p("mom-scrubs", f"{LINDA}, at a kitchen table after a night shift in blue hospital scrubs, a coffee mug in both hands, a dark window behind her. Danielle is not in this photo."),
            p("dad-grill", f"{GARY}, at a backyard grill in summer holding a spatula and a paper plate, a chain-link fence behind him. Danielle is not in this photo."),
            p("skateland-outside", "No people. The outside of a small-town roller rink at dusk, a big old sign shaped like a roller skate with no readable words, a gravel parking lot, a few cars."),
        ]),
    ],
}

SIDE_CHATS = [
    {"name": "Brynn", "cast": [BRYNN], "grids": [("v2-brynn-1", [
        p("brynn-coontails", f"{BRYNN}. {selfie()}"),
        p("brynn-glamour", f"{BRYNN}, in a bathroom with harsh bulb lights, fixing her teased hair with one hand. {mirror()}"),
        p("brynn-group", f"{BRYNN} in the middle of three friends in a roller-rink parking lot at night, flash photo. Her friends are a short boy in a striped hoodie, a girl with a blond bob in a t-shirt reading \"MY CHEMICAL ROMANCE\", and a tall boy with a black fringe in a t-shirt reading \"THE USED\"."),
        p("brynn-belt", f"{BRYNN}, standing in a mall atrium in an Escape the Fate t-shirt and a wide white studded belt, hand on her hip."),
    ])]},
    {"name": "Kelsey", "cast": [KELSEY], "grids": [("v2-kelsey-1", [
        p("kelsey-visor", f"{KELSEY}, in a Matchbook Romance t-shirt and a paper ice-cream visor, behind the counter of a small walk-up ice cream stand on a summer evening."),
        p("kelsey-cone", f"{KELSEY}, holding two chocolate-dipped cones out toward the camera, the stand's order window behind her."),
        p("kelsey-closing", f"{KELSEY}, wiping down the counter of the ice cream stand at dusk, the menu board behind her blurry."),
        p("kelsey-high-angle", f"{KELSEY}, her visor pushed back on her head. {selfie()}"),
    ])]},
    {"name": "Jared and The Lamplight Effect", "cast": [JARED, NATE, SCOOT],
     "intro": ["This chat is one three-piece band. Keep Jared, Nate and Scoot looking the same in every grid in this chat. Do not add anyone who is not named."],
     "grids": [
        ("v2-jared-1", [
            p("jared-drums", f"{JARED}, in an Underoath t-shirt, behind a drum kit on a roller-rink stage, sticks raised, an all-ages crowd soft behind him."),
            p("jared-curb", f"{JARED}, sitting on a curb at night with a paper cup, a venue door with show flyers behind him."),
            p("jared-van", f"{JARED}, loading a bass drum into the back of a van covered in band stickers outside a roller rink."),
            p("jared-car", "No people. A silver early-2000s sedan parked in a driveway at night under one streetlight, a star drawn in white window marker on the rear glass."),
        ]),
        ("v2-lamplight-1", [
            p("lamplight-basement", f"The whole band playing in a wood-paneled basement with christmas lights, a poster on the left wall reading \"UNDEROATH\" and a poster on the right wall reading \"SAOSIN\": {NATE} singing, {SCOOT} on bass and {JARED} on drums."),
            p("lamplight-drums", "Jared behind his drum kit in the wood-paneled basement, sticks up, christmas lights."),
            p("lamplight-guitar", "Nate singing into a microphone with his guitar in the wood-paneled basement."),
            p("lamplight-bass", "Scoot playing bass next to an amp with a sticker printed with \"SAOSIN\" in the wood-paneled basement."),
        ]),
        ("v2-lamplight-2", [
            p("lamplight-vfw", "Nate, Scoot and Jared on a small VFW hall stage, a plain solid-color curtain behind them. Nate's t-shirt reads \"UNDEROATH\" and Scoot's t-shirt reads \"SAOSIN\"."),
            p("lamplight-vfw-nate", "Nate singing at that VFW show in an Emery t-shirt, eyes shut."),
            p("lamplight-press", "A posed band photo of Nate, Scoot and Jared in a school hallway, arms crossed, trying to look serious."),
            p("lamplight-press-jared", "Jared from the same posed set, sitting on a stool with drumsticks crossed, in an Underoath t-shirt."),
        ]),
    ]},
    {"name": "Cody", "cast": [CODY], "grids": [("v2-cody-1", [
        p("cody-camcorder", f"{CODY}, pointing his camcorder straight at the viewer with a slight grin, a basement behind him."),
        p("cody-filming", f"{CODY}, seen from the side filming a band from the floor of a roller rink, the camcorder's flip screen glowing."),
        p("cody-hall", f"{CODY}, in a school hallway with a camera bag over his shoulder, fluorescent lights, a row of plain lockers."),
        p("cody-tape", f"{CODY}, at a desk under a lamp writing on a miniDV tape label with a black marker."),
    ])]},
    {"name": "Wade", "cast": [WADE], "grids": [("v2-wade-1", [
        p("wade-door", f"{WADE}, in a Cassette Funeral t-shirt, standing in the doorway of a roller rink with a cash box under one arm, a polite grin."),
        p("wade-merch", f"{WADE}, behind a merch table stacked with band t-shirts and CDs, roller rink lights behind him."),
        p("wade-lanyard", f"{WADE}, close up, holding up his lanyard to the camera, a doorway behind him."),
        p("wade-rink", f"{WADE}, standing at the edge of an empty roller rink during soundcheck with his arms folded."),
    ])]},
    {"name": "Sadie Hawkins Riot", "cast": [TASHA, SADIE_BAND],
     "intro": ["This chat is one band. Keep Tasha, Marcus and Devon looking the same in every grid in this chat. Do not add anyone who is not named."],
     "grids": [
        ("v2-sadie-1", [
            p("sadie-rink", "Tasha singing with Marcus and Devon on guitars, on a roller-rink floor, an all-ages crowd soft behind them."),
            p("sadie-mic", "Tasha alone at a microphone on the rink floor under colored overhead lights."),
            p("sadie-guitar", "Tasha holding a guitar at soundcheck, roller-rink boards behind her."),
            p("sadie-smile", "Tasha laughing between songs, rink lights behind her."),
        ]),
        ("v2-sadie-2", [
            p("sadie-basement", "Tasha, Marcus and Devon playing in a wood-paneled basement, Tasha in a Silverstein t-shirt."),
            p("sadie-vfw", "The same three on a small VFW hall stage, a sticker reading \"MATCHBOOK ROMANCE\" on Marcus's guitar, a plain curtain behind them."),
            p("sadie-press", "A posed band photo of Tasha, Marcus and Devon against a brick wall, Tasha in a studded belt."),
            p("tasha-high-angle", f"Tasha alone, heavy liner and a studded belt. {selfie()}"),
        ]),
    ]},
    {"name": "Cassette Funeral", "cast": [CASSETTE],
     "intro": ["This chat is one band of four. Keep the same four faces in every grid in this chat. Do not add anyone who is not named."],
     "grids": [
        ("v2-cassette-1", [
            p("cassette-red", "The whole band playing in a small basement under a red bulb, the singer mid-shout, walls covered in show flyers."),
            p("cassette-singer", "The singer, mouth open mid-scream under the red bulb, a poster printed with \"DROP DEAD, GORGEOUS\" behind him."),
            p("cassette-drums", "The heavyset drummer under the red bulb, cymbals catching the light."),
            p("cassette-crowd", "The band seen from the back of the small red-lit basement, a few kids standing in front of them."),
        ]),
        ("v2-cassette-2", [
            p("cassette-vfw", "The same four on a small VFW hall stage under red light. The singer's t-shirt reads \"ALESANA\" and the guitarist's t-shirt reads \"BRING ME THE HORIZON\"."),
            p("cassette-vfw-singer", "The singer mid-scream at that VFW show in an Escape the Fate t-shirt."),
            p("cassette-press", "A posed band photo of all four against a red-painted wall. The singer's t-shirt reads \"ALESANA\", the drummer's t-shirt reads \"DROP DEAD, GORGEOUS\", and the other two wear plain black."),
            p("cassette-press-wide", "All four standing in a row in front of a plain gray backdrop, a stack of CDs at their feet."),
        ]),
    ]},
    {"name": "Famous pages: Rawrqueen and Sceneking", "cast": [RAWRQUEEN, SCENEKING],
     "intro": ["These are two invented people, not real people. Keep each one's face the same across both grids, and keep the two of them looking nothing alike."],
     "grids": [
        ("v2-famous-1", [
            p("rawrqueen-angle", f"Rawrqueen, in a Hawthorne Heights hoodie, eyes wide at the lens. {selfie()}"),
            p("rawrqueen-mirror", f"Rawrqueen, in a From First to Last t-shirt and a studded belt, a poster behind her reading \"SENSES FAIL\". {mirror()}"),
            p("rawrqueen-pose", "Rawrqueen, posed three-quarter in a To Write Love on Her Arms shirt, soft lamp light."),
            p("rawrqueen-full", "Rawrqueen, full length in her bedroom in checkered Converse, a tower of CDs beside her."),
        ]),
        ("v2-famous-2", [
            p("sceneking-angle", f"Sceneking, in a Fall Out Boy t-shirt. {selfie('his')}"),
            p("sceneking-mirror", f"Sceneking, in a Panic! at the Disco t-shirt, a poster behind him reading \"THE ACADEMY IS...\". {mirror('his')}"),
            p("sceneking-pose", "Sceneking, posed in a Gym Class Heroes hoodie and a studded belt, one hand in his hair."),
            p("sceneking-full", "Sceneking, full length outside a club at night holding a Sidekick phone, show flyers on the door behind him."),
        ]),
    ]},
    {"name": "Famous pages: Glittergutz", "cast": [GLITTERGUTZ],
     "intro": ["This is an invented person, not a real person. Do not add anyone who is not named."],
     "grids": [("v2-famous-3", [
        p("glittergutz-angle", f"Glittergutz, in an Alesana t-shirt. {selfie()}"),
        p("glittergutz-mirror", f"Glittergutz, in a Drop Dead, Gorgeous hoodie. {mirror()}"),
        p("glittergutz-pose", "Glittergutz, posed in an Escape the Fate t-shirt, soft lamp light."),
        p("glittergutz-full", "Glittergutz, full length in her bedroom with a poster printed with \"BRING ME THE HORIZON\" and plain black canvas sneakers."),
    ])]},
    {"name": "Tom the founder", "cast": [TOM], "grids": [("v2-tom-1", [
        p("tom-shoulder", "Tom, looking back over his shoulder at the camera and smiling, a whiteboard behind him."),
        p("tom-whiteboard", "Tom, standing in front of a whiteboard with boxes and arrows on it, lifting one hand in a small wave."),
        p("tom-smile", "Tom, smiling at the camera, his face filling most of the frame, an office soft behind him."),
        p("tom-desk", "Tom, sitting at a plain office desk and smiling, a computer monitor turned away from the camera."),
    ])]},
    {"name": "Owen grown up, 2026",
     "cast": ["Owen at 29, a quiet man with messy light-brown hair, a soft beard and a cardigan, a middle-school science teacher"],
     "grids": [("v2-owen-2026", [
        p("littlest-rex", "No people. A shelf in a middle-school science room with plastic dinosaurs and a picture book whose cover has small hand-drawn black ink stars on it.", PHONE),
        p("owen-teacher", "Owen standing at a lab table covered in paper dinosaurs his students made, fluorescent classroom light, a small smile.", PHONE),
        p("porch-light", "No people. A small Ohio house at night, one porch light glowing, a quiet street.", PHONE),
        p("owen-driveway", "Owen sitting on the back bumper of his car in a driveway at dusk, a metal dinosaur lunchbox beside him.", PHONE),
    ])]},
    {"name": "Jo, 2026", "cast": [],
     "intro": ["Nobody's face is shown anywhere in this grid."],
     "grids": [("v2-jo-1", [
        p("jo-porch", "A front porch in gray northern light. A three-legged dog sits on the step next to a woman's boots, and a man stands half in the doorway. No faces are in the frame.", PHONE),
        p("jo-forearm", "A woman's forearm resting on a drawing table next to ink pens, her sleeve pushed up. No face.", PHONE),
        p("jo-pluto-dog", "A three-legged brown dog asleep under a drawing table, a window with gray northern light.", PHONE),
        p("jo-drawing", "Hands inking a picture-book page of a small friendly dinosaur, the page's lettering soft and unreadable, the drawing sharp.", PHONE),
    ])]},
    {"name": "Rooms and props", "cast": [],
     "intro": ["No people in this chat. These are photos of things."],
     "grids": [
        ("v2-room-1", [
            p("dani-desktop-wallpaper", "A teenager's bedroom wall: christmas lights, a corkboard of photo-booth strips, two band flyers, one reading \"SADIE HAWKINS RIOT\" and one reading \"THE LAMPLIGHT EFFECT\", black canvas sneakers on the floor. Shot straight on."),
            p("bojangles", "A beige CRT monitor in a bedroom showing a child's paint-program drawing of a hamster with a little halo. The screen is the subject."),
            p("family-computer", "A beige early-2000s desktop tower and CRT on a desk, dust on the plastic, christmas lights, the screen glowing with color."),
            p("lunchbox-closet", "An open childhood closet, a metal dinosaur lunchbox on the floor among old sneakers, a dark flip phone beside it.", PHONE),
        ]),
        ("v2-props-1", [
            p("prop-sidekick", "A T-Mobile Sidekick phone, flipped open, on a desk covered in band stickers."),
            p("prop-razr", "A silver Motorola Razr flip phone, closed, next to a white studded belt."),
            p("prop-skull-polish", "A skull-shaped bottle of black nail polish beside a pair of checkered Converse."),
            p("prop-belt", "A white studded belt on low-rise jeans and the hem of a To Write Love on Her Arms shirt, christmas lights behind. No face."),
        ]),
        ("v2-props-2", [
            p("prop-nano", "A silver second-generation iPod nano and tangled white earbuds on a desk."),
            p("prop-converse", "A pair of black canvas Converse on bedroom carpet, small hand-drawn black ink stars on the white toe caps, next to checkered slip-ons."),
            p("prop-bows", "Hair bows, a black-and-blonde striped coontail extension and a skull nail polish bottle on a checkerboard floor."),
            p("prop-mint-tin", "A small dented metal mint tin on a nightstand, a strip of masking tape on the lid with no writing on it."),
        ]),
    ]},
    {"name": "Graphics (no photos)", "cast": [],
     "intro": ["These four-panel grids are artwork, not photos. Absolutely no words, letters or numbers anywhere."],
     "grids": [
        ("v2-gfx-1", [
            p("logo-lamplight", "A lighthouse beam over a dark porch, paint and collage, a simple mark for a band logo.", GFX),
            p("logo-cassette", "A broken cassette tape in red and black, a simple mark for a band logo.", GFX),
            p("logo-sadie", "A bright sun over a roller skate, a simple mark for a pop-punk band logo.", GFX),
            p("logo-wrenlake", "A roller skate and a single star, a simple mark for a small-town show promoter.", GFX),
        ]),
        ("v2-gfx-2", [
            p("cover-porchlight", "An album cover painting of one porch light at night.", GFX),
            p("cover-summer", "An album cover of a sunburned summer field.", GFX),
            p("cover-condensation", "An album cover of a window fogged with condensation.", GFX),
            p("cover-xoxo", "An album cover collage of a match and a paper heart.", GFX),
        ]),
        ("v2-gfx-3", [
            p("flyer-oct13-bg", "A xerox collage of stars and a roller rink, the background for a show flyer.", GFX),
            p("poster-lamplight-bg", "A basement-show illustration of christmas lights and a drum kit, poster art.", GFX),
            p("poster-cassette-bg", "A red poster illustration of a screaming silhouette and a cassette tape.", GFX),
            p("ticket-warped-bg", "A summer festival lawn-ticket texture with a perforated edge and no printing.", GFX),
        ]),
    ]},
]


# ---------------------------------------------------------------------------
# Crowd: random OurSpace pages to explore. One grid per person:
# their profile picture, then three photos they uploaded.
# pic is "selfie", "mirror", or a sentence describing a photo someone else took.
# ---------------------------------------------------------------------------
def person(handle, who, pron, pic, shots):
    return {"handle": handle, "who": who, "pron": pron, "pic": pic, "shots": shots}


S = "selfie"
M = "mirror"
CROWD = [
    [
        person("surveykid06", "Ashley, a 15-year-old girl with straight auburn hair, a side part, glasses and a hoodie from her school", "her", S,
               ["sitting on her bed with a spiral notebook full of survey answers", "at a sleepover holding up a bag of Doritos", "at a school bus stop in the rain with a clear umbrella"]),
        person("joshskates419", "Josh, a 15-year-old skater boy with a mop of dirty-blond hair, a DC Shoes hoodie and scuffed skate shoes", "his", "a friend's photo of him sitting on his skateboard on a curb",
               ["mid-ollie over a parking-lot curb, a little blurry", "showing off a scraped elbow and grinning", "at a skate park with three friends on a ramp"]),
        person("sheilamomof3", "Sheila, a cheerful 41-year-old mom with short highlighted hair, reading glasses on a beaded chain and a fleece vest", "her", "a photo of her on her front porch holding a coffee mug",
               ["at a kitchen counter frosting cupcakes with sprinkles", "by a minivan with three kids piling in", "at a church fish fry in a paper apron"]),
        person("hankpost", "Hank, a 60-year-old veteran with a gray crew cut, a gray mustache and a navy VFW cap", "his", "a photo of him standing beside a flagpole outside a VFW hall",
               ["calling bingo numbers at a VFW hall", "at a backyard grill with a can of soda", "on a pontoon boat holding up a small fish"]),
    ],
    [
        person("gothleft", "Raven, a 16-year-old goth girl with dyed black hair cut in a blunt bob, dark lipstick, a black lace top and a spiked collar", "her", M,
               ["at a mall food court in a black velvet coat", "sitting under a big oak in an old cemetery in daylight, reading a book", "holding a pile of CDs to her chest"]),
        person("gothright", "Vesper, a 16-year-old goth boy with long straight black hair, eyeliner, a black trench coat and silver rings", "his", S,
               ["leaning against a brick wall in his trench coat", "playing an electric guitar in a garage", "holding up a stack of CDs at a record store"]),
        person("bradosu07", "Brad, a 20-year-old college guy with a buzz cut, a red Ohio State sweatshirt and a puka-shell necklace", "his", "a friend's photo of him at a football tailgate holding a hot dog",
               ["in his messy dorm room with a lofted bed", "at a cookout flipping burgers", "with his face painted scarlet and gray in a stadium"]),
        person("priyascioly", "Priya, a 16-year-old girl with long black hair in a ponytail, thin wire glasses and a Science Olympiad t-shirt", "her", S,
               ["holding a homemade balsa-wood bridge at a competition", "with her team holding a small trophy", "at her desk surrounded by flashcards"]),
    ],
    [
        person("pixelwitchlayouts", "Lena, a 17-year-old girl with a lavender-dyed pixie cut, star clips in her hair and a graphic tee", "her", S,
               ["at a desk with two CRT monitors full of colorful page layouts", "at a Columbus coffee shop with a laptop covered in stickers", "on a city bus with headphones on"]),
        person("lanpartykevin", "Kevin, a 17-year-old with curly brown hair, a big gaming headset around his neck and a Halo t-shirt", "his", "a friend's photo of him at a folding table full of Xbox controllers",
               ["at a basement LAN party with four TVs and pizza boxes", "holding up a Mountain Dew and a controller", "asleep on a beanbag at 4 in the morning"]),
        person("barbskateland", "Barb, a 58-year-old woman who runs the roller rink, with a short silver perm, a rink windbreaker and a whistle", "her", "a photo of her behind the rink's skate-rental counter",
               ["lacing up a pair of rental skates for a little kid", "sweeping the rink floor at closing", "standing under the rink's disco ball with her arms crossed, smiling"]),
        person("deshawnhoops", "DeShawn, a 17-year-old with dark brown skin, a short fade, a basketball jersey and a sweatband", "his", "a friend's photo of him spinning a basketball on one finger",
               ["going up for a layup on an outdoor court", "on the bench with his teammates in matching warmups", "holding a varsity jacket with a basketball patch"]),
    ],
    [
        person("tesslayouts", "Tess, a 17-year-old girl with platinum hair, black roots, a choker and an unimpressed look", "her", S,
               ["at a computer making a page layout full of stars", "rolling her eyes at a mall", "holding up a hand-lettered sign with no readable words, smirking"]),
        person("tylerffa06", "Tyler, a 17-year-old farm kid with a sunburned face, a blue FFA corduroy jacket and a feed-store cap", "his", "a friend's photo of him leaning on a pickup truck",
               ["showing a calf at a county fair", "on a tractor in a cornfield", "sitting in a pickup bed with friends at a daytime bonfire"]),
        person("ninalatte", "Nina, a 19-year-old barista with a nose ring, brown hair in two buns and a green apron", "her", S,
               ["behind an espresso machine making latte art", "on a break sitting on a milk crate behind the cafe", "at an open mic holding a ukulele"]),
        person("lukasausberlin", "Lukas, a 17-year-old exchange student from Germany with neat blond hair, a soccer jersey and a backpack", "his", "a photo his host family took of him on their porch",
               ["at a high school football game holding a giant foam finger, confused", "eating his first corn dog at a county fair", "with his host family at Thanksgiving dinner"]),
    ],
    [
        person("warhawkdrumline06", "Andre, a 16-year-old snare drummer with short black hair, braces and a red marching-band jacket", "his", "a group photo of the high school drumline in red uniforms holding their drums, Andre in the middle",
               ["the drumline at a football halftime, snares raised", "taping his drumsticks on the band-room floor", "the drumline doing a goofy pose on the bleachers"]),
        person("katiebeth16", "Katie, a 16-year-old with long strawberry-blond hair and a youth group t-shirt", "her", S,
               ["at a youth retreat around a daytime campfire with friends", "at a car wash fundraiser holding a sponge", "in a church choir robe holding a songbook"]),
        person("robguitarshop", "Rob, a 24-year-old guitar shop employee with a shaggy brown beard, a flannel shirt and a lanyard of keys", "his", "a coworker's photo of him behind the counter with guitars hanging on the wall",
               ["restringing a guitar at a workbench", "showing a bass guitar to a kid customer", "in front of a wall of amps holding a guitar"]),
        person("courtneymissteen", "Courtney, a 17-year-old pageant girl with big curled blond hair, a sash with no readable words and a sparkly gown", "her", "a photo of her on a pageant stage waving",
               ["practicing her walk in a living room in heels and pajama pants", "at a hair salon getting curled", "holding a bouquet in a small-town parade"]),
    ],
    [
        person("wrenlakeyouth", "Pastor Dave, a 34-year-old youth pastor with a friendly round face, a goatee, a fleece pullover and an acoustic guitar", "his", "a photo of him playing guitar for a youth group",
               ["standing by a church van with a group of kids", "at a church-lot car wash with a hose", "lighting a candle at a vigil in a church lot at dusk"]),
        person("amberxxrawr", "Amber, a 14-year-old girl with braces, a side ponytail and a Hello Kitty hoodie", "her", S,
               ["at a skating rink holding hands with her best friend, both on skates", "with a mouth full of birthday cake", "in a mall photo booth with her cousin"]),
        person("zackrecordbin", "Zack, an 18-year-old punk with a green mohawk, a leather jacket with patches and a safety-pin earring", "his", "a friend's photo of him flipping through records",
               ["behind the counter of a small record store", "at a basement show with his fist up", "on a stoop eating gas-station nachos"]),
        person("gabyxoxo16", "Gabriela, a 16-year-old with long dark wavy hair, gold hoop earrings and a lip-gloss smile", "her", S,
               ["at her cousin's quinceanera in a long party dress next to the cake", "dancing at the quinceanera with her cousins", "at the mall holding a shopping bag"]),
    ],
    [
        person("debkowalski", "Deb, a 43-year-old neighbor with short graying blond hair, a windbreaker and garden gloves", "her", "a photo of her kneeling in her flower bed",
               ["on her porch with an orange cat in her lap", "at a street yard sale with a card table of stuff", "holding a plate of brownies at a neighbor's door"]),
        person("ethanxbleeds", "Ethan, a 16-year-old emo boy with straight black hair over one eye, a tight striped hoodie and a lip ring", "his", S,
               ["sitting alone on swings at a playground at dusk", "playing an acoustic guitar on his bed", "at a show with his hands on the edge of the stage"]),
        person("sophieglitterz", "Sophie, a 15-year-old with a sparkly headband, a big smile, a velour track jacket and a Sidekick phone", "her", S,
               ["at a mall with a giant soft pretzel", "at a backyard pool party in a t-shirt and shorts, sunglasses on her head", "in her bedroom with walls full of magazine cutouts"]),
        person("jakeonleave", "Jake, a 21-year-old soldier with a high-and-tight haircut, home on leave in desert camouflage", "his", "a photo of him hugging his mom at an airport arrivals area",
               ["at a backyard welcome-home party with a cake", "in a pickup with his little brother", "at a diner booth with his high school friends"]),
    ],
    [
        person("amytwin1", "Amy, a 15-year-old identical twin with long light-brown hair, a blue hoodie and a friendship bracelet", "her", S,
               ["with her identical twin Beth, both making the same face", "at a lake with her twin Beth on inner tubes", "at a bowling alley holding a purple ball"]),
        person("bethtwin2", "Beth, Amy's identical twin with the same face as Amy, but with a short choppy haircut and a red hoodie", "her", S,
               ["with her twin Amy, pretending to be annoyed", "at a softball game in a catcher's helmet pushed up", "holding a puppy on a farm"]),
        person("djchrisrink", "Chris, a 19-year-old rink DJ with spiky gelled hair, a headset mic and a silver chain", "his", "a friend's photo of him at a DJ booth full of CDs",
               ["under the rink's colored lights holding up a CD", "skating backwards with a microphone", "at the snack bar with a slushie"]),
        person("willowpeace", "Willow, a 17-year-old hippie girl with long wavy dirty-blond hair, a flower crown and a tie-dye shirt", "her", S,
               ["at a drum circle in a park", "making friendship bracelets on a blanket", "at a farmers market holding sunflowers"]),
    ],
    [
        person("brittcheer16", "Brittany, a 16-year-old cheerleader with a high brown ponytail, a big bow and a red cheer uniform", "her", M,
               ["in a pyramid with her squad at a pep rally", "at a football game holding pom-poms", "at a sleepover with green face masks on"]),
        person("domxedgex", "Dom, an 18-year-old straight-edge kid with a shaved head, black X's drawn on the backs of his hands and a black hoodie", "his", "a friend's photo of him in the crowd at a VFW hardcore show",
               ["stage-diving at a crowded basement show", "holding a vegan cookbook in a kitchen", "with his friends outside a VFW hall"]),
        person("maddiebroadway", "Maddie, a 17-year-old theater kid with curly red hair, a scarf and a Wicked t-shirt", "her", S,
               ["on a high school stage in a costume", "backstage putting on stage makeup", "holding a dog-eared script at a cast party"]),
        person("hannahkawaii", "Hannah, a 15-year-old anime fan with dyed blue pigtails, cat-ear headphones and a homemade costume", "her", S,
               ["at an anime convention in her homemade costume", "at a bookstore holding a stack of manga", "drawing anime eyes in a sketchbook"]),
    ],
    [
        person("mikebandgeek", "Mike, a 15-year-old with braces, a bowl cut and a marching-band hoodie", "his", "a friend's photo of him with his horn in the band room",
               ["in a marching band uniform with a tall plume", "asleep on a band bus against the window", "at band camp in the sun with water bottles"]),
        person("jennahottopic", "Jenna, a 19-year-old with jet-black bangs cut straight across, a septum ring and a black vintage dress", "her", M,
               ["behind a mall store counter with band shirts on the wall", "on her break in a mall hallway eating a pretzel", "at a show holding a can of root beer"]),
        person("gregskankin", "Greg, a 16-year-old ska kid with a porkpie hat, a checkered tie and suspenders", "his", "a friend's photo of him dancing at a show",
               ["holding a trombone in a garage band", "in a crowd of ska kids in checkered shirts", "with a stack of homemade burned CDs"]),
        person("ryanlax17", "Ryan, a 17-year-old lacrosse player with swoopy brown hair, a popped-collar polo and a puka-shell necklace", "his", "a friend's photo of him holding a lacrosse stick on a field",
               ["running in a lacrosse game in a helmet", "at a party holding a red cup of soda", "in his car with the windows down and sunglasses on"]),
        person("tannerxsceneboy", "Tanner, a 17-year-old scene boy with chunky black-and-red striped hair, a skinny tie and neon green sneakers", "his", S,
               ["at a show with his arms around two friends", "in a mall atrium posing with a Razr", "in his bedroom with a ceiling of glow-in-the-dark stars"]),
    ],
]


def crowd_grid(per):
    pron, who = per["pron"], per["who"]
    name = who.split(",")[0]
    if per["pic"] == S:
        pic_text = f"{who}. This is {pron} profile picture. {selfie(pron)}"
    elif per["pic"] == M:
        pic_text = f"{who}. This is {pron} profile picture. {mirror(pron)}"
    else:
        pic_text = f"{who}. This is {pron} profile picture: {per['pic']}."
    panels = [p(f"{per['handle']}-pic", pic_text)]
    for i, shot in enumerate(per["shots"], 1):
        panels.append(p(f"{per['handle']}-{i}", f"{name}, the same person as in the top-left photo, {shot}."))
    return f"v2-{per['handle']}", panels, who


CROWD_CHATS = []
for n, group in enumerate(CROWD, 1):
    grids, cast = [], []
    for per in group:
        gid, panels, who = crowd_grid(per)
        grids.append((gid, panels))
        cast.append(who)
    CROWD_CHATS.append({
        "name": f"Crowd {n}",
        "cast": cast,
        "intro": [
            "Each grid in this chat is one different person: their profile picture in the top-left, then three photos they uploaded. Keep that person's face the same in all four photos of their grid.",
            "Every grid is a new person. Never reuse a face from an earlier grid in this chat, unless a grid says they are twins. Do not add anyone who is not named.",
        ],
        "grids": grids,
    })

CHATS = [DANI_CHAT] + SIDE_CHATS + CROWD_CHATS
POSITIONS = ["top-left", "top-right", "bottom-left", "bottom-right"]


BANDS = ["Taking Back Sunday", "To Write Love on Her Arms", "Underoath", "Fall Out Boy", "Escape the Fate",
         "Matchbook Romance", "Emery", "Cassette Funeral", "Silverstein", "Hawthorne Heights", "From First to Last",
         "Panic! at the Disco", "Gym Class Heroes", "Alesana", "Drop Dead, Gorgeous"]


def quote_bands(text):
    # "an Underoath t-shirt" -> 'a t-shirt printed with "UNDEROATH"', so Gemini copies the name exactly.
    for band in BANDS:
        text = re.sub(rf"\ban? {re.escape(band)} (t-shirt|shirt|hoodie)",
                      lambda m, b=band: f'a {m.group(1)} printed with "{b.upper()}"', text)
    return text


def panel_prompt(panel):
    text = quote_bands(panel["text"])
    m = re.search(r"\s*\[\[selfie:(\w+)\]\]", text)
    if m:
        text = f"{selfie_lead(m.group(1))} {text.replace(m.group(0), '')}"
    return f"{text} {panel['style']}".strip()


def message(chat, gid, panels, first):
    out = [f"Make one square 1:1 image split edge to edge into a 2x2 grid of four separate touching photos. Write **{gid}** in bold in the chat right above the image."]
    if first:
        out.extend(chat.get("intro", []))
        if not chat.get("intro") and chat["cast"]:
            out.append("Keep each person's face the same in every grid in this chat. Do not add anyone who is not named.")
        if chat["cast"]:
            out.append("The people in this chat:")
            out.extend(f"- {c}" for c in chat["cast"])
        out.append("Rules for every photo in this chat:")
        out.extend(f"- {r}" for r in RULES)
    else:
        out.append("Same rules and the same people as earlier in this chat. Everyone looks exactly like they did in the earlier grids.")
    for pos, panel in zip(POSITIONS, panels):
        out.append(f"{pos.capitalize()}: {panel_prompt(panel)}")
    return "\n".join(out)


def main():
    used = set()
    for folder in ("game", "src"):
        for dirpath, _, files in os.walk(os.path.join(ROOT, folder)):
            for f in files:
                if f.endswith((".ts", ".tsx")) and f != "art.generated.ts":
                    with open(os.path.join(dirpath, f), encoding="utf8") as fh:
                        used.update(re.findall(r"ll/([a-z0-9-]+)", fh.read()))
    on_disk = {f[:-4] for f in os.listdir(os.path.join(ROOT, "art", "gemini-in")) if f.endswith(".jpg")}

    total = sum(len(c["grids"]) for c in CHATS)
    lines = [
        "# Last Login: Gemini grid prompts (v2)",
        "# Generated by scripts/generate_grids.py. Edit that script and rerun it.",
        "#",
        f"# {len(CHATS)} chats, {total} grids, {total * 4} pictures.",
        "#",
        "# How to use:",
        "# - Each CHAT below is one new Gemini chat. Attach nothing, in any chat.",
        "# - Paste message 1, wait for the image, then paste message 2 in the SAME chat, and so on.",
        "# - If a face drifts, ask Gemini to redo that grid in the same chat, or paste its message again.",
        f"# - Save each image as <grid id>.png in {GRID_FOLDER} (a fresh folder, so old grids never get sliced).",
        "# - Then, from the last-login folder:",
        f"#     python3 ../joist/scripts/gemini_grid_helper.py --index scripts/grid_index.json --slice {GRID_FOLDER}",
        "#     npm run art",
        "# The wallpaper (art/gemini-in/wallpaper-hills.jpg) is separate and already done.",
        "",
    ]
    index, keys, rows = [], set(), []
    for ci, chat in enumerate(CHATS, 1):
        n = len(chat["grids"])
        lines += ["#" * 80, f"# CHAT {ci} of {len(CHATS)}: {chat['name']}  ({n} grid{'s' if n > 1 else ''})",
                  "# New Gemini chat. Attach nothing.", "#" * 80, ""]
        for gi, (gid, panels) in enumerate(chat["grids"]):
            assert len(panels) == 4, gid
            lines.append(f"----- {gid}: message {gi + 1} of {n} in this chat. Save as {gid}.png -----")
            lines.append(message(chat, gid, panels, gi == 0))
            lines.append("")
            slots = {}
            for pos, panel in zip(POSITIONS, panels):
                key = panel["key"]
                assert re.fullmatch(r"[a-z0-9-]+", key), key
                assert key not in keys, f"duplicate key {key}"
                keys.add(key)
                slots[pos] = {
                    "repo": "last-login",
                    "output_path": f"{MAC_OUT}/{key}.jpg",
                    "filename": f"{key}.jpg",
                    "aspect": "1:1",
                    "width": SIZE,
                    "height": SIZE,
                    "tag": "GEMINI_PRO_ONLY",
                    "prompt": panel_prompt(panel),
                }
                rows.append((chat["name"], gid, key))
            index.append({"grid_id": gid, "aspect": "1:1", "slots": slots})

    missing = sorted(k for k in used if k not in keys and k != "wallpaper-hills")
    if missing:
        raise SystemExit(f"used in the game but not prompted: {', '.join(missing)}")

    with open(os.path.join(ROOT, "scripts", "grid_prompts.txt"), "w", encoding="utf8") as f:
        f.write("\n".join(lines))
    with open(os.path.join(ROOT, "scripts", "grid_index.json"), "w", encoding="utf8") as f:
        json.dump(index, f, indent=2)
        f.write("\n")

    in_game = sum(1 for _, _, k in rows if k in used)
    md = [
        "# Last Login art manifest",
        "",
        f"**{len(index)}** grids, **{len(rows)}** pictures, in **{len(CHATS)}** Gemini chats. "
        f"**{in_game}** are shown in the game today. The rest are for the crowd pages and albums that get wired in next.",
        "",
        "Prompts: `scripts/grid_prompts.txt`, generated by `scripts/generate_grids.py`. Attach nothing in any chat.",
        "",
        "```bash",
        f"python3 ../joist/scripts/gemini_grid_helper.py --index scripts/grid_index.json --slice {GRID_FOLDER}",
        "npm run art",
        "```",
        "",
        "`ll/wallpaper-hills` is a separate 16:9 still and is done.",
        "",
        "| picture | chat | grid | in game now | old file |",
        "|---|---|---|---|---|",
    ]
    for chat_name, gid, key in rows:
        md.append(f"| ll/{key} | {chat_name} | {gid} | {'yes' if key in used else ''} | {'yes' if key in on_disk else ''} |")
    md += ["", "`old file` means a picture from the first art pass is in `art/gemini-in`. The new grid replaces it when sliced."]
    with open(os.path.join(ROOT, "art", "ASSET_MANIFEST.md"), "w", encoding="utf8") as f:
        f.write("\n".join(md) + "\n")

    print(f"{len(CHATS)} chats, {len(index)} grids, {len(rows)} pictures, {in_game} used in the game now")


if __name__ == "__main__":
    main()
