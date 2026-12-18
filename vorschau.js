// Eigenständige Skizzen für die Modellauswahl. Alle Formen und Farben sind
// illustrativ. Die Vorschau liefert keine Geometrie für die Passformrechnung.
(() => {
  'use strict';

  const styles = {
    pc363:  { shape: 'long',  face: 'mesh',   rim: '#bbc2cd', mic: 'flip', cable: true },
    delta:  { shape: 'delta', face: 'inlay',  rim: '#ed78b0', arm: 'fork' },
    bsv3p:  { shape: 'pilot', face: 'dial',   rim: '#9daebd', arm: 'wire', body: 'ice', band: 'ice' },
    alpha2: { shape: 'pilot', face: 'disc',   rim: '#ba5a56', arm: 'fork', thick: true },
    hs80v2: { shape: 'kite',  face: 'inlay',  rim: '#b2c2d5', body: 'steel', band: 'steel', strap: true, mic: 'flip' },
    h9ii:   { shape: 'oval',  face: 'smooth', rim: '#fd8735', body: 'orange', strap: true },
    h5:     { shape: 'oval',  face: 'smooth', rim: '#728dba', body: 'ice', band: 'ice', mic: 'flip' },
    gprox3: { shape: 'pilot', face: 'dial',   rim: '#a9bac5', arm: 'fork', thick: true },
    g535:   { shape: 'box',   face: 'slot',   rim: '#448ce7', strap: true, mic: 'flip' },
    g435:   { shape: 'box',   face: 'slot',   rim: '#d3ef44', mic: 'builtIn' },
    g522:   { shape: 'box',   face: 'halo',   rim: '#56dee1', strap: true },
    a20x:   { shape: 'kite',  face: 'rails',  rim: '#ff7857', strap: true },
    elite:  { shape: 'round', face: 'disc',   rim: '#e5c290', body: 'sage', band: 'sage', arm: 'side', strap: true, mic: 'slim' },
    mmx130: { shape: 'oval',  face: 'vents',  rim: '#e09c69', arm: 'fork' },
    mmx230: { shape: 'oval',  face: 'smooth', rim: '#ed9b67', arm: 'fork', body: 'ice', mic: 'flip' },
    atlas:  { shape: 'round', face: 'spokes', rim: '#8fa6b6', strap: true, mic: 'flip' },
    gprox:  { shape: 'pilot', face: 'disc',   rim: '#b8c5cb', arm: 'fork' },
    nova7:  { shape: 'round', face: 'disc',   rim: '#758597', arm: 'side', strap: true, mic: 'slim' },
    hd598:  { shape: 'long',  face: 'mesh',   rim: '#895236', body: 'cream', band: 'cream', arm: 'side', mic: 'none', cable: true }
  };
  const fallback = { shape: 'oval', face: 'smooth', rim: '#8fa6b6', mic: 'none' };

  const colors = {
    ink:    ['#697787','#313e4e','#182231'],
    ice:    ['#ffffff','#e3ebf2','#a5b6c8'],
    orange: ['#ffb45c','#ff7928','#d74e0e'],
    steel:  ['#c7cfd5','#788797','#3d495b'],
    sage:   ['#a4b9ad','#607c73','#334c49'],
    cream:  ['#fff8df','#eddbba','#bd9774'],
    pad:    ['#515d69','#242d3b','#101620'],
    brown:  ['#8c6750','#533a31','#261d1d'],
    metal:  ['#e1e9ee','#93a8ba','#536276']
  };
  const outlines = {
    long:  'M0 -39 C34 -39 31 39 0 39 C-32 39 -33 -39 0 -39Z',
    oval:  'M0 -36 C36 -36 38 36 0 36 C-37 36 -37 -36 0 -36Z',
    pilot: 'M0 -36 Q23 -36 26 -13 Q31 17 18 30 Q12 36 0 36 Q-24 36 -26 11 Q-31 -36 0 -36Z',
    delta: 'M-19 -31 Q-15 -39 -1 -34 Q30 -18 28 8 Q27 30 9 34 L-15 33 Q-28 32 -28 16 L-27 -12 Q-26 -24 -19 -31Z',
    box:   'M-9 -34 H10 Q25 -34 26 -18 V16 Q26 34 9 34 H-9 Q-26 34 -26 16 V-17 Q-26 -34 -9 -34Z',
    kite:  'M-11 -33 H8 Q21 -33 25 -17 L28 8 Q29 18 20 24 L5 34 Q-4 38 -14 31 L-23 23 Q-28 19 -28 9 L-26 -18 Q-24 -33 -11 -33Z',
    round: 'M0 -33 A29 33 0 1 1 0 33 A29 33 0 1 1 0 -33Z'
  };

  function gradient(id, [light, mid, dark]) {
    return `<linearGradient id="${id}" x1="20%" y1="0%" x2="72%" y2="100%"><stop stop-color="${light}"/><stop offset=".43" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient>`;
  }
  function draw(model) {
    const { shape, face, rim, mic, arm, body = 'ink', band = 'ink', strap, thick } = model;
    const skin = outlines[shape];
    const pad = band === 'cream' ? 'brown' : 'pad';
    const ink = '#131e2c';
    const trim = body === 'ice' ? '#617181' : ink;
    const line = (d, stroke, w) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}"/>`;
    const oval = (x, y, rx, ry, fill, stroke = 'none', w = 1) =>
      `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
    const cap = (fill, stroke, scale = 1, x = 0, y = 0, w = 1.5) =>
      `<path d="${skin}" transform="translate(${x} ${y}) scale(${scale})" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;

    // The rear pad exposes its opening. The near cup shows its outer shell.
    const arch = 'M20 78 C17 34 42 13 77 13 C116 13 139 40 130 78';
    const outer = strap ? 8 : thick ? 18 : 15;
    const inner = strap ? 'M24 64 Q79 13 129 62' : 'M33 51 C48 16 108 12 121 54';
    const headband =
      line(inner, ink, strap ? 9 : 15) + line(inner, 'url(#pad)', strap ? 6.5 : 12) +
      line(arch, '#a3b2c3ad', outer + 5.5) + line(arch, ink, outer + 2.5) +
      line(arch, 'url(#band)', outer) +
      line('M21 57 C25 25 48 9 78 9 C102 9 118 18 128 36', '#ffffff60', 1.6) +
      (strap ? line(inner, rim, 1.6) : '');
    const rear = `<g transform="translate(36 98) rotate(-14)">
      ${cap('none', '#9cabbbaa', .91, -7, 0, 4.5)}
      ${cap('url(#body)', trim, .91, -7, 0)}
      ${cap('url(#pad)', ink, .92, 3, 0)}
      ${cap('url(#pad)', '#65717f', .9, 8, 0)}
      ${cap('#0c1421','#111824',.57,9,0)}
      ${cap('#242e39','none',.49,11,-1)}
    </g>`;

    function detail() {
      switch (face) {
        case 'mesh':
          return cap('#1b2633', rim, .79, 0, 0, 3.2) + cap('url(#holes)', 'none', .73);
        case 'vents':
          return cap(ink, '#718394', .79) + cap('url(#grille)', 'none', .72);
        case 'spokes':
          return oval(0,0,24,27,ink,rim,1) +
            Array.from({length: 16}, (_, i) =>
              `<path transform="rotate(${i * 22.5})" d="M0 -22 L3 -11" stroke="${rim}" stroke-width="1.7"/>`).join('') +
            oval(0,0,13,15,'url(#body)', rim,2);
        case 'dial':
          return body === 'ice'
            ? oval(0,9,11,12,'url(#body)',rim,2)
            : oval(0,0,20,23,'url(#metal)',ink,3) + oval(0,0,16,19,'none','#ffffff80',1.2);
        case 'disc':
          return oval(0,0,21,24,ink,trim,2) + oval(0,0,19,22,'url(#body)',rim,2.1);
        case 'inlay':
          return cap('url(#body)',rim,.78,0,0,3.8) + cap('none',trim,.68);
        case 'slot':
          return line('M-3 -14 L-3 15',ink,11) + line('M-3 -13 L-3 4',rim,5);
        case 'rails':
          return line('M-16 -20 L-18 10 L-9 22 M16 -20 L18 10 L9 22',rim,3.2);
        case 'halo':
          return cap('none',rim,.78,0,0,5) + cap('url(#body)',ink,.63);
        default:
          return line('M-17 -10 Q-14 -24 0 -25','#ffffff50',2.4) +
            oval(9,20,2.5,2.5,trim) + oval(9,20,1.3,1.3,rim);
      }
    }

    function yoke() {
      const joint = arm === 'side' ? 'M0 -47 L0 -35 Q22 -31 26 -7' :
        arm === 'fork' ? 'M0 -47 L0 -41 M-27 -5 C-26 -52 26 -52 27 -5' :
        arm === 'wire' ? 'M-7 -50 L-20 -34 L-27 -11 M7 -50 L20 -34 L27 -11' :
        'M0 -47 L0 -34';
      const rail = arm === 'wire';
      const color = arm === 'side' ? rim : rail ? 'url(#metal)' : colors[band][1];
      const width = rail ? 2.5 : arm ? 5 : 9;
      return line(joint,ink,width + 2) + line(joint,color,width) +
        (arm ? oval(26,-7,4.4,4.4,rim,ink,1.5) : '') +
        (arm === 'fork' || rail ? oval(-26,-7,4.4,4.4,rim,ink,1.5) : '');
    }
    const front = `<g transform="translate(120 110) rotate(13)">
      ${cap('url(#pad)',ink,1.04,-18,1)}
      ${cap('url(#pad)','#6f829560',1.05,-11,0)}
      ${cap('url(#body)',trim,1,-5,0)}
      ${cap('none','#9cabbbaa',.97,0,0,4.5)}
      ${cap('url(#body)',trim,.97)}
      ${cap('none','#ffffff35',.90)}
      ${detail()}${yoke()}
    </g>`;
    function boom() {
      if (mic === 'none' || mic === 'builtIn') return '';
      const flip = mic === 'flip', slim = mic === 'slim';
      const d = flip ? 'M100 121 Q70 143 28 135' : 'M98 122 C80 143 62 148 28 143';
      const capY = flip ? 135 : 143;
      return line(d, '#b8c4cc88', (flip ? 8 : slim ? 4 : 5) + 2) +
        line(d, ink, flip ? 8 : slim ? 4 : 5) +
        line(d, flip ? 'url(#band)' : '#68788e', flip ? 5 : 1.5) +
        (flip ? oval(100,121,6.6,6.6,'url(#band)', ink, 2) : '') +
        oval(28,capY,slim ? 6 : 10,slim ? 4.5 : flip ? 5 : 7,'url(#pad)',ink,1.5) +
        line(`M23 ${capY - 1} L26 ${capY - 2}`,rim,1.8);
    }
    const wire = model.cable ? line('M100 130 C98 147 84 146 86 158',ink,3.5) : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="164" height="164" viewBox="0 0 164 164" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        ${gradient('band',colors[band])}${gradient('body',colors[body])}
        ${gradient('pad',colors[pad])}${gradient('metal',colors.metal)}
        <pattern id="holes" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.3" fill="#9ba9b7"/></pattern>
        <pattern id="grille" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 2H5" stroke="${rim}" stroke-width="2.1"/></pattern>
      </defs>
      ${oval(86,149,53,6,'#0b1c3218')}
      ${headband}${rear}${wire}${front}${boom()}
    </svg>`;
  }

  // Only the fixed recipes above are interpolated, never arbitrary input.
  const cache = new Map();
  window.ohrVorschau = id => {
    const model = typeof id === 'string' && Object.hasOwn(styles, id) ? styles[id] : fallback;
    if (!cache.has(model)) cache.set(model, 'data:image/svg+xml;base64,' + btoa(draw(model)));
    return cache.get(model);
  };
})();
