// The ten pictures of day 9. See kit.js for the drawing functions.
import {
  box,
  circle,
  cloud,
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
  shade,
  shadow,
  shape,
  SKIN,
  smoothStep,
  stroke,
  waterDrop,
  words,
} from './kit.js';

export default {
  dot: (t) => {
    const r = 4 + 136 * t * t;
    const x = 172;
    const y = 176;
    return (
      circle(x, y, r, INK) +
      (r > 50
        ? stroke(
            `M${x - r * 0.7} ${y - r * 0.28}A${r * 0.76} ${r * 0.76} 0 0 1 ${x - r * 0.22} ${y - r * 0.72}`,
            '#fff',
            6,
            opacity(0.35 * smoothStep(50, 90, r)),
          )
        : '') +
      group(
        shape('M0 0 34-13V13Z', '#f3d3a3') +
          shape('M0 0 11-4.4V4.4Z', INK) +
          box(34, -13, 150, 26, '#ffc629') +
          box(34, 3, 150, 10, '#e0a01f') +
          box(184, -13, 16, 26, '#b9c4dd') +
          box(200, -13, 26, 26, '#ff86ba', 6),
        x + r * 0.74 + 9,
        y + r * 0.74 + 9,
        1,
        42,
      )
    );
  },

  zebra: (t) => {
    const n = Math.round(30 * t);
    const c = mixColors('#c98d56', '#ffffff', smoothStep(0.05, 0.7, t));
    const d = mixColors('#9c6636', '#d9d6e6', smoothStep(0.05, 0.7, t));
    const m = mixColors('#4a2a1a', INK, t);
    const q = [
      'M212 138q-8 30 2 66',
      'M240 140q-6 30 2 66',
      'M184 142q-10 26-2 58',
      'M268 146q-2 28 0 54',
      'M156 116q14 12 24 30',
      'M140 96q18 8 30 24',
      'M296 158q-6 16-10 32',
      'M126 78q18 4 32 18',
      'M226 138q-6 32 2 68',
      'M198 139q-10 28-2 62',
      'M254 142q-4 30 0 60',
      'M170 146q-10 22-4 44',
      'M282 150q-4 20-4 42',
      'M116 60q14 4 24 14',
      'M148 104q18 10 28 28',
      'M132 86q18 6 32 20',
      'M146 244h22',
      'M176 250h20',
      'M268 244h22',
      'M292 250h20',
      'M148 268h20',
      'M178 274h18',
      'M270 268h20',
      'M294 274h18',
      'M92 78q10-4 14-14',
      'M80 90q12-2 18-10',
      'M150 290h16',
      'M180 296h15',
      'M272 290h16',
      'M296 296h15',
    ];
    return (
      GROUND +
      ellipse(220, 322, 118, 8, INK, opacity(0.2)) +
      stroke('M326 164Q356 178 348 236', m, 13) +
      [
        [186, d],
        [302, d],
        [158, c],
        [280, c],
      ]
        .map((a) => stroke(`M${a[0]} 204V318`, a[1], 20) + box(a[0] - 11, 312, 22, 17, INK, 3))
        .join('') +
      shape(
        'M104 40Q118 34 126 46L190 128Q250 122 304 140 330 152 326 190 322 224 296 220 240 232 172 224 144 214 146 176L110 108 78 118Q62 118 62 104 66 92 92 66Z',
        c,
      ) +
      shade('M146 176Q200 208 326 180 324 226 296 220 240 232 172 224 144 214 146 176Z', 0.12) +
      shape('M108 34 128 30Q176 74 198 126L182 120 116 48Z', m) +
      shape('M104 42 98 18 118 34Z', c) +
      q
        .slice(0, n)
        .map((s, j) => stroke(s, INK, (j > 15 && j < 24) || j > 25 ? 8 : 10))
        .join('') +
      circle(98, 76, 4.6, INK) +
      ellipse(70, 106, 3, 4, INK, opacity(0.6)) +
      stroke('M66 114q10 3 18-2', INK, 3)
    );
  },

  loaf: (t) => {
    const d = lerp(9, 214, t);
    const n = Math.ceil(d / 5);
    const b = 'M-66 0V-86C-94-94-92-146-46-146H46C92-146 94-94 66-86V0Q66 8 58 8H-58Q-66 8-66 0Z';
    const x = lerp(190, 96, t);
    const y = 322;
    return (
      shape(
        `M${x - 66} ${y + 10}H${x + 70}L${x + 66 + d} ${y + 10 - d * 0.24}H${x - 40 + d}Z`,
        INK,
        opacity(0.2),
      ) +
      repeat(n, (j) => {
        const k = 1 - j / n;
        return group(shape(b, j % 2 ? '#c9803a' : '#c27733'), x + d * k, y - d * 0.24 * k);
      }) +
      group(
        shape(b, '#a8622a') +
          shape('M-55-4V-93C-78-99-76-135-44-135H44C76-135 78-99 55-93V-4Z', '#ffe7bd') +
          scatter(19, 14)
            .map((s) =>
              ellipse(
                -44 + s[0] * 88,
                -120 + s[1] * 108,
                2 + s[2] * 4,
                1.6 + s[3] * 2.6,
                '#e8c48e',
              ),
            )
            .join(''),
        x,
        y,
      )
    );
  },

  pencil: (t) => {
    const l = lerp(252, 8, t);
    const x = 44;
    const y = 150;
    const n = Math.round(22 * t);
    return (
      stroke(`M${x + l + 86} ${y + 62}q-40 30-84 12t-90 10-60-6`, INK, 5, opacity(0.55)) +
      group(
        box(0, -26, 28, 52, '#ff86ba', 10) +
          box(22, -26, 24, 52, '#b9c4dd') +
          stroke('M30-26V26M38-26V26', '#8d99ba', 3) +
          box(46, -26, l, 52, '#ffc629') +
          box(46, -26, l, 15, '#ffdc73') +
          box(46, 11, l, 15, '#e0a01f') +
          shape(
            `M${46 + l}-26L${46 + l + 58} 0 ${46 + l} 26Q${40 + l} 17 ${46 + l} 11 ${40 + l} 0 ${46 + l}-11 ${40 + l}-18 ${46 + l}-26Z`,
            '#f7d9ae',
          ) +
          shape(
            `M${46 + l + 38}-9L${46 + l + 58} 0 ${46 + l + 38} 9Q${46 + l + 33} 0 ${46 + l + 38}-9Z`,
            INK,
          ),
        x,
        y,
        1,
        10,
      ) +
      shadow(276, 110, 342) +
      repeat(n, (j) => {
        const s = scatter(71, 22)[j];
        return group(
          shape('M-15 0A15 15 0 0 1 15 0L9 5A9 9 0 0 0-9 5Z', j % 3 ? '#f7d9ae' : '#ffc629'),
          190 + s[0] * 140,
          334 - s[1] * (8 + n * 1.3),
          1,
          s[2] * 300,
        );
      }) +
      shape('M304 338V286Q304 278 312 278H352Q360 278 360 286V338Z', '#e8432e') +
      shade('M336 278H352Q360 278 360 286V338H336Z') +
      circle(332, 308, 12, INK) +
      stroke('M318 288 346 298', '#dfe6f5', 6)
    );
  },

  wind: (t) => {
    const b = lerp(4, 150, t);
    const X = 138 + b;
    const Y = lerp(104, 168, t ** 1.4);
    const c = mixColors('#ffffff', '#8d88a8', t);
    const r = scatter(15, 14);
    return (
      cloud(lerp(60, 96, t), 58, lerp(0.7, 1.25, t), c) +
      cloud(lerp(300, 330, t), 52, lerp(0.8, 1.35, t), c) +
      GROUND +
      ellipse(142, 320, 56, 7, INK, opacity(0.2)) +
      stroke(`M138 322C${138 - b * 0.04} 250 ${146 + b * 0.3} ${Y + 70} ${X} ${Y}`, '#8a5a34', 17) +
      stroke(
        `M138 322C${138 - b * 0.04} 250 ${146 + b * 0.3} ${Y + 70} ${X} ${Y}`,
        '#6b4224',
        17,
        'stroke-dasharray="3 17"',
      ) +
      [-150, -112, -64, -22, 14, 46]
        .map((a) => {
          const q = (lerp(a, -8 + a * 0.16, smoothStep(0, 0.9, t)) * PI) / 180;
          const l = 88;
          const x = X + Math.cos(q) * l;
          const y = Y + Math.sin(q) * l * 0.8 + lerp(24, 4, t);
          return shape(
            `M${X} ${Y}Q${X + Math.cos(q) * l * 0.5} ${Y + Math.sin(q) * l * 0.6 - 24} ${x} ${y} ${X + Math.cos(q) * l * 0.42} ${Y + Math.sin(q) * l * 0.5 + 7} ${X} ${Y}Z`,
            a % 4 ? '#2f8f4a' : '#3fae5a',
          );
        })
        .join('') +
      circle(X - 3, Y + 7, 7, '#6b4224') +
      circle(X + 8, Y + 9, 6, '#6b4224') +
      r
        .map((s, j) =>
          j / 14 < t * 1.05
            ? stroke(
                `M${s[0] * 380 - 20} ${96 + s[1] * 190}h${30 + t * 70}q14 0 14-10t-12-10`,
                '#fff',
                4.5,
                opacity(0.55 + 0.4 * s[2]),
              )
            : '',
        )
        .join('') +
      (t > 0.3
        ? group(
            ellipse(0, 0, 34, 10, '#ffc629') +
              shape('M-18-2Q-18-26 0-26T18-2Z', '#ffc629') +
              stroke('M-17-6Q0 1 17-6', '#e8432e', 6),
            lerp(232, 330, t),
            lerp(236, 120, t),
            1,
            t * 200,
          )
        : '') +
      (t > 0.55
        ? group(
            shape(
              'M-46 0Q-46-46 0-46T46 0Q34-12 23 0 12-12 0 0-12-12-23 0-34-12-46 0Z',
              '#e8432e',
            ) + stroke('M0-2V34q0 10 9 8', INK, 5),
            lerp(180, 300, t),
            lerp(290, 214, t),
            smoothStep(0.55, 0.68, t),
            t * 240 - 90,
          )
        : '')
    );
  },

  famous: (t) => {
    const v = 100 * 1000000 ** t;
    const f = (x, s) => (x < 10 ? x.toFixed(1) : Math.round(x)) + s;
    const g = smoothStep(0.55, 0.7, t);
    const n = Math.round(16 * smoothStep(0.25, 1, t));
    const r = scatter(33, 16);
    return (
      scatter(4, 12)
        .map((s, j) =>
          j / 12 < smoothStep(0.55, 1, t)
            ? group(
                shape('M0-26 5-5 26 0 5 5 0 26-5 5-26 0-5-5Z', '#fff') + circle(0, 0, 8, '#fff'),
                s[0] < 0.5 ? s[0] * 150 - 12 : 270 + s[0] * 140,
                30 + s[1] * 280,
                0.5 + s[2] * 0.8,
              )
            : '',
        )
        .join('') +
      shadow(200, 98) +
      phone(102, 4, 196, 336, '#fff', box(176, 14, 48, 10, INK, 5)) +
      circle(
        200,
        104,
        58,
        colorAt(t, [
          [0, '#cfc7e2'],
          [0.5, '#ff86ba'],
          [1, '#ffc629'],
        ]),
      ) +
      circle(200, 104, 52, '#fff') +
      circle(200, 104, 48, '#8fd3f4') +
      '<clipPath id="av"><circle cx="200" cy="104" r="48"/></clipPath><g clip-path="url(#av)">' +
      shape('M148 166Q152 132 200 132T252 166Z', '#e8432e') +
      head(200, 104, 29, {
        skin: SKIN[2],
        hairColor: HAIR[0],
        mood: lerp(0.5, 1.6, t),
        over: g
          ? box(-82, -22, 70, 42, INK, 16, opacity(g)) +
            box(12, -22, 70, 42, INK, 16, opacity(g)) +
            stroke('M-14-6H14', INK, 10, opacity(g)) +
            stroke('M-70-10l14-6M24-10l14-6', '#fff', 6, opacity(g))
          : '',
      }) +
      '</g>' +
      words(
        v < 1000 ? Math.round(v) : v < 999500 ? f(v / 1000, 'K') : f(v / 1000000, 'M'),
        200,
        204,
        40,
      ) +
      words('followers', 200, 226, 17, '#5b4f70') +
      box(132, 240, 136, 32, '#3d6bff', 16) +
      words('Follow', 200, 262, 18, '#fff') +
      repeat(6, (j) =>
        box(
          116 + (j % 3) * 57,
          284 + Math.floor(j / 3) * 22,
          53,
          18,
          ['#ffd86b', '#9be0b4', '#ff9ec7'][(j + Math.floor(j / 3)) % 3],
          3,
        ),
      ) +
      (t > 0.62
        ? circle(258, 64, 15, '#3d6bff', opacity(g)) +
          stroke('M251 64l5 6 10-11', '#fff', 4.5, opacity(g))
        : '') +
      r
        .slice(0, n)
        .map((s) =>
          group(
            shape('M0 10C-18-2-14-16-5-15-1-14 0-10 0-10S1-14 5-15C14-16 18-2 0 10Z', '#ff4d6d'),
            s[0] < 0.5 ? 20 + s[0] * 130 : 312 + (s[0] - 0.5) * 140,
            40 + s[1] * 270,
            0.7 + s[2] * 0.9,
            (s[3] - 0.5) * 40,
          ),
        )
        .join('')
    );
  },

  rain: (t) => {
    const n = Math.round(80 * t ** 1.4);
    const r = scatter(93, 80);
    const c = mixColors('#ffffff', '#7f84a8', t);
    const w = smoothStep(0.4, 0.9, t);
    return (
      ellipse(
        200,
        342,
        lerp(0, 170, smoothStep(0.15, 1, t)),
        lerp(0, 13, smoothStep(0.15, 1, t)),
        '#4fa3e0',
        opacity(0.8),
      ) +
      shadow(198, 48) +
      person(196, 340, 1.42, {
        shirt: mixColors('#ffc629', '#c99612', w),
        mood: lerp(0.7, -1, smoothStep(0.05, 0.8, t)),
        arms: [12, 46],
        up: -0.6,
        look: 0,
        eye: lerp(1, 0.6, w),
        hairColor: HAIR[0],
      }) +
      (w > 0.1
        ? stroke(
            'M166 124q-6 14-4 26M182 116q-6 12-4 20M212 116q6 12 4 20M228 124q6 14 4 26',
            HAIR[0],
            7,
            opacity(w),
          )
        : '') +
      group(
        stroke('M0-66V84', '#5d2c1c', 6) +
          stroke('M0 84q0 14 13 12', '#5d2c1c', 6) +
          shape('M0-74C16-50 17 10 6 52H-6C-17 10-16-50 0-74Z', '#e8432e') +
          shade('M0-74C16-50 17 10 6 52H1Z') +
          stroke('M-8 34H8', '#ffc629', 6),
        288,
        236,
        1,
        14,
      ) +
      cloud(110, 52, 1.05, c) +
      cloud(270, 44, 1.3, c) +
      r
        .slice(0, n)
        .map((s) => {
          const x = s[0] * 420 - 10;
          const y = 92 + s[1] * 250;
          return group(
            shape('M0-15C7-4 9 1 9 5A9 9 0 0 1-9 5C-9 1-7-4 0-15Z', '#4fa3e0'),
            x,
            y,
            0.62 + s[2] * 0.34,
          );
        })
        .join('')
    );
  },

  cheese: (t) => {
    const p = [
      [112, 250, 30],
      [190, 236, 38],
      [272, 256, 34],
      [334, 238, 24],
      [152, 292, 22],
      [232, 296, 26],
      [306, 300, 20],
      [78, 292, 18],
      [356, 284, 16],
      [226, 202, 16],
      [300, 206, 15],
      [146, 206, 14],
      [262, 216, 10],
      [84, 238, 12],
      [120, 302, 10],
      [196, 284, 9],
    ];
    const r = (j) => p[j][2] * 1.16 * smoothStep((j / 16) * 0.62, (j / 16) * 0.62 + 0.5, t);
    return (
      shadow(206, 184, 336) +
      shape('M30 202 322 92Q372 116 380 196V202Z', '#ffdf7a') +
      [
        [200, 164, 20],
        [270, 142, 22],
        [326, 150, 17],
        [130, 184, 14],
        [300, 176, 12],
      ]
        .map((q, j) =>
          ellipse(
            q[0],
            q[1],
            q[2] * 1.3 * smoothStep(0.1 + j * 0.1, 0.7 + j * 0.06, t),
            q[2] * 0.62 * smoothStep(0.1 + j * 0.1, 0.7 + j * 0.06, t),
            '#c98a1f',
          ),
        )
        .join('') +
      '<clipPath id="ch"><path d="M30 200H380V318Q380 328 370 328H40Q30 328 30 318Z"/></clipPath><g clip-path="url(#ch)">' +
      box(30, 200, 350, 130, '#ffc93d') +
      box(30, 200, 350, 10, '#ffe9a0') +
      p
        .map((q, j) => {
          const R = r(j);
          return R < 1
            ? ''
            : circle(q[0], q[1], R, '#d9951f') +
                shape(
                  `M${q[0] - R} ${q[1]}A${R} ${R} 0 0 1 ${q[0] + R} ${q[1]}A${R} ${R * 0.62} 0 0 0 ${q[0] - R} ${q[1]}Z`,
                  '#a96c10',
                );
        })
        .join('') +
      '</g>' +
      group(
        ellipse(0, 0, 24, 20, '#a59fb8') +
          circle(-17, -17, 13, '#a59fb8') +
          circle(17, -17, 13, '#a59fb8') +
          circle(-17, -16, 8, '#ffb3c0') +
          circle(17, -16, 8, '#ffb3c0') +
          circle(-8, -3, 3.6, INK) +
          circle(8, -3, 3.6, INK) +
          circle(0, 6, 4, '#ff7a90') +
          stroke('M-6 12q6 5 12 0', INK, 2.6),
        190,
        238,
        smoothStep(0.5, 0.75, t) * 1.02,
      )
    );
  },

  laugh: (t) => {
    const e = smoothStep(0.55, 0.75, t);
    return (
      shape('M30 372Q44 304 200 304T370 372Z', '#2fa36b') +
      box(166, 254, 68, 64, SKIN[2]) +
      group(
        head(0, 0, 128, {
          skin: SKIN[2],
          hairColor: HAIR[3],
          big: e < 0.5 ? 1 : 0,
          eye: e < 0.5 ? lerp(1, 0.5, smoothStep(0.2, 0.55, t)) : -1,
          mood: lerp(0.12, 2, t),
          red: smoothStep(0.25, 0.9, t),
        }),
        200,
        172,
        1,
        lerp(0, -9, smoothStep(0.5, 1, t)),
      ) +
      (t > 0.72
        ? waterDrop(lerp(70, 52, t), 210, 1.7) +
          waterDrop(lerp(330, 350, t), 190, 1.7) +
          waterDrop(46, 250, 1.1) +
          waterDrop(360, 236, 1.1)
        : '') +
      (t > 0.6
        ? words(
            'HA',
            52,
            96,
            38,
            '#e8432e',
            opacity(smoothStep(0.6, 0.75, t)) + ' transform="rotate(-14 52 96)"',
          ) +
          words(
            'HA',
            346,
            82,
            48,
            t > 0.92 ? '#e8432e' : '#fff',
            opacity(smoothStep(0.72, 0.86, t)) + ' transform="rotate(12 346 82)"',
          )
        : '')
    );
  },

  mess: (t) => {
    const n = Math.round(30 * t);
    const r = scatter(37, 30);
    const C = ['#e8432e', '#3d6bff', '#ffc629', '#2fa36b', '#ff86ba', '#8e5bd0', '#ff7a1a'];
    const w = smoothStep(0.2, 0.5, t);
    const it = (j, x, y) => {
      const c = C[j % 7];
      const a = (r[j][2] - 0.5) * 120;
      return group(
        [
          stroke('M-9-14V2Q-9 10 0 10H15', c, 13) + stroke('M-9-15v3', '#fff', 13),
          box(-20, -13, 40, 26, c, 3) + box(-15, -9, 30, 18, '#fff', 1) + box(-20, -13, 8, 26, c),
          circle(0, 0, 16, c) + stroke('M-14-6Q0 4 14-6M-14 8Q0-2 14 8', '#fff', 3),
          shape('M-14-20Q0-10 14-20L32-6 22 8 17 3V24H-17V3L-22 8-32-6Z', c),
          ellipse(0, 0, 24, 10, '#fff') +
            ellipse(0, 0, 15, 6, '#dcd5ec') +
            circle(5, -2, 4, '#c9803a'),
          shape('M-12-14 14-18 16 12-10 16Z', '#fff') +
            stroke('M-6-7 9-9M-5 0 10-2M-4 7 8 5', '#8d99ba', 2.4),
          shape('M-20 6Q-20-8-6-8L4-6Q10 0 22 2 26 10 18 10H-18Z', c) +
            box(-20, 8, 42, 5, '#fff', 2),
        ][j % 7],
        x,
        y,
        1,
        a,
      );
    };
    return (
      shape('M-1200 236H1600V356H-1200Z', '#c98f5c') +
      stroke('M-1200 268H1600M-1200 306H1600', '#b57c4a', 4) +
      box(268, 40, 96, 86, '#fff', 5) +
      box(276, 48, 80, 70, '#8fd3f4') +
      stroke('M316 48V118M276 82H356', '#fff', 5) +
      ellipse(196, 306, 150, 34, '#ff9ec7') +
      ellipse(196, 306, 122, 25, '#ffc3dc') +
      box(30, 96, 120, 10, '#8a4b2f', 3) +
      [0, 1, 2, 3, 4]
        .map((j) =>
          t > 0.25 + j * 0.1
            ? ''
            : box(40 + j * 18, 60 + (j % 2) * 6, 14, 36 - (j % 2) * 6, C[j], 2),
        )
        .join('') +
      group(
        shape('M-18 0H18L12-26H-12Z', '#ffc629') + stroke('M0 0V26', '#5d2c1c', 5),
        136,
        72,
        0.9,
        24 * smoothStep(0.5, 0.7, t),
      ) +
      box(16, 162, 16, 98, '#8a4b2f', 5) +
      box(16, 218, 208, 34, '#8a4b2f', 5) +
      box(210, 196, 14, 72, '#8a4b2f', 5) +
      box(26, 196, 190, 28, '#fff', 9) +
      box(34, 176, 56, 30, '#dfe6f5', 11) +
      shape(
        `M${lerp(92, 120, w)} 224V${lerp(196, 186, w)}Q${lerp(100, 150, w)} ${lerp(188, 162, w)} ${lerp(140, 176, w)} ${lerp(188, 190, w)}T216 ${lerp(196, 176, w)}V${lerp(226, 262, w)}Q${lerp(180, 190, w)} ${lerp(228, 274, w)} ${lerp(130, 160, w)} ${lerp(228, 240, w)}Z`,
        '#3d6bff',
      ) +
      r
        .map((s, j) => [((j * 83 + s[0] * 50) % 392) + 4, 258 + s[1] * 84, j])
        .slice(0, n)
        .sort((a, b) => a[1] - b[1])
        .map((a) => it(a[2], a[0], a[1]))
        .join('')
    );
  },
};
