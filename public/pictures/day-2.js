// The ten pictures of day 2. See kit.js for the drawing functions.
import {
  box,
  circle,
  clamp,
  colorAt,
  ellipse,
  GROUND,
  group,
  HAIR,
  INK,
  lerp,
  mixColors,
  opacity,
  person,
  repeat,
  scatter,
  seededRandom,
  SHADE,
  shade,
  shadow,
  shape,
  SKIN,
  smoothStep,
  stroke,
  waterDrop,
} from './kit.js';

const STARS = (() => {
  const r = seededRandom(4);
  return [...Array(46)].map(() => [
    78 + r() * 244,
    34 + r() * 196,
    1.3 + r() * 2,
    0.44 + r() * 0.44,
  ]);
})();

const LAYERS = [
  ['let', 14],
  ['che', 11],
  ['tom', 17],
  ['ham', 13],
  ['pat', 27],
  ['che', 11],
  ['let', 14],
  ['tom', 17],
  ['ham', 13],
  ['pat', 27],
  ['let', 14],
];

const wavyEdge = (x, w, y, h, q, d) => {
  const n = Math.max(1, Math.round(w / q));
  const k = w / n;
  let s = `M${x} ${y}h${w}v${h * 0.4}`;
  for (let a = 0; a < n; a++) s += `q${-k / 2} ${d} ${-k} 0`;
  return s + 'z';
};

const slab = (w, y, h, c, d) => {
  const r = h / 2;
  const x = 200 - w / 2;
  return `<path d="M${x + r} ${y}h${w - h}a${r} ${r} 0 0 1 0 ${h}h${h - w}a${r} ${r} 0 0 1 0 ${-h}z" fill="${c}"/><path d="M${200 + w * 0.2} ${y}h${w * 0.3 - r}a${r} ${r} 0 0 1 0 ${h}h${r - w * 0.3}z" fill="${d}"/>`;
};

const FOOD = {
  let: (w, y, h) =>
    `<path d="${wavyEdge(192 - w / 2, w + 16, y, h, 22, h * 1.3)}" fill="#76cc4f"/><path d="${wavyEdge(200 + w * 0.2, w * 0.3 + 8, y, h, 22, h * 1.3)}" fill="#439c3c"/>`,
  ham: (w, y, h) =>
    `<path d="${wavyEdge(196 - w / 2, w + 8, y, h, 46, h * 1.2)}" fill="#ff9db5"/><path d="${wavyEdge(200 + w * 0.2, w * 0.3 + 4, y, h, 46, h * 1.2)}" fill="#d76e90"/>`,
  tom: (w, y, h) =>
    slab(w - 10, y, h, '#f0503a', '#b8301f') +
    `<path d="M${200 - w * 0.36} ${y + h * 0.5}h${w * 0.3}" stroke="#ffb09f" stroke-width="3" stroke-linecap="round"/>`,
  pat: (w, y, h) =>
    slab(w + 4, y, h, '#8a4b2f', '#5d2c1c') +
    `<path d="M${200 - w * 0.38} ${y + h * 0.36}h${w * 0.12}M${200 - w * 0.18} ${y + h * 0.62}h${w * 0.16}" stroke="#b8734e" stroke-width="3.5" stroke-linecap="round"/>`,
  che: (w, y, h) => {
    const W = w + 10;
    const x = 200 - W / 2;
    return `<path d="M${x} ${y}h${W}v${h * 0.7}h${-W * 0.14}l${-W * 0.09} ${h * 1.5}l${-W * 0.09} ${-h * 1.5}h${-W * 0.3}l${-W * 0.08} ${h * 1.1}l${-W * 0.08} ${-h * 1.1}H${x}z" fill="#ffcf3f"/><path d="M${200 + w * 0.2} ${y}H${x + W}v${h * 0.7}h${-(x + W - 200 - w * 0.2)}z" fill="#e0a11c"/>`;
  },
};

