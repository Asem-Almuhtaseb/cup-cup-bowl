// The ten pictures of day 8. See kit.js for the drawing functions.
import {
  box,
  cat,
  circle,
  clamp,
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
  pathThrough,
  person,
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
  words,
} from './kit.js';

export default {
  crow: (t) => {
    const c = (d = 0) => `oklch(${lerp(0.76, 0.14, t) - d * lerp(0.09, 0.05, t)} .015 285)`;
    const e = (d = 0) => `oklch(${lerp(0.76, 0.14, t) + d * 0.09} .02 285)`;
    return (
      stroke('M-60 306Q160 284 460 312', '#7a4a2f', 17) +
      stroke('M300 304Q330 280 352 284', '#7a4a2f', 8) +
      ellipse(366, 280, 17, 9, '#3f9f4a', 'transform="rotate(-16 366 280)"') +
      stroke(
        'M186 250V292M186 292l-16 6M186 292l14 7M226 250V294M226 294l-16 6M226 294l14 7',
        c(1),
        7,
      ) +
      shape('M286 208 382 256 366 274 262 246Z', c(1)) +
      shape(
        'M104 118C96 74 128 48 164 52 200 56 214 84 224 110 262 120 306 156 316 214 296 254 240 270 196 262 140 254 112 208 112 168 112 146 108 136 104 118Z',
        c(),
      ) +
      shape(
        'M184 140C236 132 292 168 332 236 290 250 232 246 204 214 188 194 180 166 184 140Z',
        c(1.3),
      ) +
      stroke('M214 178Q258 186 296 222M212 202Q248 212 280 236', e(1), 5) +
      shape('M112 92 52 112Q48 118 56 120L110 122Z', t > 0.5 ? '#4a4560' : '#5b5570') +
      stroke('M58 116 108 108', INK, 2.5, opacity(0.6)) +
      circle(146, 92, 13, '#fff') +
      circle(143, 92, 7, INK) +
      circle(140.5, 89, 2.4, '#fff')
    );
  },

  rat: (t) => {
    const k = lerp(0.56, 1.28, t);
    const c = mixColors('#b9b4c9', '#8a7468', t);
    const d = mixColors('#9690ac', '#66524a', t);
    const p = '#ffb3c0';
    const er = lerp(27, 19, t);
    const sn = lerp(0, 17, t);
    return (
      shadow(200, 170) +
      group(
        shape('M-46 0H46L30-62-46-30Z', '#ffd04a') +
          shape('M30-62 46 0H18Z', '#e0a92a') +
          circle(-18, -14, 7, '#e0a92a') +
          circle(12, -30, 8, '#e0a92a') +
          circle(6, -8, 5, '#e0a92a'),
        344,
        340,
        0.94,
      ) +
      group(
        stroke(
          `M78-34C130-30 ${lerp(120, 150, t)}-84 ${lerp(150, 186, t)}-${lerp(56, 40, t)}`,
          p,
          lerp(5, 10, t),
        ) +
          shape(
            `M-${92 + sn}-20C-${80 + sn * 0.6}-52-46-74-14-78 40-86 92-60 92-22 92-4 80 0 66 0H-52C-74 0-${88 + sn}-6-${92 + sn}-20Z`,
            c,
          ) +
          shade('M44-72C80-62 92-42 92-22 92-4 80 0 66 0H20C64-14 66-48 44-72Z', 0.16) +
          ellipse(-36, -1, 14, 6, p) +
          ellipse(44, -1, 18, 7, p) +
          circle(-34, -70, er, d) +
          circle(-34, -68, er * 0.62, p) +
          circle(-60, -36, 6.4, INK) +
          circle(-62, -38, 2, '#fff') +
          circle(-92 - sn, -20, 6.5, '#ff7a90') +
          stroke(
            `M-${80 + sn}-18l-26-8M-${80 + sn}-14l-26 2M-${78 + sn}-10l-22 10`,
            INK,
            1.8,
            opacity(0.6),
          ),
        182,
        340,
        k,
      )
    );
  },

  raisin: (t) => {
    const c = colorAt(t, [
      [0, '#a066d9'],
      [0.35, '#8a4a9a'],
      [0.65, '#6b3350'],
      [1, '#3d1c22'],
    ]);
    const e = colorAt(t, [
      [0, '#7a45b0'],
      [0.35, '#653272'],
      [0.65, '#481f35'],
      [1, '#220d12'],
    ]);
    const w = smoothStep(0.12, 0.95, t);
    const r = lerp(128, 92, smoothStep(0.05, 1, t));
    const x = 200;
    const y = 196;
    const a = samples(90, (u) => {
      const q = u * 6.2832;
      const m =
        r *
        (1 +
          w *
            (0.05 * Math.sin(7 * q + 1) + 0.045 * Math.sin(11 * q) + 0.03 * Math.sin(17 * q + 2)));
      return [x + Math.cos(q) * m * lerp(0.88, 1.1, w), y + Math.sin(q) * m * lerp(1.1, 0.82, w)];
    });
    return (
      sun(346, 50, 26) +
      shadow(206, r * 0.9, 340) +
      stroke(`M${x} ${y - r * lerp(1.06, 0.78, w)}v-24m-20 0h40`, '#7a9a3a', 9) +
      shape(pathThrough(a) + 'Z', c) +
      shade(
        pathThrough(a.slice(70).concat(a.slice(0, 24))) +
          `Q${x + r * 0.7} ${y + r * 0.1} ${a[70][0]} ${a[70][1]}Z`,
        0.16,
      ) +
      [
        [-0.62, -0.3, 0.5, 0.5],
        [-0.3, -0.56, 0.2, 0.62],
        [0.14, -0.6, -0.1, 0.7],
        [0.5, -0.4, 0.3, 0.56],
        [-0.7, 0.14, -0.1, 0.5],
        [0.1, 0.06, 0.62, 0.3],
        [-0.36, 0.02, 0.1, 0.66],
      ]
        .map((q, j) =>
          stroke(
            `M${x + q[0] * r} ${y + q[1] * r}q${q[2] * r * 0.6 + (j % 2 ? 12 : -12)} ${q[3] * r * 0.3} ${q[2] * r * 0.3} ${q[3] * r * 0.8}`,
            e,
            6,
            opacity(w),
          ),
        )
        .join('') +
      ellipse(
        x - r * 0.4,
        y - r * 0.46,
        r * 0.22,
        r * 0.12,
        '#fff',
        `opacity="${(0.75 * (1 - w * 0.85)).toFixed(2)}" transform="rotate(-34 ${x - r * 0.4} ${y - r * 0.46})"`,
      )
    );
  },

  pool: (t) => {
    const l = lerp(176, 392, t);
    const x = 200 - l / 2;
    const k = lerp(1.16, 0.42, t);
    const y = 214;
    const f = 1 - smoothStep(0.3, 0.55, t);
    const b = smoothStep(0.7, 0.88, t);
    const e = smoothStep(0.42, 0.62, t);
    return (
      shadow(200, l / 2 + 10, 336) +
      [x + 26, x + l - 26]
        .map((X) => stroke(`M${X} 312q0 16 ${X < 200 ? -10 : 10} 20`, '#ffc629', 13, opacity(f)))
        .join('') +
      (f > 0
        ? stroke(
            `M${x + 18} ${y - 6}V160Q${x + 18} 146 ${x + 34} 146 ${x + 48} 146 ${x + 48} 162`,
            '#b9c4dd',
            11,
            opacity(f),
          ) + box(x + 8, 170, 20, 9, '#8d99ba', 4, opacity(f))
        : '') +
      shape(
        `M${x - 8} ${y}H${x + l + 8}C${x + l + 6} ${lerp(290, 330, t)} ${x + l - lerp(26, 4, t)} 318 ${x + l - lerp(50, 12, t)} 318H${x + lerp(50, 12, t)}C${x + lerp(26, 4, t)} 318 ${x - 6} ${lerp(290, 330, t)} ${x - 8} ${y}Z`,
        mixColors('#ffffff', '#8fd3f4', e),
      ) +
      shade(
        `M${x + l * 0.7} ${y}H${x + l + 8}C${x + l + 6} ${lerp(290, 330, t)} ${x + l - lerp(26, 4, t)} 318 ${x + l - lerp(50, 12, t)} 318H${x + l * 0.6}Q${x + l * 0.76} 270 ${x + l * 0.7} ${y}Z`,
        0.12,
      ) +
      person(x + l * lerp(0.38, 0.3, t), y + 66 * k, k, {
        shirt: SKIN[1],
        skin: SKIN[1],
        legs: 0,
        arms: [70, 70],
        mood: 1,
        hairColor: HAIR[1],
      }) +
      (t > 0.6
        ? person(x + l * 0.62, y + 66 * k, k, {
            shirt: SKIN[3],
            skin: SKIN[3],
            legs: 0,
            arms: [150, 100],
            mood: 2,
          })
        : '') +
      shape(
        `M${x + 4} ${y + 4}Q${x + l * 0.25} ${y - 4} ${x + l * 0.5} ${y + 4}T${x + l - 4} ${y + 4}V${y + 26}Q200 ${y + 34} ${x + 4} ${y + 26}Z`,
        '#4fb4f0',
      ) +
      (f > 0
        ? repeat(7, (j) =>
            circle(
              x + l * (0.12 + j * 0.125),
              y + 2 - (j % 3) * 4,
              13 + (j % 2) * 5,
              '#fff',
              opacity(f),
            ),
          )
        : '') +
      box(x - 14, y - 6, l + 28, 15, mixColors('#ffffff', '#ffd25e', e), 7, opacity(1)) +
      group(
        ellipse(0, 0, 17, 10, '#ffd23d') +
          circle(-13, -11, 8, '#ffd23d') +
          shape('M-20-12-29-9-20-7Z', '#ff7a1a') +
          circle(-15, -13, 1.8, INK),
        x + l * 0.8,
        y - 12,
        lerp(1.3, 0.62, t),
      ) +
      (e
        ? stroke(
            `M${x + l - 52} ${y + 30}V${y - 44}q0-16 12-16M${x + l - 24} ${y + 30}V${y - 44}q0-16 12-16M${x + l - 52} ${y - 20}h28M${x + l - 52} ${y + 4}h28`,
            '#8d99ba',
            6,
            opacity(e),
          )
        : '') +
      (b
        ? box(x - 20, y - 52, 96, 9, '#e8432e', 4, opacity(b)) +
          box(x - 14, y - 46, 9, 46, '#8d99ba', 2, opacity(b))
        : '')
    );
  },

  forest: (t) => {
    const n = Math.round(1 + 69 * t ** 1.5);
    const r = scatter(88, 70);
    const p = r.map((s, j) => {
      const c = Math.min(1, 0.12 + j / 40);
      return j
        ? [200 + (s[0] - 0.5) * 520 * c, 216 + s[1] * 112, 0.72 + s[1] * 0.72 + s[2] * 0.2]
        : [196, 306, 1.5];
    });
    return (
      sun(58, 52, 24) +
      shape('M-1200 214H-400Q-160 176 60 206T420 200 800 214H1600V356H-1200Z', '#7cc35c') +
      p
        .slice(0, n)
        .sort((a, b) => a[1] - b[1])
        .map((a) => firTree(...a))
        .join('') +
      person(108, 350, 0.52, {
        shirt: '#e8432e',
        up: -1,
        mood: 1,
        arms: [14, t > 0.6 ? 160 : 14],
      }) +
      (t > 0.75
        ? group(
            ellipse(0, -30, 30, 25, '#7a4a2f') +
              box(-22, -18, 12, 20, '#7a4a2f', 5) +
              box(10, -18, 12, 20, '#7a4a2f', 5) +
              circle(-30, -46, 17, '#7a4a2f') +
              circle(-41, -60, 6, '#7a4a2f') +
              circle(-21, -61, 6, '#7a4a2f') +
              ellipse(-38, -41, 8, 6, '#c9966b') +
              circle(-43, -43, 2.8, INK) +
              circle(-34, -50, 2.2, INK),
            318,
            350,
            1.05,
          )
        : '')
    );
  },

  stars: (t) => {
    const v = 1 + 4 * t;
    const st = 'M0-26L7.6-8.6 26.4-7 12.2 5.6 16.4 24 0 14.2-16.4 24-12.2 5.6-26.4-7-7.6-8.6Z';
    const m = lerp(-1, 1.9, t);
    return (
      shadow(200, 150) +
      repeat(5, (j) => {
        const x = 72 + j * 64;
        const f = clamp(v - j);
        return group(
          shape(st, '#cbbfe0') +
            (f > 0
              ? `<clipPath id="s${j}"><path d="M-27-28H${(-27 + 54 * f).toFixed(1)}V28H-27Z"/></clipPath><g clip-path="url(#s${j})">` +
                shape(st, '#ffc629') +
                '</g>'
              : ''),
          x,
          44,
          1.08,
        );
      }) +
      circle(200, 214, 122, '#fff') +
      circle(200, 214, 96, '#efeaf7') +
      stroke('M200 310A96 96 0 0 0 296 214', '#d9d2ea', 7) +
      stroke('M44 128V190Q44 212 56 214V318M68 128V190Q68 212 56 214M56 128V204', '#b9c4dd', 8) +
      shape('M338 126Q368 150 364 226H342Z', '#b9c4dd') +
      stroke('M346 222V318', '#b9c4dd', 12) +
      ellipse(164, 196, 12, lerp(10, 16, t), INK) +
      ellipse(236, 196, 12, lerp(10, 16, t), INK) +
      circle(168, 190, 4, '#fff') +
      circle(240, 190, 4, '#fff') +
      (m > 1
        ? shape(`M150 240H250Q246 ${246 + m * 26} 200 ${246 + m * 26}T150 240Z`, '#5a1026') +
          ellipse(200, 240 + m * 20, 24, m * 6, '#ff7a8a')
        : stroke(`M158 ${258 - m * 12}Q200 ${258 + m * 30} 242 ${258 - m * 12}`, INK, 11)) +
      (t < 0.4
        ? repeat(3, (j) =>
            group(
              ellipse(-7, -7, 8, 5, '#8b82a3', opacity(0.8)) +
                ellipse(8, -7, 8, 5, '#8b82a3', opacity(0.8)) +
                circle(0, 0, 6, INK),
              [122, 290, 250][j],
              [120, 108, 86][j],
              1,
              0,
              opacity(1 - smoothStep(0.25, 0.4, t)),
            ),
          )
        : '') +
      (t > 0.8
        ? repeat(3, (j) =>
            shape(
              `M${[104, 300, 316][j]} ${[132, 120, 176][j]}l5 14 14 5-14 5-5 14-5-14-14-5 14-5z`,
              '#ffc629',
              opacity(smoothStep(0.8, 0.92, t)),
            ),
          )
        : '')
    );
  },

  jam: (t) => {
    const n = 2 + Math.round(26 * t);
    const C = ['#e8432e', '#ffc629', '#3d6bff', '#fff', '#2fa36b', '#8e5bd0', '#ff86ba', '#ff7a1a'];
    const car = (x, y, k, c, d) =>
      group(
        shape(
          'M-30-10Q-30-22-18-24L-10-38Q-8-42-2-42H12Q17-42 20-37L27-24Q36-22 36-10V-4H-30Z',
          c,
        ) +
          shape('M-5-37H2V-25H-12ZM6-37H12Q15-37 17-33L21-25H6Z', '#cfe8ff') +
          circle(-15, -4, 8.5, INK) +
          circle(20, -4, 8.5, INK) +
          circle(-15, -4, 3.6, '#b9c4dd') +
          circle(20, -4, 3.6, '#b9c4dd') +
          circle(34, -14, 3, '#fff6c9'),
        x,
        y,
        `${d * k} ${k}`,
      );
    const slot = [];
    for (let j = 0; j < 28; j++) slot.push([j % 4, (j * 11 + 3) % 7]);
    return (
      sun(60, 48, 20, t > 0.5 ? '#ff7a1a' : '#ffc629') +
      shape('M-1200 158H-400Q-180 132 40 152T440 146 800 158H1600V200H-1200Z', '#7cc35c') +
      cottage(330, 160, 0.8) +
      cottage(272, 160, 0.6, '#8e5bd0') +
      box(-1200, 172, 2800, 184, '#4b4560') +
      [218, 264, 310]
        .map((y, j) =>
          stroke(
            `M-1200 ${y}H1600`,
            j === 1 ? '#ffc629' : '#fff',
            j === 1 ? 5 : 4,
            j === 1 ? '' : 'stroke-dasharray="26 22"',
          ),
        )
        .join('') +
      [0, 1, 2, 3]
        .map((r) =>
          slot
            .slice(0, n)
            .filter((s) => s[0] === r)
            .map((s) =>
              car(
                30 + s[1] * 57 + (r % 2) * 10,
                210 + r * 46,
                0.82,
                C[(s[0] * 3 + s[1] * 5) % 8],
                r < 2 ? -1 : 1,
              ),
            )
            .join(''),
        )
        .join('') +
      box(366, 34, 34, 86, INK, 9) +
      stroke('M383 120V172', INK, 7) +
      circle(383, 50, 10, t > 0.5 ? '#ff3b2f' : '#5b4f70') +
      circle(383, 76, 10, t <= 0.5 && t > 0.25 ? '#ffc629' : '#5b4f70') +
      circle(383, 102, 10, t <= 0.25 ? '#35c26b' : '#5b4f70') +
      (t > 0.66
        ? group(
            shape(
              'M-46-18Q-46-30-34-30H34Q46-30 46-18V6Q46 18 34 18H6L-8 32-6 18H-34Q-46 18-46 6Z',
              '#fff',
            ) + words('BEEP', 0, 4, 25, '#e8432e'),
            150,
            118,
            smoothStep(0.66, 0.78, t),
            -5,
          )
        : '')
    );
  },

  bald: (t) => {
    const v = 1 - t;
    const h = '#5b3420';
    const r = scatter(64, 130);
    const o = 1 - smoothStep(0.05, 0.5, t);
    return (
      shape('M30 372Q44 300 200 300T370 372Z', '#3d6bff') +
      box(166, 250, 68, 64, SKIN[0]) +
      head(200, 176, 116, {
        hair: 0,
        big: 1,
        up: -0.9,
        mood: lerp(0.9, 0.1, t),
        over:
          shape(
            'M-106-2C-114-82-64-126 0-126S114-82 106-2C98-32 86-46 66-56 30-44-30-44-62-62-86-46-100-32-106-2Z',
            h,
            opacity(o),
          ) +
          shape(
            'M-106-2C-108-34-104-52-94-68L-84-30Q-98-22-106-2ZM106-2C108-34 104-52 94-68L84-30Q98-22 106-2Z',
            h,
            opacity(1 - smoothStep(0.5, 0.97, t)),
          ) +
          r
            .map((s, j) => {
              if ((j + 0.5) / 130 > v ** 1.25) return '';
              const a = (-1.02 + s[0] * 1.02 * 2 - 1 + 0) * 0 + ((-168 + s[0] * 156) * PI) / 180;
              const R = 98 + s[1] * 7;
              const x = Math.cos(a) * R;
              const y = Math.sin(a) * (R + 2);
              const l = 13 + s[2] * 15;
              return stroke(
                `M${x} ${y}q${Math.cos(a) * l * 0.5 + (s[3] - 0.5) * 8} ${Math.sin(a) * l * 0.6} ${Math.cos(a) * l + (s[3] - 0.5) * 18} ${Math.sin(a) * l}`,
                h,
                3.6,
              );
            })
            .join('') +
          (t > 0.55
            ? ellipse(
                -30,
                -74,
                24,
                11,
                '#fff',
                `opacity="${(0.75 * smoothStep(0.55, 0.9, t)).toFixed(2)}" transform="rotate(-22 -30 -74)"`,
              )
            : ''),
      })
    );
  },

  stare: (t) => {
    const k = lerp(0.9, 1.26, t);
    const e = lerp(35, 56, t);
    const p = lerp(17, 10, t);
    return (
      stroke('M-60 330Q160 312 460 334', '#7a4a2f', 18) +
      group(
        shape(
          'M-92 96C-110 10-104-92-92-128L-44-100Q0-114 44-100L92-128C104-92 110 10 92 96 70 140-70 140-92 96Z',
          '#8a5a3c',
        ) +
          shade(
            'M60-108 92-128C104-92 110 10 92 96 82 118 48 128 10 129 78 60 84-40 60-108Z',
            0.2,
          ) +
          ellipse(0, 72, 56, 54, '#d9b48a') +
          repeat(9, (j) =>
            stroke(
              `M${-32 + (j % 3) * 32 - 7} ${48 + Math.floor(j / 3) * 24}q7 9 14 0`,
              '#8a5a3c',
              4,
            ),
          ) +
          shape(
            'M-96 30C-124 60-116 110-86 116-92 88-90 58-84 34ZM96 30C124 60 116 110 86 116 92 88 90 58 84 34Z',
            '#6b4229',
          ) +
          circle(-44, -34, e + 9, '#e8c79c') +
          circle(44, -34, e + 9, '#e8c79c') +
          circle(-44, -34, e, '#ffc629') +
          circle(44, -34, e, '#ffc629') +
          circle(-44, -34, e * 0.76, '#fff') +
          circle(44, -34, e * 0.76, '#fff') +
          circle(-44 + lerp(9, 0, t), -34, p, INK) +
          circle(44 + lerp(9, 0, t), -34, p, INK) +
          circle(-49 + lerp(9, 0, t), -39, p * 0.32, '#fff') +
          circle(39 + lerp(9, 0, t), -39, p * 0.32, '#fff') +
          shape('M-13-6H13L0 24Z', '#ff7a1a') +
          (t > 0.5
            ? stroke('M-86-92-30-78M86-92 30-78', '#4a2a18', 9, opacity(smoothStep(0.5, 0.7, t)))
            : '') +
          stroke('M-34 128v16M-22 128v16M22 128v16M34 128v16', '#ff7a1a', 8),
        200,
        lerp(192, 176, t),
        k,
      )
    );
  },

  laundry: (t) => {
    const n = 1 + Math.round(39 * t);
    const r = scatter(52, 40);
    const C = [
      '#e8432e',
      '#3d6bff',
      '#ffc629',
      '#2fa36b',
      '#ff86ba',
      '#8e5bd0',
      '#fff',
      '#ff7a1a',
      '#6cc4f5',
    ];
    const p = [];
    let y = 262;
    let w = 5;
    let c = 0;
    for (let j = 0; j < 40; j++) {
      p.push([
        200 + (c - (w - 1) / 2) * (34 + (w > 6 ? 4 : 0)) + (r[j][0] - 0.5) * 12,
        y - r[j][1] * 8,
      ]);
      if (++c >= w) {
        c = 0;
        y -= 26;
        w = y > 240 ? 6 : y > 200 ? 7 : y > 150 ? 6 : y > 110 ? 5 : y > 70 ? 4 : 3;
      }
    }
    const it = (q, j) =>
      group(
        j % 5 === 3
          ? shape('M-9-20H9V4Q9 10 16 12L24 15Q30 24 20 26H2Q-9 24-9 12Z', C[j % 9]) +
              box(-10, -22, 20, 7, '#fff', 3)
          : j % 5 === 1
            ? shape('M-20-18H20L24 24H6L0-4-6 24H-24Z', C[j % 9]) + shade('M8-18H20L24 24H12Z')
            : shape('M-12-20Q0-10 12-20L30-8 22 6 16 2V24H-16V2L-22 6-30-8Z', C[j % 9]) +
              shade('M6-17 12-20 30-8 22 6 16 2V24H4Z'),
        q[0],
        q[1],
        1,
        (r[j][2] - 0.5) * 90,
      );
    return (
      shadow(200, 150) +
      box(104, 240, 192, 40, '#5d2c1c') +
      p.slice(0, n).map(it).join('') +
      shape('M84 268H316L298 340H102Z', '#d9a066') +
      shade('M270 268H316L298 340H258Z') +
      stroke('M92 290H308M98 314H302', '#a86f3a', 5) +
      stroke('M130 268 138 340M170 268 174 340M230 268 226 340', '#a86f3a', 4) +
      box(78, 260, 244, 16, '#b97f45', 8) +
      (t > 0.86
        ? cat(204, p[n - 1][1] - 14, 0.72, '#ff9d3b', {
            eye: 0,
          })
        : '')
    );
  },
};
