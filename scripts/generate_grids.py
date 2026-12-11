#!/usr/bin/env python3
"""Regenerate scripts/grid_prompts.txt and the prompt text in scripts/grid_index.json.

Face lines are canonical. Merch is named only in the panel where it appears, two items at most.
Run from the last-login folder: python3 scripts/generate_grids.py
"""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROMPTS = ROOT / "scripts" / "grid_prompts.txt"
INDEX = ROOT / "scripts" / "grid_index.json"

DANI = (
    "Danielle, a 16-year-old girl with pale skin, jet-black side-swept bangs covering one eye, "
    "a single hot-pink streak, and heavy black eyeliner"
)
OWEN = "Owen, a skinny 9-year-old boy with messy light-brown hair"
OWEN29 = "Owen at 29, a quiet man with messy light-brown hair, a middle-school science teacher"
MARI = "Mari, a 15-year-old girl with long dark hair and warm brown skin"
JARED = "Jared, a 19-year-old with sandy hair, a college drummer"
CODY = "Cody, a 17-year-old with black hair and a camcorder"
BRYNN = "Brynn, a 16-year-old with teased black hair and heavy liner"
WADE = "Wade, a 27-year-old man with short brown hair and a goatee, older than the kids around him"
KELSEY = "Kelsey, an 18-year-old with a ponytail"
TASHA = "Tasha, an 18-year-old singer with a choppy dark cut and a bright streak"
LINDA = "Linda, a woman in her mid-40s with tired kind eyes and brown hair pulled back"
GARY = "Gary, a broad man in his mid-40s with a mustache"
QUEEN = (
    "An invented 17-year-old scene queen, not a real person, with hot-pink and black coontails, "
    "a bow, heavy liner, and snakebites"
)
KING = (
    "An invented 18-year-old scene boy, not a real person, with blond hair, a blue streak, "
    "eyeliner, and snakebites"
)
GUTZ = (
    "An invented 16-year-old, not a real person, with raccoon-stripe extensions, a side bow, "
    "heavy liner, and snakebites"
)

# Longest old phrases first.
IDENTITIES = [
    (
        "Danielle, a 16-year-old girl with straight dark hair, side-swept bangs, heavy black eyeliner, a black hoodie, and sharpie stars drawn on black canvas sneakers",
        DANI,
    ),
    (
        "Danielle, 16, straight dark hair, side-swept bangs, heavy black eyeliner, a To Write Love on Her Arms shirt, sharpie stars on black Converse.",
        DANI + ", wearing a To Write Love on Her Arms shirt.",
    ),
    (
        "Owen, a 9-year-old boy with a round face, short brown hair, and a green dinosaur hoodie",
        OWEN,
    ),
    (
        "Owen at 29, a quiet man with short brown hair in a button shirt, a middle-school science teacher",
        OWEN29,
    ),
    (
        "Mari, a 15-year-old girl with long dark hair, warm brown skin, and a bright top",
        MARI,
    ),
    ("Mari, 15, long dark hair, warm brown skin, a bow, a bright scene tee, checkered Converse.", MARI + ", a bow in her hair, checkered Converse, holding a silver Razr."),
    (
        "Jared, a 19-year-old with sandy hair in an Underoath t-shirt, a college drummer",
        JARED,
    ),
    (
        "Cody, a 17-year-old with black hair, a camcorder, and a yellow and black jacket patched with Chiodos and Scary Kids Scaring Kids stickers",
        CODY,
    ),
    (
        "Brynn, a 16-year-old with teased black hair, heavy liner, and a red and black outfit",
        BRYNN,
    ),
    ("Brynn, 16, teased crown, raccoon-striped coontail extensions, heavy liner, snakebites, a hot-pink bow.", BRYNN + ", a teased crown, raccoon-striped coontails, snakebites, and a hot-pink bow."),
    (
        "Wade, a 27-year-old man with short brown hair and a goatee, in a Cassette Funeral t-shirt and a Wren Lake Shows lanyard, older than the kids around him",
        WADE,
    ),
    (
        "Kelsey, an 18-year-old with a ponytail and an ice-cream visor over a Matchbook Romance tee",
        KELSEY,
    ),
    ("Kelsey, 18, ponytail, an ice-cream visor pushed back, a scene tee under it, a high-angle selfie with a Sidekick in frame.", KELSEY + " takes an extreme high-angle selfie, ice-cream visor pushed back, a Sidekick in frame."),
    (
        "Tasha, an 18-year-old singer with a choppy dark cut and a bright streak, holding a microphone",
        TASHA,
    ),
    ("Tasha, 18, choppy dark hair with one bright streak, heavy liner, a studded belt, holding a digicam far above her face and looking up through her bangs.", TASHA + " holds a digicam far above her face and looks up through her bangs. She wears a studded belt."),
    (
        "Linda, a woman in her mid-40s with tired kind eyes and brown hair pulled back, in hospital scrubs",
        LINDA,
    ),
    (
        "Gary, a broad man in his mid-40s with a mustache, in a flannel shirt",
        GARY,
    ),
    (
        "An invented 17-year-old scene queen, not a real person, with hot-pink and black coontails, a bow, heavy liner, and snakebites",
        QUEEN,
    ),
    (
        "An invented 18-year-old scene boy, not a real person, blond hair with a blue streak, eyeliner, snakebites",
        KING,
    ),
    (
        "An invented 16-year-old, not a real person, raccoon-stripe extensions, a side bow, heavy liner, snakebites",
        GUTZ,
    ),
]

