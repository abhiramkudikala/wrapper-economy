"""The Wrapper Economy. NVIDIA V2 picture renderer, driven by aligned frames."""

from pathlib import Path
import sys, os, math, functools, json, random
import numpy as np, cv2 as cv, skia as sk

os.chdir(Path(__file__).parent)
cv.setNumThreads(1)
timing = json.loads(Path("build/frames.json").read_text())


def seconds(s):
    h, m, s = s.replace(",", ".").split(":")
    return 3600 * int(h) + 60 * int(m) + float(s)


def captions():
    for cue in Path("NVIDIA.srt").read_text(encoding="utf-8").strip().split("\n\n"):
        index, times, words = cue.split("\n", 2)
        a, b = times.split(" --> ")
        yield seconds(a), seconds(b), words


lines = list(captions())
W, H = 1920, 1080
FPS = 30
ink = "111617"
white = "F7F7EF"
lime = "B6F75A"
pearl = "F4F1DF"
grey = "ABB6B6"
amber = "FFB368"
steel = "B6D4E2"
TAU = math.pi * 2


def sat(x):
    return min(max(x, 0.0), 1.0)


def ramp(t, a, b):
    return sat((t - a) / (b - a))


def step(t, a, b):
    x = ramp(t, a, b)
    return x * x * (3 - 2 * x)


def out(t, a, b):
    return 1 - (1 - ramp(t, a, b)) ** 3


def mix(x, y, t):
    return x + (y - x) * t


def color(c, alpha=1):
    return round(255 * sat(alpha)) << 24 | int(c, 16)


def paint(c, alpha=1):
    return sk.Paint(Color=color(c, alpha), AntiAlias=True)


def rect(x, y, w, h, c, a=1, r=0):
    if w <= 0 or h <= 0 or a <= 0:
        return
    box = sk.Rect.MakeXYWH(x, y, w, h)
    if r:
        C.drawRoundRect(box, r, r, paint(c, a))
    else:
        C.drawRect(box, paint(c, a))


def thin(x, y, x2, y2, col=white, a=0.6, w=1):
    if a > 0:
        C.drawLine(
            x, y, x2, y2, sk.Paint(Color=color(col, a), AntiAlias=True, StrokeWidth=w)
        )


def poly(points, c, a=1):
    p = sk.Path()
    p.moveTo(*points[0])
    for xy in points[1:]:
        p.lineTo(*xy)
    p.close()
    C.drawPath(p, paint(c, a))


def gradient(x1, y1, x2, y2, c, a, b):
    p = sk.Paint(
        Shader=sk.GradientShader.MakeLinear(
            [(x1, y1), (x2, y2)], [color(c, a), color(c, b)]
        )
    )
    C.drawRect(sk.Rect.MakeWH(W, H), p)


def blurspot(x, y, r, c, a):
    p = sk.Paint(
        Shader=sk.GradientShader.MakeRadial((x, y), r, [color(c, a), color(c, 0)])
    )
    C.drawCircle(x, y, r, p)


def disc(x, y, r, c, a=1):
    if r > 0:
        C.drawCircle(x, y, r, paint(c, a))


def arc(x, y, r, start, span, c, a=1, w=4):
    if abs(span) < 0.001 or a <= 0:
        return
    p = sk.Paint(
        Color=color(c, a),
        Style=sk.Paint.kStroke_Style,
        StrokeWidth=w,
        AntiAlias=True,
        StrokeCap=sk.Paint.kRound_Cap,
    )
    C.drawArc(sk.Rect.MakeXYWH(x - r, y - r, 2 * r, 2 * r), start, span, False, p)


fonts = {w: sk.Typeface.MakeFromFile(f"build/inter{w}.ttf") for w in (560, 700, 800)}
fonts[0] = sk.Typeface.MakeFromFile("assets/mono.ttf")


@functools.lru_cache(maxsize=260)
def font(size, weight):
    f = sk.Font(fonts[weight], size)
    f.setSubpixel(True)
    f.setHinting(sk.FontHinting.kNone)
    f.setEdging(sk.Font.Edging.kAntiAlias)
    return f


