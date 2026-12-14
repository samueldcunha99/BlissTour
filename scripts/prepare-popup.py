"""Build local paper and photographic textures for the pop-up atlas."""
from pathlib import Path
import json
import math
import random
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps
from fontTools.ttLib import TTFont
from io import BytesIO

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/objects"
IMAGES = ROOT / "public/images"
OUT.mkdir(exist_ok=True)
rng = np.random.default_rng(47)


def font(family, weight, size):
    source = ROOT / f"node_modules/@fontsource/{family}/files/{family}-latin-{weight}-normal.woff"
    tt = TTFont(source)
    tt.flavor = None
    with BytesIO() as stream:
        tt.save(stream)
        stream.seek(0)
        return ImageFont.truetype(stream, size)


def save(name, im):
    im.save(OUT / (name + ".webp"), quality=90, method=6, exact=True)


def finish(photo, mask, name, border=1):
    im = Image.fromarray(photo)
    im = Image.blend(im, ImageOps.colorize(ImageOps.grayscale(im), "#272720", "#f7dfa9"), .16)
    alpha = Image.fromarray(np.uint8(mask*255))
    im.putalpha(alpha)
    if border:
        edge = Image.new("RGBA", im.size, "#ebd1a2")
        edge.putalpha(alpha.filter(ImageFilter.MaxFilter(2*border+1)))
        edge.alpha_composite(im)
        im = edge
    box = im.getbbox()
    im = im.crop(box)
    im.thumbnail((930,720))
    save(name, im)


def polygon(shape, coords):
    a = np.zeros(shape[:2], np.uint8)
    cv2.fillPoly(a, [np.int32(coords)], 1)
    return a


# The palace mask follows the first warm masonry pixels in each sky column.
im = np.array(Image.open(IMAGES / "hero-rajasthan.webp").resize((1250,750)))
f = im.astype(float)
warm = (f[:,:,0] > f[:,:,2]*1.10) & (f[:,:,0] > f[:,:,1]*1.055)
mask = np.zeros(im.shape[:2],np.uint8)
outline = [(55,108),(80,96),(110,84),(124,69),(155,55),(185,49),(210,43),(228,43),(247,34),(270,42),(300,49),(321,50),(345,60),(363,70),(383,84),(396,96),(421,96),(439,93)]
for x in range(140,1098):
    y0 = np.interp(x/2.5,[p[0] for p in outline],[p[1] for p in outline])*2.5
    lo = max(0,round(y0)-28)
    good = np.where(warm[lo:round(y0)+30,x])[0]
    start = lo + int(good[0]) if len(good) else round(y0)
    mask[start:671,x] = 1
finish(im,mask,"jaipur-palace",2)

im = np.array(Image.open(IMAGES / "kerala.webp").resize((960,615)))
points = [(177,351),(186,349),(202,353),(208,343),(209,330),(202,328),(201,324),(219,283),(222,277),(269,268),(290,270),(317,265),(333,274),(337,286),(326,289),(326,293),(430,293),(442,302),(454,313),(466,313),(475,321),(480,344),(487,346),(491,357),(488,371),(475,379),(400,388),(238,399),(208,398),(189,385),(179,370)]
finish(im,polygon(im.shape,[(x*1.5,y*1.5) for x,y in points]),"kerala-boat",2)
# Sky is much lighter than the palm canopy in the source.
gray=cv2.cvtColor(im,cv2.COLOR_RGB2GRAY)
palms=(gray<164).astype(np.uint8)
palms[440:,:]=1
palms[550:,:]=0
palms[:,:232]=0
palms[:,844:]=0
finish(im,palms,"kerala-palms",1)

im=np.array(Image.open(IMAGES/"hero-ladakh.webp").resize((1000,600)))
pts=[(0,105),(24,111),(48,111),(68,108),(95,100),(110,91),(121,95),(134,104),(148,98),(165,109),(182,111),(195,119),(216,112),(238,112),(253,114),(268,109),(298,103),(333,101),(355,101),(368,106),(397,103),(413,101),(435,97),(458,87),(480,73),(499,65),(499,177),(0,177)]
finish(im,polygon(im.shape,[(x*2,y*2) for x,y in pts]),"ladakh-ridge",2)