const COIN_PILES = (() => {
  const c = [
    [200, -12, 17],
    [130, -6, 11],
    [270, -6, 12],
    [62, 0, 6],
    [338, 0, 7],
    [165, 8, 8],
    [236, 8, 9],
    [98, 14, 4],
    [302, 14, 5],
  ];
  const n = c.map(() => 0);
  const q = [];
  q.push(6);
  n[6] = 1;
  while (q.length < 79) {
    let b = 0;
    let v = -1;
    c.forEach((p, a) => {
      const f = ((p[2] - n[a]) / p[2]) * (a < 3 ? 1.12 : a < 5 ? 0.8 : 1);
      if (n[a] < p[2] && f > v) {
        v = f;
        b = a;
      }
    });
    n[b]++;
    q.push(b);
  }
  return {
    c,
    q,
  };
})();

export default {
  night: (t) => {
    const u = clamp(t * 1.75);
    const m = smoothStep(0.5, 1, t);
    const w = colorAt(t, [
      [0, '#fff6e6'],
      [0.5, '#8a7fae'],
      [1, '#2b2c5a'],
    ]);
    const rf = colorAt(t, [
      [0, '#e8432e'],
      [0.5, '#7c3560'],
      [1, '#2a1d45'],
    ]);
    return `<defs><clipPath id="nc"><path d="M58 326V166A142 142 0 0 1 342 166V326Z"/></clipPath>
<linearGradient id="ng" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${colorAt(t, [
      [0, '#62b4f0'],
      [0.3, '#5a74cf'],
      [0.55, '#2c3180'],
      [0.8, '#131845'],
      [1, '#080b26'],
    ])}"/>
<stop offset="1" stop-color="${colorAt(t, [
      [0, '#ffe09a'],
      [0.3, '#ff9f6e'],
      [0.55, '#a9518a'],
      [0.8, '#343a7c'],
      [1, '#171d4c'],
    ])}"/></linearGradient></defs>
<path d="M42 336V166A158 158 0 0 1 358 166V336Z" fill="#fff"/>
<path d="M200 8A158 158 0 0 1 358 166V336H342V166A142 142 0 0 0 200 24Z" fill="#d6caec"/>
<g clip-path="url(#nc)"><rect x="50" y="16" width="300" height="316" fill="url(#ng)"/>
<g>${STARS.map((s) => `<circle cx="${s[0].toFixed(1)}" cy="${s[1].toFixed(1)}" r="${s[2].toFixed(1)}" fill="#fff" opacity="${smoothStep(s[3], s[3] + 0.1, t).toFixed(2)}"/>`).join('')}</g>
<circle cx="${262}" cy="${lerp(142, 300, u)}" fill="${mixColors('#ffe98f', '#ff5f3a', u)}" r="32"/>
<path transform="translate(${lerp(112, 130, m)} ${lerp(330, 92, m)})" d="M12-28A30 30 0 1 0 28 14 25 25 0 0 1 12-28Z" fill="#fff3c4"/>
<path fill="${colorAt(t, [
      [0, '#8cc97a'],
      [0.5, '#3e5d78'],
      [1, '#121a3e'],
    ])}" d="M30 256Q120 204 206 240T370 218V340H30Z"/>
<path fill="${colorAt(t, [
      [0, '#5aa856'],
      [0.5, '#2a4a5c'],
      [1, '#0a1030'],
    ])}" d="M30 292Q130 256 226 284T370 270V340H30Z"/>
<g>${[
      [104, 290, 1.1, 0.3],
      [160, 292, 0.9, 0.46],
      [292, 290, 1.2, 0.4],
      [246, 300, 0.8, 0.62],
    ]
      .map(
        ([
          x,
          y,
          s,
          q,
        ]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18-24H18V4H-18z" fill="${w}"/>
<path d="M-24-23 0-42 24-23Z" fill="${rf}"/>
<path d="M-11-17h8v10h-8zM4-17h8v10H4z" fill="${t > q ? '#ffd84f' : '#4a4672'}"/></g>`,
      )
      .join('')}</g></g>
<path d="M200 24V326M58 178H342" stroke="#fff" stroke-width="11"/>
<path d="M24 324H376V338H24Z" fill="#fff"/>
<path d="M24 338H376V350H24Z" fill="#d6caec"/>`;
  },

  meal: (t) => {
    const w = lerp(112, 232, t ** 0.7);
    const k = 1 + t * 10;
    const bh = lerp(15, 26, t);
    const hh = lerp(20, 60, t);
    let y = 330 - bh;
    let o = slab(w, y, bh, '#e9b264', '#c08a3e');
    LAYERS.forEach(([n, h], a) => {
      const q = clamp(k - a);
      if (q < 0.05) return;
      y -= h * q;
      o += FOOD[n](w, y, h * q);
    });
    y -= hh;
    const x = 200 - w / 2;
    o +=
      `<path d="M${x} ${y + hh}C${x} ${y + hh * 0.12} ${x + w * 0.2} ${y} 200 ${y}S${x + w} ${y + hh * 0.12} ${x + w} ${y + hh}Z" fill="#edb866"/>
