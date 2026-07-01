#!/usr/bin/env python3
"""Generate clean, correct, themeable SVG backgammon boards (no app UI)."""
import math, os

# Standard opening position. point -> (count, color)  color: 'w' or 'b'
OPENING = {24:(2,'w'),13:(5,'w'),8:(3,'w'),6:(5,'w'),
           1:(2,'b'),12:(5,'b'),17:(3,'b'),19:(5,'b')}

# A mid-game "drill" position (illustrative, legal): white to decide.
DRILL = {6:(2,'w'),8:(3,'w'),13:(3,'w'),11:(1,'w'),24:(2,'w'),4:(2,'w'),
         1:(2,'b'),12:(4,'b'),17:(2,'b'),19:(4,'b'),20:(1,'b'),5:(1,'b')}

THEMES = {
  # name: dict of colors
  "warm":   dict(bg="#EFE7D6", frame="#D8C7A0", edge="#C4AF83", ptA="#E0883A", ptB="#D2BE94",
                 bar="#E4D8B9", cw="#F4EFE3", cwr="#D9CDB4", cb="#23201C", cbr="#3a352c",
                 num="#9C8A66", line="#00000010"),
  "mono":   dict(bg="#F1ECDE", frame="#F1ECDE", edge="#1E1B18", ptA="#1E1B18", ptB="none",
                 bar="#F1ECDE", cw="#F1ECDE", cwr="#1E1B18", cb="#1E1B18", cbr="#1E1B18",
                 num="#9a917f", line="#1E1B1822", outline=True),
  "dark":   dict(bg="#12223A", frame="#0E1B30", edge="#26466E", ptA="#E0883A", ptB="#22406A",
                 bar="#0E1B30", cw="#F1E7CE", cwr="#c9bd9e", cb="#0B1524", cbr="#24466F",
                 num="#7C93B4", line="#ffffff10", glow=True),
  "pastel": dict(bg="#F5F2E9", frame="#E9E4D3", edge="#CFE3B4", ptA="#8FC07A", ptB="#D8E4C0",
                 bar="#EFEBDD", cw="#FFFFFF", cwr="#D8D2C0", cb="#2E3A2A", cbr="#46543f",
                 num="#8FA07C", line="#00000010"),
  "blush":  dict(bg="#F7EFE6", frame="#F0E3D5", edge="#F3C9A9", ptA="#FF9E6B", ptB="#F2D3BE",
                 bar="#F4E7D9", cw="#FFF7EF", cwr="#E7D2BE", cb="#26324A", cbr="#3c4a66",
                 num="#B79B85", line="#00000010"),
}

W,H = 900.0, 620.0
M = 26.0                      # outer margin
FR = 14.0                     # frame thickness
BAR = 46.0
innerX, innerY = M+FR, M+FR
innerW = W-2*(M+FR)
innerH = H-2*(M+FR)
halfW = (innerW-BAR)/2.0
pointW = halfW/6.0
triH = innerH*0.40
cR = pointW*0.40

def col_x(c):
    # center x of column c (0..11), bar between 5 and 6
    if c < 6:
        base = innerX + c*pointW
    else:
        base = innerX + halfW + BAR + (c-6)*pointW
    return base + pointW/2.0

def point_number(row, c):
    return (13+c) if row=="top" else (12-c)

def esc(s): return s