GERUNDS = {
    "facing": "faces",
    "walking": "walks",
    "sitting": "sits",
    "standing": "stands",
    "holding": "holds",
    "filming": "films",
    "showing": "shows",
    "applying": "applies",
    "grinning": "grins",
    "loading": "loads",
    "labeling": "labels",
    "tying": "ties",
    "wiping": "wipes",
    "making": "makes",
    "drawing": "draws",
    "singing": "sings",
    "laughing": "laughs",
}

STYLE_2006 = "An ordinary realistic photo a teenager really took in 2006 on a cheap compact camera, with plain clean image quality."
STYLE_2026 = "An ordinary realistic phone photo from 2026."
STYLE_GLAM = "A polished soft-focus glamour photograph, bright and saturated, like a famous 2006 profile picture."
STYLE_TOM = "An ordinary realistic digital photo from 2006."
TOM = (
    "Tom, a friendly clean-cut 30-year-old man with short dark hair, clean-shaven, "
    "a plain white t-shirt, an ordinary non-scene look, the founder of a website"
)
SELFIE_POV = (
    "The photo is taken by the camera in her own outstretched hand, held far above her head and angled down at her. "
    "We see exactly what her camera sees: her face and shoulders from high above, eyes looking up into the lens through her bangs, "
    "her arm reaching up out of the top corner of the frame. The camera itself is not visible."
)
MIRROR_POV = (
    "This is a mirror selfie. The camera is visible only in the reflection. "
    "Her face is in the mirror, looking into the lens."
)
FRAME_PULL = (
    "Frame this panel from a pulled-back medium distance so the complete subject fits inside the panel "
    "with breathing room along all four edges."
)
SHIRT_RULE = (
    "Any band shirt not named in a panel is plain black or a scene band from this list: "
    "Hawthorne Heights, Senses Fail, Underoath, Taking Back Sunday."
)
BOILER = "The band names are printed on the shirts, hoodies, posters, flyers, stickers, and CD cases in the scene."
OLD_STYLE = "A clean color photograph with natural skin, soft grain, and breathing room around the subject."
GLAM_OLD = (
    "A bright, saturated, soft-focus glamour photograph. Hair is teased or straightened with vivid color blocks. "
    "Do not burn a caption, a watermark, or the grid id into the image. Shirt prints are part of the scene."
)

YEAR_2026 = {"grid-owen-2026", "grid-jo-1"}
GLAM_GRIDS = {"grid-famous-1", "grid-famous-2", "grid-famous-3"}
GFX = {"grid-gfx-1", "grid-gfx-2", "grid-gfx-3"}