<path d="M${200 + w * 0.2} ${y + hh}C${200 + w * 0.24} ${y + hh * 0.4} ${200 + w * 0.18} ${y + hh * 0.12} ${200 + w * 0.08} ${y + 1}C${200 + w * 0.36} ${y + hh * 0.06} ${x + w} ${y + hh * 0.3} ${x + w} ${y + hh}Z" fill="#c98f3f"/>` +
      [
        [-0.3, 0.5],
        [-0.18, 0.26],
        [-0.04, 0.42],
        [0.08, 0.2],
        [-0.1, 0.66],
        [0.2, 0.5],
        [0.32, 0.6],
      ]
        .map(
          ([a, b]) =>
            `<ellipse cx="${200 + w * a}" cy="${y + hh * b}" rx="${2 + 3 * t}" ry="${1.4 + 1.8 * t}" fill="#fff3d6"/>`,
        )
        .join('');
    const f = smoothStep(0.5, 0.72, t);
    if (f > 0.02)
      o =
        `<path d="M200 ${y + 6}v${-46 * f}" stroke="${INK}" stroke-width="4"/>
<ellipse cx="200" cy="${y - 44 * f + 4}" rx="${15 * f}" ry="${12 * f}" fill="#8fae3a"/>
<circle cx="${200 + 9 * f}" cy="${y - 44 * f + 4}" r="${5 * f}" fill="#e8432e"/>` + o;
    return `<ellipse cx="206" cy="343" rx="168" ry="12" fill="${INK}" opacity=".25"/>
<ellipse cx="200" cy="332" rx="162" ry="14" fill="#fff"/>
<path d="M38 332a162 14 0 0 0 324 0v6a162 14 0 0 1-324 0z" fill="#cbbfe0"/>
<g>${o}</g>`;
  },

  mansion: (t) => {
    const b = 320;
    const e = smoothStep(0, 1, t);
    const W = '#fff1dc';
    const cw = lerp(96, 122, e);
    const ch = lerp(72, 150, e);
    const ww = lerp(0, 142, smoothStep(0.08, 1, t));
    const wh = lerp(48, 104, smoothStep(0.08, 1, t));
    const tw = smoothStep(0.6, 0.9, t);
    const wins = (x, y, w, h) => {
      const c = Math.floor(w / 27);
      const r = Math.max(1, Math.floor(h / 36));
      let o = '';
      for (let a = 0; a < c; a++)
        for (let d = 0; d < r; d++) {
          const X = x + (w * (a + 0.5)) / c - 6.5;
          const Y = y + (h * (d + 0.5)) / r - 10;
          o += `<path d="M${X} ${Y + 6}a6.5 6.5 0 0 1 13 0v14h-13z" fill="#4fa6e6"/>
<path d="M${X + 6.5} ${Y}v20M${X} ${Y + 10}h13" stroke="#fff" stroke-width="1.8"/>`;
        }
      return o;
    };
    const wing = (x, s) => {
      if (ww < 8) return '';
      const rh = lerp(16, 30, e);
      return (
        `<path d="M${x} ${b - wh}h${ww}v${wh}h${-ww}z" fill="${W}"/>` +
        wins(x + 3, b - wh + 3, ww - 6, wh - 8) +
        `<path d="M${x - 6} ${b - wh + 2}h${ww + 12}l${-Math.min(16, ww * 0.3)} ${-rh}h${-(ww + 12 - 2 * Math.min(16, ww * 0.3))}z" fill="#d9472f"/>` +
        (s ? `<path d="M${x} ${b - wh}h${ww}v${wh}h${-ww}z" fill="${SHADE}" opacity=".16"/>` : '')
      );
    };
    const tower = (x, s) => {
      const h = (wh + 52) * tw;
      return h < 4
        ? ''
        : `<path d="M${x - 19} ${b - h}h38v${h}h-38z" fill="${W}"/>` +
            wins(x - 15, b - h + 4, 30, h - 10) +
            `<path d="M${x - 26} ${b - h + 2}h52L${x} ${b - h - 46 * tw}z" fill="#d9472f"/>
