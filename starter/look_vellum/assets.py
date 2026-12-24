"""Bake Step 3 Finalist B (Architectural Vellum Shadow Stage) — razor-clean silhouette on real photographed walnut table."""
import os
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from materials import W, H, f32, save, blur

ART = Path("/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/a2855e05-aeff-46cd-b88a-71ed74231adc")
HERE = Path(__file__).resolve().parent
os.chdir(HERE)
os.makedirs("assets", exist_ok=True)

raw_bgr = cv2.imread(str(ART / "p5_s6_vellum_theatre_1798084576072.jpg"), cv2.IMREAD_COLOR)
raw = raw_bgr[:, :, ::-1].astype(f32) / 255.0
rh, rw = raw.shape[:2]  # 1344 x 756

# 1. Ground: built directly from REAL photographed top studio wall + REAL photographed walnut workbench from p5_s6!
yy, xx = np.mgrid[0:H, 0:W].astype(f32)
wall_patch = cv2.resize(raw[0:245, :], (W, 1200), interpolation=cv2.INTER_CUBIC)
wall_full = np.zeros((H, W, 3), f32)
wall_full[:1200] = blur(wall_patch, 2.0)
wall_full[1200:] = wall_full[1199:1200]

# Real photographed wooden table surface from raw[1078:1344]
wood_patch = cv2.resize(raw[1082:1344, :], (W, 860), interpolation=cv2.INTER_CUBIC)
wood_full = np.zeros((H, W, 3), f32)
wood_full[1060:] = blur(wood_patch, 0.8)
wood_full[:1060] = wood_full[1060:1061]
# Darken lower foreground table gently so ivory captions at y=1248 pop effortlessly
wood_grad = np.clip(1.0 - np.clip((yy - 1150.0) / 480.0, 0.0, 0.56), 0.42, 1.0)
wood_full = wood_full * wood_grad[..., None]

horizon = np.clip((yy - 1120.0) / 14.0, 0.0, 1.0)[..., None]
bg = wall_full * (1.0 - horizon) + wood_full * horizon

# 2. Extract exact architectural silhouette of the ivory shadowbox using OpenCV GrabCut (ZERO wall slivers, ZERO old-wood bottom!)
# Crop tightly around the shadowbox: x=20..736, y=250..1072 (includes crown & full bottom plinth molding, excludes wooden table below y=1066!)
cx0, cy0, cx1, cy1 = 20, 250, 736, 1072
crop_bgr = raw_bgr[cy0:cy1, cx0:cx1].copy()
ch, cw = crop_bgr.shape[:2]  # 822 x 716

