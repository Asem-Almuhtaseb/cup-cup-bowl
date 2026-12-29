// The ten pictures of day 7. See kit.js for the drawing functions.
import {
  box,
  cat,
  circle,
  colorAt,
  cottage,
  ellipse,
  firTree,
  group,
  HAIR,
  head,
  INK,
  lerp,
  mixColors,
  opacity,
  person,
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
  waterDrop,
  words,
} from './kit.js';

export default {
  moon: (t) => {
    const d = `M200 24A124 124 0 0 1 200 272A${Math.max(0.1, 124 * t)} 124 0 0 1 200 24Z`;
    return (
      scatter(12, 34)
        .map((s) => {
          const x = s[0] * 640 - 120;
          const y = s[1] * 270;
          return Math.hypot(x - 200, y - 148) < 146
            ? ''
            : circle(x, y, 1.4 + s[2] * 2.4, '#fff', opacity(0.9));
        })
        .join('') +
      circle(200, 148, 124, '#28306e') +
      shape(d, '#fff3c4') +
      '<clipPath id="mc"><path d="' +
      d +
      '"/></clipPath><g clip-path="url(#mc)">' +
      [
        [246, 92, 22],
        [262, 170, 16],
        [218, 208, 24],
        [170, 86, 15],
        [136, 150, 26],
        [196, 140, 12],
        [160, 214, 14],
        [290, 128, 10],
      ]
        .map(
          (c) =>
            circle(c[0], c[1], c[2], '#e6d598') +
            circle(c[0] + 3, c[1] + 3, c[2] * 0.74, '#d8c47e'),
        )
        .join('') +
      '</g>' +
      shape('M-1200 330H-400Q-200 292 0 318T300 306 800 330H1600V356H-1200Z', '#0c1030') +
      group(cottage(0, 0, 0.9, '#8e5bd0') + box(2, -23, 10, 11, '#ffd86b', 1), 322, 316) +
      stroke('M52 318V270M52 290 30 268M52 282 76 258', '#0c1030', 8) +
      group(
        ellipse(0, 0, 14, 19, '#6b4a8a') +
          circle(-5, -8, 6, '#fff') +
          circle(6, -8, 6, '#fff') +
          circle(-5, -8, 3, INK) +
          circle(6, -8, 3, INK) +
          shape('M-2-3h5l-2.5 5z', '#ffc629') +
          shape('M-13-14-11-25-2-17ZM13-14 11-25 2-17Z', '#6b4a8a'),
        52,
        254,
      )
    );
  },

  tiger: (t) => {
    const c = colorAt(t, [
      [0, '#a9b0c6'],
      [0.4, '#d9b48a'],
      [1, '#ff9430'],
    ]);
    const o = smoothStep(0.18, 0.75, t);
    const k = lerp(0.62, 1.22, t);
    const z = opacity(o);
    return (
      shadow(196, lerp(70, 140, t)) +
      group(
        stroke('M56-20C112-14 122-86 92-104', c, lerp(17, 21, t)) +
          stroke('M100-40l14 6M108-62l14-2M100-84l10-10', INK, 8, z) +
          shape('M-66 0C-84-70-44-132 0-132S84-70 66 0Z', c) +
          shade('M18-129C46-118 80-68 66 0H34C54-50 48-100 18-129Z', 0.18) +
          ellipse(0, -46, 34, 46, '#fff', opacity(0.35 + 0.6 * o)) +
          stroke(
            'M-66-40l22 5M-70-60l24 4M-60-82l20 6M66-40l-22 5M70-60l-24 4M60-82l-20 6',
            INK,
            8,
            z,
          ) +
          ellipse(-32, -4, 25, 12, '#fff') +
          ellipse(32, -4, 25, 12, '#fff') +
          stroke('M-38-4v8M-28-4v8M28-4v8M38-4v8', INK, 3) +
          group(
            [-1, 1]
              .map(
                (s) =>
                  shape(
                    `M${s * 22}-38L${s * lerp(50, 46, t)}-${lerp(84, 70, t)}Q${s * lerp(62, 72, t)}-${lerp(60, 56, t)} ${s * 58}-12Z`,
                    c,
                  ) + shape(`M${s * 32}-40L${s * 47}-${lerp(68, 60, t)} ${s * 52}-24Z`, '#ffb3c7'),
              )
              .join('') +
              ellipse(0, 0, 64, 54, c) +
              shade('M22-50C54-42 64-20 64 0 64 30 36 54 0 54 36 38 48-16 22-50Z', 0.16) +
              ellipse(-17, 22, 24, 19, '#fff') +
              ellipse(17, 22, 24, 19, '#fff') +
              ellipse(-26, -24, 15, 9, '#fff', z) +
              ellipse(26, -24, 15, 9, '#fff', z) +
              ellipse(-25, -8, 8, 10, INK) +
              ellipse(25, -8, 8, 10, INK) +
              circle(-22, -12, 3, '#fff') +
              circle(28, -12, 3, '#fff') +
              shape('M-9 8H9L0 18Z', '#ff6f8a') +
              stroke('M0 18V26M-14 28Q-6 36 0 27 6 36 14 28', INK, 4) +
              stroke(
                'M0-52V-32M-13-50-9-36M13-50 9-36M-63-4l18 4M-61 14l17-2M63-4l-18 4M61 14l-17-2',
                INK,
                7,
                z,
              ) +
              stroke('M-40 22-76 16M-40 28-74 34M40 22 76 16M40 28 74 34', INK, 2.4, opacity(0.6)),
            0,
            -148,
            1.06,
          ),
        196,
        340,
        k,
      ) +
      shape('M330 340 322 300H372L364 340Z', '#d9653b') +
      stroke('M347 300V262', '#2f8f6b', 5) +
      circle(347, 250, 15, '#ff86ba') +
      circle(347, 250, 6, '#ffc629')
    );
  },

  sugar: (t) => {
    const n = Math.round(10 * t);
    const y = lerp(116, 96, t);
    const p = [
      [172, 276, 4],
      [222, 278, -5],
      [196, 244, 8],
      [168, 212, -7],
      [224, 212, 6],
      [198, 178, -4],
      [170, 146, 7],
      [226, 144, -8],
      [200, 108, 5],
      [182, 72, -9],
    ];
    const cube = (left, top, turn) =>
      group(
        box(-20, -20, 40, 40, '#fff', 5) +
          shade('M8-20H20V20H2Z', 0.12) +
          circle(-9, -8, 1.8, '#c9c0dd') +
          circle(4, 3, 1.8, '#c9c0dd') +
          circle(-6, 9, 1.8, '#c9c0dd'),
        left,
        top,
        1,
        turn,
      );
    return (
      shadow(200, 150) +
      ellipse(200, 322, 142, 17, '#fff') +
      ellipse(200, 318, 96, 10, '#d9d2ea') +
      stroke('M286 312 372 288', '#b9c4dd', 9) +
      ellipse(284, 313, 22, 10, '#b9c4dd', 'transform="rotate(-14 284 313)"') +
      stroke(
        'M168 34c-12-12 12-20 0-34M200 28c-12-12 12-20 0-34M232 34c-12-12 12-20 0-34',
        '#fff',
        8,
        opacity(0.7 * (1 - t)),
      ) +
      `<clipPath id="tc"><path d="M124 62H276C276 130 238 168 250 230 258 276 246 306 234 306H166C154 306 142 276 150 230 162 168 124 130 124 62Z"/></clipPath>` +
      p
        .slice(8, n)
        .map((a) => cube(...a))
        .join('') +
      `<g clip-path="url(#tc)">` +
      box(110, y, 180, 230, mixColors('#b5451b', '#e08a3a', t)) +
      box(110, y, 180, 9, '#fff', 0, opacity(0.35)) +
      p
        .slice(0, Math.min(8, n))
        .map((a) => cube(...a))
        .join('') +
      box(110, y, 180, 230, '#c4561f', 0, opacity(0.3)) +
      shade('M226 60H280V310H214Q246 200 226 60Z', 0.14) +
      '</g>' +
      stroke(
        'M124 62C124 130 162 168 150 230 142 276 154 306 166 306H234C246 306 258 276 250 230 238 168 276 130 276 62',
        '#fff',
        7,
      ) +
      stroke('M146 86Q148 122 164 146', '#fff', 7, opacity(0.7))
    );
  },

  hat: (t) => {
    const w = lerp(54, 206, t);
    const r = smoothStep(0.3, 0.55, t);
    const y = 119;
    return (
      scatter(77, 46)
        .map((s) => {
          const x = s[0] * 640 - 120;
          const z = s[1] * 350;
          return z > y && Math.abs(x - 200) < w - 4
            ? ''
            : stroke(`M${x} ${z}l-3 17`, '#3d9be0', 4.5, opacity(r * 0.85));
        })
        .join('') +
      shadow(200, 60) +
      (t > 0.6 ? cat(200 - w * 0.56, 340, smoothStep(0.6, 0.68, t) * 0.95, '#ff9d3b') : '') +
      (t > 0.78
        ? cat(200 + w * 0.56, 340, smoothStep(0.78, 0.86, t) * 0.95, '#6d6484', {
            flip: -1,
          })
        : '') +
      person(200, 340, 1.42, {
        shirt: '#e8432e',
        mood: 1,
        skin: SKIN[1],
        arms: [12, 12],
      }) +
      shape(
        `M146 ${y + 2}C146 ${y - 74} 170 ${y - 88} 200 ${y - 88}S254 ${y - 74} 254 ${y + 2}Z`,
        '#ffd25e',
      ) +
      shade(
        `M214 ${y - 87}C246 ${y - 80} 254 ${y - 50} 254 ${y + 2}H224Q236 ${y - 50} 214 ${y - 87}Z`,
        0.16,
      ) +
      ellipse(200, y + 4, w, lerp(15, 22, t), '#f5bd3a') +
      shade(
        `M${200 + w * 0.2} ${y + 4 + lerp(14, 21, t)}Q${200 + w} ${y + 4 + lerp(10, 14, t)} ${200 + w} ${y + 4}Q${200 + w * 0.8} ${y + 8} ${200 + w * 0.2} ${y + 4 + lerp(14, 21, t)}Z`,
        0.2,
      ) +
      shape(
        `M147 ${y - 8}Q200 ${y + 10} 253 ${y - 8}V${y - 24}Q200 ${y - 6} 147 ${y - 24}Z`,
        '#e8432e',
      )
    );
  },

  farm: (t) => {
    const n = Math.round(lerp(3, 13, t));
    const h = 132;
    const W = lerp(150, 560, t);
    const top = lerp(214, 146, t);
    const b = smoothStep(0.38, 0.58, t);
    const r = smoothStep(0.55, 0.75, t);
    return (
      sun(56, 50, 22) +
      shape(
        `M-1200 ${h + 6}H-400Q-100 ${h - 26} 120 ${h}T460 ${h - 8} 800 ${h}H1600V356H-1200Z`,
        '#7cc35c',
      ) +
      cottage(lerp(320, 350, t), lerp(208, 150, t), lerp(1.7, 0.55, t)) +
      (b
        ? group(
            shape('M-46 0V-46L-30-70H30L46-46V0Z', '#c9372a') +
              shade('M10-70H30L46-46V0H16Z') +
              box(-14, -32, 28, 32, '#fff') +
              stroke('M-12-30 12-2M12-30-12-2', '#c9372a', 4),
            70,
            162,
            b * 0.9,
          )
        : '') +
      repeat(n, (j) => {
        const u = (j + 0.5) / n;
        const y = lerp(top, 344, u ** 1.25);
        const s = lerp(lerp(0.7, 0.28, t), lerp(1, 0.62, t), u);
        const w = W * lerp(0.62, 1, u);
        const m = Math.max(4, Math.round(w / (40 * s)));
        return (
          ellipse(200, y + 4, w / 2 + 10, 7 * s + 3, '#8a5a34') +
          (m > 40
            ? ''
            : repeat(m, (i) => {
                const x = 200 - w / 2 + ((i + 0.5) * w) / m;
                return x < -30 || x > 430
                  ? ''
                  : group(
                      j % 3 === 0
                        ? stroke('M0 0V-12', '#2f8f4a', 5) +
                            circle(0, -19, 10, '#4fb25a') +
                            circle(4, -21, 3.6, '#e8432e')
                        : j % 3 === 1
                          ? shape('M-10-1Q-12-18 0-26 12-18 10-1Z', '#3fae74') +
                            stroke('M0-2V-20', '#8fdc9a', 2.4)
                          : stroke('M0 0V-26', '#d9a22b', 4) + ellipse(0, -28, 5, 11, '#ffc629'),
                      x,
                      y,
                      s,
                    );
              }))
        );
      }) +
      (r
        ? group(
            box(-34, -44, 40, 26, '#2b4bd8', 5) +
              shape('M-30-44-26-74H4L8-44Z', '#cfe8ff') +
              box(4, -40, 34, 22, '#2b4bd8', 5) +
              box(26, -60, 6, 22, INK, 2) +
              circle(-20, -14, 20, INK) +
              circle(-20, -14, 9, '#ffc629') +
              circle(28, -8, 13, INK) +
              circle(28, -8, 6, '#ffc629'),
            lerp(-40, 132, r),
            236,
            0.95,
          )
        : '') +
      (t < 0.3
        ? person(70, 344, 1.06, {
            shirt: '#ff7a1a',
            arms: [14, 40],
            mood: 1,
            extra: opacity(1 - smoothStep(0.2, 0.3, t)),
          })
        : '')
    );
  },

  walk: (t) => {
    const u = t ** 0.7;
    const k = lerp(1.75, 0.17, u);
    const X = lerp(276, 262, u);
    const Y = lerp(330, 146, u);
    return (
      sun(344, 46, 22) +
      shape('M-1200 146H-400Q-150 108 70 140T420 134 800 146H1600V356H-1200Z', '#7cc35c') +
      shape('M-1200 200H-400Q-100 170 120 196T460 186 800 200H1600V356H-1200Z', '#69b34d') +
      shape(
        `M96 356C120 300 300 300 300 262S170 226 190 196 262 172 ${262 - 3} 146H${262 + 3}C276 176 214 184 214 200S352 224 352 264 250 310 236 356Z`,
        '#e9d3a3',
      ) +
      [
        [60, 206, 0.5],
        [330, 192, 0.42],
        [120, 240, 0.7],
        [380, 250, 0.8],
      ]
        .map((p) => (p[1] < Y + 6 || t > 0.45 ? firTree(p[0], p[1], p[2]) : ''))
        .join('') +
      group(
        box(-46, -62, 92, 62, '#fff', 3) +
          shade('M20-62H46V0H12Z', 0.14) +
          shape(
            'M-52-86H52L58-60Q48-50 39-60 29-50 19-60 10-50 0-60-10-50-19-60-29-50-39-60-48-50-58-60Z',
            '#e8432e',
          ) +
          shape('M-34-86H-14L-10-60Q-19-50-29-60ZM14-86H34L39-60Q29-50 19-60Z', '#fff') +
          box(-34, -42, 30, 28, '#8fd3f4', 2) +
          box(10, -44, 24, 44, '#8a4b2f', 2) +
          box(-26, -106, 52, 20, '#ffc629', 4) +
          words('SHOP', 0, -91, 15),
        X,
        Y,
        k,
      ) +
      person(84, 346, 1.24, {
        shirt: '#ff7a1a',
        look: 1,
        mood: lerp(1, -1, smoothStep(0.3, 0.9, t)),
        arms: [12, lerp(40, 70, t)],
      }) +
      (t > 0.6 ? waterDrop(44, 166, 1) + waterDrop(120, 150, 0.8) : '')
    );
  },

  movie: (t) => {
    const r = lerp(48, 138, t);
    const x = 190;
    const y = 168;
    const p = smoothStep(0, 0.85, t);
    return (
      shadow(200, 150) +
      shape(`M${x} ${y + r - 26}H400L800 ${y + r - 26}V${y + r}H${x}Z`, INK) +
      repeat(24, (j) => box(x + 12 + j * 26, y + r - 21, 15, 16, '#fff', 2, opacity(0.9))) +
      circle(x, y, r, INK) +
      circle(x, y, r * 0.93, '#6d6484') +
      circle(x, y, r * 0.86, '#4a4266') +
      repeat(5, (j) => {
        const a = ((j * 72 - 90 + t * 150) * PI) / 180;
        return circle(x + Math.cos(a) * r * 0.52, y + Math.sin(a) * r * 0.52, r * 0.21, '#fff');
      }) +
      circle(x, y, r * 0.13, '#fff') +
      stroke(
        `M${x - r * 0.66} ${y - r * 0.42}A${r * 0.78} ${r * 0.78} 0 0 1 ${x - r * 0.1} ${y - r * 0.77}`,
        '#fff',
        5,
        opacity(0.45),
      ) +
      group(
        repeat(Math.round(16 * (1 - p)), (j) => {
          const s = scatter(66, 16)[j];
          return circle(
            -30 + s[0] * 60,
            -82 - s[1] * 24,
            10 + s[2] * 3,
            j % 2 ? '#fff' : '#fff3c4',
          );
        }) +
          shape('M-40-82H40L30 0H-30Z', '#fff') +
          shape('M-40-82H-22L-18 0H-30ZM-8-82H10L8 0H-6ZM26-82H40L30 0H20Z', '#e8432e') +
          box(-22, -56, 44, 24, '#ffc629', 5) +
          (p > 0.96 ? words('empty', 0, -38, 14) : words('pop', 0, -37, 19)),
        336,
        340,
        1.12,
      )
    );
  },

  jeans: (t) => {
    const n = Math.round(14 * t);
    const p = [
      [150, 206, 24, 13],
      [252, 190, 22, 12],
      [146, 128, 16, 9],
      [262, 268, 24, 14],
      [142, 276, 22, 12],
      [246, 120, 15, 9],
      [164, 244, 18, 10],
      [238, 232, 20, 11],
      [136, 170, 17, 9],
      [268, 156, 16, 9],
      [156, 312, 20, 11],
      [250, 308, 22, 12],
      [170, 166, 15, 8],
      [232, 160, 14, 8],
    ];
    const c = '#3f6fc4';
    const d = '#2d5299';
    return (
      shadow(200, 100) +
      shape('M116 26H284L298 336H214L200 124 186 336H102Z', c) +
      shade('M252 26H284L298 336H262Q270 170 252 26Z') +
      p
        .slice(0, n)
        .map((q, j) => {
          const g = lerp(0.8, 1.75, smoothStep(j / 14, 1, t));
          const a = q[2] * g;
          const b = q[3] * g;
          return (
            ellipse(q[0], q[1], a + 3.5, b + 3.5, '#dbe6fb') +
            ellipse(q[0], q[1], a, b, SKIN[1]) +
            repeat(3, (i) =>
              stroke(
                `M${q[0] - a * 0.86} ${q[1] - b * 0.5 + i * b * 0.5}q${a * 0.86} ${i % 2 ? 4 : -4} ${a * 1.72} 0`,
                '#fff',
                2.4,
                opacity(g > 1.45 && i === 1 ? 0 : 0.95),
              ),
            )
          );
        })
        .join('') +
      box(110, 16, 180, 24, d, 6) +
      circle(200, 28, 8, '#ffc629') +
      stroke('M200 42V112M196 98Q182 96 182 80', '#ffc629', 3, 'stroke-dasharray="6 5"') +
      stroke('M124 46Q130 82 172 86M276 46Q270 82 228 86', '#ffc629', 3, 'stroke-dasharray="6 5"') +
      [132, 268].map((x) => box(x - 5, 12, 10, 32, c, 3)).join('') +
      stroke('M104 326H186M214 326H298', '#ffc629', 3, 'stroke-dasharray="6 5"') +
      (t > 0.8
        ? stroke(
            'M102 336l-4 14M122 336l3 12M146 336l-2 14M168 336l4 12M224 336l-3 13M250 336l3 13M276 336l-2 12M292 336l4 13',
            c,
            4,
            opacity(smoothStep(0.8, 0.95, t)),
          )
        : '')
    );
  },

  nap: (t) => {
    const s = smoothStep(0.1, 0.75, t);
    const n = 1 + Math.round(5 * t);
    return (
      box(222, 18, 136, 128, '#fff', 8) +
      box(232, 28, 116, 108, mixColors('#8fd3f4', '#141a4a', s), 3) +
      (s < 0.95
        ? circle(
            lerp(296, 268, s),
            lerp(60, 150, s),
            17,
            '#ffc629',
            opacity(1 - smoothStep(0.7, 0.95, s)),
          )
        : '') +
      (s > 0.4
        ? shape(
            'M306 46A24 24 0 1 0 322 80 29 29 0 0 1 306 46Z',
            '#fff6c9',
            opacity(smoothStep(0.4, 0.8, s)),
          ) +
          [
            [250, 50],
            [262, 110],
            [334, 118],
            [336, 44],
          ]
            .map((p) => circle(p[0], p[1], 2.6, '#fff', opacity(smoothStep(0.5, 0.9, s))))
            .join('')
        : '') +
      stroke('M290 28V136M232 82H348', '#fff', 5) +
      shadow(200, 184) +
      box(14, 178, 26, 162, '#8a4b2f', 8) +
      box(360, 236, 24, 104, '#8a4b2f', 8) +
      box(28, 284, 344, 34, '#8a4b2f', 6) +
      box(28, 252, 344, 40, '#fff', 12) +
      box(44, 214, 108, 50, '#dfe6f5', 20) +
      head(116, 204, 42, {
        skin: SKIN[2],
        hairColor: HAIR[0],
        eye: 0,
        mood: 0.5,
      }) +
      shape(`M130 292V256Q136 ${222} 190 ${216}Q280 ${196} 352 236 374 250 374 292Z`, '#8e5bd0') +
      shade('M300 208Q374 220 374 292H318Q332 250 300 208Z') +
      stroke('M150 262Q220 244 300 262', '#c9a7f0', 6) +
      repeat(n, (j) =>
        words(
          'Z',
          150 + j * 17 + (j % 2 ? 8 : 0),
          148 - j * 25,
          20 + j * 5,
          '#fff',
          `stroke="${INK}" stroke-width="5" paint-order="stroke" transform="rotate(${j % 2 ? 12 : -10} ${150 + j * 17} ${148 - j * 25})"`,
        ),
      ) +
      (t > 0.72
        ? cat(300, 226, smoothStep(0.72, 0.8, t) * 0.72, '#ff9d3b', {
            eye: 0,
          })
        : '')
    );
  },

  joke: (t) => {
    const n = 1 + Math.round(11 * t);
    const m = lerp(2, -0.9, smoothStep(0, 0.62, t));
    return (
      shape('M208 372Q222 300 300 298T396 372Z', '#8e5bd0') +
      box(280, 250, 44, 56, SKIN[2]) +
      head(302, 186, 82, {
        skin: SKIN[2],
        hairColor: HAIR[0],
        big: 1,
        look: -1,
        up: lerp(-0.2, -0.9, t),
        eye: lerp(1, 0.42, smoothStep(0.3, 0.8, t)),
        mood: m,
        red: m > 1 ? 0.6 : 0,
        over:
          t > 0.4
            ? stroke('M-62-34H-18M18-34H62', INK, 9)
            : stroke('M-60-40Q-40-54-20-42M20-42Q40-54 60-40', INK, 8),
      }) +
      (m > 1.2 ? waterDrop(222, 176, 0.9) + waterDrop(384, 176, 0.9) : '') +
      shadow(84, 46) +
      person(84, 340, 1.22, {
        shirt: '#ffc629',
        mood: 2,
        arms: [130, 60],
        look: 1,
      }) +
      shape(
        'M20 18Q20 6 34 6H166Q180 6 180 18V88Q180 102 166 102H122L98 124 98 102H34Q20 102 20 88Z',
        '#fff',
      ) +
      group(
        ellipse(0, 6, 25, 20, '#fff', `stroke="${INK}" stroke-width="4"`) +
          circle(17, -14, 12, '#fff', `stroke="${INK}" stroke-width="4"`) +
          shape('M27-15 38-11 27-7Z', '#ff7a1a') +
          shape('M10-26q3-9 7 0 4-8 7 1 5-4 4 5l-15 1z', '#e8432e') +
          circle(19, -16, 2.2, INK) +
          stroke('M-6 26v12M6 26v12', '#ff7a1a', 4) +
          shape('M-24 4-38-10-34 12Z', '#fff', `stroke="${INK}" stroke-width="4"`),
        64,
        52,
      ) +
      words('×' + n, 132, 70, 42, t > 0.4 ? '#e8432e' : INK)
    );
  },
};