<path d="M${x} ${b - h - 46 * tw}L${x + 26} ${b - h + 2}H${x + 5}z" fill="${SHADE}" opacity=".3"/>` +
            (s ? `<path d="M${x - 19} ${b - h}h38v${h}h-38z" fill="${SHADE}" opacity=".16"/>` : '');
    };
    const y = b - ch;
    const ph = lerp(40, 46, e);
    const x0 = 200 - cw / 2;
    const col = smoothStep(0.53, 0.6, t);
    return `${GROUND}<g>${
      wing(x0 - ww, 0) +
      wing(200 + cw / 2, 1) +
      tower(x0 - ww - 6, 0) +
      tower(200 + cw / 2 + ww + 6, 1) +
      (t < 0.55 ? `<path d="M${200 + cw * 0.2} ${y - ph - 4}h15v34h-15z" fill="#a9523a"/>` : '') +
      `<path d="M${x0} ${y}h${cw}v${ch}h${-cw}z" fill="${W}"/>
<path d="M${200 + cw * 0.22} ${y}h${cw * 0.28}v${ch}h${-cw * 0.28}z" fill="${SHADE}" opacity=".14"/>` +
      wins(x0 + 4, y + 4, cw - 8, ch - (ch > 110 ? 56 : 44)) +
      `<path d="M${x0 - 11} ${y + 3}h${cw + 22}L200 ${y - ph}z" fill="#e8432e"/>
<path d="M200 ${y - ph}L${200 + cw / 2 + 11} ${y + 3}H212z" fill="${SHADE}" opacity=".3"/>
<path d="M187 ${b}v-28a13 13 0 0 1 26 0v28z" fill="#6d3a7c"/>
<circle cx="207" cy="${b - 16}" r="2" fill="#ffd84f"/>` +
      (col > 0.02
        ? [-1, -0.62, 0.62, 1]
            .map(
              (
                s,
              ) => `<path d="M${200 + s * (cw / 2 - 7) - 5} ${b - ch * 0.52 * col}h10v${ch * 0.52 * col}h-10z" fill="#fff"/>
<path d="M${200 + s * (cw / 2 - 7) + 1.5} ${b - ch * 0.52 * col}h3.5v${ch * 0.52 * col}h-3.5z" fill="#cdbfe3"/>`,
            )
            .join('') +
          `<path d="M${x0 - 4} ${b - ch * 0.52 * col - 8}h${cw + 8}v9h${-cw - 8}z" fill="#fff"/>`
        : '') +
      `<path d="M187 ${b}h26l${lerp(10, 26, e)} 34h${-26 - 2 * lerp(10, 26, e)}z" fill="#ead9b4"/>` +
      [...Array(Math.round(t * 7) + 1)]
        .map((_, a) =>
          [-1, 1]
            .map(
              (s) => `<circle cx="${200 + s * (52 + a * 31)}" cy="${b + 6}" r="12" fill="#1f6b3a"/>
<circle cx="${197 + s * (52 + a * 31)}" cy="${b + 2}" r="7" fill="#2f8a4d"/>`,
            )
            .join(''),
        )
        .join('')
    }</g>`;
  },

  late: (t) => {
    const a = 6.28318 * Math.min(t, 0.9999);
    const h = lerp(54, 9, t);
    return `<circle cx="206" cy="143" r="126" fill="${INK}" opacity=".22"/>
