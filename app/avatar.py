"""Pixel-art avatar of the site owner, rendered once as inline SVG (no JavaScript needed)."""
from __future__ import annotations

ROWS = [
    '.....HHHHHH.....', '....HHHHHHHH....', '...HHHHHHHHHH...', '...HHSSSSSSHH...', '...HSSSSSSSSH...', '...SSESSSSESS...',
    '...SSSSSSSSSS...', '....SSSMMSSS....', '.....SSSSSS.....', '....NNNWWNNN....', '...NNNNWTWNNNN..', '..NNNNNWTWNNNNN.',
    '..NNLNNWTWNNLNN.', '..NNLNNNTNNNLNN.', '..NNLNNNNNNNLNN.', '..SSLNNNNNNNLSS.', '..SS.NNNNNNN.SS.', '....PPPPPPPP....',
    '....PPP..PPP....', '....PPP..PPP....', '....PPP..PPP....', '....PPP..PPP....', '...BBBB..BBBB...', '...BBBB..BBBB...',
]
PALETTE = {'H': '#1c1820', 'S': '#f0c8a0', 'E': '#1a1a1a', 'M': '#b0675a', 'N': '#24345c', 'L': '#1a2644', 'W': '#f4f1ea', 'T': '#c9a24a', 'P': '#2a2633', 'B': '#111111'}


def avatar_svg(label: str = 'Pixel-art avatar') -> str:
    rects = []
    for y, row in enumerate(ROWS):
        x = 0
        while x < len(row):
            ch = row[x]
            if ch == '.':
                x += 1
                continue
            run = 1
            while x + run < len(row) and row[x + run] == ch:
                run += 1
            cls = ' class="eye"' if ch == 'E' else ''
            rects.append(f'<rect x="{x}" y="{y}" width="{run}" height="1" fill="{PALETTE[ch]}"{cls}/>')
            x += run
    return (f'<svg class="avatar" viewBox="0 0 16 24" shape-rendering="crispEdges" role="img" aria-label="{label}">'
            + ''.join(rects) + '</svg>')
