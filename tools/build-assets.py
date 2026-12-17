"""Bakes the art from the two source apps into assets/art and writes src/data/art.ts.

Run: python tools/build-assets.py   (needs Pillow, numpy and scipy)
Swap any picture by changing the source folders below and re-running.
"""
import json, re, shutil, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT.parent
SD = SRC / "Christmas Photo Frames Cards 2.0.8/unpacked_apks/com.girls.photo.editor.christmas.frames/assets"
SANTA = SRC / "Santa Call Letter Tracker 3.7.0"
SRES = SANTA / "unpacked_apks/com.gifts.santatracker.calllfromsanta.christmaswallpapers/res"
OUT = ROOT / "assets/art"

FACES = {2, 6, 17, 32}                       # character cut-outs, the rest of 1_facehole are frames
DROP_CARDS = {7}                             # cocktail invitation, this is a family app
DROP = {
    "2_text": {1, 2, 3, 4, 16, 26},          # "2026" art is a year out of date; champagne
    "6_comics": {4, 22},                     # tongue; Grinch hands (someone else's character)
}
DRESS = {1, 2, 5, 6, 7, 8, 11, 12, *range(14, 25), 46, 47, 48, 49, 50, 51, 52, 53, 55}

def square(p):
    """The letter papers have see-through rounded corners. Carry the nearest paper colour out to the edge."""
    a = np.array(Image.open(p).convert("RGBA"))
    near = distance_transform_edt(a[..., 3] < 250, return_distances=False, return_indices=True)
    return Image.fromarray(a[..., :3][tuple(near)])


# Where a message goes on each card, as fractions x, y, w, h. Read off the art by eye.
CARD_TEXT = {3: (.54, .18, .40, .22), 4: (.18, .15, .64, .70), 5: (.28, .32, .44, .24), 6: (.22, .35, .56, .40),
             8: (.10, .80, .80, .16), 9: (.12, .32, .46, .34), 10: (.10, .66, .80, .24), 11: (.53, .52, .30, .26),
             12: (.31, .29, .40, .24), 13: (.20, .24, .60, .30)}

LIGHT_INK = {11, 13}                         # cards whose writing area is dark


def webp(im, path, q=86):
    if path.exists(): return                 # delete assets/art to rebuild from scratch
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "WEBP", quality=q, method=6, exact=False)


def bake_overlay(folder, n):
    """jpg = art on white, -alpha = frame opacity, -mask = clean colour for the soft edge pixels."""
    rgb = np.array(Image.open(folder / f"{n:02}.jpg").convert("RGB"))
    a = np.array(Image.open(folder / f"{n:02}-alpha.png").convert("L"))
    edge = np.array(Image.open(folder / f"{n:02}-mask.png").convert("RGBA"))
    soft = (a > 0) & (a < 255)
    rgb[soft] = edge[soft][:, :3]
    hole = a < 240   # every see-through pixel, so the photo never leaves a gap under a soft edge
    ys, xs = np.where(hole)
    h, w = a.shape
    box = [round(float(v), 3) for v in (xs.min() / w, ys.min() / h, (xs.max() - xs.min() + 1) / w, (ys.max() - ys.min() + 1) / h)]
    return Image.fromarray(np.dstack([rgb, a])), box


def numbered(folder, pattern="*.png"):
    return sorted((int(m.group(1)), p) for p in folder.glob(pattern) if (m := re.fullmatch(r"(\d+)", p.stem)))


