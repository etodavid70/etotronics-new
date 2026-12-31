"""Create the isometric technology illustration used in the homepage hero."""
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "public/images/technology-core.svg"
parts = ['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 560" role="img" aria-label="Isometric processor on a glowing circuit board">
<defs>
  <radialGradient id="bg" cx="50%" cy="44%" r="75%"><stop stop-color="#2458d4"/><stop offset=".55" stop-color="#123596"/><stop offset="1" stop-color="#08164d"/></radialGradient>
  <linearGradient id="board" x2=".9" y2="1"><stop stop-color="#285bd4"/><stop offset=".55" stop-color="#173da6"/><stop offset="1" stop-color="#102b78"/></linearGradient>
  <linearGradient id="edge" x2="0" y2="1"><stop stop-color="#568cff"/><stop offset=".3" stop-color="#1a49c2"/><stop offset="1" stop-color="#0c1d5e"/></linearGradient>
  <linearGradient id="metal" x2="1" y2="1"><stop stop-color="#b9dfff"/><stop offset=".23" stop-color="#639dff"/><stop offset=".5" stop-color="#2858cb"/><stop offset=".8" stop-color="#79b7ff"/><stop offset="1" stop-color="#3c68c8"/></linearGradient>
  <linearGradient id="chip" x2="1" y2="1"><stop stop-color="#387dfa"/><stop offset=".45" stop-color="#1749bd"/><stop offset="1" stop-color="#092775"/></linearGradient>
  <linearGradient id="side" x2="0" y2="1"><stop stop-color="#234bb3"/><stop offset="1" stop-color="#091a56"/></linearGradient>
  <radialGradient id="halo"><stop stop-color="#5edcff" stop-opacity=".48"/><stop offset="1" stop-color="#5edcff" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="42" height="24" patternUnits="userSpaceOnUse"><path d="M0 12 21 0 42 12 21 24Z" fill="none" stroke="#9bc5ff" stroke-opacity=".12" stroke-width=".7"/></pattern>
  <filter id="shadow" x="-50%" y="-70%" width="200%" height="240%"><feGaussianBlur stdDeviation="15"/></filter>
  <filter id="glow" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>
</defs>
<path fill="url(#bg)" d="M0 0h640v560H0z"/>
<path fill="url(#grid)" d="M0 0h640v560H0z"/>
<ellipse cx="320" cy="284" rx="310" ry="230" fill="url(#halo)"/>
''']

def point(x, y, z=0):
    return (320 + (x-y)*0.8660254, 304 + (x+y)*0.48-z)

def coords(points):
    return " ".join(f"{x:.2f},{y:.2f}" for x,y in points)

def poly(points, fill, stroke="none", width=1, opacity=1):
    parts.append(f'<polygon points="{coords(points)}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" opacity="{opacity}" stroke-linejoin="round"/>')

def plane(x1,y1,x2,y2,z):
    return [point(x1,y1,z),point(x2,y1,z),point(x2,y2,z),point(x1,y2,z)]

def block(x1,y1,x2,y2,z0,z1,top="url(#metal)",left="url(#side)",right="url(#edge)",stroke="#7daaff"):
    low=plane(x1,y1,x2,y2,z0)
    high=plane(x1,y1,x2,y2,z1)
    poly([high[3],high[2],low[2],low[3]],left,stroke,.7)
    poly([high[1],high[2],low[2],low[1]],right,stroke,.7)
    poly(high,top,stroke,.9)

def line(points, color="#68d8ff", width=1.5, opacity=1):
    parts.append(f'<polyline points="{coords(points)}" fill="none" stroke="{color}" stroke-width="{width}" opacity="{opacity}" stroke-linecap="round" stroke-linejoin="round"/>')

def dot(x,y,z=0,r=2.5):
    a,b=point(x,y,z)
    parts.append(f'<ellipse cx="{a:.2f}" cy="{b:.2f}" rx="{r*1.35:.2f}" ry="{r*.72:.2f}" fill="#8deaff" stroke="#c4f5ff" stroke-width=".6"/>')

# Fine points in the background.
for i in range(36):
    x=(i*137+41)%620+10
    y=(i*83+19)%500+20
    parts.append(f'<circle cx="{x}" cy="{y}" r="{1 if i%3 else 1.6}" fill="#9bcdff" opacity=".42"/>')
parts.append('<ellipse cx="322" cy="432" rx="237" ry="49" fill="#030c36" opacity=".7" filter="url(#shadow)"/>')

# Raised circuit board and layered substrate.
block(-155,-155,155,155,-25,-14,"#17347d","#0b1a50","#102d72","#4776d4")
block(-155,-155,155,155,-14,0,"url(#board)","url(#side)","url(#edge)","#7fa7ff")
poly(plane(-148,-148,148,148,.4),"none","#7db3ff",.8,.7)

# Circuit paths radiate from the processor socket.
for side in range(4):
    for i in range(9):
        v=-54+i*13.5
        end=-133+(i%3)*7
        bend=83+(i%3)*8
        raw=[(v,-70),(v,-bend),(v+(i-4)*3,-bend-12),(v+(i-4)*3,end)]
        def rotate(x,y):
            for _ in range(side):
                x,y=-y,x
            return x,y
        path=[rotate(x,y) for x,y in raw]
        screen=[point(x,y,1.2) for x,y in path]
        line(screen,"#4ec7ff",4,.18)
        line(screen,"#75cbff",1.15,.9)
        dot(*path[-1],1.8,2.1)
        if i%2==0:
            dot(*path[1],1.8,1.3)

# Small surface-mounted components around the chip.
for x,y in [(-139,-119),(-119,-139),(91,-139),(119,-139),(132,-103),(-139,91),(-139,117),(-110,132),(92,132),(119,112),(132,89)]:
    block(x-7,y-4,x+7,y+4,1,5,"#75a6ff","#173b92","#3866c0","#86b1ff")
    line([point(x-4,y,5.2),point(x+4,y,5.2)],"#b6d9ff",.7)

# Socket and contact pins.
poly(plane(-81,-81,81,81,2),"#061b63","none",1,.55)
block(-75,-75,75,75,2,10,"#396be0","#10266c","#1a3c9c","#6496fa")
for side in range(4):
    for i in range(12):
        v=-60+i*11
        a,b,c,d=v,-77,v+5,-64
        corners=[(a,b),(c,b),(c,d),(a,d)]
        for _ in range(side):
            corners=[(-y,x) for x,y in corners]
        poly([point(x,y,12) for x,y in corners],"url(#metal)","#a3ceff",.45)

# Processor with machined metallic rim and illuminated die.
block(-64,-64,64,64,11,30,"url(#metal)","#102b79","#2048a8","#a4cdff")
block(-58,-58,58,58,30,35,"url(#metal)","#1a3991","#3569d2","#b0d9ff")
poly(plane(-51,-51,51,51,35.3),"#5ddcff","#6be3ff",5,.7)
block(-49,-49,49,49,35.5,39,"url(#chip)","#102e85","#1c4aad","#a0d8ff")
poly(plane(-44,-44,44,44,39.3),"none","#6eaaff",1,.85)
# Engraved brand motif, projected onto the top face.
parts.append('<g transform="matrix(.8660254 .48 -.8660254 .48 320 264.7)">')
parts.append('<path d="M-25-19H27L19-9H-25z M-25-4H15L7 6H-25z M-25 11H3L-5 21H-25z" fill="#83dfff" opacity=".8" filter="url(#glow)"/>')
parts.append('<path d="M-25-19H27L19-9H-25z M-25-4H15L7 6H-25z M-25 11H3L-5 21H-25z" fill="#e1f6ff"/>')
parts.append('</g>')
parts.append('</svg>')
OUT.write_text("\n".join(parts), encoding="utf-8")
print(OUT)
