#!/usr/bin/env python3
"""Turn real Capital Med coordination sheets (dark lines on white) into transparent, light line-work planes.
No pixels are invented: alpha comes from how much each pixel departs from the white sheet, colour from the original line colour
(lightened so it reads on the ink background). Output: WebP with alpha, next to the source sheets.
Usage: python3 scripts/make-line-planes.py"""
import numpy as np
from PIL import Image
SRC = 'public/images/projects/capital-med'
for name in ['hvac-4th-floor', 'hvac-2nd-floor']:
    a = np.asarray(Image.open(f'{SRC}/{name}.jpg').convert('RGB')).astype(np.float32)
    mn = a.min(-1) / 255.0
    alpha = np.clip((1.0 - mn - 0.05) / 0.80, 0, 1)
    with np.errstate(divide='ignore', invalid='ignore'):
        col = np.where(alpha[..., None] > 0.04, (a - (1 - alpha[..., None]) * 255.0) / np.maximum(alpha[..., None], 0.04), 0)
    col = np.clip(col, 0, 255)
    mx = col.max(-1); sat = (mx - col.min(-1)) / np.maximum(mx, 1)
    lit = col * (238.0 / np.maximum(mx, 1))[..., None]          # coloured lines: bring the brightest channel up
    grey = np.array([190, 208, 226], np.float32)                 # structure lines: a light cool grey
    out_col = np.where((sat > 0.28)[..., None], lit, grey)
    out_alpha = np.clip(alpha * 1.25, 0, 1)
    rgba = np.dstack([out_col, out_alpha * 255]).astype(np.uint8)
    h, w = rgba.shape[:2]
    # crop away the sheet border and title block so the plane reads as a plan, not as a sheet (794 x 980 px)
    box = (int(.075 * w), int(.05 * h), int(.925 * w), int(.86 * h))
    Image.fromarray(rgba, 'RGBA').crop(box).save(f'{SRC}/{name}-lines.webp', quality=92, method=6)
    print(name, box)