def main():
    templates, stickers = [], []
    for folder, kinds in (("1_facehole", None), ("2_border", "border")):
        src = SD / "sd/faceinhole" / folder
        for n, _ in numbered(src, "*.jpg"):
            im, hole = bake_overlay(src, n)
            kind = kinds or ("face" if n in FACES else "frame")
            webp(im, OUT / f"{kind}/{n:02}.webp")
            templates.append((f"{kind}-{n:02}", kind, f"{kind}/{n:02}.webp", hole))
    for n, p in numbered(SD / "sd/faceinhole/3_cards", "*.jpg"):
        if n in DROP_CARDS: continue
        webp(Image.open(p).convert("RGB"), OUT / f"card/{n:02}.webp")
        templates.append((f"card-{n:02}", "card", f"card/{n:02}.webp", CARD_TEXT[n]))
    letters = sorted((SANTA / "remote_assets/letters").glob("*.png"), key=lambda p: int(p.stem.split("_")[1]))
    for p in letters:
        n = int(p.stem.split("_")[1])
        webp(square(p), OUT / f"letter/{n:02}.webp")
        # the app's own santa_letter.png guide (x 88, y 342, 904 x 1320 on 1080 x 1920), with a margin left and right
        templates.append((f"letter-{n:02}", "letter", f"letter/{n:02}.webp", (.135, .215, .73, .65)))
    for folder, pack in (("1_decor", "decor"), ("2_text", "words"), ("5_appearance", "dress"), ("6_comics", "fun")):
        for n, p in numbered(SD / "sd/stickers" / folder):
            if n in DROP.get(folder, ()) or (pack == "dress" and n not in DRESS): continue
            im = Image.open(p).convert("RGBA")
            im = im.crop(im.getchannel("A").point(lambda v: 255 * (v > 8)).getbbox())
            webp(im, OUT / f"{pack}/{n:02}.webp", 84)
            stickers.append((f"{pack}-{n:02}", pack, f"{pack}/{n:02}.webp", im.width, im.height))
    for src, dst in (("obj2.png", "santa.webp"), ("santapin.png", "santa-pin.webp")):
        im = Image.open(SRES / "drawable" / src).convert("RGBA")
        if dst == "santa-pin.webp":          # the original pin is green, ours is post-box red
            a = np.array(im); green = a[..., 1].astype(int) > a[..., 0].astype(int) + 12
            a[green, :3] = np.clip(a[green][:, 1:2] / np.median(a[green][:, 1]), 0, 1.1) * np.array([0xD6, 0x2E, 0x24]); im = Image.fromarray(a)
        webp(im.crop(im.getbbox()), OUT / dst)
    # Home header: the sky and the snowfield of letter 3, with the empty middle taken out.
    sky = np.array(square(letters[2])).astype(float)
    top, low, fade = sky[0:640], sky[1400:1920], 120
    t = np.linspace(0, 1, fade)[:, None, None]
    blend = top[-fade:] * (1 - t) + low[:fade] * t
    webp(Image.fromarray(np.vstack([top[:-fade], blend, low[fade:]]).round().astype("uint8")), OUT / "home.webp", 90)
    media = ROOT / "assets/media"; media.mkdir(exist_ok=True)
    shutil.copy(SRES / "raw/jingle_bells.mp3", media / "jingle_bells.mp3")
    for j in ("santa", "calling"): shutil.copy(SRES / f"raw/{j}.json", media / f"{j}.json")
    fonts = ROOT / "assets/fonts"; fonts.mkdir(exist_ok=True)
    shutil.copy(SRES / "font/letter_font.ttf", fonts / "Caveat.ttf")
    # Only the fonts whose own licence field says SIL OFL. The other 14 are unlicensed or personal-use only.
    for f, name in (("Lobster-Regular", "Lobster"), ("0_MarckScriptRegular", "MarckScript"), ("Oregano-Regular", "Oregano"),
                    ("CevicheOne-Regular", "CevicheOne"), ("Almendra-Bold", "Almendra"), ("Amaranth-BoldItalic", "Amaranth"),
                    ("AlegreyaSansSC-Black", "AlegreyaSansSC"), ("LibreBaskerville-Regular", "LibreBaskerville")):
        shutil.copy(SD / f"textfonts/{f}.ttf", fonts / f"{name}.ttf")

    light = {f"card-{n:02}" for n in LIGHT_INK}
    t = ["// Generated by tools/build-assets.py. Do not edit by hand.",
         "export type TemplateKind = 'frame' | 'face' | 'border' | 'card' | 'letter';",
         "export type StickerPack = 'decor' | 'words' | 'dress' | 'fun';",
         "/** x, y, w, h as fractions of the art: the photo opening, or the writing area on cards and letters. */",
         "export type Box = readonly [number, number, number, number];",
         "export type Template = { id: string; kind: TemplateKind; src: number; box: Box; lightInk?: true };",
         "export type Sticker = { id: string; pack: StickerPack; src: number; w: number; h: number };", "",
         "export const TEMPLATES: Template[] = ["]
    t += [f"  {{ id: '{i}', kind: '{k}', src: require('../../assets/art/{f}'), box: {json.dumps(list(b))}{', lightInk: true' if i in light else ''} }}," for i, k, f, b in templates]
    t += ["];", "", "export const STICKERS: Sticker[] = ["]
    t += [f"  {{ id: '{i}', pack: '{k}', src: require('../../assets/art/{f}'), w: {w}, h: {h} }}," for i, k, f, w, h in stickers]
    t += ["];", ""]
    (ROOT / "src/data").mkdir(parents=True, exist_ok=True)
    (ROOT / "src/data/art.ts").write_text("\n".join(t), encoding="utf8")
    size = sum(p.stat().st_size for p in OUT.rglob("*.webp")) / 1e6
    print(f"{len(templates)} templates, {len(stickers)} stickers, {size:.1f} MB")


main()
