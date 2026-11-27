from PIL import Image
import collections

def dominant_saturated(path, box, pred):
    im = Image.open(path).convert("RGB").crop(box)
    c = collections.Counter()
    for p in im.getdata():
        if pred(p):
            c[p] += 1
    return c.most_common(3)

# Red highlight box in f_1.5, region x 60-270, y 210-255
print("red highlight f_1.5:", dominant_saturated("frames/f_1.5.png", (60,210,270,255), lambda p: p[0]>150 and p[1]<110 and p[2]<110))
# Green NO WAITING in f_40, region x 130-480, y 95-310
print("green NO WAITING f_40:", dominant_saturated("frames/f_40.png", (130,95,480,310), lambda p: p[1]>120 and p[0]<120 and p[2]<120))
# Green Safe tag in f_70, region x 340-510, y 350-385
print("green tag f_70:", dominant_saturated("frames/f_70.png", (340,350,510,385), lambda p: p[1]>100 and p[0]<150 and p[2]<120))
# Yellow number "1,00,000" f_50, region x 195-330, y 390-430
print("yellow number f_50:", dominant_saturated("frames/f_50.png", (195,390,330,430), lambda p: p[0]>200 and p[1]>180 and p[2]<120))
# Yellow dots f_50, region x 280-330, y 440-700
print("yellow dots f_50:", dominant_saturated("frames/f_50.png", (280,440,330,700), lambda p: p[0]>200 and p[1]>180 and p[2]<120))
# Red Full tag f_45.5, region x 420-480, y 320-350
print("red Full tag f_45.5:", dominant_saturated("frames/f_45.5.png", (420,320,480,350), lambda p: p[0]>150 and p[1]<110 and p[2]<110))
# Blue progress bar f_35.2, region x 250-400, y 900-930 (1080p bar)
print("blue progress f_35.2:", dominant_saturated("frames/f_35.2.png", (250,900,420,930), lambda p: p[2]>120 and p[0]<120))

# Face caption height, threshold 150, tighter crop around "literal blueprints" f_83
im = Image.open("frames/f_83.png").convert("L")
crop = im.crop((80, 690, 530, 745))
bw = crop.point(lambda p: 255 if p > 150 else 0)
bbox = bw.getbbox()
print("face caption bbox (80,690)-(530,745) thr150:", bbox, "height:", bbox[3]-bbox[1] if bbox else None)
# Pill caption cap height: measure only the 'o'/'a' row (no descenders) - use f_2.5 "is not at all useful" (no descenders except none... 'p' in useful). Use f_1.5 "claim that data structures" - 'p' descender in 'structures'? crop tighter.
im = Image.open("frames/f_1.5.png").convert("L")
crop = im.crop((150, 540, 460, 580))
bw = crop.point(lambda p: 255 if p > 150 else 0)
bbox = bw.getbbox()
print("pill caption f_1.5 bbox (150,540)-(460,580) thr150:", bbox, "height:", bbox[3]-bbox[1] if bbox else None)
# Split point: where does top panel end / bottom begin? In f_15, find the horizontal seam (the caption pill sits on it ~y 540-590)
# Title "Back pressure" height f_45.5
im = Image.open("frames/f_45.5.png").convert("L")
crop = im.crop((100, 80, 510, 150))
bw = crop.point(lambda p: 255 if p > 150 else 0)
bbox = bw.getbbox()
print("Back pressure title bbox (100,80)-(510,150):", bbox, "height:", bbox[3]-bbox[1] if bbox else None)