def txt(s, x, y, size, c=white, weight=700, anchor=0, alpha=1, tracking=0):
    f = font(round(size, 1), weight)
    width = f.measureText(s) + max(0, len(s) - 1) * tracking
    left = x - width * anchor
    if alpha <= 0:
        return width
    if tracking:
        for ch in s:
            C.drawString(ch, left, y, f, paint(c, alpha))
            left += f.measureText(ch) + tracking
    else:
        C.drawString(s, left, y, f, paint(c, alpha))
    return width


def tracked(s, x, y, size=29, c=grey, alpha=1, anchor=0):
    return txt(s, x, y, size, c, 700, anchor, alpha, 3.1)


def nativepic(p):
    b = cv.imread(p, cv.IMREAD_UNCHANGED)
    assert b is not None, p
    if b.shape[2] == 3:
        b = cv.cvtColor(b, cv.COLOR_BGR2BGRA)
    return sk.Image.fromarray(b, colorType=sk.ColorType.kBGRA_8888_ColorType)


@functools.lru_cache(16)
def pic(p):
    return nativepic(p)


smooth = sk.SamplingOptions(sk.FilterMode.kLinear)


def image(p, x, y, w, h, a=1):
    im = pic(p)
    C.drawImageRect(
        im,
        sk.Rect.MakeXYWH(x, y, w, h),
        smooth,
        sk.Paint(Alphaf=sat(a), AntiAlias=True),
    )


def bg(name):
    C.drawImage(pic("build/" + name + ".png"), 0, 0)


def photo(name, zoom, cx=0.5, cy=0.5, alpha=1):
    p = "assets/" + name
    im = pic(p)
    ratio = im.width() / im.height()
    w = max(W, H * ratio) * zoom
    h = w / ratio
    image(p, W / 2 - cx * w, H / 2 - cy * h, w, h, alpha)


def lab(s, x=116, y=134, co=white, a=1):
    tracked(s, x, y, 25, co, a)


def nvid(x, y, w=90, a=1):
    image("assets/nvidia.png", x, y - w * 0.5, w, w, a)
    txt("NVIDIA", x + w * 1.23, y + w * 0.185, w * 0.5, white, 800, alpha=a)


def caption(t):
    for a, b, s in lines:
        if a <= t < b:
            f = font(46, 800)
            width = f.measureText(s)
            assert width < 1660, (width, s)
            rect(960 - width / 2 - 23, 895, width + 46, 78, "070A0B", 0.86, 13)
            txt(s, 960, 950, 46, white, 800, 0.5)


def timer(x, y, r, turn, co, fade=1, marks=60):
    arc(x, y, r + 15, -90, 359.9, white, 0.17 * fade, 1.3)
    arc(x, y, r - 34, -90, 359.9, white, 0.13 * fade, 1.5)
    for i in range(marks):
        u = i / marks
        an = u * TAU - math.pi / 2
        d = math.cos(an)
        e = math.sin(an)
        high = i % 5 == 0
        r2 = r - (24 if high else 11)
        thin(
            x + d * r,
            y + e * r,
            x + d * r2,
            y + e * r2,
            co if u < turn else white,
            fade * (0.95 if u < turn else 0.38),
            4 if high else 2,
        )
    arc(x, y, r + 15, -90, turn * 359.96, co, fade, 8)
    theta = turn * TAU - math.pi / 2
    px = x + (r + 15) * math.cos(theta)
    py = y + (r + 15) * math.sin(theta)
    blurspot(px, py, 47, co, 0.32 * fade)
    disc(px, py, 11, co, fade)


def dust(t, count=65):
    rnd = random.Random(299)
    for n in range(count):
        x = (rnd.uniform(0, W) + t * rnd.uniform(1.1, 5.2)) % W
        y = (rnd.uniform(0, H) - t * rnd.uniform(1, 9.0)) % H
        disc(x, y, rnd.uniform(0.55, 2.25), pearl, rnd.uniform(0.05, 0.26))