# Grids whose faces already have a file Tom can attach.
REFS = {
    "dani": "art/gemini-in/dani-myspace-angle.jpg",
    "owen": "art/gemini-in/owen-9th-birthday.jpg",
}
CAST = {
    "grid-dani-1": ["dani"],
    "grid-dani-2": ["dani"],
    "grid-dani-3": ["dani", "owen"],
    "grid-owen-kid": ["owen"],
    "grid-mari-1": ["dani"],
    "grid-family-1": ["dani", "owen"],
    "grid-selfie-1": ["dani"],
    "grid-room-1": ["dani"],
}

# Who is actually in the panels. Dani's photo is attached only to her batches.
BATCHES = [
    {
        "grids": ["grid-mari-1", "grid-selfie-1", "grid-dani-1", "grid-dani-2"],
        "attach": ["art/gemini-in/dani-myspace-angle.jpg"],
        "extra": "Use the attached photo only for panels that name Danielle. Mari and Brynn are different girls. Do not give them Danielle's face.",
        "dani": True,
    },
    {
        "grids": ["grid-dani-3", "grid-family-1"],
        "attach": ["art/gemini-in/dani-myspace-angle.jpg", "art/gemini-in/owen-9th-birthday.jpg"],
        "extra": "The first file is Danielle. The second file is Owen at 9. Do not swap their faces.",
        "dani": True,
    },
    {
        "grids": ["grid-owen-kid"],
        "attach": ["art/gemini-in/owen-9th-birthday.jpg"],
        "extra": "That photo is Owen at 9.",
        "dani": False,
    },
    {
        "grids": ["grid-owen-2026"],
        "attach": [],
        "extra": "Owen in the lab panel is 29. Do not draw him as a child.",
        "dani": False,
    },
    {
        "grids": ["grid-jared-1", "grid-cody-1", "grid-brynn-1", "grid-wade-1", "grid-kelsey-1"],
        "attach": [],
        "extra": "",
        "dani": False,
    },
    {
        "grids": ["grid-sadie-1", "grid-sadie-2", "grid-selfie-2"],
        "attach": [],
        "extra": "Tasha and Kelsey are different girls from each other.",
        "dani": False,
    },
    {
        "grids": ["grid-lamplight-1", "grid-lamplight-2", "grid-cassette-1", "grid-cassette-2"],
        "attach": [],
        "extra": "These are bands. Do not add a teenage girl with black bangs and a pink streak.",
        "dani": False,
    },
    {
        "grids": ["grid-tom-1"],
        "attach": [],
        "extra": "Tom is a clean-cut 30-year-old in a plain white t-shirt. He is not a scene kid.",
        "dani": False,
    },
    {
        "grids": ["grid-famous-1", "grid-famous-2", "grid-famous-3"],
        "attach": [],
        "extra": "These are fictional famous accounts. They are not Danielle.",
        "dani": False,
    },
    {
        "grids": ["grid-props-1", "grid-room-1", "grid-jo-1"],
        "attach": [],
        "extra": "",
        "dani": False,
    },
    {
        "grids": ["grid-gfx-1", "grid-gfx-2", "grid-gfx-3"],
        "attach": [],
        "extra": "These three grids are textless. The game draws the names.",
        "dani": False,
    },
]
ORDER = [gid for batch in BATCHES for gid in batch["grids"]]
DANI_GRIDS = {gid for batch in BATCHES if batch["dani"] for gid in batch["grids"]}
SHOE_FILES = {"dani-converse-stars.jpg", "dani-floor-flyer.jpg", "prop-converse.jpg"}
SHOE_STARS = "small hand-drawn black ink stars on the white rubber toe caps of her canvas sneakers"

NAMES = [
    "Hawthorne Heights",
    "Senses Fail",
    "From First to Last",
    "Silverstein",
    "Taking Back Sunday",
    "Brand New",
    "To Write Love on Her Arms",
    "The Lamplight Effect",
    "Sadie Hawkins Riot",
    "Cute Is What We Aim For",
    "The Academy Is...",
    "Panic! at the Disco",
    "Fall Out Boy",
    "Gym Class Heroes",
    "Hit the Lights",
    "Underoath",
    "Saosin",
    "Emery",
    "Chiodos",
    "Scary Kids Scaring Kids",
    "A Skylit Drive",
    "Dance Gavin Dance",
    "Escape the Fate",
    "Drop Dead, Gorgeous",
    "Alesana",
    "The Devil Wears Prada",
    "Bring Me the Horizon",
    "Matchbook Romance",
    "Lovehatehero",
    "Bless the Fall",
    "Cassette Funeral",
    "Wren Lake Shows",
]


