from PIL import Image
import collections

def px(path, x, y):
    im = Image.open(path).convert("RGB")
    return im.getpixel((x, y))

def hexcol(rgb):
    return "#%02X%02X%02X" % rgb

# 1. Yellow accent: tile A in f_15 (yellow tile ~x 235-285, y 265-310)
print("yellow tile A f_15 (260,288):", hexcol(px("frames/f_15.png", 260, 288)))
print("yellow tile A f_15 (250,280):", hexcol(px("frames/f_15.png", 250, 280)))
# 2. Yellow number "1,00,000" in f_50 (~x 200-320, y 395-425)
print("yellow number f_50 (230,410):", hexcol(px("frames/f_50.png", 230, 410)))
# 3. Yellow dots in f_50 stream (~x 300, y 500)
print("yellow dot f_50 (305,505):", hexcol(px("frames/f_50.png", 305, 505)))
# 4. Red highlight in f_1.5 "less important" (~x 150, y 232)
print("red highlight f_1.5 (150,232):", hexcol(px("frames/f_1.5.png", 150, 232)))
print("red highlight f_1.5 (100,230):", hexcol(px("frames/f_1.5.png", 100, 230)))
# 5. Green NO WAITING f_40 (~x 300, y 150)
print("green NO WAITING f_40 (300,150):", hexcol(px("frames/f_40.png", 300, 150)))
print("green NO WAITING f_40 (330,200):", hexcol(px("frames/f_40.png", 330, 200)))
# 6. Green Safe in queue tag f_70 (~x 420, y 365)
print("green tag f_70 (420,365):", hexcol(px("frames/f_70.png", 420, 365)))
# 7. Background black (dot grid) f_25 corner
print("bg f_25 (20,20):", hexcol(px("frames/f_25.png", 20, 20)))
print("bg f_25 (580,1050):", hexcol(px("frames/f_25.png", 580, 1050)))
# 8. Caption pill black f_0.5 (pill edge ~x 205, y 560)
print("caption pill f_0.5 (205,560):", hexcol(px("frames/f_0.5.png", 205, 560)))
print("caption pill f_0.5 (210,548):", hexcol(px("frames/f_0.5.png", 210, 548)))
# 9. White card f_30 (worker card ~x 200, y 250)
print("white card f_30 (200,250):", hexcol(px("frames/f_30.png", 200, 250)))
# 10. Red subscribe button f_90.5 (~x 300, y 860)
print("subscribe btn f_90.5 (300,860):", hexcol(px("frames/f_90.5.png", 300, 860)))

# Caption text height: crop pill caption region in f_0.5, find white text bbox
im = Image.open("frames/f_0.5.png").convert("L")
crop = im.crop((150, 535, 460, 585))
# threshold: white text pixels > 200
bw = crop.point(lambda p: 255 if p > 200 else 0)
bbox = bw.getbbox()
print("pill caption white-text bbox in crop (150,535)-(460,585):", bbox, "=> text height px:", bbox[3]-bbox[1] if bbox else None)

# Full-screen face caption: f_83 "literal blueprints" region y~690-740, x~100-500
im2 = Image.open("frames/f_83.png").convert("L")
crop2 = im2.crop((80, 680, 530, 750))
bw2 = crop2.point(lambda p: 255 if p > 200 else 0)
bbox2 = bw2.getbbox()
print("face caption white-text bbox in crop (80,680)-(530,750):", bbox2, "=> text height px:", bbox2[3]-bbox2[1] if bbox2 else None)

# "Queue" title height in f_15: region y~100-160, x~200-400
im3 = Image.open("frames/f_15.png").convert("L")
crop3 = im3.crop((200, 95, 410, 165))
bw3 = crop3.point(lambda p: 255 if p > 200 else 0)
bbox3 = bw3.getbbox()
print("Queue title bbox in crop (200,95)-(410,165):", bbox3, "=> text height px:", bbox3[3]-bbox3[1] if bbox3 else None)

# "NO WAITING" height in f_40: region y~95-310, x~130-480; green text is bright, use G channel
im4 = Image.open("frames/f_40.png").convert("RGB")
crop4 = im4.crop((130, 95, 480, 310))
# green text: G high, R low
import numpy as np
arr = np.array(crop4)
mask = (arr[:,:,1] > 150) & (arr[:,:,0] < 100)
ys, xs = np.where(mask)
print("NO WAITING green bbox height px:", ys.max()-ys.min() if len(ys) else None, "width:", xs.max()-xs.min() if len(xs) else None)