def opening(t):
    if t < 0.72:
        photo("nv13.jpg", 1.26 + 0.27 * out(t, 0, 0.9), 0.459 + 0.18 * t, 0.541)
        gradient(0, 650, 0, 1050, "050708", 0, 0.89)
        return
    if t < 1.92:
        photo("nv18.jpg", 1.45 - 0.13 * out(t, 0.72, 1.91), 0.405 + 0.03 * t, 0.519)
        gradient(175, 0, 1230, 0, "080B0C", 0.91, 0)
        p = out(t, 0.73, 1.08)
        txt("2×", 125, 572 + 65 * (1 - p), 292, lime, 800, alpha=p)
        tracked("FASTER", 147, 664, 52, white, p)
        thin(146, 736, 146 + 362 * step(t, 0.81, 1.49), 736, lime, 1, 6)
        dust(t)
        return
    bg("coal")
    photo("nv11.jpg", 1.36, 0.53, 0.53, 0.18)
    rect(0, 0, W, H, "050708", 0.27)
    gradient(0, 650, 0, 1070, "050708", 0, 0.90)
    progress = out(t, 1.92, 2.38)
    timer(556, 482, 284, 0.792 * progress, amber)
    txt("19", 556, 543, 190, white, 800, 0.5, progress)
    tracked("HOURS", 556, 620, 32, amber, progress, 0.5)
    txt(
        "behind?",
        975,
        543 + (1 - progress) * 37,
        184,
        white,
        800,
        alpha=progress,
        tracking=-6,
    )
    dust(t)


def training(frame):
    bg("night")
    values = timing["network"][str(frame)]
    layers = values["layers"]
    pulse = values["pulse"]
    lab("TRAINING AN AI MODEL", co=grey)
    # A single sweep through successive layers. Draw the paths before the nodes.
    for k, (src, dst) in enumerate(zip(layers, layers[1:])):
        f = sat(pulse - k)
        for j, (x, y, _) in enumerate(src):
            for i, (u, v, _) in enumerate(dst):
                if (
                    abs(
                        j / (len(src) - 1)
                        - (i / (len(dst) - 1) if len(dst) > 1 else 0.5)
                    )
                    > 0.55
                ):
                    continue
                thin(x, y, u, v, steel, 0.28, 2)
                if f > 0:
                    thin(
                        x,
                        y,
                        mix(x, u, f),
                        mix(y, v, f),
                        lime,
                        0.57 - 0.35 * sat(pulse - k - 1),
                        2.9,
                    )
                if 0 < f < 1:
                    px, py = mix(x, u, f), mix(y, v, f)
                    disc(px, py, 5.5, lime)
                    blurspot(px, py, 22, lime, 0.44)
    for k, layer in enumerate(layers):
        light = out(pulse, k - 0.23, k + 0.05)
        hit = 1 - step(abs(pulse - k), 0.04, 0.7)
        for x, y, r in layer:
            r *= 1 + 0.13 * hit
            blurspot(x, y, r * (2.7 + hit), lime, 0.27 * hit)
            disc(x, y, r + 1, "101718")
            arc(x, y, r, 1, 359.99, steel, 0.78, 2.5)
            disc(x, y, r * 0.55, steel, 0.32)
            if light:
                arc(x, y, r, 1, 359.99, lime, light, 3)
                disc(x, y, r * 0.63, lime, light)
                disc(x, y, r * 0.33, white, hit)


def focus(state):
    # Full bleed. Do not draw the caption lane, source tag or watermark here.
    C.clear(color("000000"))
    s = lines[state["cue"] - 1][2]
    size = state["size"]
    f = font(size, 800)
    assert 0 < f.measureText(s) < 1728, s
    bounds = sk.Rect()
    f.measureText(s, bounds=bounds)
    baseline = 540 - (bounds.top() + bounds.bottom()) / 2
    txt(
        s,
        960,
        baseline + state["translateY"],
        size,
        "FFFFFF",
        800,
        0.5,
        state["opacity"],
    )