def strip_closers(text: str) -> str:
    for bit in (BOILER, OLD_STYLE, GLAM_OLD, STYLE_2006, STYLE_2026, STYLE_GLAM, STYLE_TOM, SELFIE_POV, MIRROR_POV, FRAME_PULL):
        text = text.replace(bit, "")
    text = re.sub(r"A textless graphic:.*?later\.", "", text)
    text = re.sub(r"\s+", " ", text).strip(" .")
    return text


def apply_identities(text: str) -> str:
    for old, new in IDENTITIES:
        text = text.replace(old, new)
    return text


def join_fragments(text: str) -> str:
    def gerund_sentence(m: re.Match) -> str:
        word = m.group(1)
        rest = m.group(2)
        if word.lower() in GERUNDS:
            verb = GERUNDS[word.lower()]
            if word[0].isupper():
                verb = verb[0].upper() + verb[1:]
            return ". " + ("She " if word[0].isupper() else "") + verb + rest
        return m.group(0)

    text = re.sub(r"\. (Sitting|Standing|Holding|Walking|Facing|Applying|Grinning|Loading)(\b.*)", gerund_sentence, text)

    def lower_join(m: re.Match) -> str:
        word, rest = m.group(1), m.group(2)
        if word in GERUNDS:
            return " " + GERUNDS[word] + rest
        if word in {"in", "at", "behind", "asleep", "alone"}:
            return " is " + word + rest
        if word == "and":
            return " and" + rest
        if word == "centered":
            return ", centered" + rest
        return m.group(0)

    for _ in range(4):
        nxt = re.sub(r"\. ([a-z]+)(.*)", lower_join, text, count=1)
        if nxt == text:
            break
        text = nxt
    text = text.replace(
        " and Owen, a skinny 9-year-old boy with messy light-brown hair is ",
        " and Owen, a skinny 9-year-old boy with messy light-brown hair are ",
    )
    text = text.replace("  ", " ")
    if text and text[-1] not in ".!?":
        text += "."
    return text


def cap_merch(text: str) -> str:
    found = []
    for name in NAMES:
        if name in text:
            found.append(name)
    # Keep the first two in reading order.
    positions = sorted(((text.find(n), n) for n in found), key=lambda x: x[0])
    drop = [n for _, n in positions[2:]]
    for name in drop:
        text = re.sub(rf",?\s*(a |an |the )?{re.escape(name)}( tee| t-shirt| shirt| hoodie| poster| flyers| flyer| stickers| sticker| CD stack)?", "", text, count=1)
    text = re.sub(r"\s{2,}", " ", text)
    text = re.sub(r" ,", ",", text)
    text = re.sub(r"\s+\.", ".", text)
    return text


def clothing_clause(original_had: str, canon: str, scene: str) -> str:
    """Put the outfit that used to live in the identity into the scene, once."""
    if canon == OWEN and "dinosaur hoodie" not in scene and "t-rex hoodie" not in scene:
        return " He wears a green dinosaur hoodie."
    if canon == CODY and "Chiodos" not in scene:
        return " He wears a yellow and black jacket with Chiodos and Scary Kids Scaring Kids stickers."
    if canon == JARED and "Underoath" not in scene:
        return " He wears an Underoath t-shirt."
    if canon == WADE and "Cassette Funeral" not in scene:
        return " He wears a Cassette Funeral t-shirt and a Wren Lake Shows lanyard."
    if canon == KELSEY and "Matchbook Romance" not in scene and "Lovehatehero" not in scene:
        return " She wears a Matchbook Romance t-shirt under an ice-cream visor."
    if "Lovehatehero" in original_had and "Lovehatehero" not in scene:
        return " She ties an apron over a Lovehatehero t-shirt."
    return ""


