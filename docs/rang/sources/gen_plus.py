"""Division I par édition de la division II retenue : ajoute la gemme du haut + filigrane, rien d'autre."""
import sys, os, base64, concurrent.futures as cf
SRC, OUT, GEMME, HAUT, N = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2]), sys.argv[3], sys.argv[4], int(sys.argv[5])
sys.argv = [sys.argv[0], "."]
import gen_v2
src = base64.b64encode(open(SRC, "rb").read()).decode()
txt = ("Edit this emblem. Keep EXACTLY the same crest: same outline, same silhouette, same wings, same central motif, same metal, "
       "same colors, same framing, same size, same position, same flat uniform background color. Do not add any ring, circle, frame or "
       "new shape around the crest. Do not add any glow, halo or sparkle. Keep the three existing " + GEMME + " gems exactly where they are. "
       "Add exactly ONE more gem of the same size and same " + GEMME + " color, " + HAUT + ", in a small round metal bezel, so that there are "
       "exactly FOUR gems in total. Turn the rim decoration into rich engraved filigree with small decorative rivets, staying inside the existing rim. "
       "No text, no letters, no numbers.")
c = [{"type": "text", "text": txt}, {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{src}"}}]
with cf.ThreadPoolExecutor(N) as ex:
    fs = [ex.submit(gen_v2.appeler, c, gen_v2.Path(OUT.replace(".png", f"_c{k}.png"))) for k in range(1, N + 1)]
    for f in fs:
        try: print("OK", f.result())
        except Exception as e: print("ERREUR", e)