def first_compare(t):
    if t < 9.06:
        p = step(t, 6.37, 9.06)
        photo("nv1.jpg", 1.36 - 0.09 * p, 0.222 - 0.023 * p, 0.493)
        gradient(379, 0, 1225, 0, "070B0C", 0.99, 0)
        gradient(0, 619, 0, 1090, "070B0C", 0, 0.91)
        lab("EXAMPLE   /   ONE TRAINING RUN", co="D2DAD7")
        nvid(133, 360, 105)
        a = out(t, 7.90, 8.28)
        txt("10", 123, 665 + 24 * (1 - a), 262, lime, 800, alpha=a)
        txt("hours", 474, 665, 88, white, 560, alpha=a)
        if t > 7.1:
            rect(143, 753, 525, 6, "EBEDE6", 0.26)
            rect(143, 753, 525 * step(t, 7.14, 8.45), 6, lime)
        dust(t)
        return
    bg("night")
    lab("EXAMPLE   /   ONE TRAINING RUN")
    offset = out(t, 9.06, 9.68)
    for j, (x, s, c, n, progress) in enumerate(
        [
            (552, "NVIDIA", lime, "10", 1),
            (1368, "New chip", steel, "5", step(t, 9.27, 11.84)),
        ]
    ):
        anim = 1 if not j else offset
        timer(x, 507, 256, progress * (1 if not j else 0.5), c, anim)
        txt(s, x, 413, 44, white, 560, 0.5, anim)
        opac = step(t, 11.39, 11.61) if j else 1
        if j and t < 11.36:
            txt("?", x, 625, 191, grey, 700, 0.5, 1 - step(t, 11.16, 11.36))
        txt(n, x, 598 + 25 * (1 - opac), 184, c, 800, 0.5, opac)
        tracked("HOURS", x, 669, 30, white, opac, 0.5)
    thin(960, 355, 960, 662, grey, 0.3, 2)
    if t > 12.15:
        p = out(t, 12.15, 12.56)
        thin(1301, 821, 1435, 821, steel, p, 6)
        disc(1368, 821, 9, steel, p)
    dust(t, 29)


def memshape(cx, cy, t):
    # Isometric cells are explanatory units, not a physical model of the GPU.
    for row in range(7):
        for col in range(8):
            u = col + row * 8
            hot = u in range(16, 32)
            s = out(t, 16.90 + (u - 16) * 0.044, 17.55 + (u - 16) * 0.044) if hot else 0
            xx = cx + 57 * (col - row)
            yy = cy + 29 * (row + col) - s * 41
            h = 15 + s * 29
            top = "B3EC6B" if s > 0.4 else "435357"
            left = "608247" if s > 0.4 else "202D32"
            right = "7AA745" if s > 0.4 else "2E3F43"
            pts = [(xx, yy - 25), (xx + 50, yy), (xx, yy + 25), (xx - 50, yy)]
            poly([pts[3], pts[2], (xx, yy + 25 + h), (xx - 50, yy + h)], left)
            poly([pts[1], pts[2], (xx, yy + 25 + h), (xx + 50, yy + h)], right)
            poly(pts, top)
            thin(xx - 48, yy, xx, yy + 24, white, 0.18, 1.4)


def inspect_code(t):
    bg("night")
    # A tiny monospace excerpt is blown up to expose the call.
    rise = out(t, 14.06, 14.48)
    p = step(t, 15.86, 16.60)
    cy = mix(470, 349, p)
    x = mix(194, 149, p)
    C.save()
    C.translate(0, (1 - rise) * 48)
    lab("A SINGLE INSTRUCTION", co=grey, a=rise)
    for j in range(5):
        y = cy - 286 + j * 149
        a = (1 - p) * (0.10 if j in [0, 4] else 0.23)
        if j != 2:
            for k, width in enumerate([148, 210, 150, 290]):
                rect(
                    304 + sum([148, 210, 150, 290][:k]) + k * 30 + j * 26,
                    y,
                    width - (j % 3) * 30,
                    20,
                    "93A4AB",
                    a,
                    4,
                )
    fs = mix(99, 104, p)
    t1 = "cudaMalloc"
    t2 = "(&data, bytes);"
    l = font(round(fs, 1), 0).measureText(t1)
    a = out(t, 14.19, 14.75)
    C.save()
    C.clipRect(sk.Rect.MakeXYWH(x - 6, cy - 68, 1610 * a, 176))
    txt(t1, x, cy + 50, fs, lime, 0)
    txt(t2, x + l, cy + 50, fs, white, 0, alpha=1 - step(t, 15.85, 16.15))
    C.restore()
    rect(x, cy + 88, l * out(t, 15.0, 15.66), 5, lime)
    C.restore()
    if p:
        C.save()
        C.translate((1 - p) * 1200, 0)
        memshape(1326, 281, t)
        C.restore()
        txt("Reserve memory", 148, 562, 65, white, 700, alpha=out(t, 17.20, 17.62))
        tracked("MEMORY", 1377, 820, 26, grey, p, 0.5)