PANEL_FIXES = {
    "dinosaur-shaped cake": f"{DANI} and {OWEN} sit at a kitchen table with a dinosaur-shaped cake and nine candles. Direct flash, both squinting and laughing.",
    "homemade triceratops": f"{DANI} wears a homemade triceratops costume sewn from blankets beside {OWEN} in a t-rex hoodie, on the living-room carpet at Halloween.",
    "asleep on a couch": f"{DANI} is asleep on a couch with a paperback. {OWEN} is curled at the other end.",
    "2005 Christmas living room": f"A 2005 Christmas living room, the last photo with all four. {DANI}, a younger teen, wears a Hawthorne Heights hoodie. {OWEN} is small. He wears a green dinosaur hoodie. {LINDA} wears hospital scrubs. {GARY} wears a flannel shirt. They stand beside a tree.",
    "mall photo-booth strip": f"A mall photo-booth strip of four frames lies on a corkboard. In the frames, {DANI} and {OWEN} lean together. The strip is the subject, with cork around it.",
    "bedroom floor at a sleepover": f"{MARI} and {DANI} sit on a bedroom floor at a sleepover, both making peace signs, christmas lights, camera flash.",
}


def panel_kind(sentence: str) -> str | None:
    s = sentence.lower()
    mirror = "mirror" in s and any(k in s for k in ("selfie", "digicam", "camera", "reflection"))
    if mirror:
        return "mirror"
    if any(k in s for k in ("selfie", "high-angle", "high angle", "looks up through", "looking up", "digicam far above", "digicam is high", "camera far above", "held far above")):
        return "pov"
    return None


def pov_for(sentence: str, kind: str) -> str:
    male = any(w in sentence for w in (" boy", " man", "his ", "He ", "Tom,"))
    text = MIRROR_POV if kind == "mirror" else SELFIE_POV
    if male:
        text = (
            text.replace("her own", "his own")
            .replace("her camera", "his camera")
            .replace("her face", "his face")
            .replace("her bangs", "his hair")
            .replace("her arm", "his arm")
            .replace("Her face", "His face")
        )
    if "Danielle" not in sentence:
        text = text.replace("through her bangs", "through her hair")
    return text


def strip_camera_pose(sentence: str) -> str:
    cuts = [
        "She holds a small silver digicam high for a bedroom selfie, ",
        "The digicam is high above her, she looks up through her bangs, ",
        "holding a digicam far above her face and looking up through her bangs",
        "Extreme high angle, digicam far above, she looks up through her bangs.",
        "Extreme high angle.",
        "High angle, looking up.",
        "Same extreme high angle, ",
        "a high-angle selfie with a Sidekick in frame",
        "is in a high-angle glamour shot, teased hair, heavy liner, a bedroom mirror behind her",
    ]
    for bit in cuts:
        sentence = sentence.replace(bit, "")
    return re.sub(r"\s{2,}", " ", sentence).strip(" ,.")


def fix_stars(sentence: str, filename: str) -> str:
    sentence = re.sub(r"sharpie stars tattooed[^.]*", "", sentence, flags=re.I)
    sentence = re.sub(r",?\s*sharpie stars(?: drawn)? on (?:her )?black canvas sneakers", "", sentence, flags=re.I)
    sentence = re.sub(r",?\s*sharpie stars on (?:her )?black Converse", "", sentence, flags=re.I)
    sentence = sentence.replace("Danielle's starred sneakers", "black canvas sneakers")
    sentence = sentence.replace("starred sneakers", "canvas sneakers")
    sentence = re.sub(
        r"whose cover is a field of sharpie stars",
        "with small hand-drawn black ink stars on the cover. The stars are on the cover, never on skin",
        sentence,
        flags=re.I,
    )
    sentence = re.sub(r"\bsharpie stars\b", "", sentence, flags=re.I)
    sentence = sentence.replace("sharpie-marked cable", "labeled headphone cable")
    sentence = sentence.replace("sharpie caps", "marker caps")
    sentence = sentence.replace("with a sharpie", "with a black marker")
    sentence = sentence.replace("star Converse", "plain black canvas sneakers")
    sentence = sentence.replace(
        "A crooked sheet of paper covered in marker stars",
        "A crooked sheet of paper covered in small hand-drawn black ink stars",
    )
    sentence = sentence.replace(", ,", ",")
    if filename == "prop-converse.jpg":
        return (
            "Black canvas Converse on bedroom carpet, next to a pair of checkered slip-ons. "
            "There are " + SHOE_STARS + ". The stars are on the shoes, never on skin."
        )
    if filename in SHOE_FILES and SHOE_STARS not in sentence:
        sentence = sentence.rstrip(".") + ". There are " + SHOE_STARS + ". The stars are on the shoes, never on skin."
    return re.sub(r"\s{2,}", " ", sentence).strip()


