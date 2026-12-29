// The ten pictures of day 6. See kit.js for the drawing functions.
import {
  box,
  circle,
  colorAt,
  COLORS,
  ellipse,
  firTree,
  group,
  HAIR,
  head,
  INK,
  lerp,
  mixColors,
  opacity,
  pathThrough,
  person,
  phone,
  PI,
  repeat,
  scatter,
  SHADE,
  shade,
  shadow,
  shape,
  SKIN,
  smoothStep,
  stroke,
  sun,
  waterDrop,
  words,
} from './kit.js';

export default {
  chameleon: (t) => {
    const c = (l = 1, k = 1) =>
      `oklch(${lerp(0.62, 0.76, t) * l} ${lerp(0.17, 0.2, t) * k} ${lerp(256, 143, t)})`;
    return (
      stroke('M-60 284Q150 268 460 288', '#7a4a2f', 20) +
      stroke('M318 280Q344 306 372 300', '#7a4a2f', 9) +
      ellipse(384, 296, 20, 10, '#3f9f4a', 'transform="rotate(-18 384 296)"') +
      ellipse(24, 262, 20, 10, '#3f9f4a', 'transform="rotate(24 24 262)"') +
      stroke('M250 214 268 268M176 222 162 268', c(0.78), 19) +
      stroke(
        'M112 206C58 196 26 232 38 268 52 304 104 300 106 266 106 240 74 236 70 260',
        c(0.92),
        19,
      ) +
      shape(
        'M96 206C96 142 150 98 216 104 236 70 276 48 292 60 322 74 350 104 372 126 380 146 360 160 336 162 312 164 296 170 288 184 270 222 236 236 184 236 138 236 100 230 96 206Z',
        c(),
      ) +
      shade(
        'M100 214C150 236 232 226 288 184 270 222 236 236 184 236 138 236 104 232 100 214Z',
        0.2,
      ) +
      [128, 158, 188, 218]
        .map((x, j) =>
          stroke(`M${x} ${126 - j * 4}Q${x + 13} 168 ${x - 2} 212`, c(1.15, 0.6), 9, opacity(0.7)),
        )
        .join('') +
      stroke('M140 122l-6-13M168 109l-4-14M196 102l-1-14', c(0.8), 7) +
      stroke('M226 220 236 270M150 228 138 272', c(0.86), 19) +
      circle(300, 112, 25, c(0.84)) +
      circle(303, 112, 14, '#fff') +
      circle(309, 112, 7, INK) +
      stroke('M368 146Q340 154 308 146', INK, 5)
    );
  },

  frog: (t) => {
    const c = colorAt(t, [
      [0, '#4a5568'],
      [0.5, '#5f8f4a'],
      [1, '#4fbf4a'],
    ]);
    const d = colorAt(t, [
      [0, '#323b4d'],
      [0.5, '#426b34'],
      [1, '#2f8f3a'],
    ]);
    const y = lerp(262, 190, smoothStep(0.3, 0.95, t));
    const h = smoothStep(0.2, 0.6, t);
    const f = smoothStep(0.45, 0.8, t);
    const T1 = 1 - smoothStep(0.45, 0.95, t);
    const k = lerp(1, 1.24, t);
    const bx = lerp(44, 56, t);
    const by = lerp(32, 42, t);
    const up = smoothStep(0.35, 0.8, t);
    return (
      shape(
        'M-1200 206H-400Q-300 194-200 206T0 206 200 206 400 206 600 206 800 206H1600V352H-1200Z',
        '#3d9be0',
      ) +
      ellipse(210, 230, 130, 22, '#2f8f4a', opacity(smoothStep(0.45, 0.8, t))) +
      ellipse(200, 226, 112, 15, '#4fb25a', opacity(smoothStep(0.45, 0.8, t))) +
      [
        [40, 300],
        [340, 280],
        [300, 330],
        [90, 340],
      ]
        .map(
          (p) =>
            circle(p[0], p[1], 7, '#fff', opacity(0.5)) +
            circle(p[0] + 12, p[1] - 14, 4, '#fff', opacity(0.5)),
        )
        .join('') +
      group(
        (T1 > 0.02
          ? shape(
              `M30-18C${60 + 40 * T1}-26 ${80 + 70 * T1} 24 ${70 + 110 * T1}-14 ${84 + 70 * T1} 40 ${60 + 40 * T1} 30 30 18Z`,
              d,
            )
          : '') +
          (h
            ? group(
                shape('M8 4C40-24 74-10 72 14 70 34 40 40 18 34Z', d) +
                  stroke('M58 28 84 42 60 44', d, 11),
                18,
                2,
                h,
              ) +
              group(
                shape('M-8 4C-40-24-74-10-72 14-70 34-40 40-18 34Z', d) +
                  stroke('M-58 28-84 42-60 44', d, 11),
                -18,
                2,
                h,
              )
            : '') +
          ellipse(0, 0, bx, by, c) +
          ellipse(-4, by * 0.42, bx * 0.66, by * 0.5, '#eef5c9', opacity(0.35 + 0.5 * t)) +
          (f ? stroke('M-26 20-34 48-46 50M26 20 34 48 46 50', c, 11, opacity(f)) : '') +
          [-1, 1]
            .map(
              (s) =>
                circle(s * lerp(20, 28, up), lerp(-8, -40, up), lerp(9, 19, up), c) +
                circle(s * lerp(20, 28, up), lerp(-8, -41, up), lerp(7, 12, up), '#fff') +
                circle(s * lerp(20, 28, up) - 2, lerp(-8, -41, up), lerp(4, 6, up), INK),
            )
            .join('') +
          stroke(
            `M${-lerp(9, 34, up)} ${lerp(10, -8, up)}Q0 ${lerp(15, 12, up)} ${lerp(9, 34, up)} ${lerp(10, -8, up)}`,
            INK,
            4.5,
          ),
        190,
        y,
        k,
      )
    );
  },

  glass: (t) => {
    const y = lerp(318, 44, t);
    const w = (q) => lerp(70, 98, (328 - q) / 288);
    const a = w(y) - 6;
    return (
      shadow(206, 96) +
      stroke('M286 6 232 60 206 300', '#e8432e', 10) +
      '<clipPath id="gc"><path d="M108 40H292L265 318Q264 326 254 326H146Q136 326 135 318Z"/></clipPath><g clip-path="url(#gc)">' +
      shape(`M90 ${y}H310V330H90Z`, '#4fb4f0', opacity(0.86)) +
      shade(`M236 ${y}H310V330H214Q246 250 236 ${y}Z`, 0.16) +
      (t > 0.22
        ? [
            [164, 16, -12],
            [222, 26, 16],
            [190, 66, 8],
          ]
            .map((p) =>
              y + p[1] < 290
                ? box(
                    p[0] - 20,
                    y + p[1] - 6,
                    40,
                    40,
                    '#fff',
                    8,
                    `opacity=".55" transform="rotate(${p[2]} ${p[0]} ${y + p[1] + 14})"`,
                  )
                : '',
            )
            .join('')
        : '') +
      '</g>' +
      (t > 0.02 ? ellipse(200, y, a, 8, '#a9dcfa') : '') +
      shape('M102 34H298L270 322Q269 334 256 334H144Q131 334 130 322Z', '#fff', opacity(0.16)) +
      stroke('M102 34 130 322Q131 334 144 334H256Q269 334 270 322L298 34', '#fff', 7) +
      stroke('M126 66 144 262', '#fff', 9, opacity(0.6)) +
      (t > 0.965
        ? waterDrop(98, 120, 1.3) + waterDrop(306, 170, 1.1) + waterDrop(92, 230, 0.9)
        : '')
    );
  },

  shorts: (t) => {
    const y = lerp(112, 312, t);
    const e = lerp(0, 14, t);
    const s = SKIN[1];
    const c = '#2fa36b';
    return (
      shadow(200, 96) +
      [-1, 1]
        .map(
          (d) =>
            box(200 + d * 48 - 17, 90, 34, 236, s, 8) +
            stroke(`M${200 + d * 48 - 15} 296h30`, '#fff', 12) +
            shape(
              d < 0 ? 'M128 340Q128 318 150 314H172V340Z' : 'M272 340Q272 318 250 314H228V340Z',
              '#e8432e',
            ) +
            shape(d < 0 ? 'M126 334H172V342H126Z' : 'M274 334H228V342H274Z', '#fff'),
        )
        .join('') +
      shape(
        `M116 34H284L${288 - e} ${y}Q${250 - e / 2} ${y + 9} ${212 + e * 0.3} ${y}L200 98 ${188 - e * 0.3} ${y}Q${150 + e / 2} ${y + 9} ${112 + e} ${y}Z`,
        c,
      ) +
      shade(`M246 34H284L${288 - e} ${y}Q${268 - e / 2} ${y + 5} ${252} ${y + 6}Z`) +
      box(112, 22, 176, 22, '#1f7d50', 6) +
      box(188, 20, 24, 26, '#ffc629', 4) +
      box(194, 26, 12, 14, '#1f7d50', 2) +
      stroke('M200 48V92M134 52Q138 74 160 78M266 52Q262 74 240 78', '#1f7d50', 4)
    );
  },

  wave: (t) => {
    const H = lerp(18, 280, t);
    const b = 302;
    const q = (k) => (b - H * k).toFixed(1);
    return (
      sun(54, 54, 24) +
      shape(
        `M120 ${b}C240 ${b} 306 ${q(0.1)} 302 ${q(0.42)} 298 ${q(0.66)} 254 ${q(0.78)} 214 ${q(0.62)} 232 ${q(0.98)} 330 ${q(1.12)} 424 ${q(0.94)} 560 ${q(0.6)} 640 ${b} 800 ${b}V354H120Z`,
        '#2b7fd0',
      ) +
      shape(
        `M302 ${q(0.42)}C298 ${q(0.66)} 254 ${q(0.78)} 214 ${q(0.62)} 232 ${q(0.98)} 330 ${q(1.12)} 424 ${q(0.94)} 360 ${q(0.96)} 306 ${q(0.82)} 302 ${q(0.42)}Z`,
        '#8fd3f4',
      ) +
      stroke(
        `M330 ${q(0.1)}C352 ${q(0.3)} 352 ${q(0.56)} 338 ${q(0.74)}M372 ${q(0.06)}C400 ${q(0.3)} 400 ${q(0.54)} 384 ${q(0.74)}`,
        '#5aa9e6',
        6,
      ) +
      [
        [214, 0.6, 0.13],
        [232, 0.76, 0.12],
        [262, 0.9, 0.13],
        [300, 1, 0.12],
        [342, 1.02, 0.1],
      ]
        .map((p) => circle(p[0], b - H * p[1], 6 + H * p[2] * 0.62, '#fff'))
        .join('') +
      shape(
        `M-1200 ${b}H-400Q-350 ${b - 8}-300 ${b}T-200 ${b}-100 ${b} 0 ${b} 100 ${b} 200 ${b} 300 ${b} 400 ${b} 500 ${b} 600 ${b} 700 ${b} 800 ${b}H1600V354H-1200Z`,
        '#2b7fd0',
      ) +
      stroke(
        `M76 ${b + 6} 52 ${b - 34 + 12 * t}M126 ${b + 6} 150 ${b - 34 + 12 * t}`,
        SKIN[1],
        14,
      ) +
      head(101, b - 18, 29, {
        skin: SKIN[1],
        mood: lerp(1, -1, smoothStep(0.2, 0.75, t)),
        big: t > 0.4 ? 1 : 0,
        look: 1,
        up: -t,
        over: shape('M-104-14C-108-84-62-124 0-124S108-84 104-14Z', '#e8432e'),
      }) +
      shape(`M40 ${b + 8}q18-10 36 0t36 0 36 0 20 0V${b + 26}H40Z`, '#2b7fd0') +
      stroke(
        `M50 ${b + 10}q14-7 28 0t28 0 28 0 18 0M230 332q20-9 40 0t40 0`,
        '#fff',
        5,
        opacity(0.7),
      )
    );
  },

  crack: (t) => {
    const n = Math.round(24 * t);
    const r = scatter(41, 24);
    const X = 238;
    const Y = 118;
    return (
      shadow(200, 98) +
      phone(
        108,
        6,
        184,
        334,
        '#7fd0f5',
        shape('M118 330V236L166 180 206 232 238 200 282 250V318Q282 330 270 330Z', '#2f8f6b') +
          circle(152, 96, 20, '#ffd86b') +
          box(174, 14, 52, 11, INK, 5) +
          words('9:41', 200, 70, 34, '#fff'),
      ) +
      '<clipPath id="kc">' +
      box(117, 15, 166, 316, '#000', 16) +
      '</clipPath><g clip-path="url(#kc)">' +
      r
        .slice(0, n)
        .map((s, j) => {
          const a = ((j * 137.5 + s[0] * 20) * PI) / 180;
          const l = 60 + s[1] * 230;
          const p = [[X, Y]];
          for (let i = 1; i <= 4; i++) {
            const b = a + (i % 2 ? 1 : -1) * (0.12 + s[2] * 0.2);
            p.push([p[i - 1][0] + (Math.cos(b) * l) / 4, p[i - 1][1] + (Math.sin(b) * l) / 4]);
          }
          return (
            stroke(pathThrough(p), '#fff', 3.6) +
            stroke(pathThrough(p), INK, 1.2, opacity(0.6)) +
            (j % 3 === 0
              ? stroke(
                  pathThrough([
                    p[2],
                    [p[2][0] + 20 * Math.sin(a), p[2][1] - 26 * Math.cos(a)],
                    [p[3][0] + 30 * Math.sin(a), p[3][1] - 34 * Math.cos(a)],
                  ]),
                  '#fff',
                  2.6,
                )
              : '')
          );
        })
        .join('') +
      (n > 2 ? circle(X, Y, 5 + n * 0.9, '#fff', opacity(0.9)) : '') +
      '</g>' +
      (t > 0.7
        ? group(
            box(-34, -11, 68, 22, '#f3c9a0', 11) +
              box(-13, -11, 26, 22, '#e2ae7d') +
              circle(-5, -3, 2, INK, opacity(0.4)) +
              circle(5, -3, 2, INK, opacity(0.4)) +
              circle(-5, 4, 2, INK, opacity(0.4)) +
              circle(5, 4, 2, INK, opacity(0.4)),
            150,
            286,
            smoothStep(0.7, 0.8, t),
            -28,
          )
        : '')
    );
  },

  queue: (t) => {
    const n = 1 + Math.round(29 * t ** 1.2);
    const R = [
      [340, 0.72],
      [282, 0.64],
      [228, 0.56],
      [178, 0.49],
    ];
    const p = [];
    for (let j = 0; j < n; j++) {
      const r = Math.floor(j / 8);
      const c = r % 2 ? 7 - (j % 8) : j % 8;
      p.push([258 - c * 33 + (r % 2 ? 10 : 0), R[r][0], R[r][1], j]);
    }
    return (
      shadow(338, 58) +
      box(288, 168, 102, 172, '#fff', 5) +
      box(288, 250, 102, 90, '#ff9ec7') +
      shade('M356 168H390V340H342Z') +
      person(338, 256, 0.62, {
        shirt: '#fff',
        legs: 0,
        mood: 1,
        look: -1,
        arms: [30, 30],
        hairColor: '#fff',
      }) +
      box(280, 244, 118, 13, '#8a4b2f', 4) +
      shape(
        'M278 118H400L408 168Q396 184 384 168 372 184 360 168 348 184 336 168 324 184 312 168 300 184 288 168 278 184 270 168Z',
        '#e8432e',
      ) +
      shape('M300 118H322L324 168Q312 184 300 168ZM344 118H366L372 168Q360 184 348 168Z', '#fff') +
      group(
        shape('M-11 0H11L0 34Z', '#d9a066') +
          circle(0, -6, 14, '#ff9ec7') +
          circle(-3, -18, 10, '#fff3d0'),
        338,
        92,
        1.05,
      ) +
      p
        .reverse()
        .map((a) =>
          person(a[0], a[1], a[2], {
            shirt: COLORS[(a[3] * 3) % 8],
            trousers: a[3] % 2 ? SHADE : '#5b3a78',
            skin: SKIN[(a[3] * 3) % 4],
            hairColor: HAIR[(a[3] * 5) % 4],
            mood: lerp(0.7, -0.8, Math.min(1, a[3] / 14)),
            look: a[3] >= 8 && a[3] < 16 ? -1 : 1,
          }),
        )
        .join('')
    );
  },

  road: (t) => {
    const n = 1 + Math.round(11 * t);
    const a = 6 + n * 3.4;
    const b = 34 + n * 30;
    const h = 138;
    const x = (i, v) => 200 + ((i / n) * 2 - 1) * lerp(a, b, v);
    const C = ['#e8432e', '#ffc629', '#3d6bff', '#fff', '#2fa36b', '#8e5bd0'];
    const car = (X, v, c, back) => {
      const k = lerp(0.16, 1, v);
      return group(
        box(-26, -26, 52, 24, c, 7) +
          shape('M-19-24-13-44H13L19-24Z', c) +
          shape('M-14-26-10-40H10L14-26Z', '#cfe8ff') +
          box(-24, -4, 12, 9, INK, 3) +
          box(12, -4, 12, 9, INK, 3) +
          circle(-18, -15, 4, back ? '#ff5a4e' : '#fff6c9') +
          circle(18, -15, 4, back ? '#ff5a4e' : '#fff6c9'),
        X,
        h + v * (354 - h) - 6,
        k,
      );
    };
    return (
      shape(
        `M-1200 ${h + 8}H-400Q-120 ${h - 40} 90 ${h}T420 ${h - 6} 800 ${h}H1600V356H-1200Z`,
        '#7cc35c',
      ) +
      shape(`M${200 - a} ${h}H${200 + a}L${200 + b} 356H${200 - b}Z`, '#4b4560') +
      stroke(
        `M${200 - a + 1} ${h}L${200 - b + 6} 356M${200 + a - 1} ${h}L${200 + b - 6} 356`,
        '#fff',
        3.5,
      ) +
      repeat(n - 1, (i) => {
        const j = i + 1;
        const m = Math.abs(j - n / 2) < 0.51 && n > 1;
        return m
          ? stroke(`M${x(j, 0)} ${h}L${x(j, 1)} 356`, '#ffc629', 4)
          : stroke(`M${x(j, 0)} ${h}L${x(j, 1)} 356`, '#fff', 2.6, 'stroke-dasharray="13 15"');
      }) +
      [
        [-1, 0.12],
        [1, 0.2],
        [-1, 0.34],
        [1, 0.5],
        [-1, 0.62],
      ]
        .map((q) => {
          const v = q[1];
          const X = 200 + q[0] * (lerp(a, b, v) + 20 + 70 * v);
          return X < -60 || X > 460 ? '' : firTree(X, h + v * (354 - h), 0.3 + v * 1.1);
        })
        .join('') +
      scatter(29, 14)
        .slice(0, Math.max(1, n * 1.15))
        .map((s, j) => [0.1 + s[1] * 0.8, j])
        .sort((u, v) => u[0] - v[0])
        .map(([v, j]) => {
          const i = (j * 5 + 1) % n;
          return car(x(i + 0.5, v), v, C[j % 6], i >= n / 2);
        })
        .join('') +
      (t > 0.5
        ? group(
            box(-70, -36, 140, 54, '#1f7d50', 7) +
              stroke('M-62-28H62V10H-62Z', '#fff', 2.5) +
              stroke(
                'M0 2V-20M-9-11 0-21 9-11M-36 2V-20M-45-11-36-21-27-11M36 2V-20M27-11 36-21 45-11',
                '#fff',
                4,
              ),
            200,
            62,
            smoothStep(0.5, 0.7, t),
          )
        : '')
    );
  },

  beard: (t) => {
    const l = lerp(-4, 74, smoothStep(0.12, 1, t));
    const h = HAIR[1];
    const o = smoothStep(0.1, 0.42, t);
    return (
      shape('M30 372Q44 300 200 300T370 372Z', '#2fa36b') +
      box(166, 250, 68, 64, SKIN[0]) +
      head(200, 146, 112, {
        skin: SKIN[0],
        hairColor: h,
        big: 1,
        look: 0.2,
        mood: 1,
        nose: 1,
        over:
          scatter(50, 120)
            .map((s) => {
              const a = (s[0] * 1.3 - 0.15) * PI;
              const r = 66 + s[1] * 36;
              const x = Math.cos(a) * r * 0.96;
              const y = 8 + Math.sin(a) * r;
              return y < 20 || (Math.abs(x) < 40 && y < 76)
                ? ''
                : circle(x, y, 2.6, h, opacity(0.75 * smoothStep(0, 0.12, t)));
            })
            .join('') +
          shape(
            `M-100 2C-94 24-90 ${60 + l * 0.3} ${-64 - l * 0.06} ${86 + l * 0.7}Q-34 ${114 + l} 0 ${116 + l * 1.12}T${64 + l * 0.06} ${86 + l * 0.7}C90 ${60 + l * 0.3} 94 24 100 2 88 26 72 30 54 32 30 14-30 14-54 32-72 30-88 26-100 2Z`,
            h,
            opacity(o),
          ) +
          (o > 0.2
            ? stroke(
                `M-40 ${92 + l * 0.4}q6 ${16 + l * 0.3} 14 ${20 + l * 0.4}M0 ${96 + l * 0.4}v${16 + l * 0.5}M40 ${92 + l * 0.4}q-6 ${16 + l * 0.3}-14 ${20 + l * 0.4}`,
                '#4e2a16',
                4,
                opacity(o * 0.7),
              )
            : '') +
          ellipse(0, 60, 39, 19, SKIN[0], opacity(o)) +
          stroke('M-30 46Q0 80 30 46', INK, 8) +
          shape(
            `M0 32C-20 22-46 34-58 ${52 + l * 0.1}-36 50-16 48 0 42 16 48 36 50 58 ${52 + l * 0.1} 46 34 20 22 0 32Z`,
            '#4e2a16',
            opacity(smoothStep(0.2, 0.5, t)),
          ),
      })
    );
  },

  guest: (t) => {
    const n = 1 + Math.round(9 * t);
    const s = smoothStep(0.15, 0.7, t);
    const k = mixColors('#8fd3f4', '#141a4a', s);
    return (
      box(30, 16, 96, 104, '#fff', 8) +
      box(38, 24, 80, 88, k, 3) +
      circle(lerp(98, 70, t), lerp(44, 140, s), 14, '#ffc629', s < 0.9 ? '' : opacity(0)) +
      (s > 0.5
        ? shape(
            'M88 44A20 20 0 1 0 102 72 24 24 0 0 1 88 44Z',
            '#fff6c9',
            opacity(smoothStep(0.5, 0.9, s)),
          ) +
          circle(58, 46, 2.4, '#fff') +
          circle(66, 84, 2, '#fff') +
          circle(106, 36, 2, '#fff')
        : '') +
      stroke('M78 24V112M38 68H118', '#fff', 5) +
      shadow(150, 140) +
      box(34, 160, 220, 120, '#d98324', 26) +
      person(150, 338, 1.18, {
        shirt: t > 0.8 ? '#8fb4e8' : '#8e5bd0',
        skin: SKIN[2],
        hairColor: HAIR[3],
        legs: 0,
        mood: 1.2,
        arms: [62, 62],
        eye: t > 0.72 ? 0.2 : 1,
        extra: '',
      }) +
      box(44, 262, 200, 48, '#f0a04a', 12) +
      box(14, 206, 46, 108, '#f0a04a', 20) +
      box(230, 206, 46, 108, '#f0a04a', 20) +
      shade('M262 206Q276 208 276 226V296Q276 314 256 314H250Q268 260 262 206Z') +
      (t > 0.8
        ? shape('M118 158Q150 118 184 158Z', '#8fb4e8') +
          circle(196, 150, 9, '#fff') +
          stroke('M170 138Q190 134 196 150', '#8fb4e8', 8)
        : '') +
      box(60, 318, 120, 10, '#8a4b2f', 4) +
      stroke('M74 328V346M166 328V346', '#5d2c1c', 8) +
      repeat(n, (j) => ellipse(92, 315 - j * 7, 25, 5, j % 2 ? '#dfe6f5' : '#fff')) +
      shape('M136 298H162L158 318H140Z', '#e8432e') +
      person(334, 340, 1.3, {
        shirt: '#3d6bff',
        arms: t > 0.5 ? [-40, -40] : [12, 14],
        look: -1,
        mood: lerp(1, -1, smoothStep(0.1, 0.75, t)),
        red: smoothStep(0.6, 1, t),
        brow: 0,
      }) +
      (t > 0.6 ? stroke('M306 148l22 8M362 148l-22 8', INK, 5) : '')
    );
  },
};