<circle cx="200" cy="134" r="126" fill="${INK}"/>
<circle cx="200" cy="134" r="112" fill="#fff"/>
<path d="${t < 0.004 ? 'M0 0' : `M200 134V36A98 98 0 ${t > 0.5 ? 1 : 0} 1 ${200 + 98 * Math.sin(a)} ${134 - 98 * Math.cos(a)}Z`}" fill="#ffb1a6"/>
<g stroke="${INK}" stroke-linecap="round">${[...Array(12)].map((_, i) => `<path d="M200 ${i % 3 ? 34 : 32}V${i % 3 ? 42 : 50}" stroke-width="${i % 3 ? 5 : 8}" transform="rotate(${i * 30} 200 134)"/>`).join('')}</g>
<path transform="rotate(${(8 + t) * 30} 200 134)" d="M200 142V84" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
<path transform="rotate(${t * 360} 200 134)" d="M200 150V48" stroke="#e8432e" stroke-width="8" stroke-linecap="round"/>
<circle cx="200" cy="134" r="10" fill="${INK}"/>
<path d="M30 326H370Q376 326 376 332V342H24V332Q24 326 30 326Z" fill="#8a4b2f"/>
<path d="M24 336H376V344H24Z" fill="#5d2c1c"/>
<path d="M56 344H72V372H56zM328 344H344V372H328z" fill="#5d2c1c"/>
<ellipse cx="96" cy="324" rx="52" ry="7" fill="#fff"/>
<path d="M54 320a42 34 0 0 1 84 0z" fill="#b9c4dd"/>
<path d="M100 286a42 34 0 0 1 38 34h-22q0-22-16-34z" fill="#8d99ba"/>
<circle cx="96" cy="283" r="6" fill="#8d99ba"/>
<path d="M286 326v-8h48v8z" fill="#ffc629"/>
<g>${`<path d="M300 ${319 - h}q10-5 20 0V319H300z" fill="#fff"/>
<path d="M312 ${318 - h}q5-1 8 1V319h-8z" fill="#d6caec"/>${t > 0.12 ? `<path d="M300 ${320 - h}q-5 2-5 ${lerp(4, 14, t)}t5-4z" fill="#fff"/>` : ''}<path d="M310 ${316 - h}v-7" stroke="${INK}" stroke-width="3"/>
<g transform="translate(310 ${308 - h}) scale(.72)"><path class="flame" d="M0-34C15-14 13 2 0 3-13 2-13-14 0-34Z" fill="#ff7a1a"/>
<path class="flame" d="M0-17C7-7 6 1 0 1-6 1-6-7 0-17Z" fill="#fff3a6"/></g>`}</g>`;
  },

  rich: (t) => {
    const n = 1 + Math.round(78 * t ** 1.5);
    const k = COIN_PILES.c.map(() => 0);
    COIN_PILES.q.slice(0, n).forEach((a) => k[a]++);
    const f = smoothStep(0.8, 0.94, t);
    return `<ellipse cx="206" cy="338" rx="186" ry="16" fill="${INK}" opacity=".22"/>
<g>${COIN_PILES.c
      .map((p, a) => [p, k[a]])
      .sort((a, b) => a[0][1] - b[0][1])
      .map(([[x, y], m]) => {
        let o = '';
        for (let a = 0; a < m; a++) {
          const Y = 322 + y - a * 11;
          o += `<path d="M${x - 33} ${Y - 11}v11a33 9 0 0 0 66 0v-11z" fill="${a % 2 ? '#e5a313' : '#f0b323'}"/>
<path d="M${x + 14} ${Y + 7.5}a33 9 0 0 0 19-7.5v-11h-19z" fill="#b87a0c"/>`;
        }
        if (m) {
          const Y = 322 + y - m * 11;
          o += `<ellipse cx="${x}" cy="${Y}" rx="33" ry="9" fill="#ffdc5e"/>
<ellipse cx="${x}" cy="${Y}" rx="22" ry="5.4" fill="none" stroke="#d99a10" stroke-width="2.4"/>`;
        }
        return o;
      })
      .join('')}</g>