def cuda(t):
    v = out(t, 18.68, 19.73)
    photo(
        "nv8.jpg",
        1.28 + 0.09 * ramp(t, 18.8, 23.9),
        0.433 + 0.024 * ramp(t, 18.8, 23.9),
        0.42,
    )
    gradient(440, 0, 1410, 0, "080C0D", 0.99, 0.02)
    gradient(0, 647, 0, 1065, "070B0B", 0, 0.87)
    nvid(142, 321, 99, a=v)
    m = out(t, 19.98, 20.50)
    txt("CUDA", 122, 600 + 45 * (1 - m), 222, lime, 800, alpha=m, tracking=-7)
    withcode = out(t, 20.72, 21.30)
    txt("Software for NVIDIA chips", 144, 706, 53, white, 560, alpha=withcode)
    thin(145, 776, 145 + 648 * withcode, 776, white, 0.38, 2)
    dust(t, 39)


def whiteboard(t):
    bg("paper")
    txt("Reserve memory", 121, 212, 89, ink, 800, tracking=-2)
    thin(126, 270, 1793, 270, "303C37", 0.42, 2)
    p = step(t, 24.58, 25.52)
    a = out(t, 26.52, 26.88)
    src = mix(961, 509, p)
    C.save()
    C.translate(src, 474)
    image("assets/nvidia.png", -150, -87, 107, 107)
    txt("NVIDIA", -24, -11, 55, ink, 800)
    C.restore()
    txt("cudaMalloc", src, 624, 99, ink, 0, 0.5)
    if p:
        thin(869, 550, 869 + 165 * p, 550, ink, 0.8, 5)
        if p > 0.72:
            poly([(1029, 533), (1055, 550), (1029, 567)], ink, (p - 0.72) / 0.28)
    if t > 25.58:
        b = out(t, 25.58, 26.1)
        if a:
            image("assets/amd.png", 1280, 337, 220, 220, a)
        if t < 26.6:
            txt("?", 1390, 624, 108, ink, 800, 0.5, b * (1 - a))
        txt("hipMalloc", 1390, 624, 99, ink, 0, 0.5, a)
    for cx, count in [(src, 4), (1390, 3)]:
        fw = font(99, 0)
        w = fw.measureText("cudaMalloc" if count == 4 else "hipMalloc")
        lo = cx - w / 2
        if t >= 27.68:
            tw = fw.measureText("cuda" if count == 4 else "hip")
            h = step(t, 27.68, 28.24) * (1 - step(t, 28.62, 28.94))
            rect(lo + tw, 660, (w - tw) * h, 7, "469463")
            if t > 28.67:
                s = out(t, 28.67, 29.11)
                rect(lo - 4, 521, (tw + 7) * s, 132, "BAE961")
                txt("cuda" if count == 4 else "hip", lo, 624, 99, ink, 0)


def marker(x, y, w, t0, t):
    p = out(t, t0, t0 + 0.54)
    if p:
        poly(
            [(x, y + 3), (x + w * p, y), (x + w * p - 4, y + 75), (x - 6, y + 80)],
            "CBF268",
            0.92,
        )


def document(t):
    bg("paper")
    image("assets/amd.png", 140, 29, 254, 254)
    txt("HIP porting guide", 457, 171, 36, "36403B", 560)
    thin(148, 238, 1774, 238, "405044", 0.47, 2)
    offset = -642 * step(t, 32.82, 33.48)
    C.save()
    C.clipRect(sk.Rect.MakeXYWH(112, 250, 1700, 525))
    C.translate(0, offset)
    txt("Moving code to AMD", 140, 419, 99, ink, 800, tracking=-2.5)
    marker(150, 530, 557, 30.85, t)
    txt("Use the HIPIFY tools to automatically convert", 165, 588, 59, ink, 560)
    txt("CUDA code to HIP", 165, 669, 59, ink, 560)
    txt("Check each step", 144, 1061, 98, ink, 800, tracking=-2)
    txt("“Port the application incrementally and", 146, 1225, 68, ink, 560)
    marker(167, 1248, 552, 34.73, t)
    txt("test each section as you convert it.”", 179, 1305, 68, ink, 560)
    C.restore()
    thin(148, 778, 1774, 778, "405044", 0.30, 2)
    txt("Typeset excerpt", 149, 839, 32, "506057", 560)