palettes = [
    ("rajasthan","Jaipur","RAJASTHAN","#c1906b","#d4b291",1.2),
    ("kerala","Alappuzha","KERALA","#86a6a0","#b2c6b6",2.9),
    ("ladakh","Pangong","LADAKH","#8babb6","#b3c1bf",4.3)]


def paper(name,title,region,ink,shade,phase):
    w,h=1200,735
    grain=rng.normal(0,2.25,(h,w,1))
    y,x=np.mgrid[0:h,0:w]
    vignette=5.8*((x/w-.48)**2+(y/h-.45)**2)
    shadefield=(3.8*np.sin(x/228+y/180)-vignette)[:,:,None]
    rgb=np.uint8(np.clip(np.array([238,221,179])+grain+shadefield,0,255))
    image=Image.fromarray(rgb)
    ink_layer=Image.new("RGBA",image.size)
    draw=ImageDraw.Draw(ink_layer)
    # Soft irregular contours and faint drafting-grid lines are original illustrations.
    for i in range(-10,43):
        points=[]
        for s in range(-80,w+81,6):
            yy=i*24+67*math.sin(s/144+phase+i*.09)+48*math.sin(s/321+phase-i*.095)+14*math.cos(s/76+i*.06)
            points.append((s,yy))
        draw.line(points,fill=(119,109,76,64),width=1 if i%5 else 2)
    for xx in range(45,w,72): draw.line([(xx,0),(xx,h)],fill=(92,102,79,24),width=1)
    for yy in range(25,h,72): draw.line([(0,yy),(w,yy)],fill=(92,102,79,24),width=1)
    draw.rectangle((18,18,w-19,h-19),outline=(114,96,57,85),width=2)
    draw.rectangle((23,23,w-24,h-24),outline=(114,96,57,44),width=1)
    # An engraved meandering route breaks at each point for printed dashes.
    route=[]
    for s in range(500,1060,3):
        t=(s-500)/560
        route.append((s,493+105*math.sin(t*6+phase)-98*t))
    for i in range(0,len(route)-3,5): draw.line(route[i:i+3],fill=(145,79,49,155),width=3)
    for i in [6,70,168]:
        xx,yy=route[i];draw.ellipse([xx-5,yy-5,xx+5,yy+5],fill=(152,82,46,230),outline=(245,224,177,255),width=1)
    cx,cy=1047,576
    draw.ellipse((cx-56,cy-56,cx+56,cy+56),outline=(124,98,52,155),width=2)
    for i in range(48):
        ang=i*math.pi/24
        dist=43 if i%4==0 else 50
        draw.line([(cx+dist*math.cos(ang),cy+dist*math.sin(ang)),(cx+55*math.cos(ang),cy+55*math.sin(ang))],fill=(115,94,63,145),width=2)
    for i in range(8):
        ang=i*math.pi/4
        dist=44 if i%2==0 else 25
        tip=(cx+dist*math.cos(ang),cy+dist*math.sin(ang))
        side=(cx+7*math.cos(ang+math.pi/2),cy+7*math.sin(ang+math.pi/2))
        draw.polygon([(cx,cy),tip,side],fill=(95,98,67,200))
    draw.text((cx,cy-79),"N",font=font("dm-sans",600,17),anchor="mt",fill=(90,77,51,255))
    draw.text((73,554),title,font=font("instrument-serif",400,78),fill=(58,65,45,250),stroke_width=0)
    draw.text((78,655),"  ".join(region),font=font("dm-sans",600,14),fill=(104,74,47,255))
    image=Image.alpha_composite(image.convert("RGBA"),ink_layer).convert("RGB")
    save(name+"-paper",image)


for args in palettes:paper(*args)

credits=json.loads((IMAGES/"credits.json").read_text(encoding="utf8"))
byfile={it["file"]:it for it in credits}
sources=[("jaipur-palace","hero-rajasthan.webp"),("kerala-boat","kerala.webp"),("kerala-palms","kerala.webp"),("ladakh-ridge","hero-ladakh.webp")]
rows=[]
for target,source in sources:
    r=byfile[source]
    rows.append({"file":target+".webp","sourceFile":source,"author":r["photographer"],"title":r["sourceTitle"],"source":r["source"],"licence":r["license"],"licenceUrl":r["licenseUrl"],"changes":"Sky or background removed, cropped, colour-graded and given an illustrated paper edge. Adaptation retains the source licence."})
(OUT/"credits.json").write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding="utf8")
