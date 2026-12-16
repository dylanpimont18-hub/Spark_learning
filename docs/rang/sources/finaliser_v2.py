"""Détoure les emblèmes bruts (fond clair relié au bord → transparent), recadre en carré 512 px,
puis compose la plaquette (7 lignes : 6 paliers × IV→I, puis Maître)."""
import sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

BRUT, DEST, PLAQUETTE = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
DEST.mkdir(parents=True, exist_ok=True)
PLAQUETTE.parent.mkdir(parents=True, exist_ok=True)
SEUIL = int(sys.argv[4]) if len(sys.argv) > 4 else 6
PALIERS = [("fer", "Fer"), ("bronze", "Bronze"), ("argent", "Argent"), ("or", "Or"), ("platine", "Platine"), ("diamant", "Diamant")]
DIVS = [(4, "IV"), (3, "III"), (2, "II"), (1, "I")]


def detourer(src):
    im = Image.open(src).convert("RGB")
    a = np.asarray(im).astype(int)
    h, w, _ = a.shape
    # Croissance de région depuis le bord : on n'avance que vers un voisin clair ET presque identique
    # au pixel courant. Le fond (dégradé lent) et un halo diffus sont absorbés ; le bord du blason,
    # qui fait toujours un saut de couleur, arrête la croissance, même sur des ailes très pâles.
    bord = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    fond_coul = np.median(bord, axis=0)  # couleur du fond (blanc ou ardoise)
    ecart = np.abs(a - fond_coul).max(axis=2)
    proche = ecart < 45  # « proche du fond »
    if Path(src).stem.startswith("diamant"):
        # Diamant : légère ombre grise au sol sous la pointe -> tolérance large, mais seulement
        # dans le bas de l'image (sous les ailes), pour ne jamais entamer l'or blanc des ailes.
        proche[int(h * 0.8):] |= ecart[int(h * 0.8):] < 90
    clair = proche.tolist()  # « proche du fond »
    pas_h = (np.abs(a[:, 1:] - a[:, :-1]).max(axis=2) <= SEUIL).tolist()  # (y,x) ↔ (y,x+1)
    pas_v = (np.abs(a[1:] - a[:-1]).max(axis=2) <= SEUIL).tolist()        # (y,x) ↔ (y+1,x)
    vu = [[False] * w for _ in range(h)]
    q = deque()
    bords = [(y, x) for x in range(w) for y in (0, h - 1)] + [(y, x) for y in range(h) for x in (0, w - 1)]
    for y, x in bords:
        if clair[y][x] and not vu[y][x]:
            vu[y][x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for ny, nx, ok in ((y, x + 1, x + 1 < w and pas_h[y][x]), (y, x - 1, x > 0 and pas_h[y][x - 1]),
                           (y + 1, x, y + 1 < h and pas_v[y][x]), (y - 1, x, y > 0 and pas_v[y - 1][x])):
            if ok and not vu[ny][nx] and clair[ny][nx]:
                vu[ny][nx] = True; q.append((ny, nx))
    fond = np.array(vu)
    if Path(src).stem.startswith("or-"):
        # Or : les ouvertures entre bouclier et anneau laissent voir le fond -> transparentes aussi.
        from scipy import ndimage
        proche = np.abs(a - fond_coul).max(axis=2) <= 12
        lab, n = ndimage.label(proche & ~fond)
        tailles = ndimage.sum(proche, lab, range(1, n + 1))
        for i, t in enumerate(tailles):
            if t > 1000:
                fond |= lab == i + 1
    alpha = Image.fromarray(np.where(fond, 0, 255).astype(np.uint8))
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))  # bord net, sans liseré blanc
    rgba = im.convert("RGBA"); rgba.putalpha(alpha)
    bbox = alpha.point(lambda v: 255 if v > 20 else 0).getbbox()
    rgba = rgba.crop(bbox)
    cote = int(max(rgba.size) * 1.06)
    carre = Image.new("RGBA", (cote, cote), (0, 0, 0, 0))
    carre.paste(rgba, ((cote - rgba.width) // 2, (cote - rgba.height) // 2))
    return carre.resize((512, 512), Image.LANCZOS)


noms = [f"{p}-{d}" for p, _ in PALIERS for d, _ in DIVS] + ["maitre"]
finaux = {}
for n in noms:
    finaux[n] = detourer(BRUT / f"{n}.png")
    finaux[n].save(DEST / f"{n}.png", optimize=True)
    print("détouré", n)

# ── Plaquette ──
T, MARGE, ENTETE, COL_LIB = 240, 28, 120, 190
L = COL_LIB + 4 * (T + MARGE) + MARGE
H = ENTETE + 7 * (T + 50) + MARGE
fond = (24, 28, 38)
pl = Image.new("RGB", (L, H), fond)
d = ImageDraw.Draw(pl)
def police(t):
    for f in ("segoeuib.ttf", "arialbd.ttf"):
        try: return ImageFont.truetype(f, t)
        except OSError: pass
    return ImageFont.load_default()
F_TITRE, F_LIB, F_DIV = police(44), police(30), police(24)
d.text((MARGE, 34), "Emblèmes de rang · Spark Learning", font=F_TITRE, fill=(240, 240, 245))
for j, (_, lib) in enumerate(DIVS):
    x = COL_LIB + MARGE + j * (T + MARGE)
    d.text((x + T // 2, ENTETE - 18), f"Division {lib}", font=F_DIV, fill=(170, 175, 190), anchor="mm")
for i, (p, lib) in enumerate(PALIERS + [("maitre", "Maître")]):
    y = ENTETE + i * (T + 50) + 10
    d.text((MARGE, y + T // 2), lib, font=F_LIB, fill=(240, 240, 245), anchor="lm")
    cases = [f"{p}-{dv}" for dv, _ in DIVS] if p != "maitre" else ["maitre"]
    for j, n in enumerate(cases):
        x = COL_LIB + MARGE + j * (T + MARGE)
        vignette = finaux[n].resize((T, T), Image.LANCZOS)
        pl.paste(vignette, (x, y), vignette)
pl.save(PLAQUETTE)
print("plaquette", PLAQUETTE)