def board_svg(theme, position=OPENING, highlight=(), dice=None, label_points=True, ring_color="#A8C020"):
    RING=ring_color
    t = THEMES[theme]
    out = [f'<svg viewBox="0 0 {W:.0f} {H:.0f}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Backgammon board">']
    out.append('<defs>')
    out.append('<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity="0.28"/></filter>')
    if t.get("glow"):
        out.append('<filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>')
    out.append('<linearGradient id="cwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0"/></linearGradient>')
    out.append('</defs>')
    # frame
    out.append(f'<rect x="{M}" y="{M}" width="{W-2*M}" height="{H-2*M}" rx="26" fill="{t["frame"]}" stroke="{t["edge"]}" stroke-width="2"/>')
    out.append(f'<rect x="{innerX-2}" y="{innerY-2}" width="{innerW+4}" height="{innerH+4}" rx="10" fill="{t["bg"]}"/>')
    # center bar
    barx = innerX+halfW
    out.append(f'<rect x="{barx}" y="{innerY-2}" width="{BAR}" height="{innerH+4}" rx="6" fill="{t["frame"]}" stroke="{t["edge"]}" stroke-width="1.5"/>')

    outline = t.get("outline", False)
    # points (triangles)
    for row in ("top","bottom"):
        for c in range(12):
            cx = col_x(c)
            # alternate colors, offset per row for classic look
            a = (c % 2 == 0)
            if row=="bottom": a = not a
            col = t["ptA"] if a else t["ptB"]
            if row=="top":
                y0 = innerY
                pts = f'{cx-pointW/2:.1f},{y0:.1f} {cx+pointW/2:.1f},{y0:.1f} {cx:.1f},{y0+triH:.1f}'
            else:
                y0 = innerY+innerH
                pts = f'{cx-pointW/2:.1f},{y0:.1f} {cx+pointW/2:.1f},{y0:.1f} {cx:.1f},{y0-triH:.1f}'
            if outline:
                if a:
                    out.append(f'<polygon points="{pts}" fill="{col}" fill-opacity="0.9"/>')
                else:
                    out.append(f'<polygon points="{pts}" fill="none" stroke="{t["edge"]}" stroke-width="1.3" stroke-opacity="0.5"/>')
            else:
                out.append(f'<polygon points="{pts}" fill="{col}"/>')
            # point number
            if label_points:
                n = point_number(row,c)
                ny = (innerY-9) if row=="top" else (innerY+innerH+13)
                out.append(f'<text x="{cx:.1f}" y="{ny:.1f}" font-family="ui-monospace,Menlo,monospace" font-size="12" fill="{t["num"]}" text-anchor="middle">{n}</text>')

    # checkers
    def checker(cx, cy, color, ring=False):
        base = t["cw"] if color=='w' else t["cb"]
        rim  = t["cwr"] if color=='w' else t["cbr"]
        g = ' filter="url(#sh)"'
        if ring:
            out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{cR+4:.1f}" fill="none" stroke="{RING}" stroke-width="4"/>')
        out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{cR:.1f}" fill="{base}" stroke="{rim}" stroke-width="1.5"{g}/>')
        out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{cR*0.62:.1f}" fill="none" stroke="{rim}" stroke-width="1" opacity="0.5"/>')
        out.append(f'<ellipse cx="{cx:.1f}" cy="{cy-cR*0.28:.1f}" rx="{cR*0.66:.1f}" ry="{cR*0.4:.1f}" fill="url(#cwg)"/>')

    # map point -> (row,c,cx)
    loc = {}
    for c in range(12):
        loc[13+c] = ("top", c, col_x(c))
        loc[12-c] = ("bottom", c, col_x(c))

    for pt,(cnt,color) in position.items():
        row,c,cx = loc[pt]
        shown = min(cnt,5)
        for i in range(shown):
            if row=="top":
                cy = innerY + cR + 3 + i*(2*cR+2)
            else:
                cy = innerY+innerH - cR - 3 - i*(2*cR+2)
            checker(cx, cy, color, ring=(pt in highlight and i==shown-1))
        if cnt>5:
            if row=="top": cy = innerY + cR + 3 + 2*(2*cR+2)
            else: cy = innerY+innerH - cR - 3 - 2*(2*cR+2)
            tc = "#fff" if color=='b' else t["cb"]
            out.append(f'<text x="{cx:.1f}" y="{cy+4:.1f}" font-family="ui-monospace,monospace" font-size="{cR*0.9:.0f}" fill="{tc}" text-anchor="middle" font-weight="700">{cnt}</text>')

    # dice
    if dice:
        dsz = 42; gap=14
        dx = barx + BAR + halfW*0.30
        dy = innerY + innerH*0.5 - dsz/2
        for k,val in enumerate(dice):
            x = dx + k*(dsz+gap)
            out.append(f'<rect x="{x:.1f}" y="{dy:.1f}" width="{dsz}" height="{dsz}" rx="9" fill="{t["cw"]}" stroke="{t["cwr"]}" stroke-width="1.5" filter="url(#sh)"/>')
            # pips
            pip=[(0.3,0.3),(0.7,0.3),(0.3,0.5),(0.5,0.5),(0.7,0.5),(0.3,0.7),(0.7,0.7)]
            layout={1:[3],2:[0,6],3:[0,3,6],4:[0,1,5,6],5:[0,1,3,5,6],6:[0,1,2,4,5,6]}
            for idx in layout[val]:
                px,py=pip[idx]
                out.append(f'<circle cx="{x+px*dsz:.1f}" cy="{dy+py*dsz:.1f}" r="3.4" fill="{t["cb"]}"/>')
    out.append('</svg>')
    return "\n".join(out)

POSN = {"opening":OPENING, "drill":DRILL}
os.makedirs("boards", exist_ok=True)
for th in THEMES:
    for pn,pos in POSN.items():
        svg = board_svg(th, pos, dice=(4,2) if pn=="drill" else None)
        open(f"boards/board-{th}-{pn}.svg","w").write(svg)
        # highlighted-move variant (drill only): ring the 11 and 8 points
        if pn=="drill":
            svgh = board_svg(th, pos, highlight=(11,8), dice=(4,2))
            open(f"boards/board-{th}-{pn}-hl.svg","w").write(svgh)
            svge = board_svg(th, pos, highlight=(4,), dice=(4,2), ring_color="#D8441C")
            open(f"boards/board-{th}-{pn}-err.svg","w").write(svge)
print("generated:", sorted(os.listdir("boards")))
