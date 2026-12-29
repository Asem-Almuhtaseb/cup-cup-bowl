// The ten pictures of day 3. See kit.js for the drawing functions.
import {
  box,
  circle,
  cloud,
  COLORS,
  cottage,
  ellipse,
  firTree,
  GROUND,
  group,
  HAIR,
  head,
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
  sun,
  TREES,
  waterDrop,
  words,
} from './kit.js';

const SHORE = [...Array(72)].map((_, k) => {
  const a = (k / 72) * 6.28318;
  return [Math.cos(a), Math.sin(a), 1 + 0.07 * Math.sin(3 * a + 1) + 0.045 * Math.sin(5 * a + 2)];
});

const TOWN = (() => {
  const r = seededRandom(21);
  const b = [];
  const h = [];
  for (let k = 0; k < 30; k++) {
    const d = k / 29;
    const s = k % 2 ? 1 : -1;
    b.push({
      x: 200 + s * (6 + d * 236) + (r() - 0.5) * 16,
      w: 27 + r() * 20,
      h: (1 - d * 0.7) * (165 + r() * 120),
      q: 0.2 + d * 0.36 + r() * 0.12,
      c: ['#8f8bd6', '#a9a4ea', '#6f6bb8', '#7f9bd8'][Math.floor(r() * 4)],
      f: r(),
    });
  }
  b.sort((p, q) => q.h - p.h);
  for (let k = 0; k < 30; k++)
    h.push({
      x: (k % 2 ? 1 : -1) * (k < 1 ? 34 : 46 + k * 21 + r() * 14),
      y: r(),
      c: ['#e8432e', '#d9472f', '#c2703a', '#b84a6a'][Math.floor(r() * 4)],
      k: k % 5 === 3,
    });
  h[1].x = 62;
  return {
    b,
    h,
  };
})();

