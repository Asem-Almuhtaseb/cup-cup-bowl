// The ten pictures of day 10. See kit.js for the drawing functions.
import {
  box,
  circle,
  colorAt,
  ellipse,
  GROUND,
  group,
  HAIR,
  head,
  INK,
  lerp,
  mixColors,
  opacity,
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
  octopus: (t) => {
    const c = (l = 1) =>
      `oklch(${lerp(0.62, 0.56, t) * l} ${lerp(0.19, 0.21, t)} ${lerp(256, 312, t)})`;
    const leg = (d, l) => stroke(d, c(l), 27);
    return (
      shadow(200, 150, 344) +
      leg('M150 220C120 270 60 250 44 288 34 318 70 330 82 308', 0.84) +
      leg('M250 220C280 270 340 250 356 288 366 318 330 330 318 308', 0.84) +
      leg('M168 232C150 300 110 288 104 322 104 342 134 344 140 324', 1) +
      leg('M232 232C250 300 290 288 296 322 296 342 266 344 260 324', 1) +
      leg('M190 236C190 290 166 300 172 330', 0.92) +
      leg('M210 236C210 290 234 300 228 330', 0.92) +
      [
        [62, 268],
        [92, 254],
        [338, 268],
        [308, 254],
        [132, 288],
        [268, 288],
      ]
        .map((p) => circle(p[0], p[1], 5, '#fff', opacity(0.5)))
        .join('') +
      shape(
        'M112 150C108 66 148 22 200 22S292 66 288 150C286 196 262 246 200 246S114 196 112 150Z',
        c(),
      ) +
      shade(
        'M236 32C280 52 290 104 288 150 286 196 262 246 200 246 250 216 268 110 236 32Z',
        0.18,
      ) +
      ellipse(152, 70, 17, 28, '#fff', 'opacity=".35" transform="rotate(24 152 70)"') +
      circle(162, 152, 25, '#fff') +
      circle(238, 152, 25, '#fff') +
      circle(167, 155, 13, INK) +
      circle(233, 155, 13, INK) +
      circle(171, 150, 4.5, '#fff') +
      circle(237, 150, 4.5, '#fff') +
      stroke('M176 198Q200 220 224 198', INK, 8) +
      circle(134, 190, 11, '#ff86ba', opacity(0.6)) +
      circle(266, 190, 11, '#ff86ba', opacity(0.6))
    );
  },

  croc: (t) => {
    const k = lerp(0.52, 0.98, t);
    const c = colorAt(t, [
      [0, '#8fd14f'],
      [1, '#3f8f4a'],
    ]);
    const d = colorAt(t, [
      [0, '#6aa835'],
      [1, '#2a6b38'],
    ]);
    const j = lerp(36, 104, t);
    const h = lerp(20, 30, t);
    const z = smoothStep(0.35, 0.65, t);
    return (
      GROUND +
      ellipse(196, 322, lerp(100, 190, t), 8, INK, opacity(0.2)) +
      (t > 0.5
        ? group(
            ellipse(0, 0, 14, 10, '#fff') +
              circle(11, -9, 6.5, '#fff') +
              shape('M16-10 26-7 16-6Z', '#ff7a1a') +
              circle(12, -10, 1.6, INK) +
              stroke('M-3 9v9M3 9v9', '#ff7a1a', 2.4) +
              shape('M-12-2-24-8-14 4Z', '#cfe0f2'),
            236,
            lerp(262, 238, t),
            1,
            0,
            opacity(smoothStep(0.5, 0.65, t)),
          )
        : '') +
      group(
        [
          [-52, d],
          [44, d],
          [-34, c],
          [62, c],
        ]
          .map((q, i) =>
            stroke(
              `M${q[0]}-24 ${q[0] + (i % 2 ? 14 : -12)}-10 ${q[0] + (i % 2 ? 8 : -8)} 0h-14`,
              q[1],
              15,
            ),
          )
          .join('') +
          shape(
            `M-70-46C-20-${54 + h * 0.4} 50-${54 + h * 0.5} 92-44 130-40 164-30 190-4 150-14 118-14 90-16 40-6-30-6-70-16Z`,
            c,
          ) +
          shape('M-70-26C-20-14 50-14 100-24L90-14C40-4-30-4-70-14Z', '#eef5c9', opacity(0.8)) +
          repeat(8, (i) =>
            shape(
              `M${-46 + i * 24}-${50 + Math.sin((i / 7) * PI) * h * 0.42}l8-${lerp(5, 15, t)} 9 ${lerp(5, 14, t)}Z`,
              d,
            ),
          ) +
          shape(
            `M-66-50C-84-${62 + h * 0.2}-104-${60 + h * 0.1}-110-44L${-110 - j}-${lerp(34, 31, t)}Q${-120 - j}-26 ${-110 - j}-22L-66-14Z`,
            c,
          ) +
          shape(`M${-108 - j}-21L-66-16-70-4C-92-2 ${-100 - j * 0.6}-6 ${-106 - j}-12Z`, d) +
          (z
            ? repeat(7, (i) =>
                shape(`M${-100 - j + (i * (j + 24)) / 7}-22l4.5 ${9 * z} 4.5-${9 * z}Z`, '#fff'),
              )
            : '') +
          circle(-92, -56, lerp(12, 11, t), c) +
          circle(-93, -57, 8, '#ffe680') +
          ellipse(-94, -57, 2.6, 6, INK) +
          circle(-104 - j, -31, 2.6, INK),
        lerp(222, 232, t),
        320,
        k,
      )
    );
  },

  bag: (t) => {
    const h = lerp(112, 164, t);
    const y = 332 - h;
    const b = lerp(0, 30, t);
    const g = smoothStep(0.72, 0.86, t);
    const o = smoothStep(0.25, 0.7, t);
    return (
      shadow(200, 160) +
      (g
        ? ''
        : stroke(
            `M166 ${y}V${y - 24}Q166 ${y - 34} 176 ${y - 34}H224Q234 ${y - 34} 234 ${y - 24}V${y}`,
            INK,
            11,
            opacity(1 - g),
          )) +
      (o
        ? [
            ['#ffc629', 86, -16],
            ['#ff86ba', 128, 10],
            ['#2fa36b', 262, -12],
            ['#8e5bd0', 304, 16],
            ['#ff7a1a', 222, 6],
          ]
            .map((q, j) =>
              o * 5 > j
                ? group(
                    j % 2
                      ? shape('M-14-26H14V8Q14 18 4 18H-18Z', q[0]) +
                          stroke('M-14-18H14', '#fff', 5)
                      : shape('M-22 12V-14Q-8-28 6-16T28-10V12Z', q[0]),
                    q[1],
                    y + lerp(14, -2, o) - b * 0.3,
                    1.1,
                    q[2],
                  )
                : '',
            )
            .join('')
        : '') +
      shape(
        `M54 ${y + 44}Q54 ${y + 16 - b * 0.5} 82 ${y + 14 - b * 0.4}Q200 ${y - b * 0.7} 318 ${y + 14 - b * 0.4}Q346 ${y + 16 - b * 0.5} 346 ${y + 44}V${y + h * 0.5}H54Z`,
        '#e8432e',
      ) +
      shape(
        `M54 ${y + h * 0.5 + lerp(4, 16, t)}H346V306Q346 332 320 332H80Q54 332 54 306Z`,
        '#e8432e',
      ) +
      shade(
        `M286 ${y + 10}H318Q346 ${y + 16} 346 ${y + 44}V306Q346 332 320 332H270Q300 ${y + h * 0.6} 286 ${y + 10}Z`,
        0.16,
      ) +
      box(54, y + h * 0.5, 292, lerp(5, 17, t), '#5a1026') +
      stroke(
        `M60 ${y + h * 0.5 + lerp(3, 8, t)}H340`,
        '#ffc629',
        lerp(4, 8, t),
        'stroke-dasharray="3 8"',
      ) +
      box(98, y + 10 - b * 0.5, 20, 322 - y + b * 0.5, '#8a1f14') +
      box(282, y + 10 - b * 0.5, 20, 322 - y + b * 0.5, '#8a1f14') +
      box(94, y + h * 0.5 - 8, 28, 24, '#ffc629', 4) +
      box(278, y + h * 0.5 - 8, 28, 24, '#ffc629', 4) +
      circle(158, 304, 14, '#ffc629') +
      box(206, 288, 46, 28, '#fff', 4) +
      words('TOKYO', 229, 307, 12, '#e8432e') +
      box(80, 328, 30, 12, INK, 4) +
      box(290, 328, 30, 12, INK, 4) +
      (g
        ? group(
            stroke('M-14-4Q-44-8-46 52M14-4Q44-8 46 52', SHADE, 23) +
              ellipse(-54, 60, 19, 10, INK) +
              ellipse(54, 60, 19, 10, INK) +
              person(0, 44, 1.1, {
                shirt: '#3d6bff',
                mood: -0.7,
                eye: 0.2,
                red: 1,
                arms: [34, 34],
                legs: 0,
              }),
            200,
            lerp(y - 60, y + 4, g),
            1,
            0,
            opacity(g * 2),
          )
        : '')
    );
  },

  snowman: (t) => {
    const a = lerp(34, 70, smoothStep(0, 0.35, t));
    const b = 48 * smoothStep(0.28, 0.55, t);
    const c = 35 * smoothStep(0.5, 0.72, t);
    const e = smoothStep(0.72, 0.8, t);
    const n = smoothStep(0.78, 0.86, t);
    const h = smoothStep(0.88, 0.97, t);
    const m = smoothStep(0.82, 0.92, t);
    const y1 = 318 - a * 0.92;
    const y2 = y1 - a * 0.78 - b * 0.6;
    const y3 = y2 - b * 0.8 - c * 0.62;
    const ball = (x, y, r) =>
      r > 7
        ? circle(x, y, r, '#fff') +
          shade(
            `M${x + r * 0.4} ${y - r * 0.916}A${r} ${r} 0 0 1 ${x - r * 0.1} ${y + r * 0.995}Q${x + r * 0.9} ${y + r * 0.2} ${x + r * 0.4} ${y - r * 0.916}Z`,
            0.14,
          )
        : '';
    return (
      scatter(58, 40)
        .map((s) => circle(s[0] * 520 - 60, s[1] * 300, 2 + s[2] * 3.4, '#fff', opacity(0.9)))
        .join('') +
      shape('M-1200 316H-400Q-160 292 60 312T430 308 800 316H1600V356H-1200Z', '#eef5ff') +
      ellipse(206, 322, a * 1.1, 9, INK, opacity(0.15)) +
      (m
        ? stroke(
            `M${200 - b * 0.8} ${y2 - 6}L${200 - b * 0.8 - 52 * m} ${y2 - 44 * m}M${200 + b * 0.8} ${y2 - 6}L${200 + b * 0.8 + 52 * m} ${y2 - 52 * m}M${200 - b * 0.8 - 34 * m} ${y2 - 28 * m}l-14-2M${200 + b * 0.8 + 34 * m} ${y2 - 36 * m}l16 0`,
            '#6b4224',
            7,
            opacity(m),
          )
        : '') +
      ball(200, y1, a) +
      ball(200, y2, b) +
      ball(200, y3, c) +
      (b > 44
        ? [0, 1, 2].map((j) => circle(200, y2 - 14 + j * 20, 5, INK, opacity(e))).join('')
        : '') +
      (e
        ? circle(186, y3 - 8, 5, INK, opacity(e)) +
          circle(214, y3 - 8, 5, INK, opacity(e)) +
          stroke(
            `M184 ${y3 + 14}Q200 ${y3 + 25} 216 ${y3 + 14}`,
            INK,
            5,
            opacity(e) + ' stroke-dasharray=".1 8"',
          )
        : '') +
      (n ? shape(`M200 ${y3 - 2}L${200 + 46 * n} ${y3 + 5} 200 ${y3 + 9}Z`, '#ff7a1a') : '') +
      (h
        ? group(
            box(-44, -6, 88, 11, INK, 5) +
              box(-29, -58, 58, 54, INK, 5) +
              box(-29, -20, 58, 12, '#e8432e'),
            200,
            lerp(y3 - 90, y3 - 32, h),
            1,
            -6,
            opacity(h),
          )
        : '') +
      (m
        ? stroke(
            `M${200 - 34} ${y3 + c * 0.86}Q200 ${y3 + c * 1.2} ${200 + 34} ${y3 + c * 0.86}M222 ${y3 + c}l12 40`,
            '#e8432e',
            14,
            opacity(m),
          )
        : '')
    );
  },

  call: (t) => {
    const s = smoothStep(0.35, 0.62, t);
    const g = smoothStep(0.78, 0.9, t);
    const r = lerp(0, t > 0.1 ? 3 : 0, Math.sin(t * 60));
    return (
      (t < 0.4 ? sun(56, lerp(60, 150, t * 2.4), 22, '#ff9f5a') : '') +
      (t > 0.32
        ? group(
            shape(
              'M72 34A34 34 0 1 0 98 86 41 41 0 0 1 72 34Z',
              '#fff3c4',
              opacity(smoothStep(0.32, 0.5, t)),
            ),
            272,
            0,
          ) +
          [
            [34, 140],
            [112, 30],
            [346, 60],
            [366, 150],
            [330, 250],
            [40, 230],
          ]
            .map((p) => circle(p[0], p[1], 3, '#ffc629', opacity(smoothStep(0.4, 0.6, t))))
            .join('')
        : '') +
      stroke(
        'M80 150Q62 176 80 202M58 138Q32 176 58 214M320 150Q338 176 320 202M342 138Q368 176 342 214',
        '#2fa36b',
        7,
        opacity(0.9),
      ) +
      shadow(200, 100) +
      group(
        phone(
          -98,
          -168,
          196,
          336,
          mixColors('#8fd3f4', '#2a2f6b', smoothStep(0.1, 0.6, t)),
          box(-24, -158, 48, 10, INK, 5),
        ),
        200,
        172,
        1,
        r,
      ) +
      circle(200, 132, 62, mixColors('#ffffff', '#4a4f94', smoothStep(0.2, 0.6, t))) +
      '<clipPath id="cp"><circle cx="200" cy="132" r="62"/></clipPath><g clip-path="url(#cp)">' +
      shape('M132 204Q136 170 200 170T268 204Z', '#ff86ba') +
      head(200, 136, 36, {
        skin: SKIN[1],
        hairColor: HAIR[1],
        eye: g ? 1 : 1 - s,
        mood: g ? -1 : lerp(1, 0.1, s),
        red: g,
      }) +
      (s > 0.6
        ? shape('M162 118Q200 66 238 118Z', '#8e5bd0') +
          shape('M210 90Q252 84 256 124L244 126Q238 104 214 104Z', '#8e5bd0') +
          circle(250, 128, 8, '#fff') +
          stroke('M163 119Q200 104 237 119', '#fff', 9)
        : '') +
      (g ? stroke('M172 124l20 8M228 124l-20 8', INK, 5.5) : '') +
      '</g>' +
      words(g ? 'What?!' : s > 0.6 ? 'z z z' : 'Hello!', 200, 232, 29, '#fff') +
      circle(156, 284, 23, '#e8432e') +
      circle(244, 284, 23, '#2fa36b') +
      stroke('M146 288Q156 278 166 288', '#fff', 7) +
      stroke('M236 276Q234 292 252 292', '#fff', 7)
    );
  },

  balloon: (t) => {
    const r = lerp(15, 120, t);
    const w = smoothStep(0.7, 1, t);
    const X = 134;
    const Y = 262;
    const a = (-52 * PI) / 180;
    const x = X + Math.cos(a) * (r * 1.1 + 10);
    const y = Y + Math.sin(a) * (r * 1.1 + 10);
    const q = Math.sin(t * 90) * w * 3;
    return (
      shape('M-20 380Q-14 322 74 322T166 380Z', '#2fa36b') +
      head(74, 262, 62, {
        skin: SKIN[0],
        hairColor: HAIR[2],
        look: 1,
        up: -0.7,
        big: t > 0.45 ? 1 : 0,
        mood: -0.05,
        nose: 0,
        red: 0.5 + 0.9 * t,
        over:
          (t > 0.3
            ? circle(-62, 40, lerp(20, 34, t), SKIN[0]) +
              circle(64, 40, lerp(20, 34, t), SKIN[0]) +
              circle(-62, 38, lerp(14, 24, t), '#ff5a4e', opacity(0.35 + 0.4 * t)) +
              circle(64, 38, lerp(14, 24, t), '#ff5a4e', opacity(0.35 + 0.4 * t))
            : '') + (t > 0.62 ? stroke('M-60-44-24-34M60-44 24-34', INK, 9) : ''),
      }) +
      stroke(`M80 297 ${X} ${Y}`, '#c9281a', 9) +
      group(
        shape(
          `M0 ${r * 1.12}C-${r * 0.7} ${r * 0.86}-${r} ${r * 0.3}-${r}-${r * 0.16}C-${r}-${r * 0.74}-${r * 0.56}-${r * 1.06} 0-${r * 1.06}S${r}-${r * 0.74} ${r}-${r * 0.16}C${r} ${r * 0.3} ${r * 0.7} ${r * 0.86} 0 ${r * 1.12}Z`,
          mixColors('#e8432e', '#ff8d7a', w),
          opacity(1 - 0.16 * w),
        ) +
          shape(`M-9 ${r * 1.18}L0 ${r * 1.06} 9 ${r * 1.18}Z`, '#c9281a') +
          ellipse(
            -r * 0.4,
            -r * 0.5,
            r * 0.17,
            r * 0.3,
            '#fff',
            `opacity=".6" transform="rotate(28 ${-r * 0.4} ${-r * 0.5})"`,
          ) +
          (r > 40
            ? ellipse(-r * 0.2, -r * 0.1, r * 0.08, r * 0.11, INK) +
              ellipse(r * 0.24, -r * 0.1, r * 0.08, r * 0.11, INK) +
              stroke(
                `M-${r * 0.16} ${r * 0.24 - r * 0.08 * (w * 2 - 1)}Q${r * 0.03} ${r * 0.24 + r * 0.16 * (1 - w * 2)} ${r * 0.22} ${r * 0.24 - r * 0.08 * (w * 2 - 1)}`,
                INK,
                r * 0.05,
              )
            : ''),
        x + q,
        y,
        1,
        38,
      ) +
      (t > 0.78 ? waterDrop(18, 190, 1.3) + waterDrop(136, 196, 1) : '') +
      (w > 0.2
        ? stroke(
            `M${x + r + 14} ${y - 20}l16-6M${x + r + 16} ${y + 6}h18M${x + r * 0.6} ${y - r - 14}l8-16M${x - 10} ${y - r - 18}v-16`,
            '#fff',
            6,
            opacity(w),
          )
        : '')
    );
  },

  fish: (t) => {
    const n = 1 + Math.round(29 * t);
    const r = scatter(26, 30);
    const C = ['#ff7a1a', '#ffc629', '#ff86ba', '#8e5bd0', '#fff', '#e8432e'];
    const p = [[200, 190]];
    for (let j = 1; j < 30; j++)
      p.push([70 + ((j * 97 + r[j][0] * 30) % 262), 96 + ((j * 61 + r[j][1] * 26) % 186)]);
    return (
      shadow(200, 186, 346) +
      box(26, 46, 348, 296, '#5bb8ee', 16) +
      box(26, 46, 348, 26, '#ffd9b8', 0, opacity(0)) +
      shape(
        'M26 74Q60 66 94 74T162 74 230 74 298 74 374 74V60Q374 46 358 46H42Q26 46 26 60Z',
        '#fff',
        opacity(0.55),
      ) +
      shape('M26 304Q110 288 200 302T374 298V326Q374 342 358 342H42Q26 342 26 326Z', '#ffd98a') +
      stroke('M62 304Q50 262 66 232T58 172M86 306Q98 272 84 246T94 204', '#2fa36b', 9) +
      stroke('M344 302Q356 268 340 240T350 196', '#2fa36b', 9) +
      group(
        shape('M-34 0V-44H-22V-34H-10V-44H10V-34H22V-44H34V0Z', '#b97fd9') +
          shape('M-9 0V-14Q0-26 9-14V0Z', '#5b3a78'),
        284,
        306,
        1,
      ) +
      p
        .slice(0, n)
        .map((q, j) => {
          const f = j % 2 ? 1 : -1;
          const k = (j ? 0.78 + r[j][2] * 0.4 : 1.25) * lerp(1, 0.94, t);
          const c = C[j % 6];
          const m = lerp(1, -1, smoothStep(0.15, 0.7, t));
          return group(
            shape('M20 0 42-17Q38 0 42 17Z', c) +
              ellipse(0, 0, 28, 18, c) +
              shape('M-4-17Q8-30 16-13Z', c) +
              shade('M8-17Q28-12 28 0T8 17Q20 0 8-17Z', 0.16) +
              circle(-13, -4, 5.4, '#fff') +
              circle(-14, -4, 2.8, INK) +
              stroke(`M-25 ${5 - m}Q-20 ${6 + m * 4}-15 ${6 - m * 2}`, INK, 2.4),
            q[0],
            q[1],
            `${f * k} ${k}`,
          );
        })
        .join('') +
      [
        [120, 120, 5],
        [128, 98, 7],
        [250, 110, 5],
        [262, 90, 8],
        [190, 84, 5],
      ]
        .map((q) => circle(q[0], q[1], q[2], '#fff', opacity(0.6)))
        .join('') +
      box(26, 46, 348, 296, 'none', 16, 'stroke="#fff" stroke-width="9"') +
      stroke('M46 92V240', '#fff', 9, opacity(0.6)) +
      box(18, 36, 364, 16, INK, 8)
    );
  },

  robot: (t) => {
    const c = colorAt(t, [
      [0, '#a9b8d6'],
      [0.45, '#c9b8b8'],
      [1, SKIN[0]],
    ]);
    const m = 1 - smoothStep(0.15, 0.7, t);
    const h = smoothStep(0.5, 0.8, t);
    const e = smoothStep(0.3, 0.62, t);
    const r = lerp(20, 112, t);
    const M = opacity(m);
    return (
      stroke('M200 66V24', '#6f7da3', 9, M) +
      circle(200, 20, 12 * m, '#e8432e') +
      shape(
        `M${lerp(66, 30, t)} 372V${lerp(316, 340, t)}Q${lerp(66, 44, t)} 300 ${lerp(84, 140, t)} 300H${lerp(316, 260, t)}Q${lerp(334, 356, t)} 300 ${lerp(334, 370, t)} ${lerp(316, 340, t)}V372Z`,
        mixColors('#6f7da3', '#3d6bff', smoothStep(0.3, 0.7, t)),
      ) +
      box(168, 262, 64, 50, c, 8) +
      [222, 178].map((x, j) => stroke(`M172 ${274 + j * 14}H228`, '#6f7da3', 4, M)).join('') +
      box(62, 142, 30, 62, mixColors('#6f7da3', SKIN[0], t), lerp(6, 15, t)) +
      box(308, 142, 30, 62, mixColors('#6f7da3', SKIN[0], t), lerp(6, 15, t)) +
      box(82, 62, 236, 214, c, r) +
      `<clipPath id="rb">` +
      box(82, 62, 236, 214, '#000', r) +
      '</clipPath><g clip-path="url(#rb)">' +
      shade('M262 50C312 120 306 230 206 290H330V50Z', 0.14) +
      shape(
        'M60 166V40H340V166C322 122 298 108 270 102 220 116 170 112 130 98 100 110 78 128 60 166Z',
        HAIR[1],
        opacity(h),
      ) +
      '</g>' +
      stroke('M100 82h14M286 82h14M100 256h14M286 256h14', '#6f7da3', 7, M) +
      stroke('M82 218H128V244M318 218H272V244', '#6f7da3', 4, M) +
      [158, 242]
        .map(
          (x) =>
            box(
              x - lerp(28, 25, e),
              lerp(136, 134, e),
              lerp(56, 50, e),
              lerp(44, 54, e),
              mixColors('#1d1033', '#ffffff', e),
              lerp(8, 25, e),
            ) +
            circle(x + 4 * e, 161, lerp(13, 11, e), mixColors('#4ff0c0', '#1d1033', e)) +
            circle(x + 8 * e, 156, 4 * e, '#fff'),
        )
        .join('') +
      (h
        ? stroke('M136 122Q156 110 178 120M222 120Q244 110 264 122', HAIR[1], 8, opacity(h))
        : '') +
      stroke('M194 192Q200 199 207 192', INK, 6, opacity(0.55 * e)) +
      (m > 0
        ? box(142, 218, 116, 30, '#1d1033', 6, M) +
          repeat(6, (j) => box(150 + j * 17.4, 223, 12, 20, '#4ff0c0', 2, M))
        : '') +
      stroke(
        `M160 ${lerp(232, 226, t)}Q200 ${lerp(232, 258, t)} 240 ${lerp(232, 226, t)}`,
        INK,
        9,
        opacity(smoothStep(0.35, 0.7, t)),
      ) +
      circle(126, 206, 17, '#ff5a4e', opacity(0.3 * h)) +
      circle(274, 206, 17, '#ff5a4e', opacity(0.3 * h))
    );
  },

  paste: (t) => {
    const v = 1 - t;
    const x = lerp(34, 212, t ** 1.15);
    const h = lerp(66, 13, smoothStep(0.1, 1, t));
    const R = lerp(0, 40, smoothStep(0.08, 0.95, t));
    const y = 190;
    return (
      shadow(210, 170, 300) +
      shape(
        `M${x + R * 0.6} ${y - lerp(58, 15, t)}L292 ${y - h * 0.98}Q314 ${y - h * 0.9} 316 ${y - 24}V${y + 24}Q314 ${y + h * 0.9} 292 ${y + h * 0.98}L${x + R * 0.6} ${y + lerp(58, 15, t)}Z`,
        '#fff',
      ) +
      shape(
        `M${x + R * 0.6} ${y + lerp(18, 5, t)}L316 ${y + 8}V${y + 24}Q314 ${y + h * 0.9} 292 ${y + h * 0.98}L${x + R * 0.6} ${y + lerp(58, 15, t)}Z`,
        '#c9d6ee',
      ) +
      shape(
        `M${x + R * 0.6} ${y - lerp(30, 7, t)}Q${lerp(170, 260, t)} ${y - h * 0.9} 304 ${y - h * 0.42}V${y - h * 0.1}Q${lerp(170, 260, t)} ${y - h * 0.36} ${x + R * 0.6} ${y + lerp(8, 3, t)}Z`,
        '#e8432e',
      ) +
      (t < 0.72
        ? words(
            'smile',
            lerp(196, 262, t),
            y + lerp(28, 12, t),
            lerp(38, 15, t),
            '#3d6bff',
            opacity(1 - smoothStep(0.55, 0.72, t)),
          )
        : '') +
      (R > 4
        ? circle(x + R * 0.4, y - 2, R, '#fff') +
          stroke(
            `M${x + R * 0.4} ${y - 2}m-${R * 0.62} 0a${R * 0.62} ${R * 0.62} 0 1 1 ${R * 0.62} ${R * 0.62}a${R * 0.34} ${R * 0.34} 0 1 1 ${R * 0.1}-${R * 0.6}`,
            '#9fb2d8',
            4.5,
          ) +
          stroke(
            `M${x + R * 0.4} ${y - 2}m-${R} 0a${R} ${R} 0 1 0 ${R * 2} 0a${R} ${R} 0 1 0-${R * 2} 0`,
            '#9fb2d8',
            4,
          )
        : box(x - 4, y - 62, 15, 124, '#c9d6ee', 3)) +
      box(314, y - 26, 38, 52, '#2fa36b', 5) +
      stroke(
        `M322 ${y - 20}V${y + 20}M332 ${y - 20}V${y + 20}M342 ${y - 20}V${y + 20}`,
        '#1f7d50',
        4,
      ) +
      stroke('M60 292H262', '#ff86ba', 17) +
      box(262, 272, 96, 24, '#ff86ba', 9) +
      repeat(8, (j) => box(270 + j * 10.6, 248, 7.4, 26, j % 2 ? '#8fd3f4' : '#fff', 3)) +
      (v > 0.03
        ? shape(
            `M268 250Q${272} ${250 - 26 * v} ${290} ${250 - 24 * v} ${312} ${250 - 30 * v} ${330} ${250 - 22 * v} 354 ${250 - 22 * v} 354 250Z`,
            '#8fe8d0',
          )
        : '') +
      (t > 0.93 ? words('...', 352, y - 56, 44, INK) : '')
    );
  },

  loud: (t) => {
    const k = 1 + 0.1 * t * Math.abs(Math.sin(t * 70));
    const n = Math.round(1 + 5 * t);
    const e = smoothStep(0.62, 0.74, t);
    const C = ['#ff86ba', '#ffc629', '#6cc4f5', '#8e5bd0', '#ff7a1a', '#e8432e'];
    return (
      shadow(96, 86) +
      box(22, 56, 148, 284, INK, 16) +
      box(32, 66, 128, 264, '#3a2f55', 11) +
      circle(96, 122, 36, INK) +
      circle(96, 122, 28 * k, '#6d6484') +
      circle(96, 122, 12 * k, '#ffc629') +
      circle(96, 240, 58, INK) +
      circle(96, 240, 48 * k, '#6d6484') +
      circle(96, 240, 34 * k, '#8b82a3') +
      circle(96, 240, 18 * k, '#ffc629') +
      stroke('M42 80h.1M150 80h.1M42 316h.1M150 316h.1', '#8b82a3', 8) +
      repeat(n, (j) =>
        stroke(
          `M${184 + j * 22} ${200 - 26 - j * 13}Q${202 + j * 25} 200 ${184 + j * 22} ${226 + j * 13}`,
          C[j],
          9,
          opacity(0.95),
        ),
      ) +
      shadow(330, 46) +
      person(330, 340, 1.42, {
        shirt: '#2fa36b',
        skin: SKIN[1],
        hairColor: HAIR[2],
        hair: t > 0.8 ? 0 : 1,
        arms: e > 0.5 ? [-28, -28] : [lerp(20, 70, t), lerp(20, 70, t)],
        mood: lerp(1.2, -1, smoothStep(0.4, 0.8, t)),
        eye: t > 0.74 ? 0.2 : 1,
        turn: lerp(0, 6, e),
      }) +
      (e > 0.5
        ? [-1, 1]
            .map(
              (s) =>
                stroke(
                  `M${333 + s * 36} 212L${328 + s * 50} 176 ${326 + s * 36} 150`,
                  '#2fa36b',
                  19,
                ) + circle(326 + s * 36, 146, 12, SKIN[1]),
            )
            .join('')
        : '') +
      (t > 0.8
        ? stroke('M314 108 344 84M322 104 358 86M334 104 370 94M344 110 378 104', HAIR[2], 9) +
          shape(
            'M294 132C296 104 330 100 348 110L372 122Q356 124 350 126 324 114 306 122Z',
            HAIR[2],
          )
        : '') +
      (t < 0.6
        ? repeat(3, (j) =>
            group(
              ellipse(0, 0, 9, 7, j % 2 ? '#e8432e' : '#3d6bff', 'transform="rotate(-18)"') +
                stroke('M8-2V-32L20-28', j % 2 ? '#e8432e' : '#3d6bff', 4.5),
              218 + j * 34,
              [92, 58, 84][j],
              1,
              0,
              opacity(1 - smoothStep(0.45, 0.6, t)),
            ),
          )
        : '')
    );
  },
};
