from PIL import Image, ImageDraw, ImageFont
W, H = 1200, 630
im = Image.new('RGB', (W, H), '#fbf5ef')
d = ImageDraw.Draw(im)
d.ellipse((-160, -200, 520, 420), fill='#f8e6dc')
d.ellipse((820, 330, 1400, 860), fill='#e3efe9')
F = '/usr/share/fonts/truetype/sand-box/google/Figtree/Figtree-VariableFont_wght.ttf'
def font(sz, w='Bold'):
    f = ImageFont.truetype(F, sz)
    try: f.set_variation_by_name(w)
    except Exception: pass
    return f
d.text((80, 120), 'Peau & Eczéma', font=font(80, 'ExtraBold'), fill='#2b2622')
d.text((82, 240), 'Soins doux pour ados', font=font(46, 'SemiBold'), fill='#2f6f68')
lines = ['Comprendre l’eczéma et le soulager', 'avec des soins naturels et doux.']
for i, l in enumerate(lines):
    d.text((82, 330 + i * 50), l, font=font(34, 'Medium'), fill='#5b514a')
x = 82
for t in ['Bain d’avoine', 'Journal', 'Routine', 'Quiz']:
    f = font(28, 'SemiBold')
    w = d.textlength(t, font=f)
    d.rounded_rectangle((x, 480, x + w + 40, 532), radius=26, fill='#ffffff', outline='#cdbba9', width=2)
    d.text((x + 20, 489), t, font=f, fill='#2b2622')
    x += w + 56
print('chips end', x)
av = Image.open('tools/avatar-og.png').convert('RGBA').resize((340, 340), Image.Resampling.LANCZOS)
im.paste(av, (800, 80), av)
# badge feuille
cx, cy = 970, 480
d.ellipse((cx - 62, cy - 62, cx + 62, cy + 62), fill='#ffffff')
d.ellipse((cx - 52, cy - 52, cx + 52, cy + 52), fill='#dfeee7')
d.polygon([(cx - 28, cy + 30), (cx - 30, cy - 5), (cx - 5, cy - 32), (cx + 30, cy - 36), (cx + 26, cy + 2), (cx + 2, cy + 28)], fill='#2f6f68')
d.line((cx - 24, cy + 26, cx + 22, cy - 28), fill='#dfeee7', width=5)
im.save('og-card.png', optimize=True)
print(im.size)
