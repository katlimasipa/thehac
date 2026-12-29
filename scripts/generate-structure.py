"""Generate the original, geometric isometric illustration used on the home page."""
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "public" / "structure-study.svg"
parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 450" fill="none">']

def point(u, v, z):
    return (310 + (u - v) * 1.32, 238 + (u + v) * .56 - z * 1.05)

def coords(points):
    return " ".join(f"{x:.2f},{y:.2f}" for x, y in points)

def poly(vertices, fill, stroke, width=1):
    parts.append(f'<polygon points="{coords(point(*p) for p in vertices)}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linejoin="round"/>')

def line(a, b, color, width=1, extra=""):
    parts.append(f'<path d="M{a[0]:.2f} {a[1]:.2f}L{b[0]:.2f} {b[1]:.2f}" stroke="{color}" stroke-width="{width}" {extra}/>')

parts.append('<defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#4787c1" stroke-opacity=".16" stroke-width=".75"/></pattern></defs>')
parts.append('<path fill="url(#grid)" d="M0 0h620v450H0z"/>')
for x, y in [(28, 24), (592, 24), (28, 426), (592, 426)]:
    line((x-5, y), (x+5, y), "#5285ae", 1)
    line((x, y-5), (x, y+5), "#5285ae", 1)

# The fine construction lines establish the drawing's projection.
for a, b in [((53, 297), (341, 419)), ((279, 419), (566, 297)),
             ((115, 193), (310, 110)), ((310, 110), (505, 193))]:
    line(a, b, "#315b80", 1, 'stroke-dasharray="4 5"')

# Shared foundation.
poly([(0,0,0),(182,0,0),(182,0,-13),(0,0,-13)], "#164372", "#478ac0")
poly([(182,0,0),(182,152,0),(182,152,-13),(182,0,-13)], "#10365e", "#478ac0")
poly([(0,152,0),(182,152,0),(182,152,-13),(0,152,-13)], "#1b5086", "#60a7de")
poly([(0,0,0),(182,0,0),(182,152,0),(0,152,0)], "#133c67", "#7dbcec", 1.3)
for i in range(14,182,14):
    line(point(i,0,0), point(i,152,0), "#32628f", .65)
for i in range(14,152,14):
    line(point(0,i,0), point(182,i,0), "#32628f", .65)

def block(u0, u1, v0, v1, height):
    # Visible faces and horizontal courses.
    poly([(u1,v0,0),(u1,v1,0),(u1,v1,height),(u1,v0,height)], "#12508a", "#61a8e5", 1.2)
    poly([(u0,v1,0),(u1,v1,0),(u1,v1,height),(u0,v1,height)], "#176bb2", "#77baf0", 1.2)
    for z in range(7, height, 7):
        line(point(u1,v0,z), point(u1,v1,z), "#3f81bd", .7)
        line(point(u0,v1,z), point(u1,v1,z), "#56a0df", .7)
    for v in range(v0+9, v1, 9):
        line(point(u1,v,0), point(u1,v,height), "#3074af", .55)
    poly([(u0,v0,height),(u1,v0,height),(u1,v1,height),(u0,v1,height)], "#55a9ed", "#b0ddff", 1.4)
    for v in range(v0+6, v1, 6):
        line(point(u0,v,height), point(u1,v,height), "#8bceff", .7)

block(13, 54, 18, 133, 128)
block(54, 127, 54, 97, 76)
block(127, 168, 18, 133, 128)

# Dimension lines sit outside the structure.
for a,b in [((99,355),(280,432)), ((340,432),(531,351))]:
    line(a,b,"#7db9e8",1)
    for x,y in (a,b):
        line((x-3,y+5),(x+3,y-5),"#a6d7fa",1.3)
parts.append('<path d="M310 56v26m-13-13h26" stroke="#5a91bd" stroke-width="1" stroke-dasharray="3 3"/>')
parts.append('</svg>')
OUT.write_text("\n".join(parts), encoding="utf-8")