def remove_dani(sentence: str) -> str:
    sentence = sentence.replace(DANI, "")
    sentence = sentence.replace("Danielle's ", "")
    sentence = sentence.replace("Danielle", "")
    return re.sub(r"\s{2,}", " ", sentence).strip(" ,.")


def tidy(sentence: str) -> str:
    sentence = re.sub(r"\b(She|He) ([A-Z][a-z]+)", lambda m: f"{m.group(1)} {m.group(2).lower()}", sentence)
    sentence = sentence.replace(", ,", ",").replace("  ", " ")
    return sentence.strip()


def rewrite_panel(gid: str, sentence: str, filename: str = "", grid_has_selfie: bool = False) -> str:
    raw = sentence
    if gid == "grid-tom-1":
        low = raw.lower()
        if "shoulder" in low or "looks back" in low:
            scene = f"{TOM}, looking back over his shoulder at the camera and smiling. A whiteboard is behind him."
        elif "wave" in low or "stands in front" in low:
            scene = f"{TOM}, standing in front of a whiteboard, one hand lifted in a small wave, still smiling."
        elif "closer" in low or "soft behind" in low:
            scene = f"{TOM}, smiling at the camera. A whiteboard is soft behind him. His face fills the frame."
        else:
            scene = f"{TOM}, sitting at a plain office desk and smiling, a computer monitor turned away."
        return scene + " " + STYLE_TOM
    sentence = strip_closers(sentence)
    sentence = apply_identities(sentence)
    sentence = sentence.replace("shirt snakebites", "shirt, snakebites")
    sentence = sentence.replace("eyeliner christmas", "eyeliner. Christmas")
    sentence = join_fragments(sentence)
    extra = ""
    if DANI in sentence or raw.startswith("Danielle"):
        extra = clothing_clause(raw, DANI, sentence)
    elif OWEN in sentence:
        extra = clothing_clause(raw, OWEN, sentence)
    elif JARED in sentence:
        extra = clothing_clause(raw, JARED, sentence)
    elif CODY in sentence:
        extra = clothing_clause(raw, CODY, sentence)
    elif WADE in sentence:
        extra = clothing_clause(raw, WADE, sentence)
    elif KELSEY in sentence:
        extra = clothing_clause(raw, KELSEY, sentence)
    sentence = (sentence.rstrip(".") + "." + extra).replace("..", ".")
    for key, replacement in PANEL_FIXES.items():
        if key in sentence:
            sentence = replacement
            break
    sentence = cap_merch(sentence)
    sentence = fix_stars(sentence, filename)
    if gid not in DANI_GRIDS:
        sentence = remove_dani(sentence)
    kind = panel_kind(raw) or panel_kind(sentence)
    if gid in GFX:
        if "textless" not in sentence.lower():
            sentence = sentence.rstrip(".") + ". Textless graphic only, no letters or numbers."
        return tidy(sentence)
    if gid in GLAM_GRIDS:
        sentence = sentence.replace("The same queen", QUEEN).replace("The same boy", KING).replace("The same person", GUTZ)
        closer = STYLE_GLAM
    elif gid in YEAR_2026:
        closer = STYLE_2026
    else:
        closer = STYLE_2006
    if kind == "pov":
        sentence = strip_camera_pose(sentence)
        sentence = sentence.rstrip(".") + ". " + pov_for(sentence, "pov")
    elif kind == "mirror":
        sentence = sentence.rstrip(".") + ". " + pov_for(sentence, "mirror")
    elif grid_has_selfie:
        sentence = sentence.rstrip(".") + ". " + FRAME_PULL
    if kind in ("pov", "mirror") and "face" not in sentence.lower():
        sentence = sentence.rstrip(".") + ". The face is visible."
    if closer not in sentence:
        sentence = sentence.rstrip(".") + ". " + closer
    return tidy(sentence)


