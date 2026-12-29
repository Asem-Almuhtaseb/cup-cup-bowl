// The ten pictures of day 1. See kit.js for the drawing functions.
import {
  box,
  cat,
  circle,
  colorAt,
  ellipse,
  group,
  head,
  INK,
  lerp,
  opacity,
  pathThrough,
  phone,
  repeat,
  scatter,
  seededRandom,
  shade,
  shadow,
  shape,
  smoothStep,
  stroke,
  TREES,
  waterDrop,
  words,
} from './kit.js';

/** 1 bird at t = 0, 36 birds at t = 1. */
export const birdCount = (t) => 1 + Math.round(35 * t ** 1.6);

/** 20 years at t = 0, 90 years at t = 1. */
export const ageAt = (t) => Math.round(20 + 70 * t);

const wireHeight = (i, x) => {
  const y = [96, 200, 304][i];
  const u = (x + 200) / 800;
  return y + 88 * u * (1 - u);
};

const BIRDS = (() => {
  const r = seededRandom(9);
  const o = [6, 1, 10, 4, 8, 0, 11, 3, 7, 2, 9, 5];
  return [...Array(36)].map((_, i) => {
    const w = [1, 0, 2][i % 3];
    return {
      w,
      x: 42 + o[(Math.floor(i / 3) + [5, 0, 2][w]) % 12] * 28.6 + (r() - 0.5) * 7,
      f: r() < 0.5 ? -1 : 1,
      c: ['#ff5a4e', '#ffc629', '#fff', '#ff9ec7'][Math.floor(r() * 4)],
    };
  });
})();

const RIDGE = (() => {
  const r = seededRandom(12);
  return [...Array(57)].map((_, i) => ({
    x: -80 + i * 10,
    n: r() - 0.5,
    z: r(),
  }));
})();

const icing = (x, w, y, n, d) => {
  let s = `M${x} ${y}h${w}v10`;
  const q = w / n;
  for (let i = 0; i < n; i++) {
    const l = i % 2 ? d : d * 0.45;
    s += `v${l}a${q / 2} ${q / 2} 0 0 1 ${-q} 0v${-l}`;
  }
  return s + 'z';
};

const SPRINKLES = (() => {
  const r = seededRandom(31);
  return [...Array(66)].map(() => [
    r(),
    r(),
    r() * 180,
    ['#ffd21f', '#ff86ba', '#6cc4f5', '#8ee0b0'][Math.floor(r() * 4)],
  ]);
})();

