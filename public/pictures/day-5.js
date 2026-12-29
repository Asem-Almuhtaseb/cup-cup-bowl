// The ten pictures of day 5. See kit.js for the drawing functions.
import {
  box,
  cat,
  circle,
  cloud,
  COLORS,
  ellipse,
  GROUND,
  group,
  HAIR,
  head,
  INK,
  lerp,
  opacity,
  person,
  phone,
  PI,
  repeat,
  scatter,
  shade,
  shadow,
  shape,
  SKIN,
  smoothStep,
  stroke,
  sun,
} from './kit.js';

export default {
  flamingo: (t) => {
    const c = (l = 1, k = 1) =>
      `oklch(${lerp(0.84, 0.6, t) * l} ${lerp(0.1, 0.235, t) * k} ${lerp(4, 27, t)})`;
    return (
      box(-1200, 322, 2800, 32, '#3d9be0') +
      stroke('M40 338q14-7 28 0t28 0M280 340q14-7 28 0t28 0', '#fff', 5, opacity(0.6)) +
      ellipse(214, 326, 50, 7, INK, opacity(0.2)) +
      stroke('M214 220V326', c(0.86), 9) +
      stroke('M236 216 264 262 216 268', c(0.86), 9) +
      shape(
        'M116 158C142 108 236 96 292 132 324 150 350 146 362 158 340 170 336 214 284 232 214 254 120 224 116 158Z',
        c(),
      ) +
      shape(
        'M184 150C228 128 290 140 346 162 320 178 304 210 258 212 214 212 188 190 184 150Z',
        c(0.86),
      ) +
      stroke('M134 168C74 158 66 96 116 78 158 62 158 22 118 24', c(), 25) +
      circle(116, 34, 23, c()) +
      shape('M98 24C70 26 58 46 62 70 78 72 92 58 104 50Z', '#fff3e6') +
      shape('M74 42C60 50 58 62 62 74 74 74 82 64 88 58Z', INK) +
      circle(112, 28, 5, INK) +
      circle(113.5, 26.5, 1.6, '#fff') +
      stroke('M214 196q24 10 48-2M206 176q30 12 62-2', c(0.74), 4)
    );
  },

  wool: (t) => {
    const r = lerp(50, 128, t ** 0.85);
    const y = Math.min(258 - r * 0.28, 322 - r * 0.94);
    const x = 216;
    const w = repeat(15, (j) => {
      const a = (j / 15) * 6.283;
      return circle(x + Math.cos(a) * r * 1.12, y + Math.sin(a) * r * 0.82, r * 0.36, '#fff');
    });
    return (
      GROUND +
      [-34, -12, 20, 42].map((d) => stroke(`M${x + d} ${y + 20}V318`, '#3a2f4a', 12)).join('') +
      ellipse(x, 322, r * 1.1 + 20, 8, INK, opacity(0.2)) +
      w +
      ellipse(x, y, r * 1.2, r * 0.92, '#fff') +
      repeat(6, (j) => {
        const s = scatter(3, 6)[j];
        return stroke(
          `M${x + (s[0] - 0.4) * r * 1.5} ${y + (s[1] - 0.45) * r * 1.2}q${r * 0.12} ${r * 0.12} ${r * 0.24} 0`,
          '#cdd6ea',
          5,
        );
      }) +
      shade(
        `M${x + r * 0.7} ${y - r * 0.9}Q${x + r * 1.7} ${y} ${x + r * 0.7} ${y + r}Q${x + r * 1.1} ${y} ${x + r * 0.7} ${y - r * 0.9}Z`,
        0.1,
      ) +
      group(
        ellipse(-32, -6, 17, 8, '#3a2f4a', 'transform="rotate(22 -32 -6)"') +
          ellipse(32, -6, 17, 8, '#3a2f4a', 'transform="rotate(-22 32 -6)"') +
          ellipse(0, 12, 27, 35, '#3a2f4a') +
          circle(-10, 8, 7.5, '#fff') +
          circle(10, 8, 7.5, '#fff') +
          circle(-10, 9, 3.8, INK) +
          circle(10, 9, 3.8, INK) +
          stroke(`M-7 ${33 + 2 * t}Q0 ${lerp(38, 28, t)} 7 ${33 + 2 * t}`, '#ff9ec7', 4) +
          cloud(0, lerp(-22, -8, t), lerp(0.36, 0.72, t)),
        x - r * 1.12 - 4,
        y - lerp(12, 6, t),
        1.12,
      )
    );
  },

  pizza: (t) => {
    const n = Math.round(8 * t);
    const a = (j) => ((j * 45 - 90) * PI) / 180;
    const q = (j, r) => [200 + r * Math.cos(a(j)), 186 + r * Math.sin(a(j))];
    const W = (j, r, f) => {
      const u = q(j + 0.03, r);
      const v = q(j + 0.97, r);
      return shape(`M200 186L${u[0]} ${u[1]}A${r} ${r} 0 0 1 ${v[0]} ${v[1]}Z`, f);
    };
    return (
      ellipse(208, 202, 166, 152, INK, opacity(0.2)) +
      circle(200, 186, 160, '#fff') +
      circle(200, 186, 132, '#e6e0f2') +
      repeat(8, (j) =>
        j < n
          ? ''
          : W(j, 146, '#c9803a') +
            W(j, 130, '#ffd04a') +
            [
              [0.5, 0.42],
              [0.28, 0.74],
              [0.72, 0.76],
            ]
              .map((s) => {
                const p = q(j + s[0], 130 * s[1]);
                return circle(p[0], p[1], 13, '#e8432e') + circle(p[0] - 3, p[1] - 3, 4, '#ff8d73');
              })
              .join('') +
            [
              [0.5, 0.9],
              [0.36, 0.52],
            ]
              .map((s) => {
                const p = q(j + s[0], 130 * s[1]);
                return ellipse(
                  p[0],
                  p[1],
                  7,
                  3.6,
                  '#2f8f4a',
                  `transform="rotate(${j * 50} ${p[0]} ${p[1]})"`,
                );
              })
              .join(''),
      ) +
      repeat(n, (j) => {
        const u = q(j + 0.2, 118);
        const v = q(j + 0.72, 118);
        const m = q(j + 0.46, 134);
        return (
          stroke(`M${u[0]} ${u[1]}Q${m[0]} ${m[1]} ${v[0]} ${v[1]}`, '#c9803a', 15) +
          stroke(`M${u[0]} ${u[1]}Q${m[0]} ${m[1]} ${v[0]} ${v[1]}`, '#e8ab62', 5) +
          circle(q(j + 0.5, 60)[0], q(j + 0.5, 60)[1], 3, '#c9803a')
        );
      })
    );
  },

  sword: (t) => {
    const l = lerp(96, 278, t);
    const w = lerp(23, 16, t);
    const y = 128;
    const x = 112;
    const g = smoothStep(0.35, 0.65, t);
    return (
      box(40, 244, 320, 62, '#d9a066', 14) +
      shade('M270 244H346Q360 244 360 258V292Q360 306 346 306H250Z') +
      circle(340, 275, 9, '#a86f3a') +
      ellipse(200, 322, 176, 9, INK, opacity(0.2)) +
      [88, 126, 164]
        .map(
          (c) =>
            ellipse(c, 238, 20, 25, '#e8432e') +
            ellipse(c - 3, 238, 14, 19, '#ff8d73') +
            circle(c - 6, 232, 2.6, '#ffe9a8') +
            circle(c + 2, 244, 2.6, '#ffe9a8'),
        )
        .join('') +
      ellipse(232, 232, 33, 30, '#e8432e') +
      shade('M238 203C262 206 266 226 262 246 256 260 240 262 232 262 250 246 252 222 238 203Z') +
      shape('M232 204l-12-9 12 3 4-9 2 10 12-2-10 8Z', '#2f8f4a') +
      shape(
        `M${x} ${y - w}H${x + l - lerp(64, 34, g)}Q${x + l - lerp(14, 20, g)} ${lerp(y - w * 0.7, y - w * 0.55, g)} ${x + l} ${lerp(y + w, y, g)}L${x + l - lerp(1, 34, g)} ${y + w}H${x}Z`,
        '#dfe6f5',
      ) +
      shape(
        `M${x} ${y + w * 0.25 * (1 - g)}H${x + l - lerp(27, 8, g)}L${x + l} ${lerp(y + w, y, g)}L${x + l - lerp(1, 34, g)} ${y + w}H${x}Z`,
        '#a9b5d3',
      ) +
      stroke(`M${x + 14} ${y - w * 0.45}H${x + l * 0.62}`, '#fff', 5) +
      box(24, y - 15, 96, 30, '#5d2c1c', 14) +
      repeat(3, (j) => circle(48 + j * 24, y, 4.6, '#ffc629')) +
      box(x - 5, y - w, 12, w * 2, '#8d99ba', 3) +
      box(x - 5, y - 19 - 34 * g, 17, 38 + 68 * g, '#ffc629', 7, opacity(g)) +
      (g > 0.2 ? circle(22, y, 15 * g, '#ffc629') : '') +
      (t > 0.6
        ? shape(
            `M${x + l - 6} ${y - 50}l5 15 15 5-15 5-5 15-5-15-15-5 15-5z`,
            '#fff',
            opacity(smoothStep(0.6, 0.85, t)),
          )
        : '')
    );
  },

  tree: (t) => {
    const m = 0.5 * 20 ** t;
    const H = lerp(80, 300, t);
    const th = lerp(2, 132, t);
    const r = (H - th) / 2;
    const x = 166;
    const y = 324 - th - r;
    const k = ((1.7 / m) * H) / 158;
    return (
      sun(346, 54, 24) +
      GROUND +
      ellipse(x, 324, r + 26, 9, INK, opacity(0.2)) +
      shape(
        `M${x - lerp(9, 17, t)} 326L${x - lerp(6, 10, t)} ${y + r * 0.3}H${x + lerp(6, 10, t)}L${x + lerp(9, 17, t)} 326Z`,
        '#7a4a2f',
      ) +
      (t > 0.3
        ? stroke(
            `M${x} ${y + r + th * 0.3}L${x + r * 0.45} ${y + r * 0.3}`,
            '#7a4a2f',
            9 * t,
            opacity(smoothStep(0.3, 0.5, t)),
          )
        : '') +
      [
        [-0.62, 0.3, 0.55],
        [0.62, 0.3, 0.55],
        [0, 0.42, 0.6],
        [-0.42, -0.28, 0.58],
        [0.44, -0.26, 0.56],
        [0, -0.5, 0.52],
        [0, 0, 0.7],
      ]
        .map((c) => circle(x + c[0] * r * 1.06, y + c[1] * r, c[2] * r, '#3f9f4a'))
        .join('') +
      [
        [0.72, 0.36, 0.42],
        [0.5, -0.2, 0.42],
        [0.14, 0.62, 0.4],
        [0.5, 0.2, 0.4],
      ]
        .map((c) => circle(x + c[0] * r * 1.06, y + c[1] * r, c[2] * r, '#2f8340'))
        .join('') +
      scatter(9, 14)
        .map((s, j) =>
          circle(
            x + (s[0] - 0.5) * r * 1.5,
            y + (s[1] - 0.5) * r * 1.4,
            4 + 3 * t,
            j % 2 ? '#e8432e' : '#6cc46a',
          ),
        )
        .join('') +
      person(320, 328, k, {
        shirt: '#ff7a1a',
        arms: [14, t > 0.5 ? 150 : 14],
        up: t > 0.4 ? -1 : 0.4,
        mood: 0.8,
      })
    );
  },

  essay: (t) => {
    const n = Math.round(lerp(1, 15, t));
    const r = scatter(14, 18);
    const h = n * 15 + 22;
    const y = 314 - h;
    return (
      shadow(200, 104) +
      phone(
        96,
        4,
        208,
        336,
        '#f1edf9',
        box(176, 14, 48, 10, INK, 5) +
          circle(128, 46, 14, '#ff86ba') +
          circle(124, 44, 2.4, INK) +
          circle(133, 44, 2.4, INK) +
          stroke('M123 51q5 5 11 0', INK, 2.6) +
          box(150, 40, 64, 11, '#cfc7e2', 5) +
          box(
            lerp(196, 118, Math.min(1, t * 4)),
            y,
            lerp(92, 170, Math.min(1, t * 4)),
            h,
            '#3d6bff',
            15,
          ) +
          shape('M272 304 291 321 258 314Z', '#3d6bff') +
          repeat(n, (j) =>
            box(
              lerp(208, 130, Math.min(1, t * 4)),
              y + 13 + j * 15,
              (j === n - 1 ? 0.5 : 0.78 + r[j][0] * 0.22) * lerp(68, 146, Math.min(1, t * 4)),
              7,
              '#fff',
              3.5,
            ),
          ),
      ) +
      (t > 0.7
        ? group(
            circle(0, 0, 40, '#ffc629') +
              shade('M12-38C34-34 40-14 40 0 40 24 22 40 0 40 20 24 26-8 12-38Z') +
              stroke('M-20-10l12 10M-8-10l-12 10M8-10l12 10M20-10L8 0', INK, 5) +
              stroke('M-14 20q7-8 14 0t14 0', INK, 5),
            338,
            72,
            smoothStep(0.7, 0.85, t),
          )
        : '')
    );
  },

  lean: (t) => {
    const r = 45 * t;
    const z = smoothStep(0.55, 0.95, t);
    const s = SKIN[1];
    const c = '#2fa36b';
    return (
      ellipse(210, 342, 150, 8, INK, opacity(0.2)) +
      box(8, 214, 112, 13, '#8a4b2f', 4) +
      box(18, 226, 12, 114, '#5d2c1c') +
      box(96, 226, 12, 114, '#5d2c1c') +
      box(40, 196, 56, 17, '#3d6bff', 3) +
      box(46, 182, 48, 15, '#ffc629', 3) +
      group(
        stroke('M0-4 0-196', '#8a4b2f', 11) +
          stroke('M0-100H-92M-88-100-92-4', '#8a4b2f', 11) +
          box(-10, -196, 18, 66, '#b4632b', 6) +
          stroke('M-22-116H-84', '#2a2466', 27) +
          stroke('M-86-112-94-20', '#2a2466', 22) +
          ellipse(-106, -8, 19, 9, INK) +
          shape('M-44-108-46-186Q-44-210-22-210-2-210-2-188V-108Z', c) +
          shade('M-18-210Q-2-208-2-188V-108H-16Q-8-160-18-210Z') +
          stroke(`M-26-190L${lerp(-60, -56, z)} ${lerp(-150, -240, z)}`, c, 17) +
          circle(lerp(-66, -60, z), lerp(-144, -250, z), 10, s) +
          head(-26, -244, 34, {
            skin: s,
            hairColor: HAIR[2],
            look: -1,
            mood: t < 0.45 ? 1 : lerp(0.4, -1, z),
            big: t > 0.62 ? 1 : 0,
            eye: t < 0.45 ? 0.2 : 1,
          }),
        204,
        340,
        1,
        r,
      ) +
      (t > 0.7 ? stroke('M330 90q18 10 18 30M352 74q26 16 24 46', '#fff', 7, opacity(z)) : '')
    );
  },

  bus: (t) => {
    const l = lerp(176, 376, t);
    const x = 200 - l / 2;
    const k = Math.max(1, Math.round((l - 104) / 44));
    const y = lerp(176, 162, t);
    const c = '#ff7a1a';
    const W = (l - 104) / k;
    return (
      box(-1200, 316, 2800, 40, '#4b4560') +
      stroke('M-1200 336H1600', '#fff', 5, 'stroke-dasharray="34 26"') +
      shape(
        `M${x} 312V${y + 18}Q${x} ${y} ${x + 18} ${y}H${x + l - 44}Q${x + l - 22} ${y} ${x + l - 14} ${y + lerp(52, 24, t)}L${x + l} ${lerp(250, 196, t)}V312Z`,
        c,
      ) +
      box(x, 268, l, 16, '#fff') +
      shade(`M${x} 290H${x + l}V312H${x}Z`, 0.25) +
      repeat(k, (j) => {
        const X = x + 14 + j * W;
        return (
          box(X, y + 18, W - 8, 52, '#cfe8ff', 8) +
          (j % 2 || t > 0.55
            ? head(X + (W - 8) / 2, y + 52, 13, {
                skin: SKIN[(j * 3) % 4],
                hairColor: HAIR[(j + 1) % 4],
                mood: 0.8,
              })
            : '')
        );
      }) +
      box(x + l - 84, y + 18, 34, 112, '#ffd9b8', 5) +
      box(x + l - 80, y + 22, 26, 56, '#cfe8ff', 4) +
      shape(
        `M${x + l - 42} ${y + 18}H${x + l - 34}Q${x + l - 26} ${y + 18} ${x + l - 22} ${y + lerp(52, 30, t)}L${x + l - 12} ${lerp(246, 216, t)}H${x + l - 42}Z`,
        '#cfe8ff',
      ) +
      circle(x + l - 9, 288, 8, '#ffe680') +
      [x + 46, x + l - 50]
        .map((X) => circle(X, 316, 26, INK) + circle(X, 316, 11, '#b9c4dd'))
        .join('') +
      (t > 0.7 ? circle(x + 100, 316, 26, INK) + circle(x + 100, 316, 11, '#b9c4dd') : '')
    );
  },

  cats: (t) => {
    const n = 1 + Math.round(19 * t ** 1.4);
    const p = [
      [200, 262],
      [118, 262],
      [282, 262],
      [160, 158],
      [248, 158],
      [60, 214],
      [340, 214],
      [96, 158],
      [312, 158],
      [204, 158],
      [160, 262],
      [242, 262],
      [100, 346],
      [300, 346],
      [204, 346],
      [30, 346],
      [372, 346],
      [154, 346],
      [254, 346],
      [62, 346],
    ];
    const C = ['#ff9d3b', '#6d6484', '#fff', '#3a2f4a', '#d9a066', '#b9c4dd'];
    const q = p.slice(0, n).map((a, j) => [a[0], a[1], j]);
    const D = (f) =>
      q
        .filter(f)
        .map((a) =>
          cat(a[0], a[1], 0.8 + (a[2] % 3) * 0.05, C[(a[2] * 5) % 6], {
            turn: ((a[2] % 3) - 1) * 7,
            eye: a[2] % 5 === 3 ? 0 : 1,
            flip: a[2] % 2 ? -1 : 1,
          }),
        )
        .join('');
    return (
      D((a) => a[1] < 200) +
      shadow(200, 176, 330) +
      box(66, 300, 14, 32, '#5d2c1c') +
      box(320, 300, 14, 32, '#5d2c1c') +
      box(46, 150, 308, 120, '#d9486e', 26) +
      repeat(3, (j) => box(60 + j * 96, 164, 88, 86, '#f0668a', 16)) +
      box(44, 262, 312, 46, '#d9486e', 12) +
      box(22, 206, 48, 102, '#f0668a', 20) +
      box(330, 206, 48, 102, '#f0668a', 20) +
      D((a) => a[1] > 200 && a[1] < 340) +
      D((a) => a[1] > 340)
    );
  },

  secret: (t) => {
    const n = 1 + Math.round(19 * t ** 1.2);
    const p = [];
    [
      [6, 84, 0],
      [7, 190, 30],
      [7, 302, 30],
    ].forEach(([k, y], r) => {
      for (let j = 0; j < k; j++) p.push([200 + (j - (k - 1) / 2) * 58, y, r * 7 + j]);
    });
    const o = p
      .map((a, j) => [Math.hypot(a[0] - 200, (a[1] - 190) * 0.8) + (j % 3) * 9, j])
      .sort((a, b) => a[0] - b[0])
      .map((a) => a[1]);
    const know = new Set(o.slice(0, n));
    const newest = o[n - 1];
    return (
      p
        .map((a, j) => {
          const k = know.has(j);
          const z = a[1] > 280 ? 58 : 120;
          return k
            ? group(
                shape(`M-31 ${z}V48Q-31 30-12 30H12Q31 30 31 48V${z}Z`, COLORS[(j * 3) % 8]) +
                  head(0, 0, 27, {
                    skin: SKIN[j % 4],
                    hairColor: HAIR[(j * 5) % 4],
                    mood: j === newest && n > 1 ? 1.7 : j % 2 ? 1.4 : 0.9,
                    look: j % 2 ? 1 : -1,
                  }),
                a[0],
                a[1],
              )
            : group(
                shape(`M-31 ${z}V48Q-31 30-12 30H12Q31 30 31 48V${z}Z`, '#8f97bd') +
                  circle(0, 0, 27, '#a9b1d3') +
                  stroke('M-15 0q5 5 10 0M5 0q5 5 10 0M-5 13h10', '#7780a8', 3),
                a[0],
                a[1],
              );
        })
        .join('') +
      o
        .slice(0, n)
        .map((j, i) => {
          const a = p[j];
          return i > 14
            ? ''
            : group(
                shape(
                  'M-15-12Q-15-22-5-22H15Q25-22 25-12V-4Q25 6 15 6H2L-9 15-7 6Q-15 5-15-4Z',
                  '#fff',
                ) + stroke('M-4-8H14', INK, 4, 'stroke-dasharray=".1 9"'),
                a[0] + 20,
                a[1] - 34,
                0.86,
              );
        })
        .join('')
    );
  },
};