def day(t):
    bg("coal")
    timer(588, 506, 262, out(t, 37.2, 38.82), amber)
    for i in range(2):
        a = TAU * ([out(t, 37.2, 38.82) * 2, out(t, 37.2, 38.82) * 5][i]) - math.pi / 2
        l = [130, 198][i]
        thin(
            588,
            506,
            588 + l * math.cos(a),
            506 + l * math.sin(a),
            white,
            0.92,
            11 if i == 0 else 5,
        )
    disc(588, 506, 13, white)
    lab("EXAMPLE   /   ONE-TIME SETUP", co=grey)
    txt("One day", 984, 511, 154, amber, 800, alpha=out(t, 37.54, 38.04), tracking=-4)
    txt("to switch and test", 997, 614, 61, white, 560, alpha=out(t, 37.86, 38.24))


def hatch(x, y, w, h, co):
    if w < 1:
        return
    C.save()
    C.clipRect(sk.Rect.MakeXYWH(x, y, w, h))
    rect(x, y, w, h, co, 0.81)
    for q in range(-120, 1600, 18):
        thin(x + q, y + h, x + q + h * 0.64, y, "141B1B", 0.15, 5)
    C.restore()


def racetrack(t):
    bg("night")
    run = 1
    switches = [(45.96, 46.94), (47.17, 48.02), (48.32, 49.06), (49.64, 51.12)]
    partial = 1.0
    for index, (start, finish) in enumerate(switches):
        if t >= start:
            run = index + 2
            partial = step(t, start, finish)
    scale = mix(39, 23.1, step(t, 45.53, 46.25))
    lab("ILLUSTRATIVE EXAMPLE   /   ELAPSED TIME", co=grey)
    txt(
        "First training run" if run == 1 else f"Training run {run}",
        114,
        279,
        99,
        white,
        800,
        tracking=-3,
    )
    x0 = 398
    y1, y2 = 425, 649
    bw = 98
    for v in range(0, 51, 5):
        xx = x0 + scale * v
        if xx > 1591:
            continue
        alpha = sat((1594 - xx) / 100)
        thin(xx, 387, xx, 784, white, 0.12 * alpha, 1.2)
        if v % 10 == 0:
            txt(str(v) + "h", xx, 830, 29, grey, 560, 0.5, alpha)
    txt("NVIDIA", 118, 493, 48, white, 800)
    txt("New chip", 118, 716, 48, white, 800)
    setup = out(t, 39.11, 40.16)
    hatch(x0, y2, 24 * scale * setup, bw, amber)
    if setup > 0.68:
        txt(
            "24h setup",
            x0 + 12 * scale,
            y2 + 65,
            44,
            ink,
            800,
            0.5,
            step(t, 39.5, 40.03),
        )
    complete = 0
    for j in range(run):
        k = 1 if j < run - 1 else partial
        kN = k if j else step(t, 43.24, 44.66)
        kR = k if j else out(t, 41.06, 41.77)
        rect(x0 + (24 + 5 * j) * scale + 2, y2, (5 * scale - 3) * kR, bw, steel)
        rect(x0 + 10 * j * scale + 1, y1, (10 * scale - 3) * kN, bw, lime)
        if j == 0 and kR > 0.66:
            txt("5h", x0 + 26.5 * scale, y2 + 64, 41, ink, 800, 0.5, ramp(kR, 0.66, 1))
        if kN > 0.70:
            txt(
                "10h",
                x0 + (5 + 10 * j) * scale,
                y1 + 64,
                41,
                ink,
                800,
                0.5,
                ramp(kN, 0.70, 1),
            )
        if j and kR > 0.74:
            txt(
                "5h",
                x0 + (26.5 + 5 * j) * scale,
                y2 + 64,
                38,
                ink,
                800,
                0.5,
                ramp(kR, 0.74, 1),
            )
        complete += k
    s1 = step(t, 44.67, 44.95)
    s2 = step(t, 42.45, 42.79)

    def total(val, y, c, a):
        txt(str(round(val)) + "h", x0 + scale * val + 31, y + 69, 59, c, 800, alpha=a)

    total(10 * complete, y1, lime, s1)
    total(24 + 5 * complete, y2, steel, s2)
    if 44.56 <= t < 46.0:
        a1 = out(t, 44.56, 44.82) * (1 - step(t, 45.70, 46.0))
        txt("19h gap", 1787, 269, 59, amber, 800, 1, a1)
    if t >= 51.12:
        a1 = step(t, 51.12, 51.52)
        txt("1h ahead", 1775, 267, 65, steel, 800, 1, a1)