export default {
  egg: (t) => {
    t = t ** 1.35;
    const c = (l, k = 1) =>
      `oklch(${lerp(0.9, 0.7, t) * l} ${lerp(0.185, 0.19, t) * k} ${lerp(103, 47, t)})`;
    return `<g transform="translate(0 6)"><path d="M296 262 424 366" stroke="#1b1624" stroke-width="38" stroke-linecap="round"/>
<path d="M318 270 414 348" stroke="#544c66" stroke-width="6" stroke-linecap="round"/>
<circle cx="192" cy="180" r="152" fill="#1b1624"/>
<circle cx="192" cy="180" r="132" fill="#383145"/>
<path d="M80 148A118 118 0 0 1 170 65" stroke="#6d6484" stroke-width="7" fill="none" stroke-linecap="round"/>
<path transform="translate(5 8)" d="M104 168C98 114 152 90 192 98 230 80 292 104 288 156 316 194 288 252 242 250 212 286 152 276 142 242 102 236 84 204 104 168Z" fill="#1b1624" opacity=".55"/>
<path d="M104 168C98 114 152 90 192 98 230 80 292 104 288 156 316 194 288 252 242 250 212 286 152 276 142 242 102 236 84 204 104 168Z" fill="#fffdf9"/>
<path d="M288 156C316 194 288 252 242 250 212 286 152 276 142 242 102 236 84 204 104 168 100 206 128 222 156 224 172 254 214 258 232 230 270 228 292 196 288 156Z" fill="#e6def0"/>
<circle fill="${c(1)}" cx="192" cy="172" r="58"/>
<path fill="${c(0.89)}" d="M246.5 152A58 58 0 0 1 154.7 216.4 72 72 0 0 0 246.5 152Z"/>
<ellipse cx="172" cy="150" rx="15" ry="9" transform="rotate(-36 172 150)" fill="#fff" opacity=".9"/>
<circle cx="158" cy="172" r="3.6" fill="#fff" opacity=".9"/></g>`;
  },

  vessel: (t) => {
    const H = lerp(206, 96, t);
    const rw = lerp(63, 176, t);
    const bw = lerp(45, 54, t);
    const y0 = 334 - H;
    const ry = lerp(14, 31, t);
    const k = smoothStep(0, 1, t);
    const w = (u) => bw + (rw - bw) * lerp(1 - u ** 5, Math.sqrt(1 - u * u * 0.985), k);
    const U = [...Array(25)].map((_, i) => i / 24);
    const side = (m, a = 0, b = 1) =>
      U.map((u) => {
        u = lerp(a, b, u);
        return [200 + m * w(u), y0 + u * H];
      });
    const rb = ry * 0.62;
    const bd =
      pathThrough(side(-1)) +
      `A${bw} ${rb * 0.5} 0 0 0 ${200 + bw} 334` +
      pathThrough(side(1).reverse()).replace('M', 'L') +
      `A${rw} ${ry} 0 0 1 ${200 - rw} ${y0}Z`;
    const arc = (u, s = 0.95) => {
      const q = w(u);
      const y = y0 + u * H;
      const r = lerp(ry, rb * 0.5, u) * s;
      return [`M${200 - q} ${y}A${q} ${r} 0 0 0 ${200 + q} ${y}`, q, y, r];
    };
    const p = arc(0.27);
    const q = arc(0.4);
    const d = arc(0.62);
    return `<ellipse cx="${200 + rw * 0.12}" rx="${bw + rw * 0.36}" cy="341" ry="11" fill="${INK}" opacity=".22"/>
<g fill="none" stroke="#f3b49b" stroke-width="9" stroke-linecap="round" transform="translate(0 ${y0 - 16})"><path d="M172 0c-12-14 12-24 0-40s10-20 4-32"/>
<path d="M202 -6c-12-16 12-28 0-46s10-22 4-36"/>
<path d="M232 0c-12-14 12-24 0-40s10-20 4-32"/></g>
<path d="${bd}" fill="#2b4bd8"/>
<path d="${pathThrough(side(-0.9, 0.12, 0.86)) + pathThrough(side(-0.76, 0.12, 0.86).reverse()).replace('M', 'L') + 'Z'}" fill="#5f7cf2"/>
<clipPath id="vc"><path d="${bd}"/></clipPath>
<g clip-path="url(#vc)"><path d="${p[0]}" fill="none" stroke="#fff" stroke-width="10"/>
<path d="${q[0]}" fill="none" stroke="#fff" stroke-width="3.5"/>
<g fill="#fff">${[24, 46, 68, 90, 112, 134, 156]
      .map((g) => {
        g *= Math.PI / 180;
        return `<ellipse cx="${200 + d[1] * Math.cos(g)}" cy="${d[2] + d[3] * Math.sin(g)}" rx="${1.5 + 5 * Math.sin(g)}" ry="6.5"/>`;
      })
      .join('')}</g></g>
<path d="${pathThrough(side(1)) + pathThrough(side(0.44).reverse()).replace('M', 'L') + 'Z'}" fill="${INK}" opacity=".26"/>
<ellipse cy="${y0}" rx="${rw}" ry="${ry}" cx="200" fill="#e9edff"/>
<ellipse cy="${y0 + 1.5}" rx="${rw - 7}" ry="${ry - 4.5}" cx="200" fill="#1c2f99"/>
<ellipse cy="${y0 + 6}" rx="${rw - 15}" ry="${Math.max(3, ry - 9)}" cx="200" fill="#c57b34"/>
<path d="M${200 - rw * 0.62} ${y0 + 4}A${rw * 0.7} ${ry * 0.62} 0 0 1 ${200 - rw * 0.1} ${y0 + 7 - ry * 0.55}" fill="none" stroke="#eab475" stroke-width="5" stroke-linecap="round"/>`;
  },

  flock: (t) => {
    const count = birdCount(t);
    return `${[0, 1, 2].map((i) => `<path d="M-300 ${wireHeight(i, -300)}Q200 ${wireHeight(i, -300) + 2 * (wireHeight(i, 200) - wireHeight(i, -300))} 700 ${wireHeight(i, -300)}" fill="none" stroke="#fff" stroke-width="4"/>`).join('')}${BIRDS.slice(
      0,
      count,
    )
      .map(
        (
          b,
          i,
        ) => `<g transform="translate(${b.x} ${wireHeight(b.w, b.x) - 3}) scale(${b.f * 1.16} 1.16)"><g${i === count - 1 ? ' class="pop"' : ''}><path d="M-3 0v5M4 0v5" stroke="${INK}" stroke-width="2.4"/>
<path d="M-10-12-27-5-13-2Z" fill="${b.c}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M14-22 24-18 14-14Z" fill="#ff8a1f" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-14-10C-16-26-5-34 5-31 14-29 18-19 16-11 14-2 5 1-3 1-9 1-13-3-14-10Z" fill="${b.c}" stroke="${INK}" stroke-width="2.4"/>
<path d="M-9-12C-7-3 3-3 5-13Z" fill="${INK}" opacity=".22"/>
<circle cx="8.5" cy="-21" r="2.7" fill="${INK}"/>
<circle cx="9.4" cy="-22" r=".9" fill="#fff"/></g></g>`,
      )
      .join('')}`;
  },

  peak: (t) => {
    const base = 318;
    const pk = lerp(70, 300, smoothStep(-0.12, 1.04, t));
    const k = smoothStep(0.16, 0.72, t);
    const h = RIDGE.map((p) => {
      const d = (p.x - 206) / 176;
      const soft = Math.exp(-d * d * 2.4);
      const sh = Math.max(0, 1 - Math.abs(d)) ** 1.22;
      const s1 = Math.max(0, 1 - Math.abs((p.x - 324) / 104)) * 0.5;
      const s2 = Math.max(0, 1 - Math.abs((p.x - 84) / 96)) * 0.4;
      const m = Math.max(sh, s1, s2);
      return [p.x, base - Math.max(0, lerp(soft, m + (m > 0.05 ? p.n * 0.07 : 0), k)) * pk];
    });
    const top = h.reduce((a, b) => (b[1] < a[1] ? b : a));
    const body = pathThrough(h) + `L500 ${base + 30}L-100 ${base + 30}Z`;
    const dep = smoothStep(0.52, 1, t) * 0.5;
    const sy = top[1] + (base - top[1]) * dep;
    const z = [
      [0, 0],
      [-7, 0.14],
      [11, 0.27],
      [1, 0.42],
      [22, 0.58],
      [12, 0.74],
      [34, 1],
    ].map(([dx, v]) => [top[0] + lerp(v * 40, dx * 1.15, k), lerp(top[1], base + 30, v)]);
    const c = smoothStep(0.5, 0.95, t);
    const s = lerp(1.25, 0.2, smoothStep(0, 1, t) ** 0.8);
    return `<defs><clipPath id="pc"><path d="${body}"/></clipPath></defs>
<path d="${body}" fill="color-mix(in oklab,#6fb443,#7d76b0 ${Math.round(100 * smoothStep(0.2, 0.85, t))}%)"/>
<g clip-path="url(#pc)"><path d="${dep ? pathThrough(RIDGE.map((p, i) => [p.x, sy + (i % 2 ? 16 : -12) * k + p.n * 14])) + 'L500-60 -100-60Z' : 'M0 0'}" fill="#fff"/>
<path d="${pathThrough(z) + `L520 ${base + 30}L520 0L${top[0]} 0Z`}" fill="#2a2466" opacity=".3"/></g>
<g fill="#fff"><path transform="translate(${lerp(-420, 0, c)} 118)" d="M40 0c0-15 13-23 27-19 6-18 34-17 40 2 15-3 26 6 26 17z"/>
<path transform="translate(${lerp(420, 0, c)} 176)" d="M262 46c0-13 12-20 24-17 6-16 30-15 35 2 13-3 23 5 23 15z"/></g>
<path d="M-1200 ${base + 12}H-400Q60 ${base - 20} 230 ${base + 4}T800 ${base - 4}H1600V354H-1200Z" fill="#3f8f3a"/>
<path d="M-1200 352H1600V366H-1200z" fill="#6b4630"/>
<g>${
      TREES.map((p) => {
        const x = 206 + p.x * s;
        const y = base + 12 + p.y * 19;
        const q = p.s * s * 1.05;
        return x < -240 || x > 640
          ? ''
          : `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${q.toFixed(3)})"><path d="M-3-8h6V4h-6z" fill="#5a3a2a"/>
<path d="M0-62 20-6H-20Z" fill="#1f6b3a"/>
<path d="M0-62 20-6H0Z" fill="#154d33"/></g>`;
      }).join('') +
      `<g transform="translate(206 ${base + 22}) scale(${s * 1.1})"><path d="M-22-30H22V4H-22z" fill="#fff6e6"/>
<path d="M6-30H22V4H6z" fill="#d9c7dd"/>
<path d="M-30-28 0-54 30-28Z" fill="#e8432e"/>
<path d="M0-54 30-28H6Z" fill="#a92a20"/>
<path d="M-14-16h11V4h-11z" fill="#5b3a78"/></g>`
    }</g>`;
  },

  cake: (t) => {
    const T = [
      [270, 92, 1],
      [190, 78, smoothStep(0.12, 0.48, t)],
      [122, 64, smoothStep(0.5, 0.86, t)],
    ];
    let y = 331;
    let o = '';
    let j = 0;
    for (const [w, h, g] of T) {
      if (g < 0.02) continue;
      const H = h * g;
      const x = 200 - w / 2;
      y -= H;
      o +=
        `<g><path d="M${x} ${y + 8}q0-8 8-8h${w - 16}q8 0 8 8v${H - 8}h${-w}z" fill="#7a4032"/>
<path d="M${200 + w * 0.2} ${y}h${w * 0.3 - 8}q8 0 8 8v${H - 8}h${-w * 0.3}z" fill="#4a2230"/>` +
        (g > 0.55
          ? SPRINKLES.slice(j, (j += 22))
              .map(
                (s) =>
                  `<rect x="${x + 12 + s[0] * (w - 30)}" y="${y + H * 0.5 + s[1] * (H * 0.42 - 8)}" width="11" height="4.5" rx="2.2" transform="rotate(${s[2]} ${x + 17 + s[0] * (w - 30)} ${y + H * 0.5 + s[1] * (H * 0.42 - 8) + 2})" fill="${s[3]}"/>`,
              )
              .join('')
          : '') +
        `<path d="${icing(x - 4, w + 8, y - 4, Math.round(w / 21) | 1, 16 * g)}" fill="#fff"/>
<path d="M${200 + w * 0.2} ${y - 4}h${w * 0.3 + 4}v9h${-(w * 0.3 + 4)}z" fill="#d9cdea"/></g>`;
    }
    const n = String(ageAt(t));
    return `<ellipse cx="206" cy="342" rx="178" ry="13" fill="${INK}" opacity=".25"/>
<ellipse cx="200" cy="332" rx="172" ry="15" fill="#fff"/>
<path d="M28 332a172 15 0 0 0 344 0v5a172 15 0 0 1-344 0z" fill="#cbbfe0"/>
<g>${o}</g>
<g>${
      `<g transform="translate(200 ${y - 6})"><circle cy="-60" r="86" fill="#ffe680" opacity=".32"/>` +
      [-31, 31]
        .map(
          (
            x,
            i,
          ) => `<g transform="translate(${x} 0)"><path d="M0-84v14" stroke="${INK}" stroke-width="5"/>
<g transform="translate(0 -86)"><path class="flame" d="M0-34C15-14 13 2 0 3-13 2-13-14 0-34Z" fill="#ff7a1a"/>
<path class="flame" d="M0-17C7-7 6 1 0 1-6 1-6-7 0-17Z" fill="#fff3a6"/></g>
<text text-anchor="middle" y="0" font-size="98" font-weight="900" style="font-variation-settings:'wdth' 84" fill="#fff" stroke="${INK}" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${n[i]}</text></g>`,
        )
        .join('') +
      '</g>'
    }</g>`;
  },

  frame: (t) => {
    const r = 12 * t;
    return (
      circle(200, 22, 6, INK) +
      group(
        stroke('M0 0-92 46M0 0 92 46', INK, 4) +
          box(-128, 44, 256, 186, '#ffc629', 6) +
          shade('M70 44H128V230H34Z', 0.16) +
          box(-108, 64, 216, 146, '#fff') +
          box(-96, 76, 192, 122, '#8fd3f4') +
          circle(48, 110, 18, '#fff3a6') +
          shape('M-96 198V160L-40 104 6 158 34 134 96 186V198Z', '#2f8f6b') +
          shape('M-40 104-60 125-48 130-38 122-26 132-16 130Z', '#fff') +
          shape('M-96 198V180Q-40 168 10 182T96 178V198Z', '#3d6bff'),
        200,
        22,
        1,
        r,
      ) +
      shadow(70, 40) +
      cat(66, 340, 0.95, '#6d6484', {
        turn: r * 2.4,
      }) +
      shadow(330, 36) +
      shape('M306 296H354L346 340H314Z', '#d9653b') +
      shade('M334 296H354L346 340H330Z') +
      stroke('M330 296V250M330 280Q306 272 300 246M330 270Q352 262 360 236', '#2f8f6b', 6) +
      ellipse(299, 240, 9, 15, '#3fae74', 'transform="rotate(-24 299 240)"') +
      ellipse(362, 230, 9, 15, '#3fae74', 'transform="rotate(24 362 230)"') +
      ellipse(330, 242, 9, 16, '#3fae74')
    );
  },

  toast: (t) => {
    const c = colorAt(t, [
      [0, '#fff1d0'],
      [0.25, '#f1c27c'],
      [0.5, '#c67f38'],
      [0.72, '#6e3b1e'],
      [1, '#2a1a16'],
    ]);
    const e = colorAt(t, [
      [0, '#e6bd83'],
      [0.25, '#cb8f4b'],
      [0.5, '#93551f'],
      [0.72, '#452312'],
      [1, '#120b0a'],
    ]);
    const sm = smoothStep(0.6, 0.95, t);
    const sl = (x, y) =>
      group(
        shape('M-60 40V-88C-88-94-88-142-44-142H44C88-142 88-94 60-88V40Z', e) +
          shape('M-49 40V-95C-72-101-68-131-40-131H40C68-131 72-101 49-95V40Z', c) +
          repeat(9, (j) => {
            const s = scatter(4, 9)[j];
            return circle(-40 + s[0] * 80, -118 + s[1] * 110, 2 + s[2] * 3.4, e, opacity(0.5));
          }),
        x,
        y,
      );
    return (
      shadow(200, 160) +
      stroke(
        'M128 62c-14-14 14-24 0-40s12-18 4-30M200 50c-14-14 14-24 0-40s12-18 4-30M272 62c-14-14 14-24 0-40s12-18 4-30',
        '#8b82a3',
        9,
        opacity(sm),
      ) +
      sl(138, 236) +
      sl(262, 228) +
      box(44, 204, 312, 128, '#c4cfe8', 34) +
      shade('M286 204H322Q356 204 356 238V298Q356 332 322 332H270Q300 270 286 204Z', 0.2) +
      box(74, 216, 252, 10, INK, 5, opacity(0.55)) +
      box(62, 326, 40, 14, INK, 5) +
      box(298, 326, 40, 14, INK, 5) +
      box(348, 236, 22, 14, '#e8432e', 6) +
      circle(100, 284, 17, '#fff') +
      stroke(
        `M100 284L${100 + 11 * Math.sin(5 * t - 2.5)} ${284 - 11 * Math.cos(5 * t - 2.5)}`,
        '#e8432e',
        5,
      ) +
      box(150, 276, 110, 15, '#fff', 7, opacity(0.55))
    );
  },

  sofa: (t) => {
    const w = lerp(76, 300, t);
    const x = 200 - w / 2;
    const k = Math.max(1, Math.round(w / 98));
    return (
      shadow(200, w / 2 + 46) +
      box(x - 20, 308, 14, 30, '#5d2c1c') +
      box(x + w + 6, 308, 14, 30, '#5d2c1c') +
      box(x - 10, 140, w + 20, 150, '#157a5f', 28) +
      repeat(k, (j) => box(x + (j * w) / k + 3, 156, w / k - 6, 100, '#1fa37c', 18)) +
      box(x - 6, 268, w + 12, 48, '#157a5f', 12) +
      repeat(k, (j) => box(x + (j * w) / k + 2, 246, w / k - 4, 34, '#2fc598', 12)) +
      box(x - 38, 200, 46, 116, '#1fa37c', 21) +
      box(x + w - 8, 200, 46, 116, '#1fa37c', 21) +
      shade(
        `M${x + w + 14} 200H${x + w + 17}Q${x + w + 38} 200 ${x + w + 38} 221V295Q${x + w + 38} 316 ${x + w + 17} 316H${x + w + 8}Q${x + w + 24} 258 ${x + w + 14} 200Z`,
      ) +
      cat(200, 250, 0.82, '#ff9d3b', {
        eye: t > 0.5 ? 0 : 1,
      })
    );
  },

  battery: (t) => {
    const v = 1 - t;
    const c = colorAt(t, [
      [0, '#35c26b'],
      [0.5, '#9ccf3c'],
      [0.7, '#ffc629'],
      [0.85, '#ff7a1a'],
      [1, '#e8432e'],
    ]);
    const m = lerp(22, -20, t);
    return (
      shadow(200, 98) +
      phone(
        112,
        8,
        176,
        332,
        '#fff',
        box(176, 16, 48, 10, INK, 5) +
          box(180, 44, 40, 18, '#cfc7e2', 6) +
          box(142, 56, 116, 182, '#cfc7e2', 22) +
          box(151, 65, 98, 164, '#fff', 15) +
          box(151, 65 + 164 * t, 98, 164 * v, c, Math.min(15, 82 * v)) +
          ellipse(180, 140, 8, t > 0.86 ? 3 : 11, INK) +
          ellipse(220, 140, 8, t > 0.86 ? 3 : 11, INK) +
          stroke(`M176 ${182 - m / 3}Q200 ${182 + m} 224 ${182 - m / 3}`, INK, 7) +
          (t > 0.7 ? waterDrop(246, 120, 1.1) : '') +
          words(Math.round(100 * v) + '%', 200, 298, 46, INK),
      )
    );
  },

  voice: (t) => {
    const n = Math.round(lerp(7, 99, t));
    const q = Math.ceil((n + 3) / 21);
    const h = q * 36 + 24;
    const y = 214 - h;
    const r = scatter(12, 40);
    return (
      box(34, y, 332, h, '#fff', 22) +
      shape('M82 206 96 246 132 208Z', '#fff') +
      circle(64, y + 30, 16, '#2fa36b') +
      shape(`M59 ${y + 21}V${y + 39}L74 ${y + 30}Z`, '#fff') +
      repeat(n, (j) => {
        const i = j + 3;
        const z = 4 + r[j % 40][0] * 11;
        return stroke(
          `M${56 + (i % 21) * 14.6} ${n ? y + 30 + Math.floor(i / 21) * 36 - z : 0}v${2 * z}`,
          '#2fa36b',
          5,
        );
      }) +
      shape('M52 360Q56 326 128 326T204 360Z', '#ff7a1a') +
      head(128, 276, 50, {
        eye: 1.1 - t * 1.2,
        mood: 0.9 - 1.7 * t,
        over:
          stroke('M-104-10C-112-148 112-148 104-10', INK, 15) +
          box(-128, -34, 38, 70, '#e8432e', 15) +
          box(90, -34, 38, 70, '#e8432e', 15),
      }) +
      (t > 0.8 ? words('z', 214, 268, 30, '#fff') + words('z', 240, 244, 40, '#fff') : '')
    );
  },
};