# Build deterministic GrabCut mask: outer margins = sure background, inner arch + ivory pillars + plinth = sure foreground
gc_mask = np.full((ch, cw), cv2.GC_PR_BGD, dtype=np.uint8)
# Sure background: top strip above crown, far left/right outside pillars, bottom strip below plinth
gc_mask[:12, :] = cv2.GC_BGD
gc_mask[-8:, :] = cv2.GC_BGD
gc_mask[:, :8] = cv2.GC_BGD
gc_mask[:, -8:] = cv2.GC_BGD
# Sure foreground: main shadowbox rectangle (x=36..cw-36, y=32..ch-24) and wider lower plinth base (x=16..cw-16, y=ch-130..ch-18)
gc_mask[32 : ch - 26, 38 : cw - 38] = cv2.GC_FGD
gc_mask[ch - 125 : ch - 20, 20 : cw - 20] = cv2.GC_PR_FGD
# Also mark obvious bright ivory pixels (gray > 145) inside y=14..ch-12 as probable foreground
gray_c = cv2.cvtColor(crop_bgr, cv2.COLOR_BGR2GRAY)
gc_mask[(gray_c > 145) & (np.arange(ch)[:, None] > 10) & (np.arange(ch)[:, None] < ch - 10)] = cv2.GC_FGD
# Also keep the stepped crown keystone at top center
gc_mask[14:40, cw // 2 - 48 : cw // 2 + 48] = cv2.GC_FGD

bgd_model = np.zeros((1, 65), np.float64)
fgd_model = np.zeros((1, 65), np.float64)
cv2.grabCut(crop_bgr, gc_mask, None, bgd_model, fgd_model, 5, cv2.GC_INIT_WITH_MASK)
fg = np.where((gc_mask == cv2.GC_FGD) | (gc_mask == cv2.GC_PR_FGD), 1.0, 0.0).astype(f32)
# Keep largest connected component and fill any interior dark holes inside the shadowbox!
num_l, labels, stats, _ = cv2.connectedComponentsWithStats(fg.astype(np.uint8))
best_l = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
fg = (labels == best_l).astype(np.uint8)
# Fill interior holes via floodFill from corners
ff_mask = np.zeros((ch + 2, cw + 2), np.uint8)
inv = (1 - fg).copy()
cv2.floodFill(inv, ff_mask, (0, 0), 2)
fg = np.where(inv == 2, 0.0, 1.0).astype(f32)
# Crisp 1px anti-aliased edge
fg = blur(fg, 0.9)

# Resize cleanly to 764px tall (~665px wide) centered at x=476, resting firmly on the real walnut table at y=424..1188
target_h = 764
target_w = int(round(cw * target_h / ch))
crop_rgb = crop_bgr[:, :, ::-1].astype(f32) / 255.0
theatre = cv2.resize(crop_rgb, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
alpha = cv2.resize(fg, (target_w, target_h), interpolation=cv2.INTER_LINEAR)

# Enhance honey-gold lantern warmth STRICTLY inside the stepped circular inner core
tyy, txx = np.mgrid[0:target_h, 0:target_w].astype(f32)
core_glow = np.exp(-(((txx - target_w * 0.50) ** 2 + (tyy - target_h * 0.45) ** 2) / (2.0 * 140.0 ** 2)))
theatre = np.clip(theatre + np.array([0.14, 0.09, 0.02], f32) * core_glow[..., None] * 0.65, 0.0, 1.0)

# Grounded contact shadow on the real walnut table right underneath the ivory plinth base
px0 = 476 - target_w // 2
py0 = 424
shad_tight = np.exp(-(((xx - 476.0) / (target_w * 0.48)) ** 2 + ((yy - (py0 + target_h - 8.0)) / 12.0) ** 2))
shad_soft  = np.exp(-(((xx - 476.0) / (target_w * 0.58)) ** 2 + ((yy - (py0 + target_h + 6.0)) / 36.0) ** 2))
bg = bg * (1.0 - 0.55 * shad_tight[..., None] - 0.28 * shad_soft[..., None])
wall_bounce = np.exp(-(((xx - 476.0) / 390.0) ** 2 + ((yy - (py0 + target_h * 0.44)) / 360.0) ** 2))
bg = np.clip(bg + np.array([0.075, 0.048, 0.018], f32) * wall_bounce[..., None], 0.0, 1.0)

save(np.dstack([bg, np.ones((H, W), f32)]), "assets/ground.png")
save(np.dstack([theatre, alpha]), "assets/theatre.png")

# 3. Tiny debossed cream-vellum specimen tag resting cleanly on the lower-right wooden workbench
tw, th = 278, 54
tag = Image.new("RGBA", (tw, th), (235, 224, 205, 246))
dr = ImageDraw.Draw(tag)
dr.rectangle([4, 4, tw - 5, th - 5], outline=(112, 92, 68, 170), width=1)
font_mono = ImageFont.truetype("../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff", 19)
txt = "6 LAYERS · 1 FLAME"
lw = dr.textlength(txt, font=font_mono)
dr.text(((tw - lw) / 2, 15), txt, font=font_mono, fill=(38, 48, 46, 238))
tag.save("assets/tag.png")
print("Baked seamless look_vellum assets OK", f"theatre={target_w}x{target_h} at ({px0},{py0})")
