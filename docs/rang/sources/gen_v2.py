"""Emblèmes v2 : gemmes à positions fixes, silhouette verrouillée, candidats multiples pour contrôle visuel.
Usage :
  gen_v2.py <dossier> base <palier> [n]        -> <palier>-4[_cK].png (texte seul)
  gen_v2.py <dossier> div <palier> <div> [n]  -> <palier>-<div>[_cK].png (édition de <palier>-4.png)
"""
import base64, sys, time, concurrent.futures as cf
from pathlib import Path
import os
_ARGS_D = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else "."
os.chdir(r"C:\Users\Dylan\Desktop\mammouth-image-gen")
sys.path.insert(0, r"C:\Users\Dylan\Desktop\mammouth-image-gen")
import requests
from generer_image import obtenir_cle_api, extraire_message, API_URL

MODELE = "gemini-3-pro-image-preview"
CLE = obtenir_cle_api()

STYLE = (
    "Original game rank emblem, heraldic metal crest, front view, perfectly centered and perfectly left-right symmetrical, "
    "3D rendered with polished metal materials, soft studio lighting, crisp clean edges, "
    "no glow, no halo, no sparkles, no light rays, no particles outside the crest, "
    "isolated on a perfectly flat uniform {fond} background with no gradient, no vignette, no shadow and no reflection, "
    "the crest fills about 80 percent of a square frame, no text, no letters, no numbers, no watermark. "
    "Original design that does not resemble any existing video game rank emblem. "
    "Theme: building energy engineering (HVAC, fluids, electricity, home automation). "
)
BLANC, ARDOISE = "pure white (#FFFFFF)", "dark charcoal grey (#2A2D34)"

PALIERS = {
    "fer": dict(motif="a single simple water droplet, engraved", matiere="raw dark iron, matte anthracite grey, slight hammered texture",
                silhouette="small round shield, minimal rim", gemme="dull garnet red", fond=BLANC),
    "bronze": dict(motif="a stylized flame rising from a water droplet", matiere="warm bronze and copper, satin finish",
                   silhouette="round shield with two small side wings", gemme="orange amber", fond=BLANC),
    "argent": dict(motif="a snowflake crystal crossing a flame (heat and cold)", matiere="polished silver steel with cool blue reflections",
                   silhouette="pointed heraldic shield, double rim, no wings", gemme="sapphire blue", fond=BLANC),
    "or": dict(motif="a lightning bolt over a flame and a water droplet", matiere="bright gold with deep engraved lines",
               silhouette="shield with wider wings and a top crest", gemme="ruby red", fond=BLANC),
    "platine": dict(motif="a fan impeller with air flow lines swirling around a small flame, a water droplet and a lightning bolt",
                    matiere="brushed white platinum with turquoise enamel inlays and turquoise enamel edges on the wings",
                    silhouette="tall shield with layered feathered wings attached on both sides and a top crest; the wings are solid metal, fully opaque, with clearly outlined edges",
                    gemme="turquoise", fond=ARDOISE),
    "diamant": dict(motif="a closed heat pump cycle drawn as circular arrows around a crystal core",
                    matiere="translucent blue diamond facets set in white gold", silhouette="large faceted shield, sharp layered wings",
                    gemme="brilliant-cut white diamond in a thin dark navy-blue enamel bezel (exactly like the existing bottom gem)", fond=BLANC),
}

# Positions fixes : la division se lit au nombre de gemmes, toujours aux mêmes endroits.
GEMMES = {
    4: "exactly ONE {g} gem, set at the bottom center of the rim. No other gem anywhere.",
    3: "exactly TWO {g} gems: one on the left side of the rim and one on the right side of the rim, at mid-height, mirror-symmetrical. No gem at the top, no gem at the bottom, no other gem anywhere.",
    2: "exactly THREE {g} gems: one at the bottom center of the rim, one on the left side and one on the right side of the rim at mid-height. No gem at the top, no other gem anywhere.",
    1: "exactly FOUR {g} gems: one at the top center, one at the bottom center, one on the left side and one on the right side of the rim at mid-height. No other gem anywhere.",
}
RIM = {
    4: "plain smooth rim",
    3: "a thin engraved line pattern along the rim",
    2: "an engraved line pattern along the rim with small decorative rivets",
    1: "rich engraved filigree along the rim with small decorative rivets",
}
EDITION = (
    "Edit this emblem. Keep EXACTLY the same crest: same outline, same silhouette, same wings (do not add, remove or reshape any wing), "
    "same central motif and same face of the crest unchanged, same metal, same colors, same framing, same size, same position, "
    "same flat uniform background color. Do not add any glow, halo or sparkle. "
    "Change ONLY the gems and the rim decoration. Gems: {gem} Rim: {rim}. "
    "All gems are the same size and the same {g} color, all set in small round metal bezels flush with the rim. No text, no letters, no numbers."
)


def appeler(contenu, sortie):
    corps = {"model": MODELE, "messages": [{"role": "user", "content": contenu}]}
    for essai in range(4):
        try:
            r = requests.post(API_URL, headers={"Authorization": f"Bearer {CLE}"}, json=corps, timeout=240)
            if r.ok:
                imgs = extraire_message(r.json()).get("images") or []
                if imgs:
                    sortie.write_bytes(base64.b64decode(imgs[0]["image_url"]["url"].split(",", 1)[1]))
                    return str(sortie)
                err = "pas d'image"
            else:
                err = f"{r.status_code} {r.text[:160]}"
                if "Budget" in r.text:
                    raise RuntimeError("BUDGET ÉPUISÉ")
        except requests.RequestException as e:
            err = str(e)
        print(f"  retry {essai + 1} {sortie.name}: {err}", flush=True)
        time.sleep(4 * (essai + 1))
    raise RuntimeError(f"échec {sortie.name}")


def nom(base, k, n):
    return f"{base}_c{k}.png" if n > 1 else f"{base}.png"


if __name__ == "__main__":
    D = Path(_ARGS_D); mode = sys.argv[2]; p = sys.argv[3]; P = PALIERS[p]
    jobs = []
    if mode == "base":
        n = int(sys.argv[4]) if len(sys.argv) > 4 else 1
        txt = STYLE.format(fond=P["fond"]) + (f"Central motif: {P['motif']}. Metal and colors: {P['matiere']}. Silhouette of the crest: {P['silhouette']}. "
                                             f"Gems: {GEMMES[4].format(g=P['gemme'])} Rim: {RIM[4]}.")
        jobs = [(txt, D / nom(f"{p}-4", k, n)) for k in range(1, n + 1)]
    else:
        dv = int(sys.argv[4]); n = int(sys.argv[5]) if len(sys.argv) > 5 else 1
        src = base64.b64encode((D / f"{p}-4.png").read_bytes()).decode()
        txt = EDITION.format(gem=GEMMES[dv].format(g=P["gemme"]), rim=RIM[dv], g=P["gemme"])
        contenu = [{"type": "text", "text": txt}, {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{src}"}}]
        jobs = [(contenu, D / nom(f"{p}-{dv}", k, n)) for k in range(1, n + 1)]
    with cf.ThreadPoolExecutor(max_workers=6) as ex:
        for f in cf.as_completed([ex.submit(appeler, c, s) for c, s in jobs]):
            try:
                print("OK", f.result(), flush=True)
            except Exception as e:
                print("ERREUR", e, flush=True)