def parse_grids(text: str) -> dict[str, str]:
    matches = list(re.finditer(r"^GRID: ", text, re.M))
    grids = {}
    for i, m in enumerate(matches):
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        chunk = text[m.start() : end]
        lines = []
        panels = 0
        for line in chunk.splitlines():
            if line.startswith("#") or line.startswith("Make ALL") or line.startswith("Above each") or line.startswith("Selfies are") or line.startswith("The order is") or line.startswith("grid-"):
                if lines and not line.startswith("GRID") and "Save as" not in line and "->" not in line and not line.startswith("---") and not line.startswith("In the") and not line.startswith("Create a"):
                    break
            lines.append(line.rstrip())
            if line.startswith("In the "):
                panels += 1
                if panels == 4:
                    break
        body = "\n".join(lines).strip()
        gid = body.split("|", 1)[0].replace("GRID:", "").strip()
        grids[gid] = body
    return grids


def rewrite_grid(gid: str, block: str) -> str:
    header, _, rest = block.partition("--------------------------------------------------------------------------------")
    # Keep only the slot header, drop any old create line.
    header_lines = [ln for ln in header.strip().splitlines() if ln.startswith("GRID:") or ln.strip().startswith("- ")]
    panels = re.findall(r"^In the ([\w-]+) panel: (.+)$", rest, re.M)
    if len(panels) != 4:
        # panels may be in `rest` only after create line
        panels = re.findall(r"In the ([\w-]+) panel: (.+)", block)
    if len(panels) != 4:
        raise SystemExit(f"{gid} has {len(panels)} panels")
    kinds = [panel_kind(s) for _, s in panels]
    selfie_grid = any(k in ("pov", "mirror") for k in kinds)
    create = "Create a square 1:1 image divided edge-to-edge into a clean 2x2 grid of four touching separate panels with clean plain edges."
    if gid in GFX:
        create += " These four panels are textless graphics. No letters, numbers, or words."
    elif selfie_grid:
        create += " Selfie panels are the view from the camera in that person's own hand. They are not a photograph of someone holding a camera. Mirror selfies are the only panels where the camera is visible, and only in the reflection. Every panel with a person shows that person's face."
    else:
        create += " Frame every panel from a pulled-back medium distance so each complete subject fits comfortably inside its panel with generous breathing room and clear margin along all four panel edges."
    files = re.findall(r"\[last-login\] ([a-z0-9-]+\.jpg)", block)
    if len(files) != 4:
        files = ["", "", "", ""]
    lines = header_lines + ["--------------------------------------------------------------------------------", create]
    for (pos, sentence), filename in zip(panels, files):
        lines.append(f"In the {pos} panel: {rewrite_panel(gid, sentence, filename, selfie_grid)}")
    return "\n".join(lines)


def batch_note(batch: dict, index: int, total: int) -> str:
    chunk = batch["grids"]
    lines = [
        "#" * 80,
        f"# BATCH {index} of {total}",
        "# Start a NEW Gemini chat for this batch.",
        "#",
        f"# Make ALL {len(chunk)} grids in this batch in one reply, in the order listed below.",
        "# Do not wait to be asked for the next grid.",
        "# Write each grid's id in bold in the chat right above that image (for example **grid-mari-1**).",
        "# Do not burn a caption or the grid id into the image.",
        "# Shirt and poster names are fine only where a panel names them. Two named items in a panel at most.",
        "# " + SHIRT_RULE,
    ]
    if batch["attach"]:
        if len(batch["attach"]) == 1:
            lines.append("# Attach " + batch["attach"][0] + ".")
        else:
            lines.append("# Attach " + " and ".join(batch["attach"]) + ".")
    else:
        lines.append("# Attach nothing.")
    if batch.get("extra"):
        lines.append("# " + batch["extra"])
    if not batch["dani"]:
        lines.append("# None of these photos include the girl from any earlier chat; every person is a different stranger described in the panel.")
    lines.append("#")
    lines.append("# Order:")
    for n, gid in enumerate(chunk, 1):
        lines.append(f"#   {n}. {gid}")
    lines.append("#" * 80)
    return "\n".join(lines)


