import asyncio, os, subprocess, json
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import edge_tts

BASE = "/home/chef/Projects/cyber-safe-academy/marketing"
ASSETS = os.path.join(BASE, "story-assets")
OUT = os.path.join(BASE, "videos")
os.makedirs(ASSETS, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

W, H = 1080, 1920
BOLD = "/usr/share/fonts/noto/NotoSans-Bold.ttf"
REG = "/usr/share/fonts/noto/NotoSans-Regular.ttf"
MED = "/usr/share/fonts/noto/NotoSans-Medium.ttf"
VOICE = "en-US-GuyNeural"
ACCENT = "#d97706"

SCENES = [
    {"img": "s1-woman-phone.jpg", "caption": "One text message.\nOne click.", "vo": "What if one text message could empty your bank account?"},
    {"img": "s2-scammer.jpg", "caption": "Scammers send fake links every day.", "vo": "Every day, scammers send fake links. They want your password, and your money."},
    {"ui": "phish", "caption": "You click. You type your password.", "vo": "You click the link. You type your password. Now they are in."},
    {"ui": "bank", "caption": "In seconds, your money is gone.", "vo": "In seconds, your money is gone."},
    {"img": "s4-woman-crying.jpg", "caption": "Money lost. Trust broken. Families hurt.", "vo": "The impact is real. Money lost. Trust broken. Families hurt."},
    {"img": "s5-speakers.jpg", "caption": "I heard there is an event at CCCI Church.", "sub": "Maccarthy Quest  •  Osborn Graham  •  Micheal Buabeng", "vo": "But you can protect yourself. I heard there is an event at CCCI Church, where Maccarthy Quest, Osborn Graham and Micheal Buabeng will talk about cybersecurity."},
    {"ui": "event", "caption": "", "vo": "Beyond the Screen. Saturday, twenty-seventh December. Nine AM. CCCI Church, Main Auditorium. Free entry."},
    {"ui": "end", "caption": "", "vo": "Stay safe. Stay aware. See you there."},
]

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def wrap(draw, text, font, maxw):
    words = text.split()
    lines, cur = [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if draw.textlength(test, font=font) <= maxw:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines

def gradient_overlay(img):
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    px = ov.load()
    for y in range(H):
        if y < 420:
            a = int(170 * (1 - y / 420))
        elif y > 1150:
            a = int(200 * ((y - 1150) / (H - 1150)))
        else:
            a = 0
        if a > 0:
            for x in range(W):
                px[x, y] = (0, 0, 0, a)
    return ov

def draw_caption(img, caption, sub=None, y_center=1470):
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(BOLD, 58)
    lines = wrap(d, caption, f, 920)
    lh = 72
    total = len(lines) * lh
    y = y_center - total // 2
    for line in lines:
        tw = d.textlength(line, font=f)
        x = (W - tw) // 2
        # shadow
        d.text((x + 3, y + 4), line, font=f, fill=(0, 0, 0, 220))
        d.text((x, y), line, font=f, fill="#ffffff")
        y += lh
    if sub:
        fs = ImageFont.truetype(MED, 30)
        tw = d.textlength(sub, font=fs)
        d.text(((W - tw) // 2 + 2, y + 14), sub, font=fs, fill=(0, 0, 0, 200))
        d.text(((W - tw) // 2, y + 12), sub, font=fs, fill=ACCENT)
    return img

def header_label(img, text="BEYOND THE SCREEN"):
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(BOLD, 26)
    d.text((60, 70), text, font=f, fill=ACCENT)

def cover_image(path):
    im = Image.open(path).convert("RGB")
    ratio = max(W / im.width, H / im.height)
    im = im.resize((int(im.width * ratio), int(im.height * ratio)), Image.LANCZOS)
    left = (im.width - W) // 2
    top = (im.height - H) // 2
    return im.crop((left, top, left + W, top + H))

def ui_phish():
    img = Image.new("RGB", (W, H), "#0a0f1a")
    d = ImageDraw.Draw(img)
    # header
    header_label(Image.new("RGB", (W, H))).save("/dev/null") if False else None
    # phone
    px, py, pw, ph = 140, 330, 800, 1250
    d.rounded_rectangle((px, py, px + pw, py + ph), radius=64, fill="#1c1c1e", outline="#3a3a3c", width=4)
    d.rounded_rectangle((px + 20, py + 20, px + pw - 20, py + ph - 20), radius=48, fill="#f5f5f7")
    d.text((px + 70, py + 90), "Secure Bank Login", font=ImageFont.truetype(BOLD, 46), fill="#1d1d1f")
    for i, label in enumerate(["Username", "Password"]):
        iy = py + 220 + i * 160
        d.rounded_rectangle((px + 70, iy, px + pw - 70, iy + 100), radius=18, fill="#ffffff", outline="#d2d2d7", width=3)
        d.text((px + 100, iy + 32), label, font=ImageFont.truetype(REG, 34), fill="#86868b")
    d.rounded_rectangle((px + 70, py + 590, px + pw - 70, py + 690), radius=18, fill="#0066cc")
    d.text((px + pw // 2, py + 640), "Sign In", font=ImageFont.truetype(BOLD, 38), fill="#ffffff", anchor="mm")
    d.text((px + 70, py + 760), "⚠  Fake link — not your bank", font=ImageFont.truetype(MED, 30), fill="#d97706")
    header_label(img)
    img = Image.alpha_composite(img.convert("RGBA"), gradient_overlay(img)).convert("RGB")
    draw_caption(img, "You click. You type your password.")
    return img

def ui_bank():
    img = Image.new("RGB", (W, H), "#0a0f1a")
    d = ImageDraw.Draw(img)
    cx, cy, cw, ch = 140, 420, 800, 820
    d.rounded_rectangle((cx, cy, cx + cw, cy + ch), radius=40, fill="#1c1c1e")
    d.text((cx + 50, cy + 50), "My Account", font=ImageFont.truetype(BOLD, 42), fill="#ffffff")
    d.text((cx + 50, cy + 150), "Available balance", font=ImageFont.truetype(REG, 30), fill="#86868b")
    d.text((cx + 50, cy + 200), "$0.00", font=ImageFont.truetype(BOLD, 120), fill="#ff453a")
    d.rounded_rectangle((cx + 50, cy + 380, cx + cw - 50, cy + 540), radius=24, fill="#3a1a1a", outline="#ff453a", width=3)
    d.text((cx + 80, cy + 410), "Warning", font=ImageFont.truetype(BOLD, 34), fill="#ff453a")
    d.text((cx + 80, cy + 470), "Unusual transaction detected.", font=ImageFont.truetype(REG, 28), fill="#ffffff")
    header_label(img)
    img = Image.alpha_composite(img.convert("RGBA"), gradient_overlay(img)).convert("RGB")
    draw_caption(img, "In seconds, your money is gone.")
    return img

def ui_event():
    img = Image.new("RGB", (W, H), "#ffffff")
    d = ImageDraw.Draw(img)
    d.text((W // 2, 170), "CCCI CHURCH PRESENTS", font=ImageFont.truetype(BOLD, 26), fill="#6e6e73", anchor="mm")
    d.text((W // 2, 300), "Beyond the Screen", font=ImageFont.truetype(BOLD, 92), fill="#1d1d1f", anchor="mm")
    d.text((W // 2, 400), "A cybersecurity awareness event", font=ImageFont.truetype(REG, 34), fill="#6e6e73", anchor="mm")
    # details
    details = [("DATE", "Saturday, 27 December 2026"), ("TIME", "9:00 AM – 12:00 PM"), ("VENUE", "CCCI Church, Main Auditorium")]
    yy = 560
    for label, value in details:
        d.text((150, yy), label, font=ImageFont.truetype(BOLD, 24), fill="#86868b")
        d.text((150, yy + 40), value, font=ImageFont.truetype(MED, 46), fill="#1d1d1f")
        d.line((150, yy + 130, W - 150, yy + 130), fill="#d2d2d7", width=2)
        yy += 170
    # speakers
    d.text((150, 1080), "SPEAKERS", font=ImageFont.truetype(BOLD, 24), fill="#86868b")
    for i, name in enumerate(["Maccarthy Quest", "Micheal Buabeng", "Osborn Graham"]):
        d.text((150, 1130 + i * 60), name, font=ImageFont.truetype(MED, 40), fill="#1d1d1f")
    # accent bar
    d.rectangle((150, 1720, 420, 1734), fill=ACCENT)
    d.text((150, 1760), "Free entry. All are welcome.", font=ImageFont.truetype(REG, 34), fill="#6e6e73")
    d.text((W // 2, 1860), "Digital Enforcers", font=ImageFont.truetype(REG, 24), fill="#86868b", anchor="mm")
    return img

def ui_end():
    img = Image.new("RGB", (W, H), "#0a0f1a")
    d = ImageDraw.Draw(img)
    d.text((W // 2, 760), "Beyond", font=ImageFont.truetype(BOLD, 130), fill="#ffffff", anchor="mm")
    d.text((W // 2, 920), "the Screen", font=ImageFont.truetype(BOLD, 130), fill="#ffffff", anchor="mm")
    d.rectangle((W // 2 - 120, 1020, W // 2 + 120, 1034), fill=ACCENT)
    d.text((W // 2, 1100), "Stay safe. Stay aware.", font=ImageFont.truetype(MED, 48), fill="#d97706", anchor="mm")
    d.text((W // 2, 1260), "27 December 2026  •  9 AM", font=ImageFont.truetype(REG, 34), fill="#ffffff", anchor="mm")
    d.text((W // 2, 1320), "CCCI Church, Main Auditorium", font=ImageFont.truetype(REG, 34), fill="#ffffff", anchor="mm")
    d.text((W // 2, 1560), "Digital Enforcers", font=ImageFont.truetype(BOLD, 30), fill="#86868b", anchor="mm")
    return img

async def tts(text, path):
    comm = edge_tts.Communicate(text, VOICE)
    await comm.save(path)

def duration(path):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", path])
    return float(json.loads(r.stdout)["format"]["duration"])

def frames_for(scene, idx):
    if "img" in scene:
        src = os.path.join(ASSETS, scene["img"])
        if scene["img"] == "s5-speakers.jpg":
            # hide AI-garbled title (top) and logo (bottom)
            raw = Image.open(src).convert("RGB")
            raw = raw.crop((0, 300, raw.width, raw.height - 120))
            tmp = os.path.join(ASSETS, "s5-speakers-crop.jpg")
            raw.save(tmp)
            src = tmp
        img = cover_image(src)
        img = Image.alpha_composite(img.convert("RGBA"), gradient_overlay(img)).convert("RGB")
        header_label(img)
        if scene.get("caption"):
            draw_caption(img, scene["caption"], scene.get("sub"))
    else:
        img = {"phish": ui_phish, "bank": ui_bank, "event": ui_event, "end": ui_end}[scene["ui"]]()
    path = os.path.join(ASSETS, f"frame{idx}.png")
    img.save(path)
    return path

async def main():
    clips = []
    for i, sc in enumerate(SCENES, 1):
        mp3 = os.path.join(ASSETS, f"vo{i}.mp3")
        if not (os.path.exists(mp3) and os.path.getsize(mp3) > 2000):
            await tts(sc["vo"], mp3)
        ad = duration(mp3)
        dur = max(2.6, ad + 0.8)
        frame = frames_for(sc, i)
        nframes = int(dur * 30)
        clip = os.path.join(ASSETS, f"clip{i}.mp4")
        vf = (f"scale=1080:1920,zoompan=z='min(zoom+0.00055,1.09)':x='iw/2-(iw/zoom/2)':"
              f"y='ih/2-(ih/zoom/2)':d={nframes}:s=1080x1920:fps=30,format=yuv420p,"
              f"fade=t=in:st=0:d=0.35,fade=t=out:st={max(0.1, dur - 0.35):.2f}:d=0.35")
        cmd = ["ffmpeg", "-y", "-i", frame, "-i", mp3,
               "-vf", vf, "-t", f"{dur:.2f}",
               "-af", "adelay=150|150,apad",
               "-c:v", "libx264", "-preset", "fast", "-crf", "21",
               "-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-ac", "2",
               "-shortest", clip]
        r = run(cmd)
        if r.returncode != 0:
            print("ERR clip", i, r.stderr[-500:])
        clips.append(clip)
        print(f"scene {i}: audio {ad:.2f}s -> clip {dur:.2f}s")
    # concat
    concat = os.path.join(ASSETS, "concat.txt")
    with open(concat, "w") as f:
        for c in clips:
            f.write(f"file '{c}'\n")
    out = os.path.join(OUT, "story-scam-v2.mp4")
    r = run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", concat, "-c", "copy", out])
    if r.returncode != 0:
        print("ERR concat", r.stderr[-800:])
    else:
        print("OK ->", out)

asyncio.run(main())