export default {
  lake: (t) => {
    const e = smoothStep(0, 1, t);
    const rx = lerp(58, 470, e);
    const ry = lerp(17, 70, e);
    const cy = lerp(282, 268, e);
    const bl = (g) =>
      'M' +
      SHORE.map(
        (b) =>
          `${(200 + b[0] * (rx + g) * b[2]).toFixed(1)} ${(cy + b[1] * (ry + g * 0.45) * b[2]).toFixed(1)}`,
      ).join('L') +
      'Z';
    const z = 2.9 * 0.066 ** t;
    const d = 1.32 * 0.1 ** t;
    const bs = 4.4 * 0.09 ** t;
    const duck = (
      x,
      y,
      s,
      f = 1,
    ) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><ellipse cy="3" rx="27" ry="5" fill="#a5e0ff"/>
<path d="M-22-6C-26-14-31-17-33-21-20-23-10-20 2-18 1-30 8-39 17-39 27-39 32-31 30-22 28-10 22 3 2 3-12 3-20 0-22-6Z" fill="#ffd21f"/>
<path d="M-15-10C-8-1 5-1 9-12Z" fill="#dfa60c"/>
<path d="M30-29 42-25 30-20Z" fill="#ff7a1a"/>
<circle cx="21" cy="-29" r="3" fill="${INK}"/></g>`;
    const boat = (
      x,
      y,
      s,
      c,
    ) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-28-4H28L19 9H-19z" fill="${c}"/>
<path d="M0-60V-4" stroke="${INK}" stroke-width="3.4"/>
<path d="M3-58 28-10H3Z" fill="#fff"/>
<path d="M-3-50-21-10H-3Z" fill="#ffe27a"/></g>`;
    const q = smoothStep(0.38, 0.5, t);
    return `<path d="M-1200 190H-400Q0 178 200 188T800 184H1600V354H-1200z" fill="#69b44e"/>
<path d="M-1200 352H1600V366H-1200z" fill="#6b4630"/>
<g>${
      TREES.map((p) => [
        200 + p.x * z * 0.95,
        lerp(190, Math.max(194, cy - ry - 9), p.y),
        z * p.s * 0.62,
      ])
        .filter((p) => p[0] > -230 && p[0] < 630)
        .map((p) => firTree(...p))
        .join('') + (t < 0.7 ? cottage(200 - 300 * z * 0.95, 214, z * 0.75) : '')
    }</g>
<path d="${bl(11)}" fill="#d2ab6d"/>
<path d="${bl(0)}" fill="#2f9fe6"/>
<g fill="none" stroke="#a5e0ff" stroke-width="4" stroke-linecap="round">${[
      [-0.5, -0.2, 0.16],
      [0.34, 0.3, 0.2],
      [-0.22, 0.52, 0.14],
      [0.1, -0.5, 0.12],
    ]
      .map(([a, b, l]) => `<path d="M${200 + a * rx} ${cy + b * ry}h${l * Math.min(rx, 260)}"/>`)
      .join('')}</g>
<g>${(q > 0.02 ? boat(200 + rx * 0.26, cy - ry * 0.3, bs * q, '#e8432e') : '') + (t > 0.66 ? boat(200 - rx * 0.3, cy - ry * 0.42, bs * 0.9 * smoothStep(0.66, 0.74, t), '#74389a') : '') + duck(200 - rx * 0.04, cy + ry * 0.06, d) + (t > 0.2 ? duck(200 - rx * 0.24, cy + ry * 0.4, d * 0.92 * smoothStep(0.2, 0.3, t), -1) : '') + (t > 0.3 ? duck(200 + rx * 0.12, cy + ry * 0.55, d * 0.96 * smoothStep(0.3, 0.4, t)) : '')}</g>`;
  },

  city: (t) => {
    const z = lerp(1.3, 0.36, smoothStep(0, 0.85, t));
    const n = 2 + Math.floor(t * 28);
    return `<defs><pattern id="cw" width="10" height="13" patternUnits="userSpaceOnUse"><path d="M3 3h4v6H3z" fill="#ffe27a"/></pattern></defs>
<g>${TOWN.b
      .map((b) => {
        const g = smoothStep(b.q, b.q + 0.42, t);
        if (g < 0.01) return '';
        const h = b.h * g;
        const x = b.x - b.w / 2;
        const y = 322 - h;
        return (
          `<path d="M${x} ${y}h${b.w}v${h}h${-b.w}z" fill="${b.c}"/>
<path d="M${x + 4} ${y + 5}h${b.w - 8}v${h - 5}h${8 - b.w}z" fill="url(#cw)"/>
<path d="M${x + b.w * 0.68} ${y}h${b.w * 0.32}v${h}h${-b.w * 0.32}z" fill="${SHADE}" opacity=".3"/>` +
          (b.f > 0.68 && h > 120
            ? `<path d="M${b.x} ${y}v-24" stroke="${b.c}" stroke-width="4"/>`
            : '')
        );
      })
      .join('')}</g>${GROUND}<g>${TOWN.h
      .slice(0, n)
      .map((h) => ({
        x: 200 + h.x * z,
        y: 322 + h.y * 20,
        h,
      }))
      .sort((a, b) => a.y - b.y)
      .map(({ x, y, h }) => (h.k ? firTree(x, y, z * 0.9) : cottage(x, y, z, h.c)))
      .join('')}</g>`;
  },

  hot: (t) => {
    const m = smoothStep(0.12, 1, t);
    const r = lerp(22, 46, t);
    const S = [
      [168, 164, 40, '#ff9ec7', '#dc6d9c'],
      [232, 164, 40, '#fff1c9', '#e2c98a'],
      [200, 112, 42, '#8fe0c0', '#55b391'],
    ];
    const D = [
      [152, 72, 0],
      [170, 128, 0],
      [190, 52, 0],
      [210, 96, 1],
      [229, 136, 1],
      [247, 64, 1],
    ];
    return `<g>${`<g transform="translate(326 62)"><g stroke="#ffb01f" stroke-width="${lerp(6, 11, t)}" stroke-linecap="round">${[...Array(12)].map((_, k) => `<path d="M0 ${-r - 10}V${-r - 10 - lerp(4, 26, t)}" transform="rotate(${k * 30})"/>`).join('')}</g>
<circle r="${r}" fill="#ffcf33"/>
<path d="M${r * 0.5} ${-r * 0.866}A${r} ${r} 0 0 1 ${-r * 0.5} ${r * 0.866} ${r * 1.25} ${r * 1.25} 0 0 0 ${r * 0.5} ${-r * 0.866}Z" fill="#f59a1b"/></g>`}</g>
<ellipse rx="${lerp(0, 96, smoothStep(0.35, 1, t))}" cx="206" cy="340" ry="9" fill="#ff9ec7"/>
<path d="M144 190H256L208 332Q200 342 192 332Z" fill="#e3a257"/>
<g stroke="#b9772f" stroke-width="4"><path d="M158 190 214 316M184 190 222 290M212 190 236 246M242 190 186 316M216 190 178 290M188 190 164 246"/></g>
<path d="M228 190H256L208 332Q204 337 200 338Z" fill="#7a3b12" opacity=".28"/>
<g>${
      D.map(
        ([x, l, s]) =>
          `<path d="M${x - 8} 176V${lerp(190, 190 + l, m)}a8 8 0 0 0 16 0V176z" fill="${S[s][3]}"/>`,
      ).join('') +
      S.map(([x, y, q, c, d], k) => {
        const Y = y + m * (k === 2 ? 50 : 16);
        const a = q * (1 + m * 0.16);
        const b = q * (1 - m * (k === 2 ? 0.52 : 0.42));
        return `<ellipse cx="${x}" cy="${Y}" rx="${a}" ry="${b}" fill="${c}"/>
<path d="M${x + a * 0.5} ${Y - b * 0.866}A${a} ${b} 0 0 1 ${x - a * 0.5} ${Y + b * 0.866} ${a * 1.25} ${b * 1.25} 0 0 0 ${x + a * 0.5} ${Y - b * 0.866}Z" fill="${d}"/>
<ellipse cx="${x - a * 0.4}" cy="${Y - b * 0.42}" rx="${a * 0.2}" ry="${b * 0.13}" fill="#fff" opacity=".85" transform="rotate(-24 ${x - a * 0.4} ${Y - b * 0.42})"/>`;
      }).join('') +
      `<circle cx="${200 + m * 6}" cy="${lerp(64, 136, m)}" r="${11}" fill="#e8432e"/>
<path d="M${200 + m * 6} ${lerp(55, 127, m)}q3-14 14-16" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    }</g>
<path d="M50 96a18 18 0 0 1 36 0V268a30 30 0 1 1-36 0z" fill="#fff" stroke="${INK}" stroke-width="6"/>
<circle cx="68" cy="294" r="19" fill="#e8432e"/>
<path d="M68 294V${lerp(262, 96, t)}" stroke="#e8432e" stroke-width="14" stroke-linecap="round"/>
<path d="M94 120h12M94 150h9M94 180h12M94 210h9M94 240h12" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
  },

  hair: (t) => {
    const L = lerp(t > 0.07 ? 128 : 112, 372, t);
    const w = lerp(66, 102, smoothStep(0, 0.8, t));
    const lock = (s) => {
      const X = (v) => 200 + s * v;
      const E = L;
      const d = lerp(0, 22, t);
      return (
        `<path d="M${X(-30)} 66C${X(-70)} 74 ${X(-78)} 110 ${X(-74)} 140C${X(-72 - d)} ${lerp(142, 220, t)} ${X(-78 - d)} ${lerp(144, 280, t)} ${X(-72 - d)} ${E}Q${X(-58 - d * 0.7)} ${E + 12} ${X(-46 - d * 0.4)} ${E - 6}C${X(-42 - d * 0.2)} ${lerp(140, 280, t)} ${X(-52)} ${lerp(136, 190, t)} ${X(-54)} 136C${X(-50)} 116 ${X(-42)} 104 ${X(-20)} 96Z" fill="${s > 0 ? '#33203c' : '#24152b'}"/>` +
        (t > 0.12
          ? `<path d="M${X(-66)} 150C${X(-64 - d * 0.8)} ${lerp(160, 230, t)} ${X(-66 - d)} ${lerp(160, 280, t)} ${X(-62 - d)} ${E - 14}" stroke="#5d4068" stroke-width="4" fill="none" stroke-linecap="round"/>`
          : '')
      );
    };
    return `<path d="M200 50C136 48 122 100 ${lerp(134, 126, t)} ${Math.min(L, 150)}C${lerp(134, 118, t)} ${lerp(130, 230, t)} ${200 - w} ${lerp(140, 300, t)} ${200 - w + 8} ${L}Q200 ${L + 18} ${200 + w - 8} ${L}C${200 + w} ${lerp(140, 300, t)} ${lerp(266, 282, t)} ${lerp(130, 230, t)} ${lerp(266, 274, t)} ${Math.min(L, 150)}C278 100 264 48 200 50Z" fill="#24152b"/>
<path d="M178 190H222V262Q200 284 178 262Z" fill="#c07a4d"/>
<path d="M80 366C80 300 116 272 174 258Q200 288 226 258C284 272 320 300 320 366Z" fill="#ffc629"/>
<path d="M226 258C284 272 320 300 320 366H262C262 320 250 284 214 272Q222 266 226 258Z" fill="#d99a10"/>
<circle cx="140" cy="150" r="12" fill="#c98556"/>
<circle cx="260" cy="150" r="12" fill="#c07a4d"/>
<path d="M144 132C144 84 168 70 200 70S256 84 256 132C256 184 234 216 200 216S144 184 144 132Z" fill="#dd9a69"/>
<path d="M226 78C246 88 256 104 256 132 256 184 234 216 200 216 232 196 240 150 226 78Z" fill="#c98556"/>
<circle cx="177" cy="146" r="6" fill="${INK}"/>
<circle cx="223" cy="146" r="6" fill="${INK}"/>
<path d="M166 130q11-7 21-1M213 129q11-6 21 1" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
<path d="M182 180q18 16 36 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M199 150q-6 12 3 13" stroke="#b56f45" stroke-width="4" fill="none" stroke-linecap="round"/>
<g fill="#f2836f" opacity=".6"><circle cx="164" cy="170" r="9"/>
<circle cx="236" cy="170" r="9"/></g>
<g>${
      (t > 0.07 ? lock(1) + lock(-1) : '') +
      `<path d="M140 128C132 60 164 44 200 44S268 60 260 128C254 108 244 98 226 100 204 112 176 112 160 102 150 106 144 116 140 128Z" fill="#24152b"/>
<path d="M160 74q18-16 42-16" stroke="#5d4068" stroke-width="5" fill="none" stroke-linecap="round"/>`
    }</g>`;
  },

  dog: (t) => {
    const S = lerp(0.4, 1.24, t);
    const l = lerp(24, 72, t);
    const h = lerp(50, 62, t);
    const q = lerp(39, 31, t);
    const A = '#eda24f';
    const B = '#b86d2a';
    const C = '#ffe3bd';
    const by = -l - h / 2;
    const hx = lerp(58, 70, t);
    const hy = by - lerp(30, 46, t);
    const leg = (x, c) =>
      `<path d="M${x - 9} ${by + 6}h18V-6a7 7 0 0 1 7 7H${x - 9}z" fill="${c}"/>`;
    return `${GROUND}<g transform="translate(62 326)"><ellipse cx="4" cy="1" rx="34" ry="7" fill="${INK}" opacity=".25"/>
<path d="M-24-12H24V0H-24z" fill="#a92a20"/>
<path d="M-18-84H18V-10H-18z" fill="#e8432e"/>
<path d="M6-84H18V-10H6z" fill="#a92a20"/>
<path d="M-22-84H22V-94H-22z" fill="#e8432e"/>
<path d="M-16-94a16 17 0 0 1 32 0z" fill="#e8432e"/>
<path d="M4-110a16 17 0 0 1 12 16H6z" fill="#a92a20"/>
<path d="M-4-120H4V-109H-4z" fill="#a92a20"/>
<path d="M-28-66H-17V-46H-28z" fill="#a92a20"/>
<circle cx="0" cy="-56" r="9" fill="#ffc629"/></g>
<g>${`<g transform="translate(${lerp(222, 244, t)} 330) scale(${S})"><ellipse cx="6" cy="1" rx="92" ry="9" fill="${INK}" opacity=".25"/>${leg(-34, B)}${leg(48, B)}<g transform="translate(-60 ${by - 8})"><path class="wag" d="M4 8C-18 4-32-14-28-40" stroke="${A}" stroke-width="15" fill="none" stroke-linecap="round" style="transform-origin:4px 8px"/></g>${leg(-50, A)}${leg(32, A)}
 <path d="M${hx - 26} ${hy}L${hx + 20} ${hy + 8}L${52} ${by + h * 0.3}L${14} ${by - h * 0.32}Z" fill="${A}"/>
<rect x="-70" y="${by - h / 2}" width="138" height="${h}" rx="${h / 2}" fill="${A}"/>
<path d="M-52 ${by + h * 0.18}Q0 ${by + h * 0.62} 50 ${by + h * 0.2}Q40 ${by + h / 2} 30 ${by + h / 2}H-38Q-48 ${by + h / 2}-52 ${by + h * 0.18}Z" fill="${C}"/>
<path d="M-44 ${by - h / 2}h46q-4 ${h * 0.42} -30 ${h * 0.4}t-16 ${-h * 0.4}z" fill="${B}"/>
<path d="M${hx - 22} ${hy + q * 0.72}Q${hx + 4} ${hy + q * 1.24} ${hx + 24} ${hy + q * 0.66}" stroke="#e8432e" stroke-width="9" fill="none" stroke-linecap="round"/>
<circle cx="${hx + 6}" cy="${hy + q * 1.14}" r="7" fill="#ffc629"/>
<circle cx="${hx}" cy="${hy}" r="${q}" fill="${A}"/>
<ellipse cx="${hx + q * 0.82}" cy="${hy + q * 0.26}" rx="${q * 0.66}" ry="${q * 0.44}" fill="${C}"/>
<ellipse cx="${hx + q * 1.32}" cy="${hy + q * 0.06}" rx="${q * 0.2}" ry="${q * 0.16}" fill="${INK}"/>
<path d="M${hx + q * 0.62} ${hy + q * 0.5}q${q * 0.3} ${q * 0.16} ${q * 0.6}-${q * 0.06}" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
<circle cx="${hx + q * 0.36}" cy="${hy - q * 0.2}" r="${q * 0.13}" fill="${INK}"/>
<circle cx="${hx + q * 0.4}" cy="${hy - q * 0.25}" r="${q * 0.045}" fill="#fff"/>
<path d="M${hx - q * 0.2} ${hy - q * 0.86}C${hx - q * 1.05} ${hy - q * 1.1} ${hx - q * 1.3} ${hy + q * 0.3} ${hx - q * 0.72} ${hy + q * 0.62}C${hx - q * 0.2} ${hy + q * 0.5} ${hx - q * 0.1} ${hy - q * 0.3} ${hx - q * 0.2} ${hy - q * 0.86}Z" fill="${B}"/></g>`}</g>`;
  },

  tennis: (t) => {
    const c = (l, k = 1) =>
      `oklch(${lerp(0.8, 0.92, t) * l} ${lerp(0.2, 0.19, t) * k} ${lerp(142, 103, t)})`;
    return (
      shadow(206, 110, 336) +
      circle(
        200,
        180,
        140,
        c(1),
        `stroke="${c(0.96)}" stroke-width="9" stroke-dasharray="2 8" stroke-linecap="round"`,
      ) +
      shade(
        'M262 55C330 88 356 160 332 226 300 306 214 336 142 308 240 306 310 238 304 160 302 118 288 82 262 55Z',
        0.17,
      ) +
      stroke('M78 112C152 148 152 218 82 254', '#fff', 13) +
      stroke('M318 104C250 142 252 222 322 250', '#fff', 13) +
      ellipse(158, 86, 26, 13, '#fff', 'opacity=".45" transform="rotate(-24 158 86)"')
    );
  },

  icecream: (t) => {
    const m = smoothStep(0, 1, t);
    const l = lerp(262, 158, m);
    const b = (x, y, r, c) =>
      r > 3
        ? group(
            ellipse(0, 0, r, r * lerp(1, 0.62, m), c) +
              ellipse(
                -r * 0.3,
                -r * 0.34 * lerp(1, 0.6, m),
                r * 0.26,
                r * 0.15,
                '#fff',
                opacity(0.6),
              ),
            x,
            y,
          )
        : '';
    return (
      sun(350, 44, 26) +
      shadow(200, 76) +
      '<clipPath id="ig"><path d="M96 132H304C300 214 262 266 214 274H186C138 266 100 214 96 132Z"/></clipPath>' +
      stroke('M262 22 222 230', '#e8432e', 9) +
      b(148, lerp(120, 166, m), lerp(54, 0, m ** 1.6), '#ff9ec7') +
      b(252, lerp(120, 166, m), lerp(54, 0, m ** 1.5), '#8a5230') +
      b(200, lerp(66, 160, m), lerp(54, 6, m ** 1.7), '#fff3d0') +
      circle(lerp(200, 236, m), lerp(10, 152, m), 12, '#d31f3f') +
      stroke(`M${lerp(200, 236, m)} ${lerp(0, 142, m)}q4-12 14-14`, '#3f8f3a', 4) +
      `<g clip-path="url(#ig)">` +
      shape(`M80 ${l}Q140 ${l - 9} 200 ${l}T320 ${l}V290H80Z`, mixColors('#ff9ec7', '#f0c9b4', m)) +
      shape(
        `M80 ${l}Q140 ${l - 9} 200 ${l}T320 ${l}V${l + 14}Q260 ${l + 20} 200 ${l + 13}T80 ${l + 14}Z`,
        '#fff3e0',
        opacity(0.7),
      ) +
      '</g>' +
      shape(
        'M96 132H304C300 214 262 266 214 274V312H258Q270 314 270 328H130Q130 314 142 312H186V274C138 266 100 214 96 132Z',
        '#fff',
        opacity(0.28),
      ) +
      stroke(
        'M96 132H304C300 214 262 266 214 274V312M96 132C100 214 138 266 186 274V312',
        '#fff',
        6,
      ) +
      ellipse(200, 324, 72, 10, '#fff') +
      stroke('M124 158Q132 206 158 234', '#fff', 8, opacity(0.75)) +
      (t > 0.15 && t < 0.92 ? waterDrop(112, lerp(150, 300, (t * 3) % 1), 0.9, '#ffb3cf') : '')
    );
  },

  brow: (t) => {
    const g = lerp(23, 1, t);
    const h = HAIR[0];
    const r = scatter(6, 16);
    return (
      shape('M40 366Q50 300 200 300T360 366Z', '#ffc629') +
      box(168, 280, 64, 40, SKIN[1], 10) +
      head(200, 170, 132, {
        skin: SKIN[1],
        big: 1,
        up: -0.9,
        mood: 0.15,
        over:
          stroke(`M-76-26Q-52-52 ${-g} -36`, h, 15) +
          stroke(`M76-26Q52-52 ${g} -36`, h, 15) +
          r
            .map((s) =>
              s[2] < t * 1.1 - 0.1
                ? stroke(`M${(s[0] - 0.5) * 40} ${-32 + s[1] * 8}l${(s[3] - 0.5) * 5}-9`, h, 3.2)
                : '',
            )
            .join(''),
      })
    );
  },

  ship: (t) => {
    const w = lerp(112, 384, t);
    const h = lerp(30, 64, t);
    const y = 288 - h;
    const x = 200 - w / 2;
    const dk = [0, 1, 2, 3].map((j) => smoothStep(0.2 + 0.17 * j, 0.36 + 0.17 * j, t));
    let top = y;
    let o = '';
    dk.forEach((a, j) => {
      if (a <= 0) return;
      const W = w * (0.66 - 0.13 * j);
      const H = 26 * a;
      top -= H;
      o +=
        box(196 - W / 2 + j * 6, top, W, H + 2, '#fff', 3) +
        shade(
          `M${196 + W * 0.2 + j * 6} ${top}H${196 + W / 2 + j * 6}V${top + H + 2}H${196 + W * 0.26 + j * 6}Z`,
          0.14,
        ) +
        (a > 0.6
          ? repeat(W / 20 - 1, (i) =>
              box(196 - W / 2 + j * 6 + 9 + i * 20, top + 8 * a, 10, 9 * a, '#2b7fd0', 2),
            )
          : '');
    });
    const f = smoothStep(0.62, 0.82, t);
    return (
      shape(`M180 ${top - 46 * f}h34v${50 * f}h-34z`, '#ff7a1a') +
      shape(`M180 ${top - 46 * f}h34v${12 * f}h-34z`, INK) +
      (f > 0.6 ? cloud(250, top - 74, 0.5, '#fff', opacity(0.8)) : '') +
      (t < 0.62
        ? person(lerp(196, 120, t), y + lerp(18, 4, t), lerp(0.86, 0.16, smoothStep(0, 0.6, t)), {
            shirt: '#ffc629',
            arms: [60, 40],
          })
        : '') +
      o +
      shape(`M${x} ${y}H${200 + w / 2}L${200 + w / 2 - h * 1.1} 306H${x + h * 0.8}Z`, '#e8432e') +
      shade(
        `M${200 + w * 0.2} ${y}H${200 + w / 2}L${200 + w / 2 - h * 1.1} 306H${200 + w * 0.1}Z`,
      ) +
      stroke(`M${x + 3} ${y + 5}H${200 + w / 2 - 4}`, '#fff', 5) +
      (t > 0.3
        ? repeat(w / 30 - 3, (j) =>
            circle(x + 42 + j * 30, y + h * 0.45, 5.4, '#fff', opacity(smoothStep(0.3, 0.45, t))),
          )
        : '') +
      shape(
        'M-1200 288H-400Q-350 274-300 288T-200 288-100 288 0 288 100 288 200 288 300 288 400 288 500 288 600 288 700 288 800 288H1600V352H-1200Z',
        '#2b7fd0',
      ) +
      stroke('M40 318q20-9 40 0t40 0M230 330q20-9 40 0t40 0', '#fff', 5, opacity(0.55))
    );
  },

  lift: (t) => {
    const n = Math.round(15 * t);
    const p = [
      [200, 326],
      [118, 322],
      [284, 322],
      [160, 306],
      [242, 306],
      [104, 300],
      [300, 300],
      [206, 296],
      [138, 336],
      [262, 336],
      [182, 340],
      [228, 340],
      [96, 340],
      [310, 340],
      [200, 312],
    ];
    return (
      shadow(200, 170, 344) +
      box(50, 2, 300, 342, '#8792b5', 12) +
      shade('M296 2H338Q350 2 350 14V332Q350 344 338 344H306Z', 0.18) +
      box(158, 10, 84, 28, INK, 7) +
      words('8', 200, 32, 22, '#ff7a1a') +
      box(76, 46, 248, 298, '#fff6e0') +
      stroke('M140 46V250M260 46V250M76 250H324', '#ecd9b4', 4) +
      '<clipPath id="lz"><path d="M76 46H324V344H76Z"/></clipPath><g clip-path="url(#lz)">' +
      p
        .slice(0, n)
        .map((q, j) => [q, j])
        .sort((a, b) => a[0][1] - b[0][1])
        .map(([q, j]) =>
          person(q[0], q[1], 1.12, {
            shirt: COLORS[(j * 3 + 1) % 8],
            trousers: j % 2 ? SHADE : '#5b3a78',
            skin: SKIN[j % 4],
            hairColor: HAIR[(j * 5) % 4],
            mood: lerp(0.7, -0.7, t),
            arms: [6, 6],
          }),
        )
        .join('') +
      '</g>' +
      box(76, 46, 20, 298, '#b3bdd8') +
      box(304, 46, 20, 298, '#b3bdd8') +
      box(332, 160, 12, 34, INK, 4) +
      circle(338, 170, 3.4, '#ff7a1a') +
      circle(338, 183, 3.4, '#fff')
    );
  },
};