def main() -> None:
    grids = parse_grids(PROMPTS.read_text())
    missing = [g for g in ORDER if g not in grids]
    if missing:
        raise SystemExit(f"missing grids {missing}")
    rewritten = {gid: rewrite_grid(gid, grids[gid]) for gid in ORDER}
    header = """# Last Login: Gemini 2x2 Grid Prompts
# Save each generated 2x2 image as <grid_id>.png (or .jpg),
# then from the last-login folder run:
# python3 ../joist/scripts/gemini_grid_helper.py --index scripts/grid_index.json --slice ~/Downloads/gemini-grids-last-login
#
# Generated by scripts/generate_grids.py. Edit that script and rerun it.
# Start a NEW Gemini chat for each batch. Attach only the photo that batch names.
# The grid id goes in bold in the chat above each image, for example **grid-mari-1**.
# grid-dani-1, grid-dani-2, and grid-dani-3 are already generated.
# Wallpaper is separate, 16:9: art/gemini-in/wallpaper-hills.jpg
"""
    parts = [header.rstrip()]
    for i, batch in enumerate(BATCHES, 1):
        chunk = batch["grids"]
        note = batch_note(batch, i, len(BATCHES))
        attach = "Attach " + " and ".join(batch["attach"]) + "." if batch["attach"] else "Attach nothing."
        stranger = "" if batch["dani"] else " None of these photos include the girl from any earlier chat; every person is a different stranger described in the panel."
        paste = [
            "Start a NEW Gemini chat for this batch.",
            "Make ALL of the following grids in this one reply, in the order listed. Do not stop after the first image.",
            "Above each image, write that grid's id in bold, exactly like **grid-mari-1**.",
            "Do not burn a caption or the grid id into the image.",
            SHIRT_RULE,
            attach + stranger,
            "The order is: " + ", ".join(chunk) + ".",
            "",
        ]
        body = [note, "", "\n".join(paste)]
        for gid in chunk:
            body.append("=" * 80)
            body.append(rewritten[gid])
            body.append("")
        parts.append("\n".join(body).rstrip())
    PROMPTS.write_text("\n\n".join(parts).rstrip() + "\n")

    index = json.loads(INDEX.read_text())
    by_id = {g["grid_id"]: g for g in index}
    text = PROMPTS.read_text()
    for block in re.split(r"={10,}\n", text):
        if not block.strip().startswith("GRID:"):
            continue
        gid = block.split("|", 1)[0].replace("GRID:", "").strip()
        files = re.findall(r"\[last-login\] ([a-z0-9-]+)\.jpg", block)
        bodies = re.findall(r"In the (top-left|top-right|bottom-left|bottom-right) panel: (.+)", block)
        if len(files) != 4 or len(bodies) != 4:
            raise SystemExit(f"index parse {gid} files {len(files)} bodies {len(bodies)}")
        slots = {}
        for (pos, prompt), filename in zip(bodies, files):
            slots[pos] = {
                "repo": "last-login",
                "output_path": f"/Users/trose/Developer/last-login/art/gemini-in/{filename}.jpg",
                "filename": f"{filename}.jpg",
                "aspect": "1:1",
                "width": 1024,
                "height": 1024,
                "tag": "GEMINI_PRO_ONLY",
                "prompt": prompt.strip(),
            }
        by_id[gid] = {"grid_id": gid, "aspect": "1:1", "slots": slots}
    INDEX.write_text(json.dumps([by_id[g] for g in ORDER], indent=2) + "\n")
    print(f"wrote {len(ORDER)} grids, {len(BATCHES)} batches")


if __name__ == "__main__":
    main()