<g transform="translate(200 ${322 - 12 - k[0] * 11 - 14 - (1 - f) * 50}) scale(${f})"><path d="M-44-34-26-62H26L44-34 0 18Z" fill="#7fe3ff"/>
<path d="M-44-34H44L0 18Z" fill="#46bdf0"/>
<path d="M-16-34 0-62 16-34 0 18Z" fill="#c9f5ff"/>
<path d="M16-34H44L0 18Z" fill="#2a93d1"/>
<path d="M-26-62-16-34-44-34Z" fill="#a5ecff"/></g>`;
  },

  swan: (t) => {
    const c = mixColors('#ffd23d', '#ffffff', smoothStep(0, 0.7, t));
    const d = mixColors('#e8a51f', '#d5dbee', smoothStep(0, 0.7, t));
    const h = lerp(40, 178, t);
    const X = 132;
    const y = 250 - h;
    const w = lerp(44, 27, t);
    const r = lerp(33, 24, t);
    return (
      shape(
        'M-1200 270H-400Q-350 258-300 270T-200 270-100 270 0 270 100 270 200 270 300 270 400 270 500 270 600 270 700 270 800 270H1600V352H-1200Z',
        '#3d9be0',
      ) +
      shape(
        'M118 236C104 290 160 312 224 310 300 308 336 270 350 206 322 226 306 218 288 216 236 206 128 200 118 236Z',
        c,
      ) +
      shape(
        'M190 236C240 214 306 232 338 224 326 270 276 292 236 286 204 280 186 260 190 236Z',
        d,
      ) +
      stroke(
        `M150 252C${lerp(136, 96, t)} ${250 - h * 0.32} ${lerp(140, 190, t)} ${250 - h * 0.66} ${X} ${y}`,
        c,
        w,
      ) +
      shape(
        `M${X - r + 6} ${y - 8}L${X - r - lerp(30, 26, t)} ${y + 6}Q${X - r - 20} ${y + 16} ${X - r + 8} ${y + 14}Z`,
        '#ff7a1a',
      ) +
      (t > 0.45 ? circle(X - r + 3, y + 1, 7, INK, opacity(smoothStep(0.45, 0.7, t))) : '') +
      circle(X, y, r, c) +
      circle(X - 6, y - 7, 4.6, INK) +
      stroke(
        'M60 300q20-9 40 0t40 0M250 326q20-9 40 0t40 0M120 334q16-7 32 0',
        '#fff',
        5,
        opacity(0.6),
      )
    );
  },

  banana: (t) => {
    const c = colorAt(t, [
      [0, '#8fbf3a'],
      [0.22, '#ffe03d'],
      [0.52, '#f5bd2f'],
      [0.76, '#b0701d'],
      [1, '#452817'],
    ]);
    const curve = (p0, p1, p2, p3, u) =>
      p0 * (1 - u) ** 3 + 3 * p1 * u * (1 - u) ** 2 + 3 * p2 * u * u * (1 - u) + p3 * u ** 3;
    return (
      shadow(230, 120, 326) +
      shape(
        'M88 56 84 22Q102 12 122 24L130 58Z',
        colorAt(t, [
          [0, '#6d8f2a'],
          [0.4, '#8a7a2a'],
          [1, '#2a1a10'],
        ]),
      ) +
      shape(
        'M88 62C80 196 172 330 336 268 354 260 350 238 330 236 228 240 154 172 132 58 126 42 92 44 88 62Z',
        c,
      ) +
      shade(
        'M88 62C80 196 172 330 336 268 344 264 348 256 346 248 210 290 124 190 104 52 94 52 89 56 88 62Z',
        0.2,
      ) +
      circle(340, 252, 9, INK) +
      scatter(8, 30)
        .map((s) => {
          const g = smoothStep(0.18 + s[2] * 0.5, 0.5 + s[2] * 0.5, t);
          const u = 0.06 + s[0] * 0.86;
          const k = 0.18 + s[1] * 0.62;
          return g
            ? ellipse(
                lerp(curve(88, 80, 172, 336, u), curve(132, 154, 228, 330, u), k),
                lerp(curve(62, 196, 330, 268, u), curve(58, 172, 240, 236, u), k),
                (4 + s[3] * 10) * g,
                (3 + s[3] * 6) * g,
                '#3a2114',
                opacity(0.85),
              )
            : '';
        })
        .join('') +
      (t > 0.8
        ? repeat(4, (j) =>
            group(
              ellipse(-7, -7, 8, 5, '#8b82a3', opacity(0.75)) +
                ellipse(8, -7, 8, 5, '#8b82a3', opacity(0.75)) +
                circle(0, 0, 6, INK),
              [250, 290, 190, 330][j],
              [70, 110, 90, 60][j],
            ),
          )
        : '')
    );
  },

  dress: (t) => {
    const w = lerp(58, 122, t);
    const y = lerp(196, 334, t);
    const k = lerp(56, 46, smoothStep(0.2, 0.7, t));
    const c = '#e8432e';
    return (
      stroke('M-1200 24H1600', '#8a4b2f', 9) +
      stroke('M200 74V52Q200 38 214 30', INK, 5) +
      stroke('M136 98 200 72 264 98', INK, 6) +
      shape(
        `M166 84Q200 112 234 84L266 96 308 146 272 168 ${200 + k + 2} 142C${200 + k} ${lerp(160, 196, t)} ${200 + w - 6} ${y - 40} ${200 + w} ${y}Q200 ${y + 16} ${200 - w} ${y}C${200 - w + 6} ${y - 40} ${200 - k} ${lerp(160, 196, t)} ${200 - k - 2} 142L128 168 92 146 134 96Z`,
        c,
      ) +
      shade(
        `M236 84 266 96 308 146 272 168 ${202 + k} 142C${200 + k} ${lerp(160, 196, t)} ${194 + w} ${y - 40} ${200 + w} ${y}Q${200 + w * 0.7} ${y + 9} ${200 + w * 0.42} ${y + 11}Q246 160 222 98Z`,
      ) +
      stroke('M166 84Q200 112 234 84', '#fff', 6) +
      shape('M200 122l8 17 18 2-13 13 3 18-16-9-16 9 3-18-13-13 18-2z', '#ffc629') +
      stroke(`M${200 - w + 2} ${y - 16}Q200 ${y} ${200 + w - 2} ${y - 16}`, '#fff', 6)
    );
  },

  space: (t) => {
    const x = lerp(374, 206, t);
    return (
      stroke('M34 340V110', INK, 7) +
      box(4, 70, 60, 60, '#ffc629', 10) +
      shape('M14 88H54V112H14Z', INK) +
      circle(22, 114, 5, INK) +
      circle(46, 114, 5, INK) +
      box(17, 91, 15, 11, '#cfe8ff') +
      box(36, 91, 15, 11, '#cfe8ff') +
      shadow(124, 46) +
      shadow(x, 46) +
      person(x, 340, 1.42, {
        shirt: '#8e5bd0',
        skin: SKIN[1],
        hairColor: HAIR[1],
        mood: 1,
        look: -1,
        arms: [8, 16],
      }) +
      person(124, 340, 1.42, {
        mood: lerp(0.5, -1, t),
        look: t > 0.12 ? 1 : 0,
        arms: [12, lerp(12, 4, t)],
        turn: -7 * smoothStep(0.55, 1, t),
      }) +
      (t > 0.55 ? waterDrop(74, 132, 0.9) + waterDrop(66, 164, 0.6) : '')
    );
  },

  tabs: (t) => {
    const n = 1 + Math.round(99 * t ** 1.8);
    const w = Math.min(64, 292 / n);
    const h = smoothStep(0.6, 1, t);
    return (
      shadow(200, 190, 336) +
      stroke(
        'M60 40c-12-12 12-20 0-34M340 40c-12-12 12-20 0-34M200 36c-12-12 12-20 0-34',
        '#8b82a3',
        8,
        opacity(h),
      ) +
      box(36, 44, 328, 232, INK, 16) +
      box(50, 58, 300, 204, '#fff', 6) +
      shape('M50 64q0-6 6-6h288q6 0 6 6v26H50z', '#cfc7e2') +
      repeat(n, (j) =>
        box(
          54 + j * w,
          64,
          Math.max(1.4, w - Math.min(2, w * 0.3)),
          28,
          j ? ['#ff9ec7', '#8fd3f4', '#ffd86b', '#9be0b4', '#c9a7f0'][j % 5] : '#fff',
          Math.min(6, w / 4),
        ),
      ) +
      box(62, 98, 276, 20, '#efeaf7', 10) +
      ellipse(168, 172, 10, lerp(14, 17, t), INK) +
      ellipse(232, 172, 10, lerp(14, 17, t), INK) +
      (t > 0.5 ? circle(171, 167, 4, '#fff') + circle(235, 167, 4, '#fff') : '') +
      stroke(`M160 ${214 + 14 * t}Q200 ${lerp(242, 196, t)} 240 ${214 + 14 * t}`, INK, 8) +
      (t > 0.6 ? waterDrop(276, 160, 1.3) : '') +
      shape('M20 276H380L396 316Q398 332 382 332H18Q2 332 4 316Z', '#b9c4dd') +
      shape('M52 286H348L354 306H46Z', '#8d99ba') +
      box(166, 312, 68, 10, '#8d99ba', 4)
    );
  },
};
