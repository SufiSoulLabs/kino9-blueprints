"""Bake Step 3 Finalist A (Cloisonne Enamel Seachart) layered assets."""
import os
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from materials import W, H, f32, save, _noise, blur

ART = Path("/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/a2855e05-aeff-46cd-b88a-71ed74231adc")
HERE = Path(__file__).resolve().parent
os.chdir(HERE)
os.makedirs("assets", exist_ok=True)

# 1. Ground: real patinated iron-slate workshop surface sampled from p5_s2_enamel_seachart (seamless, Instagram-safe)
src = cv2.imread(str(ART / "p5_s2_enamel_seachart_1798084573881.jpg"), cv2.IMREAD_COLOR)
src_rgb = src[:, :, ::-1].astype(f32) / 255.0
top_slate = cv2.resize(src_rgb[0:300, :], (W, 960), interpolation=cv2.INTER_CUBIC) * 0.52
bot_slate = cv2.resize(src_rgb[1035:1344, :], (W, 960), interpolation=cv2.INTER_CUBIC) * 0.88
# Smooth vertical cross-blend between real top & bottom slate strips (zero seam!)
yy, xx = np.mgrid[0:H, 0:W].astype(f32)
blend_y = np.clip((yy - 760.0) / 400.0, 0.0, 1.0)[..., None]
top_full = cv2.resize(top_slate, (W, H), interpolation=cv2.INTER_CUBIC)
bot_full = cv2.resize(bot_slate, (W, H), interpolation=cv2.INTER_CUBIC)
ground = top_full * (1.0 - blend_y) + bot_full * blend_y
# Gentle softening so fine micro-noise never drops IG SSIM + directional top-left key light & calm bottom vignette
ground = blur(ground, 1.2)
light = np.exp(-(((xx - 310.0) / 780.0) ** 2 + ((yy - 440.0) / 960.0) ** 2))
ground = ground * (0.78 + 0.34 * light)[..., None]
# Subtle warm brass bounce behind medallion center (476, 786)
bounce = np.exp(-(((xx - 476.0) ** 2 + (yy - 786.0) ** 2) / (2.0 * 440.0 ** 2)))
ground = np.clip(ground + np.array([0.055, 0.042, 0.022], f32) * bounce[..., None], 0.0, 1.0)
save(np.dstack([ground, np.ones((H, W), f32)]), "assets/ground.png")

# 2. Hero Object: razor-clean circular brass-rimmed cloisonne enamel medallion RGBA cutout (728x728)
sh, sw = src_rgb.shape[:2]
# Measured exact circle at native 756x1344: center=(378.0, 668.5), radius=354.5
cx, cy, rad = 378.0, 668.5, 354.5
pad = 12
x0, y0 = int(round(cx - rad - pad)), int(round(cy - rad - pad))
x1, y1 = int(round(cx + rad + pad)), int(round(cy + rad + pad))
crop = src_rgb[y0:y1, x0:x1].copy()
ch, cw = crop.shape[:2]
cyy, cxx = np.mgrid[0:ch, 0:cw].astype(f32)
dist = np.hypot(cxx - (cx - x0), cyy - (cy - y0))
# Crisp anti-aliased alpha mask right on outer brass rim
alpha = np.clip((rad + 0.6 - dist) / 1.8, 0.0, 1.0)
# Subtle physical rim specular accent from upper-left key light (only on brass rim ring!)
rim_band = np.exp(-(((dist - (rad - 6.0)) / 5.0) ** 2))
ang = np.arctan2(cyy - (cy - y0), cxx - (cx - x0))
top_left = np.clip(np.cos(ang + 2.35), 0.0, 1.0) ** 2
crop = np.clip(crop + np.array([0.16, 0.13, 0.07], f32) * (rim_band * top_left)[..., None], 0.0, 1.0)

# Gentle optical warmth ONLY on the saffron beacon wedge pixels (never touching rest of medallion!)
sat_warm = np.clip((crop[:, :, 0] - crop[:, :, 2] - 0.28) * 2.4, 0.0, 1.0) * (crop[:, :, 1] > 0.38)
beam_glow = blur(sat_warm, 14.0)
crop = np.clip(crop + np.array([0.22, 0.14, 0.03], f32) * beam_glow[..., None] * 0.55, 0.0, 1.0)

med_rgba = np.dstack([crop, alpha])
med_pil = Image.fromarray((np.clip(med_rgba, 0, 1) * 255 + 0.5).astype(np.uint8)).resize((728, 728), Image.Resampling.LANCZOS)
med_pil.save("assets/medallion.png")

# 3. Engraved Brushed-Brass Specimen Plaque (316x64) with rivets & dark engraved ink
pw, ph = 316, 62
p_rng = np.random.default_rng(209)
pyy, pxx = np.mgrid[0:ph, 0:pw].astype(f32)
brush_line = cv2.GaussianBlur(p_rng.normal(0, 1, (ph, pw)).astype(f32), (41, 1), 10)
brass = np.array([0.74, 0.58, 0.32], f32) * (0.94 + 0.05 * brush_line / (brush_line.std() + 1e-6) + 0.08 * (1.0 - pyy / ph))[..., None]
brass = np.clip(brass, 0.0, 1.0)
plaque = Image.fromarray((brass * 255).astype(np.uint8)).convert("RGBA")
dr = ImageDraw.Draw(plaque)
# Thin recessed bevel border + two corner brass rivets
dr.rectangle([3, 3, pw - 4, ph - 4], outline=(62, 44, 20, 190), width=2)
dr.rectangle([5, 5, pw - 6, ph - 6], outline=(235, 205, 140, 130), width=1)
for rx in (16, pw - 17):
    dr.ellipse([rx - 4, ph // 2 - 4, rx + 4, ph // 2 + 4], fill=(78, 56, 26, 220), outline=(238, 208, 148, 160))
font_mono = ImageFont.truetype("../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff", 21)
txt = "1 FLAME · 20 MI BEAM"
tw = dr.textlength(txt, font=font_mono)
# Subtle recessed letterpress highlight + dark engraved ink
dr.text(((pw - tw) / 2, 19), txt, font=font_mono, fill=(238, 210, 150, 135))
dr.text(((pw - tw) / 2, 18), txt, font=font_mono, fill=(26, 20, 14, 238))
plaque.save("assets/plaque.png")
print("Baked look_enamel assets OK")
