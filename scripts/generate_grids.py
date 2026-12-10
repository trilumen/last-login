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
        DANI + ", wearing a To Write Love on Her Arms shirt, sharpie stars on her black canvas sneakers.",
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

ORDER = [
    "grid-owen-kid",
    "grid-owen-2026",
    "grid-mari-1",
    "grid-jared-1",
    "grid-cody-1",
    "grid-brynn-1",
    "grid-wade-1",
    "grid-kelsey-1",
    "grid-lamplight-1",
    "grid-cassette-1",
    "grid-sadie-1",
    "grid-family-1",
    "grid-jo-1",
    "grid-room-1",
    "grid-tom-1",
    "grid-props-1",
    "grid-selfie-1",
    "grid-selfie-2",
    "grid-famous-1",
    "grid-famous-2",
    "grid-famous-3",
    "grid-lamplight-2",
    "grid-cassette-2",
    "grid-sadie-2",
    "grid-gfx-1",
    "grid-gfx-2",
    "grid-gfx-3",
    "grid-dani-1",
    "grid-dani-2",
    "grid-dani-3",
]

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
    for bit in (BOILER, OLD_STYLE, GLAM_OLD, STYLE_2006, STYLE_2026, STYLE_GLAM):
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
        return " " + word + rest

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
}


def rewrite_panel(gid: str, sentence: str) -> str:
    raw = sentence
    sentence = strip_closers(sentence)
    sentence = apply_identities(sentence)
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
    if gid in GFX:
        if "textless" not in sentence.lower():
            sentence = sentence.rstrip(".") + ". Textless graphic only, no letters or numbers."
        return sentence
    if gid in GLAM_GRIDS:
        closer = STYLE_GLAM
    elif gid in YEAR_2026:
        closer = STYLE_2026
    else:
        closer = STYLE_2006
    if closer not in sentence:
        sentence = sentence.rstrip(".") + ". " + closer
    return sentence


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
    create = (
        "Create a square 1:1 image divided edge-to-edge into a clean 2x2 grid of four touching separate panels with clean plain edges. "
        "Frame every panel from a pulled-back medium distance so each complete subject fits comfortably inside its panel with generous breathing room and clear margin along all four panel edges."
    )
    if gid in GFX:
        create += " These four panels are textless graphics. No letters, numbers, or words."
    lines = header_lines + ["--------------------------------------------------------------------------------", create]
    for pos, sentence in panels:
        lines.append(f"In the {pos} panel: {rewrite_panel(gid, sentence)}")
    return "\n".join(lines)


def batch_note(chunk: list[str], index: int, total: int) -> str:
    people = []
    for gid in chunk:
        for who in CAST.get(gid, []):
            if who not in people and who in REFS:
                people.append(who)
    lines = [
        "#" * 80,
        f"# BATCH {index} of {total}  —  paste this whole block into Gemini in one go",
        "#",
        f"# Make ALL {len(chunk)} grids in this batch in one reply, in the order listed below.",
        "# Do not wait to be asked for the next grid.",
        "# Write each grid's id in bold in the chat right above that image (for example **grid-mari-1**).",
        "# Do not burn a caption or the grid id into the image.",
        "# Shirt and poster names are fine only where a panel names them. Two named items in a panel at most.",
    ]
    if people:
        lines.append("# Attach these finished photos from art/gemini-in so the faces match:")
        for who in people:
            lines.append(f"#   {REFS[who]} ({who})")
    else:
        lines.append("# No finished reference photo yet for the new faces in this batch. Keep each face the same in every panel of its grid.")
    if any(g in GFX for g in chunk):
        lines.append("# grid-gfx images stay textless. The game draws the band name on top.")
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
    chunks = [ORDER[i : i + 6] for i in range(0, len(ORDER), 6)]
    header = """# Last Login: Gemini 2x2 Grid Prompts
# Save each generated 2x2 image as <grid_id>.png (or .jpg),
# then from the last-login folder run:
# python3 ../joist/scripts/gemini_grid_helper.py --index scripts/grid_index.json --slice ~/Downloads/gemini-grids-last-login
#
# Generated by scripts/generate_grids.py. Edit that script and rerun it.
# Paste one whole batch. Gemini makes every grid in that batch, in order, in one reply.
# The grid id goes in bold in the chat above each image, for example **grid-mari-1**.
# Batch 1 is the work still to generate. grid-dani-1, grid-dani-2, and grid-dani-3 are already done.
# Wallpaper is separate, 16:9: art/gemini-in/wallpaper-hills.jpg
"""
    parts = [header.rstrip()]
    for i, chunk in enumerate(chunks, 1):
        note = batch_note(chunk, i, len(chunks))
        paste = [
            "Make ALL of the following grids in this one reply, in the order listed. Do not stop after the first image.",
            "Above each image, write that grid's id in bold, exactly like **grid-mari-1**.",
            "Do not burn a caption or the grid id into the image.",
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
    print(f"wrote {len(ORDER)} grids, {len(chunks)} batches")


if __name__ == "__main__":
    main()
