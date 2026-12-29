// The ten pictures of day 4. See kit.js for the drawing functions.
import {
  box,
  circle,
  cloud,
  colorAt,
  cottage,
  ellipse,
  firTree,
  GROUND,
  group,
  HAIR,
  INK,
  lerp,
  opacity,
  pathThrough,
  person,
  phone,
  PI,
  repeat,
  samples,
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
  round: (t) =>
    shadow(200, 112, 336) +
    '<clipPath id="rq">' +
    box(72, 58, 256, 256, '#000', 128 * t) +
    '</clipPath><g clip-path="url(#rq)">' +
    box(72, 58, 256, 256, '#ff7a1a') +
    shade('M262 40C312 150 300 260 190 330H340V40Z') +
    ellipse(122, 96, 30, 14, '#fff', 'opacity=".5" transform="rotate(-24 122 96)"') +
    '</g>' +
    ellipse(158, 166, 13, 18, INK) +
    ellipse(242, 166, 13, 18, INK) +
    circle(162, 159, 5, '#fff') +
    circle(246, 159, 5, '#fff') +
    stroke(`M152 ${lerp(236, 222, t)}Q200 ${lerp(222, 272, t)} 248 ${lerp(236, 222, t)}`, INK, 10) +
    stroke('M136 132Q152 120 170 130M230 126Q248 112 264 124', INK, 8),

  worm: (t) => {
    const l = lerp(70, 316, t);
    const w = lerp(11, 20, t);
    const x0 = 200 - l / 2;
    const c = colorAt(t, [
      [0, '#f28fa0'],
      [0.45, '#c9a45a'],
      [1, '#3f9f4a'],
    ]);
    const d = colorAt(t, [
      [0, '#c9566c'],
      [0.45, '#8a6426'],
      [1, '#1f6b3a'],
    ]);
    const k = lerp(1.6, 3.2, t);
    const p = (u) => [
      x0 + u * l,
      292 -
        lerp(5, 17, t) * Math.sin(u * k * PI * 2) -
        smoothStep(0.45, 1, t) * 96 * smoothStep(0.72, 1, u),
    ];
    const g = (u) => w * Math.min(1, 0.22 + u * 4) * (u > 0.9 ? 1.12 : 1);
    const a = samples(60, (u) => {
      const q = p(u);
      return [q[0], q[1] - g(u)];
    });
    const b = samples(60, (u) => {
      const q = p(u);
      return [q[0], q[1] + g(u)];
    }).reverse();
    const h = p(1);
    return (
      GROUND +
      ellipse(200, 318, l / 2 + 20, 8, INK, opacity(0.2)) +
      shape(pathThrough(a) + 'L' + pathThrough(b).slice(1) + 'Z', c) +
      repeat(9, (j) => {
        const q = p(0.1 + j * 0.095);
        return shape(
          `M${q[0] - 9} ${q[1]}l9-${w * 0.62} 9 ${w * 0.62}-9 ${w * 0.62}Z`,
          d,
          opacity(smoothStep(0.3, 0.7, t)),
        );
      }) +
      repeat(8, (j) => {
        const q = p(0.1 + j * 0.1);
        return stroke(
          `M${q[0]} ${q[1] - w * 0.8}v${w * 1.6}`,
          d,
          2.5,
          opacity(0.8 * (1 - smoothStep(0.3, 0.6, t))),
        );
      }) +
      (t > 0.5
        ? stroke(
            `M${h[0] + w * 1.3} ${h[1]}h20m0 0 9-7m-9 7 9 7`,
            '#e8432e',
            4,
            opacity(smoothStep(0.5, 0.65, t)),
          )
        : '') +
      ellipse(h[0] + w * 0.3, h[1], w * 1.35, w * 1.12, c) +
      circle(h[0] + w * 0.55, h[1] - w * 0.4, w * 0.32, '#fff') +
      circle(h[0] + w * 0.62, h[1] - w * 0.4, w * 0.18, INK) +
      stroke(`M${h[0] + w * 0.7} ${h[1] + w * 0.5}q${w * 0.4} 2 ${w * 0.7}-${w * 0.3}`, INK, 2.6)
    );
  },

  latte: (t) => {
    const c = colorAt(t, [
      [0, '#2c140c'],
      [0.25, '#6b3a1f'],
      [0.5, '#b07c4f'],
      [0.75, '#e3c39f'],
      [1, '#fffaf0'],
    ]);
    const y = lerp(196, 142, t);
    return (
      shadow(186, 116) +
      stroke('M282 172H312Q340 172 340 206V228Q340 262 306 262H278', '#fff', 17) +
      shape('M88 112H290L276 316Q274 334 256 334H122Q104 334 102 316Z', '#fff', opacity(0.5)) +
      `<clipPath id="lc"><path d="M100 122H278L265 314Q264 324 254 324H124Q114 324 113 314Z"/></clipPath><g clip-path="url(#lc)">` +
      box(90, y, 200, 200, c) +
      box(90, y, 200, 13, '#fff', 0, opacity(0.35 + 0.4 * t)) +
      shade('M232 100H300V340H196Q236 250 232 100Z', 0.14) +
      '</g>' +
      stroke('M88 112H290L276 316Q274 334 256 334H122Q104 334 102 316Z', '#fff', 7) +
      stroke('M120 142 130 290', '#fff', 9, opacity(0.65)) +
      (t > 0.01 && t < 0.99
        ? stroke(`M215 62V${y + 4}`, '#fff', lerp(5, 13, Math.sin(t * PI)))
        : '') +
      group(
        shape('M-62-50H34L44 44Q44 54 34 54H-54Q-64 54-63 44Z', '#ff9ec7') +
          shade('M8-50H34L44 44Q44 54 34 54H2Q14 10 8-50Z') +
          shape('M-62-50-84-34-61-26Z', '#ff9ec7') +
          stroke('M38-30Q74-30 70 6 66 36 42 34', '#ff9ec7', 11) +
          box(-46, -14, 68, 38, '#fff', 9) +
          words('milk', -12, 14, 25, '#d31f63'),
        276,
        34,
        0.78,
        -34 - 20 * Math.sin(t * PI),
      )
    );
  },

  boot: (t) => {
    const h = lerp(4, 214, t);
    const y = 262 - h;
    const c = '#b4632b';
    return (
      shadow(214, 130) +
      box(120, -30, 86, y + 44, '#3d6bff') +
      shade(`M176-30H206V${y + 20}H176Z`) +
      shape(
        `M106 318V${y + 12}Q106 ${y} 118 ${y}H208Q220 ${y} 220 ${y + 12}V256C262 262 336 262 336 318Z`,
        c,
      ) +
      shade(
        `M188 ${y}H208Q220 ${y} 220 ${y + 12}V256C262 262 336 262 336 318H262C262 288 188 292 188 236Z`,
      ) +
      shape('M290 318C290 286 316 276 326 288 334 298 336 308 336 318Z', '#8a4520') +
      box(98, 314, 244, 24, '#fff6e6', 9) +
      box(98, 330, 60, 14, INK, 3) +
      box(98, 330, 244, 8, INK, 4) +
      box(102, y - 3, 122, 15, '#fff6e6', 7) +
      repeat(1 + Math.floor(Math.max(0, h - 12) / 26), (j) =>
        stroke(`M188 ${276 - j * 26}l42-10M188 ${266 - j * 26}l42 10`, '#ffc629', 5),
      ) +
      stroke('M124 296V282M124 276V270', '#fff6e6', 4, opacity(0.6))
    );
  },

  river: (t) => {
    const a = lerp(5, 58, t);
    const b = lerp(26, 330, t);
    const k = lerp(1.25, 0.26, t);
    const q = scatter(17, 16);
    return (
      shape('M-1200 150H-400Q-150 118 60 146T420 138 800 150H1600V356H-1200Z', '#7cc35c') +
      shape(
        `M${206 - a} 141C${250 - a} 190 ${150 - b * 0.5} 230 ${196 - b} 356H${204 + b}C${190 + b * 0.5} 230 ${262 + a} 190 ${206 + a} 141Z`,
        '#3d9be0',
      ) +
      shape(
        `M${206 - a * 0.4} 141C${250 - a * 0.3} 190 ${176 - b * 0.2} 230 ${196 - b * 0.4} 356H${198 + b * 0.1}C${194 + b * 0.1} 230 ${256} 190 ${206 + a * 0.3} 141Z`,
        '#8fd3f4',
        opacity(0.55),
      ) +
      q
        .map((s) => {
          const f = s[1];
          const y = 150 + f * 150;
          const m = lerp(a, b, f ** 1.4) + 30 * k + 18;
          const x = s[0] < 0.5 ? 200 - m - s[2] * (170 + 90 * f) : 212 + m + s[2] * (170 + 90 * f);
          return [
            y,
            s[3] < 0.6
              ? firTree(x, y + 10, k * (0.45 + f * 1.1) * 1.1)
              : circle(x, y + 12, (5 + 7 * f) * k, '#a7a3b8'),
          ];
        })
        .sort((u, v) => u[0] - v[0])
        .map((u) => u[1])
        .join('') +
      (t < 0.46
        ? person(212 + lerp(a, b, 0.5) + 66 * k, 304, 0.92 * k, {
            shirt: '#e8432e',
            arms: [70, 20],
          })
        : person(Math.min(392, 214 + b * 0.62), 282, 0.92 * k, {
            shirt: '#e8432e',
            arms: [70, 20],
          })) +
      (t > 0.42
        ? group(
            shape('M-46 0H46L34 24H-34Z', '#e8432e') +
              box(-14, -20, 28, 20, '#fff', 3) +
              stroke('M0-20V-58', INK, 4) +
              shape('M4-56 34-26H4Z', '#ffc629'),
            188,
            lerp(300, 276, t),
            lerp(1.5, 0.62, t),
            0,
            opacity(smoothStep(0.42, 0.55, t)),
          )
        : group(
            ellipse(0, 0, 20, 12, '#ffd23d') +
              circle(-16, -13, 9, '#ffd23d') +
              shape('M-24-14-34-10-24-8Z', '#ff7a1a') +
              circle(-18, -15, 2, INK),
            192,
            300,
            0.9,
          ))
    );
  },

  alarm: (t) => {
    const n = 1 + Math.round(19 * t ** 1.3);
    const h = Math.min(46, 262 / n);
    const r = (n > 3 ? 2.5 : 0) * (n % 2 ? 1 : -1);
    return (
      stroke(
        'M64 92Q44 120 56 150M40 82Q12 120 30 164M336 92Q356 120 344 150M360 82Q388 120 370 164',
        '#e8432e',
        8,
        opacity(smoothStep(0.05, 0.4, t)),
      ) +
      shadow(200, 100) +
      group(
        phone(
          -96,
          -166,
          192,
          334,
          '#fff',
          box(-24, -156, 48, 10, INK, 5) +
            words('Alarm', 0, -124, 20, '#5b4f70') +
            repeat(n, (j) => {
              const y = -108 + j * h;
              const m = 360 + j * 5;
              return (
                box(
                  -78,
                  y + h * 0.06,
                  156,
                  h * 0.88,
                  j % 2 ? '#f3eefb' : '#e9e1f7',
                  Math.min(10, h * 0.25),
                ) +
                words(
                  `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`,
                  -38,
                  y + h * 0.5 + Math.min(9, h * 0.32),
                  Math.min(25, h * 0.82),
                ) +
                box(
                  30,
                  y + h * 0.5 - Math.min(10, h * 0.34),
                  Math.min(38, h * 1.3),
                  Math.min(20, h * 0.68),
                  '#35c26b',
                  10,
                ) +
                circle(
                  30 + Math.min(38, h * 1.3) - Math.min(10, h * 0.34),
                  y + h * 0.5,
                  Math.min(8, h * 0.26),
                  '#fff',
                )
              );
            }),
        ),
        200,
        172,
        1,
        r,
      )
    );
  },

  hug: (t) => {
    const a = 6.283 * Math.min(0.999, t);
    const x = 66;
    const y = 62;
    return (
      shadow(204, 100) +
      person(246, 340, 1.55, {
        shirt: '#ffc629',
        trousers: '#5b3a78',
        skin: SKIN[2],
        hairColor: HAIR[1],
        arms: [5, 8],
        mood: lerp(1, -1, smoothStep(0.1, 0.8, t)),
        look: t > 0.3 ? 1 : 0,
        red: smoothStep(0.4, 1, t),
        turn: 3,
      }) +
      person(164, 340, 1.55, {
        shirt: '#3d6bff',
        arms: [4, 4],
        eye: 0,
        mood: 1,
        turn: 4,
      }) +
      stroke('M196 200Q250 214 284 190', '#3d6bff', 23) +
      circle(288, 187, 12, SKIN[0]) +
      (t > 0.45 ? waterDrop(292, 104, 1.1) + waterDrop(302, 140, 0.8) : '') +
      circle(x, y, 46, INK) +
      circle(x, y, 38, '#fff') +
      shape(
        `M${x} ${y}V${y - 34}A34 34 0 ${t > 0.5 ? 1 : 0} 1 ${x + 34 * Math.sin(a)} ${y - 34 * Math.cos(a)}Z`,
        '#ff86ba',
      ) +
      stroke(`M${x} ${y}L${x + 28 * Math.sin(a)} ${y - 28 * Math.cos(a)}`, INK, 5) +
      box(x - 8, y - 62, 16, 14, INK, 3)
    );
  },

  cloud: (t) => {
    const y = lerp(150, 196, t);
    const l = 64 * smoothStep(0.15, 0.7, t);
    const g = lerp(420, 322, smoothStep(0, 0.75, t));
    const h = smoothStep(0.3, 0.75, t);
    const e = smoothStep(0.6, 0.9, t);
    return (
      sun(56, 52, 26, '#ffc629') +
      shape(
        `M-1200 ${g}H-400Q-200 ${g - 18} 0 ${g}T400 ${g} 800 ${g}H1600V${g + 60}H-1200Z`,
        '#5fb04a',
      ) +
      (t > 0.5
        ? repeat(9, (j) =>
            stroke(
              `M${20 + j * 45} ${g + 4}l-4-12M${20 + j * 45} ${g + 4}l5-11`,
              '#2f8f4a',
              4,
              opacity(smoothStep(0.5, 0.8, t)),
            ),
          )
        : '') +
      [136, 166, 244, 274]
        .map((x) =>
          stroke(`M${x} ${y + 44}v${l}`, '#3a2f4a', 13, opacity(smoothStep(0.1, 0.25, t))),
        )
        .join('') +
      cloud(208, y, 2.05) +
      shape(`M250 ${y + 49}Q320 ${y + 46} 330 ${y + 8} 318 ${y + 34} 262 ${y + 30}Z`, '#c9d8ee') +
      ellipse(294, y - 4, 13 * h, 16 * h, '#fff') +
      (h > 0.04
        ? group(
            ellipse(-34, -16, 20, 9, '#3a2f4a', 'transform="rotate(24 -34 -16)"') +
              ellipse(30, -18, 20, 9, '#3a2f4a', 'transform="rotate(-24 30 -18)"') +
              ellipse(0, 8, 29, 38, '#3a2f4a') +
              cloud(0, -28, 0.42) +
              (e > 0
                ? circle(-11, 4, 7 * e, '#fff') +
                  circle(11, 4, 7 * e, '#fff') +
                  circle(-12, 5, 3.6 * e, INK) +
                  circle(10, 5, 3.6 * e, INK) +
                  stroke('M-6 30q6 5 12 0', '#ff9ec7', 4, opacity(e))
                : ''),
            lerp(150, 92, h),
            y + 2,
            h * 1.18,
          )
        : '') +
      cloud(330, 60, 0.62, '#fff', opacity(0.85))
    );
  },

  tower: (t) => {
    const f = 2 * 60 ** t;
    const H = lerp(84, 304, t ** 0.8);
    const w = lerp(158, 96, t);
    const n = Math.min(Math.round(f), 34);
    const x = 200 - w / 2;
    const y = 322 - H;
    const k = lerp(1.05, 0.17, t ** 0.7);
    const s = smoothStep(0.68, 0.9, t);
    return (
      cloud(80, 90, 0.8, '#fff', opacity(smoothStep(0.35, 0.7, t))) +
      cloud(330, 140, 0.7, '#fff', opacity(smoothStep(0.45, 0.8, t))) +
      stroke(`M200 ${y + 6}v${-30 * s}`, '#e8432e', 5, opacity(s)) +
      (s ? circle(200, y - 26 * s, 5, '#e8432e') : '') +
      box(x, y, w, H + 2, '#8fb4e8', 5) +
      shade(`M${200 + w * 0.18} ${y}H${200 + w / 2}V324H${200 + w * 0.18}Z`) +
      repeat(n, (j) => {
        const h = H / n;
        return repeat(5, (c) =>
          box(
            x + w * (0.09 + 0.175 * c),
            y + h * (j + 0.26),
            w * 0.11,
            h * 0.5,
            (j * 7 + c * 5) % 6 ? '#fff6c9' : '#ffd86b',
            1,
          ),
        );
      }) +
      box(200 - w * 0.09, 322 - Math.min(34, H / n), w * 0.18, Math.min(34, H / n), INK, 2) +
      GROUND +
      [-150, -104, 108, 152, 196]
        .map((d, j) =>
          j % 2
            ? firTree(200 + d * lerp(1, 0.86, t), 326, k * 0.95)
            : cottage(200 + d * lerp(1, 0.86, t), 326, k, j ? '#ff7a1a' : '#e8432e'),
        )
        .join('') +
      (t > 0.4
        ? [-190, -128, -76, 80, 128, 172]
            .map((d, j) =>
              j % 2 ? cottage(200 + d, 328, k * 0.95, '#8e5bd0') : firTree(200 + d, 328, k),
            )
            .join('')
        : '') +
      person(lerp(292, 264, t), 334, k * 0.42, {
        shirt: '#ffc629',
        up: -1,
      })
    );
  },

  newyear: (t) => {
    const d = 1 + Math.round(40 * t);
    const v = 1 - smoothStep(0.05, 0.75, t);
    return (
      shadow(200, 124) +
      group(
        box(-112, -128, 224, 262, '#fff', 20) +
          shape('M-112-66V-108Q-112-128-92-128H92Q112-128 112-108V-66Z', '#e8432e') +
          words(d > 31 ? 'February' : 'January', 0, -84, 36, '#fff') +
          words(d > 31 ? d - 31 : d, 0, 62, 124) +
          ellipse(-34, 92, 6, lerp(8, 3, t), INK) +
          ellipse(34, 92, 6, lerp(8, 3, t), INK) +
          stroke(`M-18 ${106 + 6 * t}Q0 ${lerp(122, 98, t)} 18 ${106 + 6 * t}`, INK, 6) +
          [-58, 58].map((x) => box(x - 7, -146, 14, 36, INK, 7)).join('') +
          group(
            shape('M-34 0 0-86 34 0Z', '#8e5bd0') +
              stroke('M-24-24 14-12M-13-52 22-36', '#ffc629', 8) +
              circle(0, -88, 12, '#ff86ba') +
              ellipse(0, 0, 36, 8, '#ff86ba'),
            lerp(0, 66, t),
            -132,
            0.82,
            lerp(0, 48, t),
          ),
        200,
        204,
        1,
        lerp(0, -3, t),
      ) +
      scatter(23, 54)
        .map((s, j) =>
          s[2] < v
            ? box(
                s[0] * 400,
                (s[1] * 320 + t * 300) % 326,
                13,
                7,
                ['#e8432e', '#3d6bff', '#2fa36b', '#ff86ba', '#fff'][j % 5],
                2,
                `transform="rotate(${s[3] * 180} ${s[0] * 400} ${(s[1] * 320 + t * 300) % 326})"`,
              )
            : '',
        )
        .join('')
    );
  },
};
