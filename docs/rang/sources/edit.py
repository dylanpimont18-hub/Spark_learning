"""Édition libre : edit.py <source> <sortie.png> <N> <prompt>"""
import sys, os, base64, concurrent.futures as cf
SRC, OUT, N, TXT = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
sys.argv = [sys.argv[0], "."]
import gen_v2
src = base64.b64encode(open(SRC, "rb").read()).decode()
c = [{"type": "text", "text": TXT}, {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{src}"}}]
with cf.ThreadPoolExecutor(N) as ex:
    fs = [ex.submit(gen_v2.appeler, c, gen_v2.Path(OUT.replace(".png", f"_c{k}.png"))) for k in range(1, N + 1)]
    for f in fs:
        try: print("OK", f.result())
        except Exception as e: print("ERREUR", e)
