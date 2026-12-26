from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1080, 1920
OUT = "/home/chef/Projects/cyber-safe-academy/marketing/story-frames"
os.makedirs(OUT, exist_ok=True)

BOLD = "/usr/share/fonts/noto/NotoSans-Bold.ttf"
REG = "/usr/share/fonts/noto/NotoSans-Regular.ttf"
MED = "/usr/share/fonts/noto/NotoSans-Medium.ttf"

def new(bg="#0b0b0f"):
    return Image.new("RGB", (W, H), bg)

def t(draw, text, font, size, x, y, fill="#ffffff", anchor="la"):
    f = ImageFont.truetype(font, size)
    draw.text((x, y), text, font=f, fill=fill, anchor=anchor)

def wrap(draw, text, font, size, maxw):
    f = ImageFont.truetype(font, size)
    words = text.split()
    lines = []
    cur = ""
    for w in words:
        test = (cur + " " + w).strip()
        if draw.textlength(test, font=f) <= maxw:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines

def center_text(draw, text, font, size, y, fill="#ffffff", maxw=900):
    f = ImageFont.truetype(font, size)
    lines = wrap(draw, text, font, size, maxw)
    lh = size + 12
    total = len(lines) * lh
    yy = y - total // 2
    for line in lines:
        tw = draw.textlength(line, font=f)
        draw.text(((W - tw) // 2, yy), line, font=f, fill=fill)
        yy += lh
    return yy

# Scene 1: message arrives
img = new("#0a0f1a")
d = ImageDraw.Draw(img)
# phone frame
px, py, pw, ph = 140, 360, 800, 1200
d.rounded_rectangle((px, py, px+pw, py+ph), radius=60, fill="#1c1c1e", outline="#3a3a3c", width=4)
# status bar
d.text((px+40, py+40), "9:41", font=ImageFont.truetype(REG, 26), fill="#fff")
# sms bubble
bx, by = px+60, py+180
bw, bh = 620, 260
d.rounded_rectangle((bx, by, bx+bw, by+bh), radius=28, fill="#3a3a3c")
f = ImageFont.truetype(REG, 28)
lines = ["Congratulations! You won a prize.", "Claim it here:", "bit.ly/claim-prize-now"]
yy = by + 30
for line in lines:
    d.text((bx+24, yy), line, font=f, fill="#fff")
    yy += 38
# accent
d.rectangle((bx, by+bh-6, bx+bw, by+bh), fill="#d97706")
center_text(d, "A message arrives", BOLD, 52, 200, fill="#ffffff")
center_text(d, "It looks real. It is not.", REG, 28, 260, fill="#86868b")
img.save(os.path.join(OUT, "scene1.png"))

# Scene 2: click the link
img = new("#0a0f1a")
d = ImageDraw.Draw(img)
# fake login card
cx, cy, cw, ch = 140, 520, 800, 700
d.rounded_rectangle((cx, cy, cx+cw, cy+ch), radius=24, fill="#f5f5f7")
d.text((cx+40, cy+40), "Secure Bank Login", font=ImageFont.truetype(BOLD, 34), fill="#1d1d1f")
# input fields
for i, label in enumerate(["Username", "Password"]):
    iy = cy + 140 + i*120
    d.rounded_rectangle((cx+40, iy, cx+cw-40, iy+70), radius=12, fill="#ffffff", outline="#d2d2d7", width=2)
    d.text((cx+56, iy+22), label, font=ImageFont.truetype(REG, 24), fill="#86868b")
# button
d.rounded_rectangle((cx+40, cy+400, cx+cw-40, cy+470), radius=12, fill="#0066cc")
d.text((cx+cw//2, cy+435), "Sign In", font=ImageFont.truetype(BOLD, 26), fill="#fff", anchor="mm")
center_text(d, "You click the link", BOLD, 52, 200, fill="#ffffff")
center_text(d, "You type your password.", REG, 28, 260, fill="#86868b")
center_text(d, "It goes to the scammer.", REG, 28, 300, fill="#d97706")
img.save(os.path.join(OUT, "scene2.png"))

# Scene 3: balance zero
img = new("#0a0f1a")
d = ImageDraw.Draw(img)
cx, cy, cw, ch = 140, 480, 800, 760
d.rounded_rectangle((cx, cy, cx+cw, cy+ch), radius=24, fill="#1c1c1e")
d.text((cx+40, cy+40), "My Account", font=ImageFont.truetype(BOLD, 34), fill="#fff")
d.text((cx+40, cy+120), "Available balance", font=ImageFont.truetype(REG, 22), fill="#86868b")
d.text((cx+40, cy+170), "$0.00", font=ImageFont.truetype(BOLD, 72), fill="#ff453a")
# red warning
d.rounded_rectangle((cx+40, cy+300, cx+cw-40, cy+420), radius=16, fill="#3a1a1a", outline="#ff453a", width=2)
d.text((cx+60, cy+330), "Warning", font=ImageFont.truetype(BOLD, 24), fill="#ff453a")
d.text((cx+60, cy+370), "Unusual transaction detected.", font=ImageFont.truetype(REG, 20), fill="#fff")
center_text(d, "They take everything", BOLD, 52, 200, fill="#ffffff")
center_text(d, "In minutes, your money is gone.", REG, 28, 260, fill="#86868b")
img.save(os.path.join(OUT, "scene3.png"))

# Scene 4: impact
img = new("#0a0f1a")
d = ImageDraw.Draw(img)
# big statement
center_text(d, "The impact", BOLD, 52, 260, fill="#d97706")
center_text(d, "Funds lost.", BOLD, 72, 520, fill="#ffffff")
center_text(d, "Trust broken.", BOLD, 72, 620, fill="#ffffff")
center_text(d, "Families affected.", BOLD, 72, 720, fill="#ffffff")
center_text(d, "It happens every day.", REG, 30, 900, fill="#86868b")
img.save(os.path.join(OUT, "scene4.png"))

# Scene 5: ending voiceover line
img = new("#0b1a14")
d = ImageDraw.Draw(img)
center_text(d, "I heard there is an event", REG, 34, 520, fill="#ffffff", maxw=900)
center_text(d, "at CCCI church", BOLD, 52, 600, fill="#ffffff")
center_text(d, "where Maccarthy Quest,", REG, 30, 720, fill="#ffffff")
center_text(d, "Osborn Graham", REG, 30, 770, fill="#ffffff")
center_text(d, "and Micheal Buabeng", REG, 30, 820, fill="#ffffff")
center_text(d, "would be coming to talk about", REG, 30, 900, fill="#86868b")
center_text(d, "cybersecurity", BOLD, 44, 960, fill="#d97706")
center_text(d, "and how you can protect yourself.", REG, 30, 1020, fill="#86868b")
img.save(os.path.join(OUT, "scene5.png"))

# Scene 6: event card
img = new("#ffffff")
d = ImageDraw.Draw(img)
center_text(d, "Beyond the Screen", BOLD, 64, 320, fill="#1d1d1f")
center_text(d, "A cybersecurity awareness event", REG, 28, 400, fill="#6e6e73")
# details
details = [
    ("Date", "Saturday, 27 December 2026"),
    ("Time", "9:00 AM - 12:00 PM"),
    ("Venue", "CCCI Church, Main Auditorium"),
]
yy = 620
for label, value in details:
    d.text((140, yy), label.upper(), font=ImageFont.truetype(BOLD, 18), fill="#86868b")
    d.text((140, yy+30), value, font=ImageFont.truetype(MED, 30), fill="#1d1d1f")
    yy += 110
# speakers
sp = ["Maccarthy Quest", "Micheal Buabeng", "Osborn Graham"]
yy = 1000
center_text(d, "Speakers", BOLD, 22, yy, fill="#86868b")
yy += 60
for name in sp:
    center_text(d, name, MED, 28, yy, fill="#1d1d1f")
    yy += 44
center_text(d, "Free entry. All are welcome.", REG, 24, 1320, fill="#6e6e73")
center_text(d, "WhatsApp: [CONTACT]", REG, 22, 1380, fill="#0066cc")
center_text(d, "Digital Enforcers", REG, 18, 1600, fill="#86868b")
img.save(os.path.join(OUT, "scene6.png"))

print("done")