def hundred(t):
    # Same origin, color semantics and order as the preceding five-run chart.
    # Both tracks always share the same ruler. The hatched one-time cost stays put.
    bg("night")
    lab("ILLUSTRATIVE EXAMPLE   /   ELAPSED TIME", co=grey)
    p = step(t, 52.87, 54.39)
    count = 5 + round(95 * p)
    scale = 1155 / (count * 10)
    x0 = 398
    txt(f"{count} training runs", 114, 279, 99, white, 800, tracking=-3)
    for y, name, value, co in [
        (425, "NVIDIA", 10 * count, lime),
        (649, "New chip", 24 + 5 * count, steel),
    ]:
        txt(name, 118, y + 68, 48, white, 800)
        cost = 0 if y == 425 else 24
        if cost:
            hatch(x0, y, cost * scale, 98, amber)
        rect(x0 + cost * scale + 1, y, (value - cost) * scale - 1, 98, co)
        txt(f"{value:,}h", x0 + value * scale + 26, y + 69, 59, co, 800)
    if count == 100:
        b = out(t, 54.39, 54.74)
        hatch(x0, 797, 45, 33, amber)
        txt("24h setup included", 467, 827, 38, white, 560, alpha=b)


def ending(t):
    photo("headquarters.jpg", 1.44 - 0.15 * out(t, 57.99, 60.10), 0.506, 0.587)
    gradient(0, 720, 0, 1078, "070A0A", 0, 0.88)
    rect(0, 0, 1920, 1080, "080B0D", 0.09)


def render(t):
    frame = round(t * FPS)
    state = timing["lines"].get(str(frame))
    if state:
        focus(state)
        return
    C.clear(color(ink))
    if t < 4:
        opening(t)
    elif t < 6.4:
        training(frame)
    elif t < 14.1:
        first_compare(t)
    elif t < 18.78:
        inspect_code(t)
    elif t < 23.80:
        cuda(t)
    elif t < 30.0:
        whiteboard(t)
    elif t < 37.26:
        C.save()
        C.translate(960, 540)
        z = 1.001 + 0.017 * ramp(t, 30, 37.26)
        C.scale(z, z)
        C.translate(-960, -540)
        document(t)
        C.restore()
    elif t < 38.96:
        day(t)
    elif t < 52.86:
        racetrack(t)
    elif t < 56.20:
        hundred(t)
    else:
        ending(t)
    caption(t)
    if t > 59.42:
        rect(0, 0, W, H, "090D0F", step(t, 59.42, 60))


def init(w):
    global C, canvas, surf
    h = round(w * 9 / 16)
    canvas = np.empty((h, w, 4), np.uint8)
    info = sk.ImageInfo.Make(
        w, h, sk.ColorType.kBGRA_8888_ColorType, sk.AlphaType.kPremul_AlphaType
    )
    surf = sk.Surface.MakeRasterDirect(info, canvas)
    C = surf.getCanvas()
    C.scale(w / 1920, w / 1920)


def sample():
    init(720)
    times = [
        0.23,
        1.49,
        2.74,
        4.7,
        6.83,
        8.54,
        9.97,
        11.85,
        13.22,
        15.73,
        16.86,
        17.96,
        19.65,
        21.9,
        24.53,
        26.94,
        28.26,
        29.44,
        31.4,
        33.62,
        35.98,
        38.55,
        40.3,
        41.98,
        43.46,
        45.43,
        47.02,
        49.35,
        52.12,
        54.95,
        57.53,
        58.79,
    ]
    for n in range(2):
        dst = np.zeros((4 * 266, 4 * 470, 3), np.uint8)
        for q, at in enumerate(times[n * 16 : n * 16 + 16]):
            render(at)
            y = (q // 4) * 266
            x = q % 4 * 470
            dst[y : y + 261, x : x + 464] = cv.resize(
                canvas[:, :, :3], (464, 261), interpolation=cv.INTER_AREA
            )
        cv.imwrite(f"build/grid{n}.jpg", dst, [cv.IMWRITE_JPEG_QUALITY, 94])


def send(start, end, w):
    init(w)
    for f in range(start, end):
        render(f / 30)
        sys.stdout.buffer.write(memoryview(canvas))


if __name__ == "__main__":
    if sys.argv[1] == "sample":
        sample()
    else:
        send(int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]))
