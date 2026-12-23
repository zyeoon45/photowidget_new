const $ = (i) => document.getElementById(i),
  F = '"Pretendard Variable",Pretendard,"Noto Sans KR",sans-serif';
const store = {
  get(k, d) {
    try {
      return JSON.parse(localStorage.getItem('pw1-' + k)) ?? d;
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('pw1-' + k, JSON.stringify(v));
    } catch {}
  },
};
const done = store.get('done', {});
const SVG = (p, s = 22) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
const CK = SVG('M5 12.500l4.500 4.500L19 7.500', 17),
  BACK = SVG('M15 5l-7 7 7 7');

/* 아이콘: 브랜드 로고 대신 일반 기호 */
const APPS = [
  [
    '전화',
    'mobilephone://',
    'M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z',
  ],
  ['메시지', 'sms://', 'M4 5h16v11H10l-5 4v-4H4z'],
  ['사진', 'photos-redirect://', 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15.500 9h.01'],
  [
    '음악',
    'music://',
    'M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z',
  ],
  ['캘린더', 'calshow://', 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4'],
  ['메모', 'mobilenotes://', 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3'],
  [
    '지도',
    'maps://',
    'M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21zM12 7.500a2.500 2.500 0 1 0 .01 0',
  ],
  ['메일', 'message://', 'M3 6h18v12H3zM3 7l9 7 9-7'],
  [
    '날씨',
    'weather://',
    'M12 8a4 4 0 1 0 .01 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600L19 19M5 19l1.400-1.400M17.600 6.400L19 5',
  ],
  ['유튜브', 'youtube://', 'M3 6h18v12H3zM10 9l5 3-5 3z'],
  ['인스타그램', 'instagram://', 'M3 7h4l2-3h6l2 3h4v13H3zM12 9.500a3.500 3.500 0 1 0 .01 0'],
  ['카카오톡', 'kakaotalk://', 'M12 4c5 0 9 3 9 7s-4 7-9 7l-4 3v-3.600C5 16.300 3 14 3 11c0-4 4-7 9-7z'],
];

const rr = (c, x, y, w, h, r, f) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (f) {
    c.fillStyle = f;
    c.fill();
  }
};
const poly = (c, p, f) => {
  c.beginPath();
  p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fillStyle = f;
  c.fill();
  c.strokeStyle = f;
  c.lineJoin = 'round';
  c.lineWidth = 0.06;
  c.stroke();
};
const dot = (c, x, y, r, f) => {
  c.beginPath();
  c.ellipse(x, y, r, r, 0, 0, 7);
  c.fillStyle = f;
  c.fill();
};
/* 모티프: 중심 0, 크기 1 */
const M = {
  butter(c) {
    poly(
      c,
      [
        [-0.42, -0.08],
        [0.1, -0.3],
        [0.46, -0.14],
        [-0.06, 0.1],
      ],
      '#fff3a8',
    );
    poly(
      c,
      [
        [-0.42, -0.08],
        [-0.06, 0.1],
        [-0.06, 0.36],
        [-0.42, 0.17],
      ],
      '#ffd84f',
    );
    poly(
      c,
      [
        [-0.06, 0.1],
        [0.46, -0.14],
        [0.46, 0.1],
        [-0.06, 0.36],
      ],
      '#f4b92e',
    );
    dot(c, -0.31, 0.09, 0.022, '#5b3a12');
    dot(c, -0.17, 0.16, 0.022, '#5b3a12');
    c.beginPath();
    c.arc(-0.24, 0.14, 0.035, 0.3, 2.9);
    c.strokeStyle = '#5b3a12';
    c.lineWidth = 0.018;
    c.stroke();
  },
  berry(c) {
    c.beginPath();
    c.moveTo(0, 0.42);
    c.bezierCurveTo(-0.5, 0.1, -0.46, -0.26, -0.14, -0.24);
    c.quadraticCurveTo(0, -0.24, 0, -0.2);
    c.quadraticCurveTo(0, -0.24, 0.14, -0.24);
    c.bezierCurveTo(0.46, -0.26, 0.5, 0.1, 0, 0.42);
    c.fillStyle = '#f2596b';
    c.fill();
    [
      [-0.2, -0.05],
      [0, 0.02],
      [0.2, -0.05],
      [-0.11, 0.15],
      [0.11, 0.15],
      [0, 0.28],
    ].forEach(([x, y]) => {
      c.beginPath();
      c.ellipse(x, y, 0.018, 0.03, 0, 0, 7);
      c.fillStyle = '#ffe3a1';
      c.fill();
    });
    for (let i = -2; i < 3; i++) {
      c.save();
      c.translate(0, -0.22);
      c.rotate(i * 0.62);
      c.beginPath();
      c.ellipse(0, -0.09, 0.055, 0.13, 0, 0, 7);
      c.fillStyle = '#69b56b';
      c.fill();
      c.restore();
    }
  },
  tree(c) {
    rr(c, -0.05, 0.28, 0.1, 0.18, 0.02, '#80543b');
    [
      [0.12, 0.4, 0.32],
      [-0.08, 0.32, 0.28],
      [-0.27, 0.23, 0.24],
    ].forEach(([y, w, h]) => {
      poly(
        c,
        [
          [0, y - h * 0.65],
          [w, y + h * 0.6],
          [-w, y + h * 0.6],
        ],
        '#2f7a5c',
      );
      poly(
        c,
        [
          [0, y - h * 0.65],
          [w * 0.36, y - h * 0.2],
          [0, y - h * 0.1],
          [-w * 0.36, y - h * 0.2],
        ],
        '#f6fbff',
      );
    });
    dot(c, 0, -0.47, 0.05, '#ffd45e');
    dot(c, -0.12, 0.15, 0.03, '#f2807b');
    dot(c, 0.14, 0.21, 0.03, '#ffd45e');
  },
  key(c, i = 0) {
    const a = [
      ['#ffb9c8', '#ffdde5', '♥'],
      ['#ffe07d', '#fff3bd', 'A'],
      ['#a5ddb0', '#d6f5da', '1'],
      ['#a9c9fb', '#dce9ff', 'ㅋ'],
    ][i % 4];
    rr(c, -0.4, -0.36, 0.8, 0.8, 0.17, a[0]);
    rr(c, -0.31, -0.36, 0.62, 0.6, 0.14, a[1]);
    c.fillStyle = '#4a4650';
    c.font = `700 .3px ${F}`;
    c.save();
    c.scale(0.01, 0.01);
    c.font = `700 28px ${F}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(a[2], 0, -5);
    c.restore();
  },
};
const star = (c, x, y, s, r, f) => {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2,
      q = i % 2 ? s * 0.44 : s;
    p.push([Math.cos(a) * q, Math.sin(a) * q]);
  }
  c.beginPath();
  p.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b)));
  c.closePath();
  c.fillStyle = f;
  c.strokeStyle = f;
  c.lineJoin = 'round';
  c.lineWidth = s * 0.16;
  c.stroke();
  c.fill();
  for (let i = 0; i < 10; i += 2) {
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(...p[i]);
    c.lineTo(...p[i + 1]);
    c.closePath();
    c.fillStyle = '#ffffff66';
    c.fill();
  }
  c.restore();
};
M.star = (c, i = 0) => star(c, 0, 0, 0.42, -0.12, ['#f49bb8', '#a8b8ee', '#f3c25f', '#9ed3c0'][i % 4]);
M.sun = (c) => {
  const g = c.createRadialGradient(0, 0, 0.05, 0, 0, 0.46);
  g.addColorStop(0, '#f6c684');
  g.addColorStop(0.55, '#d98a4e');
  g.addColorStop(1, '#d98a4e00');
  dot(c, 0, 0, 0.46, g);
};
M.cloud = (c) => {
  [
    [-0.24, 0.08, 0.17],
    [0.24, 0.1, 0.16],
    [-0.04, -0.08, 0.24],
    [0.14, 0.02, 0.2],
    [0, 0.13, 0.17],
  ].forEach((q) => dot(c, q[0], q[1], q[2], '#fff'));
  dot(c, -0.1, 0.03, 0.02, '#6c7fae');
  dot(c, 0.08, 0.03, 0.02, '#6c7fae');
  dot(c, -0.17, 0.09, 0.035, '#ffc4d2');
  dot(c, 0.15, 0.09, 0.035, '#ffc4d2');
};
M.moon = (c) => {
  c.beginPath();
  c.arc(0, 0, 0.4, -1.1, 1.1, true);
  c.quadraticCurveTo(-0.16, 0, 0.18, -0.357);
  c.fillStyle = '#ffe59a';
  c.fill();
  dot(c, -0.27, 0.02, 0.03, '#f3cf6d');
  dot(c, -0.17, 0.2, 0.045, '#f3cf6d');
};
M.clover = (c) => {
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(0.06, 0.3, 0.2, 0.44);
  c.strokeStyle = '#4f9a57';
  c.lineWidth = 0.05;
  c.stroke();
  for (let i = 0; i < 4; i++) {
    c.save();
    c.rotate((i * Math.PI) / 2 + 0.4);
    dot(c, -0.085, -0.24, 0.12, '#6fbe72');
    dot(c, 0.085, -0.24, 0.12, '#6fbe72');
    poly(
      c,
      [
        [-0.18, -0.18],
        [0.18, -0.18],
        [0, 0],
      ],
      '#6fbe72',
    );
    c.restore();
  }
};
M.blossom = (c) => {
  for (let i = 0; i < 5; i++) {
    c.save();
    c.rotate(i * Math.PI * 0.4);
    c.beginPath();
    c.ellipse(0, -0.24, 0.14, 0.2, 0, 0, 7);
    c.fillStyle = i % 2 ? '#ffc1d3' : '#ffd3df';
    c.fill();
    c.restore();
  }
  dot(c, 0, 0, 0.09, '#f4849f');
  dot(c, 0, 0, 0.045, '#ffe08a');
};
/* 추가 모티프와 벽지 */
const heart = (c, s, f) => {
  c.beginPath();
  c.moveTo(0, s * 0.42);
  c.bezierCurveTo(-s * 0.62, -s * 0.02, -s * 0.42, -s * 0.5, 0, -s * 0.2);
  c.bezierCurveTo(s * 0.42, -s * 0.5, s * 0.62, -s * 0.02, 0, s * 0.42);
  c.fillStyle = f;
  c.fill();
};
const spark = (c, s, f) => {
  c.beginPath();
  c.moveTo(0, -s);
  for (const [x, y] of [
    [s * 0.7, 0],
    [0, s],
    [-s * 0.7, 0],
    [0, -s],
  ])
    c.quadraticCurveTo(0, 0, x, y);
  c.fillStyle = f;
  c.fill();
};
const glyph = (c, ch, f, w = 800) => {
  c.save();
  c.scale(0.01, 0.01);
  c.font = `${w} 80px ${F}`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = f;
  c.fillText(ch, 0, 4);
  c.restore();
};
const lg = (c, x, y, x2, y2, ...s) => {
  const g = c.createLinearGradient(x, y, x2, y2);
  s.forEach((q, i) => g.addColorStop(i / (s.length - 1), q));
  return g;
};
Object.assign(M, {
  ribbon(c) {
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(s * 0.05, 0.24, s * 0.3, 0.44);
      c.lineTo(s * 0.13, 0.42);
      c.quadraticCurveTo(-s * 0.04, 0.2, 0, 0);
      c.fillStyle = '#e9668b';
      c.fill();
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(s * 0.16, -0.34, s * 0.5, -0.36, s * 0.47, -0.04);
      c.bezierCurveTo(s * 0.48, 0.2, s * 0.18, 0.14, 0, 0);
      c.fillStyle = '#f78bab';
      c.fill();
      c.beginPath();
      c.moveTo(s * 0.06, -0.01);
      c.quadraticCurveTo(s * 0.24, -0.13, s * 0.36, -0.06);
      c.quadraticCurveTo(s * 0.22, 0.02, s * 0.06, -0.01);
      c.fillStyle = '#e9668b';
      c.fill();
    }
    rr(c, -0.075, -0.085, 0.15, 0.17, 0.05, '#ffb3c8');
  },
  heart(c, i = 0) {
    heart(c, 0.95, ['#d6384a', '#f4e6c8', '#2e6a4b'][i % 3]);
  },
  matcha(c) {
    rr(c, 0.05, -0.5, 0.05, 0.3, 0.02, '#f0a3b0');
    c.beginPath();
    c.moveTo(-0.3, -0.26);
    c.lineTo(0.3, -0.26);
    c.lineTo(0.22, 0.42);
    c.quadraticCurveTo(0, 0.48, -0.22, 0.42);
    c.closePath();
    c.fillStyle = '#f7f3e3';
    c.fill();
    c.save();
    c.clip();
    c.beginPath();
    c.moveTo(-0.4, -0.3);
    c.lineTo(0.4, -0.3);
    c.lineTo(0.4, 0.06);
    c.bezierCurveTo(0.2, 0.24, 0.05, -0.06, -0.1, 0.12);
    c.bezierCurveTo(-0.2, 0.2, -0.3, 0.06, -0.4, 0.1);
    c.fillStyle = '#7fa75a';
    c.fill();
    c.restore();
    rr(c, -0.34, -0.32, 0.68, 0.09, 0.04, '#ffffffd9');
    dot(c, -0.08, 0.24, 0.022, '#5a4a34');
    dot(c, 0.1, 0.24, 0.022, '#5a4a34');
  },
  spark(c) {
    spark(c, 0.46, '#fffdf0');
  },
  doodle(c, i = 0) {
    c.strokeStyle = '#3a4fc4';
    c.lineWidth = 0.05;
    c.lineCap = 'round';
    c.beginPath();
    if (i % 3 === 0) {
      c.arc(0, 0, 0.36, 0.2, 6.4);
      c.moveTo(-0.12, -0.1);
      c.lineTo(-0.12, -0.04);
      c.moveTo(0.12, -0.1);
      c.lineTo(0.12, -0.04);
      c.moveTo(-0.16, 0.1);
      c.quadraticCurveTo(0, 0.26, 0.16, 0.1);
    } else if (i % 3 === 1) {
      c.moveTo(0, 0.34);
      c.bezierCurveTo(-0.56, 0, -0.36, -0.42, 0, -0.16);
      c.bezierCurveTo(0.36, -0.42, 0.56, 0, 0, 0.34);
    } else {
      for (let k = 0; k < 5; k++) {
        c.moveTo(0, 0);
        const a = k * 1.257 - 1.57;
        c.quadraticCurveTo(
          Math.cos(a - 0.5) * 0.4,
          Math.sin(a - 0.5) * 0.4,
          Math.cos(a) * 0.36,
          Math.sin(a) * 0.36,
        );
        c.quadraticCurveTo(Math.cos(a + 0.5) * 0.4, Math.sin(a + 0.5) * 0.4, 0, 0);
      }
    }
    c.stroke();
  },
  chrome(c) {
    heart(c, 1, lg(c, -0.4, -0.4, 0.4, 0.4, '#fff', '#a9b8d8', '#f7f9ff', '#7585b5', '#e6d8f5'));
    c.save();
    c.translate(-0.02, -0.02);
    heart(c, 0.74, lg(c, 0.3, -0.3, -0.3, 0.4, '#8e9cc6', '#fff', '#b9c5e4', '#fff'));
    c.restore();
    c.save();
    c.translate(-0.2, -0.17);
    spark(c, 0.13, '#fff');
    c.restore();
  },
  fish(c, i = 0) {
    const f = ['#ff9d6b', '#ffd66b', '#f6f8ff'][i % 3];
    poly(
      c,
      [
        [0.2, 0],
        [0.46, -0.18],
        [0.4, 0],
        [0.46, 0.18],
      ],
      f,
    );
    c.beginPath();
    c.ellipse(-0.05, 0, 0.34, 0.2, 0, 0, 7);
    c.fillStyle = f;
    c.fill();
    c.beginPath();
    c.ellipse(0, 0.03, 0.1, 0.055, 0.3, 0, 7);
    c.fillStyle = '#ffffff80';
    c.fill();
    dot(c, -0.23, -0.04, 0.028, '#24405c');
  },
  tulip(c, i = 0) {
    const f = [
      ['#f2607d', '#ff92a6'],
      ['#f6a53c', '#ffc873'],
      ['#a77bd0', '#c9a7e6'],
    ][i % 3];
    c.strokeStyle = '#5d9a5a';
    c.lineWidth = 0.045;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, 0.46);
    c.stroke();
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(0, 0.44);
      c.quadraticCurveTo(s * 0.1, 0.18, s * 0.26, 0.1);
      c.quadraticCurveTo(s * 0.24, 0.36, 0, 0.44);
      c.fillStyle = '#74b26f';
      c.fill();
    }
    c.beginPath();
    c.moveTo(-0.2, -0.4);
    c.quadraticCurveTo(-0.34, 0.06, 0, 0.08);
    c.quadraticCurveTo(0.34, 0.06, 0.2, -0.4);
    c.quadraticCurveTo(0.1, -0.3, 0, -0.2);
    c.quadraticCurveTo(-0.1, -0.3, -0.2, -0.4);
    c.fillStyle = f[0];
    c.fill();
    c.beginPath();
    c.moveTo(0, -0.46);
    c.quadraticCurveTo(-0.24, -0.14, 0, 0.06);
    c.quadraticCurveTo(0.24, -0.14, 0, -0.46);
    c.fillStyle = f[1];
    c.fill();
  },
  film(c, i = 0) {
    rr(c, -0.46, -0.38, 0.92, 0.76, 0.05, '#17171a');
    for (let k = 0; k < 6; k++) {
      rr(c, -0.41 + k * 0.15, -0.35, 0.07, 0.055, 0.015, '#f3efe6');
      rr(c, -0.41 + k * 0.15, 0.295, 0.07, 0.055, 0.015, '#f3efe6');
    }
    const s = [
      ['#f59a62', '#5b2b4d'],
      ['#8fd0e8', '#f7e8c1'],
      ['#f7b7c7', '#7b6ad0'],
      ['#c6e09a', '#2f6b67'],
    ][i % 4];
    c.fillStyle = lg(c, 0, -0.26, 0, 0.26, ...s);
    c.fillRect(-0.41, -0.26, 0.82, 0.52);
    dot(c, 0.12, -0.03, 0.1, '#fff6d8d0');
  },
  cat(c) {
    for (const s of [-1, 1])
      poly(
        c,
        [
          [s * 0.29, -0.3],
          [s * 0.08, -0.2],
          [s * 0.3, -0.06],
        ],
        s < 0 ? '#e9a45b' : '#fff3df',
      );
    c.beginPath();
    c.moveTo(-0.44, 0.34);
    c.bezierCurveTo(-0.5, -0.34, 0.5, -0.34, 0.44, 0.34);
    c.quadraticCurveTo(0, 0.44, -0.44, 0.34);
    c.fillStyle = '#fff3df';
    c.fill();
    c.save();
    c.clip();
    dot(c, -0.32, -0.12, 0.2, '#e9a45b');
    dot(c, 0.36, 0.26, 0.17, '#e9a45b');
    c.restore();
    dot(c, -0.12, 0.02, 0.027, '#4a382c');
    dot(c, 0.12, 0.02, 0.027, '#4a382c');
    dot(c, -0.2, 0.09, 0.045, '#ffc0b8');
    dot(c, 0.2, 0.09, 0.045, '#ffc0b8');
    c.strokeStyle = '#4a382c';
    c.lineWidth = 0.018;
    c.beginPath();
    c.arc(-0.03, 0.07, 0.03, 0, 3);
    c.moveTo(0.06, 0.07);
    c.arc(0.03, 0.07, 0.03, 0, 3);
    c.stroke();
  },
  cherry(c) {
    c.strokeStyle = '#4d7d43';
    c.lineWidth = 0.03;
    c.beginPath();
    c.moveTo(-0.2, 0.12);
    c.quadraticCurveTo(-0.1, -0.2, 0.1, -0.42);
    c.moveTo(0.2, 0.18);
    c.quadraticCurveTo(0.2, -0.14, 0.1, -0.42);
    c.stroke();
    c.save();
    c.translate(0.24, -0.36);
    c.rotate(0.3);
    c.beginPath();
    c.ellipse(0, 0, 0.16, 0.075, 0, 0, 7);
    c.fillStyle = '#6cab5b';
    c.fill();
    c.restore();
    for (const [x, y] of [
      [-0.2, 0.2],
      [0.2, 0.26],
    ]) {
      dot(c, x, y, 0.18, '#cf2338');
      dot(c, x - 0.06, y - 0.06, 0.045, '#ffffffb8');
    }
  },
  citrus(c, i = 0) {
    const f = i % 2 ? ['#f7d13d', '#fff6c9', '#ffe57a'] : ['#f78a2c', '#fff0d6', '#ffb35c'];
    dot(c, 0, 0, 0.44, f[0]);
    dot(c, 0, 0, 0.385, f[1]);
    for (let k = 0; k < 8; k++) {
      c.save();
      c.rotate((k * Math.PI) / 4);
      c.beginPath();
      c.moveTo(0, -0.04);
      c.lineTo(0.115, -0.31);
      c.quadraticCurveTo(0, -0.4, -0.115, -0.31);
      c.closePath();
      c.fillStyle = f[2];
      c.fill();
      c.restore();
    }
  },
  hangul(c, i = 0) {
    glyph(c, ['ㅎ', 'ㅋ', 'ㅇ', 'ㅅ'][i % 4], ['#e8472f', '#1f4fd0', '#111418', '#f0a81c'][i % 4], 900);
  },
  nacre(c) {
    for (let i = 0; i < 6; i++) {
      c.save();
      c.rotate((i * Math.PI) / 3);
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(-0.2, -0.16, -0.13, -0.42, 0, -0.46);
      c.bezierCurveTo(0.13, -0.42, 0.2, -0.16, 0, 0);
      c.fillStyle = lg(
        c,
        -0.1,
        -0.4,
        0.1,
        0,
        ...[
          ['#bff3e6', '#d8c7ff', '#ffd9ec'],
          ['#ffe3ef', '#b7e4ff', '#c8f5d8'],
        ][i % 2],
      );
      c.fill();
      c.restore();
    }
    dot(c, 0, 0, 0.08, '#f6d98c');
  },
  bok(c) {
    c.beginPath();
    c.moveTo(-0.16, -0.2);
    c.bezierCurveTo(-0.62, 0.02, -0.4, 0.44, 0, 0.44);
    c.bezierCurveTo(0.4, 0.44, 0.62, 0.02, 0.16, -0.2);
    c.closePath();
    c.fillStyle = '#d93a3a';
    c.fill();
    c.beginPath();
    c.moveTo(-0.16, -0.2);
    c.lineTo(-0.25, -0.42);
    c.quadraticCurveTo(-0.12, -0.34, 0, -0.42);
    c.quadraticCurveTo(0.12, -0.34, 0.25, -0.42);
    c.lineTo(0.16, -0.2);
    c.closePath();
    c.fillStyle = '#ef6b5c';
    c.fill();
    rr(c, -0.2, -0.24, 0.4, 0.075, 0.035, '#f2c14e');
    dot(c, 0, 0.12, 0.19, '#f2c14e');
    c.save();
    c.translate(0, 0.12);
    c.scale(0.33, 0.33);
    glyph(c, '복', '#a82424', 900);
    c.restore();
  },
});
const scat = (c, t, s = 170, big = 700) => {
  for (let i = 0; i < 24; i++)
    mot(
      c,
      t,
      (i % 4) * 330 + 70 + (Math.floor(i / 4) % 2) * 150,
      Math.floor(i / 4) * 440 + 150,
      s,
      ((i % 5) - 2) * 0.14,
      i,
    );
  if (big) mot(c, t, 590, 2010, big, -0.05, 0);
};
const WL = {
  ribbon(c, t) {
    c.fillStyle = '#fff7f9';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#f9a9c03d';
    for (let x = 0; x < W; x += 196) c.fillRect(x, 0, 98, H);
    for (let y = 0; y < H; y += 196) c.fillRect(0, y, W, 98);
    [
      [300, 600, 330],
      [880, 1130, 300],
      [330, 1480, 280],
      [640, 2010, 820],
    ].forEach(([x, y, s], i) => mot(c, t, x, y, s, i % 2 ? 0.1 : -0.1));
  },
  heart(c, t) {
    c.fillStyle = '#234f3b';
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 14; i++) {
      c.fillStyle = '#b52f3c70';
      if (i % 2) c.fillRect((i * W) / 7 - 60, 0, 86, H), c.fillRect(0, (i * H) / 14, W, 86);
      c.fillStyle = '#f4e6c866';
      c.fillRect((i * W) / 7 + 44, 0, 8, H);
      c.fillRect(0, (i * H) / 14 + 120, W, 8);
    }
    mot(c, t, 590, 1980, 780, -0.06, 1);
    mot(c, t, 590, 1980, 640, -0.06, 0);
  },
  aura(c) {
    c.fillStyle = '#e9efb8';
    c.fillRect(0, 0, W, H);
    [
      [200, 300, 900, '#7fd08a'],
      [1050, 900, 800, '#ffb36b'],
      [150, 1500, 900, '#ff8f9f'],
      [1000, 2100, 1000, '#5fb7a4'],
      [300, 2450, 700, '#ffe27a'],
    ].forEach(([x, y, r, f]) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, f);
      g.addColorStop(1, f + '00');
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
    });
    c.save();
    c.translate(590, 1700);
    c.font = `italic 500 330px Georgia,"Times New Roman",serif`;
    c.textAlign = 'center';
    c.fillStyle = '#fffdf0';
    c.fillText('soft', -60, 160);
    c.fillText('hours', 60, 460);
    c.restore();
    [
      [880, 1500, 110],
      [230, 2300, 80],
      [980, 2350, 60],
    ].forEach(([x, y, s]) => {
      c.save();
      c.translate(x, y);
      spark(c, s, '#fffdf0');
      c.restore();
    });
  },
  doodle(c, t) {
    c.fillStyle = '#fffef7';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#8fb3e64d';
    for (let y = 60; y < H; y += 78) c.fillRect(0, y, W, 3);
    c.fillStyle = '#f29a9a80';
    c.fillRect(150, 0, 4, H);
    scat(c, t, 190, 0);
    mot(c, t, 640, 1950, 720, 0.06, 0);
  },
  chrome(c, t) {
    c.fillStyle = lg(c, 0, 0, W, H, '#2b356f', '#8f8fd6', '#f3b6d8', '#5c66b8');
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) {
      c.save();
      c.translate((i * 379) % W, (i * 617) % H);
      spark(c, 14 + (i % 4) * 12, '#ffffffb8');
      c.restore();
    }
    mot(c, t, 300, 720, 340, -0.3);
    mot(c, t, 900, 1330, 300, 0.25);
    mot(c, t, 590, 1980, 860, -0.08);
  },
  sea(c, t) {
    c.fillStyle = lg(c, 0, 0, 0, H, '#cdeefc', '#7fd0ea', '#2f92c4', '#1b5f9c');
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 13; i++) {
      const y = 520 + i * 165;
      c.beginPath();
      c.moveTo(0, y);
      for (let x = 0; x <= W; x += W / 6)
        c.quadraticCurveTo(x + W / 12, y + (i % 2 ? 46 : -46), x + W / 6, y);
      c.lineTo(W, H);
      c.lineTo(0, H);
      c.fillStyle = '#ffffff14';
      c.fill();
    }
    [
      [260, 1480, 250, 1],
      [900, 1750, 330, 0],
      [330, 2060, 380, 2],
      [860, 2230, 230, 1],
    ].forEach(([x, y, s, i]) => mot(c, t, x, y, s, 0, i));
  },
  tulip(c, t) {
    c.fillStyle = '#fdf6e6';
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 20; i++)
      mot(c, t, (i % 4) * 300 + 140, Math.floor(i / 4) * 330 + 260, 230, ((i % 3) - 1) * 0.06, i);
    [0, 1, 2].forEach((i) => mot(c, t, 250 + i * 340, 2020, 720, (i - 1) * 0.1, i));
  },
  film(c, t) {
    c.fillStyle = '#e9e3d6';
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) mot(c, t, i % 2 ? 870 : 310, i * 300 + 90, 560, i % 2 ? 0.05 : -0.05, i);
  },
  cat(c, t) {
    c.fillStyle = '#ffd9a8';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#ffe7c6';
    for (let y = 0; y < H; y += 240)
      for (let x = 0; x < W; x += 240) if (((x + y) / 240) % 2) c.fillRect(x, y, 240, 240);
    [
      [280, 640, 330],
      [880, 1100, 330],
      [290, 1480, 300],
    ].forEach(([x, y, s]) => mot(c, t, x, y, s));
    mot(c, t, 590, 1990, 920);
  },
  cherry(c, t) {
    c.fillStyle = '#fffaf0';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#f6c9cb';
    for (let y = 0; y < H; y += 118)
      for (let x = 0; x < W; x += 118) if ((x / 118 + y / 118) % 2) c.fillRect(x, y, 118, 118);
    scat(c, t, 200, 820);
  },
  citrus(c, t) {
    c.fillStyle = '#fff0c2';
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 18; i++)
      mot(
        c,
        t,
        (i % 3) * 440 + 140 + (Math.floor(i / 3) % 2) * 170,
        Math.floor(i / 3) * 400 + 190,
        340,
        i * 0.5,
        i,
      );
    mot(c, t, 610, 2030, 900, 0.2, 0);
  },
  hangul(c, t) {
    c.fillStyle = '#f4efe4';
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 15; i++)
      mot(c, t, (i % 3) * 390 + 200, Math.floor(i / 3) * 530 + 250, 480, ((i % 4) - 1.5) * 0.1, i);
  },
  nacre(c, t) {
    c.fillStyle = lg(c, 0, 0, W, H, '#14161f', '#252238', '#101820');
    c.fillRect(0, 0, W, H);
    c.strokeStyle = '#bfe9e066';
    c.lineWidth = 7;
    for (const s of [1, -1]) {
      c.beginPath();
      c.moveTo(590 - s * 600, 2500);
      c.bezierCurveTo(590 - s * 100, 2200, 590 + s * 500, 1500, 590 - s * 120, 1100);
      c.bezierCurveTo(590 - s * 420, 860, 590 + s * 200, 500, 590 + s * 380, 240);
      c.stroke();
    }
    for (let i = 0; i < 60; i++) {
      c.save();
      c.translate((i * 379) % W, (i * 617) % H);
      c.rotate(i);
      rr(c, -9, -9, 18, 18, 3, ['#bff3e6', '#d8c7ff', '#ffd9ec'][i % 3] + 'b0');
      c.restore();
    }
    [
      [250, 560, 300],
      [900, 900, 360],
      [300, 1420, 320],
    ].forEach(([x, y, s], i) => mot(c, t, x, y, s, i * 0.4));
    mot(c, t, 640, 1990, 820, 0.2);
  },
  bok(c, t) {
    c.fillStyle = lg(c, 0, 0, 0, H, '#fff4dc', '#ffd9b8');
    c.fillRect(0, 0, W, H);
    for (let r = 0; r < 9; r++)
      for (let i = 0; i < 5; i++) {
        c.strokeStyle = '#e58d6a4d';
        c.lineWidth = 8;
        for (const q of [130, 90, 50]) {
          c.beginPath();
          c.arc(i * 260 + (r % 2) * 130, r * 150 + 1250, q, Math.PI, 0);
          c.stroke();
        }
      }
    mot(c, t, 300, 700, 330, -0.15);
    mot(c, t, 880, 960, 280, 0.15);
    mot(c, t, 600, 1960, 860);
  },
};
const T = {
  ribbon: {
    by: 2,
    tag: ['파스텔', '귀여운'],
    n: '리본 레터',
    d: '분홍 깅엄 위에 묶은 큰 리본',
    m: 'ribbon',
    a: '#fff7f9',
    b: '#ffd7e2',
    ic: '#fff3f6',
    gl: '#c2456b',
    ink: '#6d2740',
    q: '선물 같은 하루',
  },
  heart: {
    by: 3,
    tag: ['계절', '포근한'],
    n: '겨울 체크',
    d: '초록과 빨강이 겹친 담요 한 장',
    m: 'heart',
    a: '#e8f0e4',
    b: '#c9d9c4',
    ic: '#fbf3e0',
    gl: '#a92c3a',
    ink: '#234f3b',
    q: '담요 속에서 만나',
    dk: 1,
  },
  matcha: {
    by: 2,
    tag: ['차분한', '포근한'],
    n: '말차 라떼',
    d: '얼음이 달그락거리는 초록 오후',
    m: 'matcha',
    a: '#f3f5e0',
    b: '#c5d6a2',
    ic: '#f7f8e8',
    gl: '#51743a',
    ink: '#34492a',
    q: '한 모금 쉬어가기',
  },
  aura: {
    by: 1,
    tag: ['차분한', '반짝이는'],
    n: '소프트 아워',
    d: '경계 없이 번지는 색과 빛',
    m: 'spark',
    w: 'aura',
    a: '#a8dba0',
    b: '#ffb58c',
    ic: '#fffbe9',
    gl: '#2f6f5e',
    ink: '#28493f',
    q: '느린 시간도 좋아',
  },
  doodle: {
    by: 3,
    tag: ['귀여운'],
    n: '수업 시간 낙서',
    d: '파란 펜으로 그린 공책 한쪽',
    m: 'doodle',
    a: '#fffef7',
    b: '#e6eefc',
    ic: '#fffef4',
    gl: '#3a4fc4',
    ink: '#2b377f',
    q: '집중하는 척 중',
  },
  chrome: {
    by: 1,
    tag: ['반짝이는', '밤'],
    n: '크롬 하트',
    d: '매끈하게 빛나는 은색 마음',
    m: 'chrome',
    a: '#3b4688',
    b: '#c9a5d8',
    ic: '#eef0ff',
    gl: '#4b4f9e',
    ink: '#30346f',
    q: '반짝이는 쪽으로',
    dk: 1,
  },
  sea: {
    by: 0,
    tag: ['계절', '차분한'],
    n: '한낮의 바다',
    d: '작은 물고기가 지나가는 파란 시간',
    m: 'fish',
    w: 'sea',
    a: '#cdeefc',
    b: '#6bbfe0',
    ic: '#eefaff',
    gl: '#1f6e9e',
    ink: '#17466a',
    q: '파도 따라 천천히',
  },
  tulip: {
    by: 0,
    tag: ['계절', '파스텔'],
    n: '튤립 화병',
    d: '주말마다 바꿔 꽂는 꽃',
    m: 'tulip',
    a: '#fdf6e6',
    b: '#f9e0cf',
    ic: '#fffaf0',
    gl: '#a9465e',
    ink: '#5e3340',
    q: '오늘의 꽃 한 송이',
  },
  film: {
    by: 1,
    tag: ['차분한'],
    n: '필름 한 롤',
    d: '아직 인화하지 않은 여름',
    m: 'film',
    a: '#efe9dc',
    b: '#d8cdb8',
    ic: '#f8f4ea',
    gl: '#5a4632',
    ink: '#33291f',
    q: '서른여섯 장의 하루',
  },
  cat: {
    by: 2,
    tag: ['귀여운', '포근한'],
    n: '식빵 고양이',
    d: '네모나게 앉아 졸고 있는 친구',
    m: 'cat',
    a: '#ffe7c6',
    b: '#ffd09a',
    ic: '#fff4e2',
    gl: '#9a5a22',
    ink: '#5a3718',
    q: '지금은 낮잠 시간',
  },
  cherry: {
    by: 3,
    tag: ['귀여운', '반짝이는'],
    n: '체리 콕',
    d: '체크 식탁보 위의 빨간 두 알',
    m: 'cherry',
    a: '#fffaf0',
    b: '#f8cdd0',
    ic: '#fff5ee',
    gl: '#b81f34',
    ink: '#64202b',
    q: '둘이라서 더 좋은',
  },
  citrus: {
    by: 0,
    tag: ['계절', '반짝이는'],
    n: '오렌지 조각',
    d: '햇빛에 비춰 본 새콤한 단면',
    m: 'citrus',
    a: '#fff0c2',
    b: '#ffd382',
    ic: '#fff8e2',
    gl: '#b3590f',
    ink: '#6b3a10',
    q: '새콤하게 깨어나기',
  },
  hangul: {
    by: 3,
    tag: ['반짝이는', '귀여운'],
    n: 'ㅎㅎ 타이포',
    d: '자음만으로 웃는 큼직한 글자',
    m: 'hangul',
    a: '#f4efe4',
    b: '#e4dccb',
    ic: '#fffaf0',
    gl: '#1f4fd0',
    ink: '#111418',
    q: '일단 웃고 시작',
  },
  nacre: {
    by: 1,
    tag: ['밤', '반짝이는'],
    n: '자개 정원',
    d: '까만 자개장에 핀 무지갯빛 꽃',
    m: 'nacre',
    a: '#1a1c28',
    b: '#3b3758',
    ic: '#f0f4f4',
    gl: '#4a4480',
    ink: '#25233b',
    q: '밤에 더 빛나는 것',
    dk: 1,
  },
  bok: {
    by: 0,
    tag: ['계절', '포근한'],
    n: '새해 복주머니',
    d: '2027년 첫날에 어울리는 빨강',
    m: 'bok',
    a: '#fff4dc',
    b: '#ffd0ad',
    ic: '#fff7e8',
    gl: '#b52d2d',
    ink: '#6b2420',
    q: '새해 복 많이 받아',
  },
  cloud: {
    by: 0,
    tag: ['파스텔', '포근한'],
    n: '솜사탕 구름',
    d: '하늘에 둥실 떠 있는 오후',
    m: 'cloud',
    a: '#d9ecff',
    b: '#ffd9ea',
    ic: '#ffffff',
    gl: '#5b72ad',
    ink: '#38466f',
    q: '구름처럼 가볍게',
  },
  moon: {
    by: 1,
    dk: 1,
    tag: ['밤', '차분한'],
    n: '달 뜨는 창가',
    d: '잠들기 전 켜 두는 노란 달',
    m: 'moon',
    a: '#232a54',
    b: '#6a6aa8',
    ic: '#f1efff',
    gl: '#4a4a8c',
    ink: '#272a52',
    q: '오늘도 수고했어',
  },
  clover: {
    by: 2,
    tag: ['귀여운', '계절'],
    n: '네잎클로버',
    d: '주머니에 넣어 둔 작은 행운',
    m: 'clover',
    a: '#f6fbdf',
    b: '#c4e6b4',
    ic: '#f4fbe6',
    gl: '#2f7440',
    ink: '#23492c',
    q: '행운은 가까이에',
  },
  blossom: {
    by: 0,
    tag: ['파스텔', '계절'],
    n: '벚꽃 산책',
    d: '걷다 보면 어깨에 내려앉는 봄',
    m: 'blossom',
    a: '#fff8fa',
    b: '#ffd5e0',
    ic: '#fff1f5',
    gl: '#b84a6c',
    ink: '#6a2b40',
    q: '봄이 오는 쪽으로',
  },
  star: {
    by: 3,
    tag: ['파스텔', '반짝이는'],
    n: '별 스트라이프',
    d: '폰케이스처럼 반짝이는 별무늬',
    m: 'star',
    a: '#fffbea',
    b: '#fde3ea',
    ic: '#fffaf0',
    gl: '#b0486c',
    ink: '#59313f',
    q: '오늘은 별 다섯 개',
  },
  haze: {
    by: 1,
    dk: 1,
    tag: ['차분한'],
    n: '번진 노을',
    d: '물감처럼 천천히 번지는 저녁',
    m: 'sun',
    a: '#33464a',
    b: '#8a9a78',
    ic: '#ece7d3',
    gl: '#70431f',
    ink: '#3b2c1e',
    q: '해가 길게 남은 날',
  },
  butter: {
    by: 2,
    tag: ['귀여운', '포근한'],
    n: '버터 한 조각',
    d: '말랑하고 고소한 노란 테마',
    m: 'butter',
    a: '#fffbe0',
    b: '#ffe27a',
    ic: '#fff6c9',
    gl: '#80520f',
    ink: '#573809',
    q: '오늘도 부드럽게',
  },
  snow: {
    by: 3,
    dk: 1,
    tag: ['계절', '밤'],
    n: '눈 오는 밤',
    d: '크리스마스 다음 날까지 포근하게',
    m: 'tree',
    a: '#1e3553',
    b: '#5b7fa6',
    ic: '#f4f8ff',
    gl: '#27527a',
    ink: '#1e3553',
    q: '천천히 내려도 괜찮아',
  },
  berry: {
    by: 2,
    tag: ['파스텔', '귀여운'],
    n: '딸기우유',
    d: '한 모금 분홍, 한 입 빨강',
    m: 'berry',
    a: '#fff3f4',
    b: '#ffc0ca',
    ic: '#ffe1e6',
    gl: '#c23a50',
    ink: '#74222f',
    q: '달콤한 건 나눠 먹기',
  },
  key: {
    by: 3,
    tag: ['파스텔', '귀여운'],
    n: '말랑 키캡',
    d: '누르고 싶은 파스텔 키보드',
    m: 'key',
    a: '#f1f0ff',
    b: '#d3e4ff',
    ic: '#ffffff',
    gl: '#565377',
    ink: '#3d3b58',
    q: '타닥타닥 하루 기록',
  },
};

const cover = (c, im, x, y, w, h) => {
  const s = Math.max(w / im.width, h / im.height),
    a = w / s,
    b = h / s;
  c.drawImage(im, (im.width - a) / 2, (im.height - b) / 2, a, b, x, y, w, h);
};
const mot = (c, t, x, y, s, r = 0, i = 0) => {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(s, s);
  M[t.m](c, i);
  c.restore();
};
const W = 1179,
  H = 2556;
function wall(c, t) {
  const g = c.createLinearGradient(0, 0, W * 0.4, H);
  g.addColorStop(0, t.a);
  g.addColorStop(1, t.b);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  if (t.mine) {
    [
      [330, 1960, -0.09],
      [850, 1990, 0.08],
      [300, 620, 0.07],
      [860, 560, -0.06],
      [590, 1300, 0.03],
    ].forEach(([x, y, r], i) => {
      const s = i < 2 ? 520 : 430;
      c.save();
      c.translate(x, y);
      c.rotate(r);
      rr(c, -s / 2 + 10, -s / 2 + 14, s, s * 1.18, 18, '#0002');
      rr(c, -s / 2, -s / 2, s, s * 1.18, 18, '#fff');
      cover(c, photos[i % photos.length], -s / 2 + 26, -s / 2 + 26, s - 52, s - 52);
      c.restore();
    });
    return;
  }
  if (WL[t.w || t.m]) {
    WL[t.w || t.m](c, t);
    return;
  }
  if (t.m === 'moon') {
    for (let i = 0; i < 110; i++) dot(c, (i * 379) % W, (i * 617) % H, 3 + (i % 4) * 2.5, '#fff3c4a8');
    mot(c, t, 640, 1960, 820, -0.15);
    return;
  }
  if (t.m === 'star') {
    for (let i = 0; i < 7; i++) {
      c.fillStyle = i % 2 ? '#fbd3df' : '#fffbea';
      c.fillRect((i * W) / 7, 0, W / 7 + 1, H);
    }
    const R = (i) => {
      const v = Math.sin(i * 127.1) * 43758.5;
      return v - Math.floor(v);
    };
    for (let i = 0; i < 150; i++)
      star(
        c,
        (((i % 10) + R(i) * 0.8) * W) / 10 + 12,
        ((Math.floor(i / 10) + R(i + 400) * 0.8) * H) / 15 + 16,
        14 + R(i + 90) * 30,
        R(i + 7) * 2,
        ['#f28fb0', '#9fb2ee', '#f2c04f', '#8fcfb9', '#c5bfd0'][i % 5],
      );
    return;
  }
  if (t.m === 'sun') {
    const R = (i) => {
        const v = Math.sin(i * 127.1) * 43758.5;
        return v - Math.floor(v);
      },
      g2 = c.createLinearGradient(0, 0, 0, H);
    [
      [0, '#2f464c'],
      [0.16, '#71805f'],
      [0.3, '#9b9c74'],
      [0.42, '#92592c'],
      [0.56, '#6c3318'],
      [0.7, '#a4703e'],
      [0.83, '#6f7f63'],
      [1, '#253b45'],
    ].forEach((q) => g2.addColorStop(...q));
    c.fillStyle = g2;
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 1500; i++) {
      c.fillStyle = R(i) > 0.5 ? '#fff2c814' : '#0a14181c';
      c.fillRect(R(i + 9) * W * 1.3 - W * 0.3, R(i + 77) * H, W * (0.15 + R(i + 31) * 0.7), 2 + R(i + 5) * 7);
    }
    return;
  }
  if (t.m === 'tree') {
    for (let i = 0; i < 90; i++) dot(c, (i * 379) % W, (i * 617) % H, 4 + (i % 4) * 3, '#ffffffb0');
    c.beginPath();
    c.moveTo(0, 2130);
    c.quadraticCurveTo(480, 1930, W, 2150);
    c.lineTo(W, H);
    c.lineTo(0, H);
    c.fillStyle = '#eaf3fb';
    c.fill();
    mot(c, t, 300, 1960, 620);
    mot(c, t, 850, 2010, 500);
    mot(c, t, 590, 2110, 330);
    return;
  }
  for (let i = 0; i < 20; i++)
    mot(
      c,
      t,
      (i % 4) * 330 + 90 + (Math.floor(i / 4) % 2) * 110,
      Math.floor(i / 4) * 520 + 170,
      190,
      ((i % 3) - 1) * 0.22,
      i,
    );
  mot(c, t, 590, 2010, 760, -0.06, 0);
}
function icon(c, t, i, s = 180) {
  rr(c, 0, 0, s, s, s * 0.235, t.ic);
  c.save();
  c.beginPath();
  c.roundRect(0, 0, s, s, s * 0.235);
  c.clip();
  if (t.m) {
    c.globalAlpha = 0.34;
    mot(c, t, s * 0.8, s * 0.82, s * 0.5, 0.2, i);
    c.globalAlpha = 1;
  }
  c.restore();
  c.save();
  c.translate(s * 0.22, s * 0.2);
  c.scale((s * 0.56) / 24, (s * 0.56) / 24);
  c.strokeStyle = t.gl;
  c.lineWidth = 2.3;
  c.lineCap = c.lineJoin = 'round';
  c.stroke(new Path2D(APPS[i][2]));
  c.restore();
}
const now = new Date(),
  days = '일월화수목금토';
const tx = (c, s, x, y, z, w, col, al = 'left') => {
  c.font = `${w} ${z}px ${F}`;
  c.fillStyle = col;
  c.textAlign = al;
  c.textBaseline = 'alphabetic';
  c.fillText(s, x, y);
};
const WD = {
  dday(c, t) {
    rr(c, 0, 0, 452, 452, 84, t.ic);
    const y = now.getFullYear() + 1,
      n = Math.round(
        (new Date(y, 0, 1) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5,
      );
    tx(c, `${y} 새해까지`, 44, 88, 38, 650, t.ink);
    tx(c, `D-${n}`, 40, 218, n > 99 ? 104 : 122, 800, t.gl);
    if (t.mine) {
      c.save();
      c.beginPath();
      c.roundRect(44, 262, 364, 150, 40);
      c.clip();
      cover(c, photos[1 % photos.length], 44, 262, 364, 150);
      c.restore();
    } else mot(c, t, 330, 332, 210, 0.1, 1);
  },
  photo(c, t) {
    c.save();
    c.beginPath();
    c.roundRect(0, 0, 452, 452, 84);
    c.clip();
    if (t.mine) cover(c, photos[0], 0, 0, 452, 452);
    else {
      c.fillStyle = t.b;
      c.fillRect(0, 0, 452, 452);
      mot(c, t, 226, 200, 360, 0, 0);
      rr(c, 0, 360, 452, 92, 0, t.ic);
      tx(c, t.q, 226, 420, 34, 700, t.ink, 'center');
    }
    c.restore();
  },
  cal(c, t) {
    rr(c, 0, 0, 995, 452, 84, t.ic);
    tx(c, `${now.getMonth() + 1}월`, 54, 112, 64, 800, t.gl);
    tx(c, String(now.getDate()), 50, 300, 190, 800, t.ink);
    tx(c, days[now.getDay()] + '요일', 56, 380, 42, 650, t.ink);
    const f = new Date(now.getFullYear(), now.getMonth(), 1).getDay(),
      l = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(),
      rows = Math.ceil((f + l) / 7),
      h = rows > 5 ? 52 : 60;
    [...days].forEach((d, i) => tx(c, d, 412 + i * 82, 78, 29, 700, t.gl, 'center'));
    for (let d = 1; d <= l; d++) {
      const k = f + d - 1,
        x = 412 + (k % 7) * 82,
        y = 138 + Math.floor(k / 7) * h;
      if (d === now.getDate()) dot(c, x, y - 11, 27, t.gl);
      tx(c, d, x, y, 30, 600, d === now.getDate() ? t.ic : t.ink, 'center');
    }
  },
};
const at = (c, x, y, f) => {
  c.save();
  c.translate(x, y);
  f();
  c.restore();
};
function home(c, t, o = {}) {
  const e = (k) => !o.sel || o.sel.has(k),
    L = 92,
    S = 271.7;
  if (e('wall')) wall(c, t);
  else {
    c.fillStyle = '#c9ccd4';
    c.fillRect(0, 0, W, H);
  }
  tx(c, '9:41', 150, 122, 52, 700, t.dk ? '#fff' : t.ink);
  rr(c, 412, 48, 355, 106, 53, '#101114');
  if (e('dday')) at(c, L, 250, () => WD.dday(c, t));
  if (e('photo')) at(c, L + S * 2, 250, () => WD.photo(c, t));
  if (e('cal')) at(c, L, 768, () => WD.cal(c, t));
  if (e('icons')) {
    for (let i = 0; i < 8; i++)
      at(c, L + (i % 4) * S, 1290 + Math.floor(i / 4) * 262, () => icon(c, t, i + 4));
  }
  rr(c, 40, 2262, W - 80, 250, 92, '#ffffff80');
  if (e('icons')) for (let i = 0; i < 4; i++) at(c, L + i * S, 2297, () => icon(c, t, i));
}
function cv(w, h, k, f) {
  const e = document.createElement('canvas');
  e.width = Math.round(w * k);
  e.height = Math.round(h * k);
  const c = e.getContext('2d');
  c.scale(k, k);
  f(c);
  return e;
}
const iconSheet = (c, t) => {
  c.fillStyle = t.b;
  c.fillRect(0, 0, 640, 640);
  for (let i = 0; i < 9; i++)
    at(c, 50 + (i % 3) * 190, 50 + Math.floor(i / 3) * 190, () => icon(c, t, i, 160));
};
const PARTS = (t) => [
  ['wall', '배경화면', '1179 × 2556'],
  ['icons', '아이콘팩', `앱 ${APPS.length}개`],
  ['dday', '새해 디데이 위젯', '작은 크기'],
  ['photo', t.mine ? '올해의 테마 위젯' : '문구 위젯', '작은 크기'],
  ['cal', '달력 위젯', '중간 크기'],
];

/* 기록과 취향: 예시 1년 기록 + 이 기기에서 실제로 받은 기록 */
const SAMPLE = [
  [1, 'moon', ['wall', 'photo']],
  [2, 'berry', ['wall', 'icons', 'dday', 'photo', 'cal']],
  [3, 'blossom', ['wall', 'icons', 'cal']],
  [5, 'butter', ['wall', 'dday', 'photo']],
  [7, 'key', ['icons', 'dday', 'photo']],
  [10, 'haze', ['wall', 'cal', 'dday']],
];
const PN = { wall: '배경화면', icons: '아이콘팩', dday: '디데이 위젯', photo: '문구 위젯', cal: '달력 위젯' };
const TYPE = {
  파스텔: ['몽글 파스텔형', '연하고 부드러운 색으로 화면을 채우는 타입'],
  귀여운: ['귀여움 수집가형', '작고 말랑한 친구들을 모으는 타입'],
  차분한: ['고요한 무드형', '하루 끝에 어울리는 화면을 찾는 타입'],
  계절: ['계절 갈아입기형', '계절이 바뀌면 폰도 바꾸는 타입'],
  포근한: ['포근 이불형', '볼 때마다 마음이 놓이는 화면을 고르는 타입'],
  밤: ['밤하늘 산책형', '어두운 화면에서 빛나는 것을 찾는 타입'],
  반짝이는: ['반짝임 탐험가형', '작은 빛 하나도 놓치지 않는 타입'],
};
let fol = new Set(store.get('fol', [])),
  hid = new Set(store.get('hid', [])),
  seen,
  log = store.get('log', null),
  useSample = store.get('sample', true),
  pref = new Set(store.get('pref', [])),
  got = {},
  I = {},
  photos = [];
if (!log) {
  log = Object.entries(store.get('got', {}))
    .filter(([k]) => k !== 'mine' && T[k])
    .map(([k, p]) => [now.getMonth() + 1, k, p]);
  store.set('log', log);
}
function learn() {
  const all = [...(useSample ? SAMPLE : []), ...log].filter((e) => e[1] === 'mine' || T[e[1]]);
  got = {};
  all.forEach(([, k, p]) => (got[k] = [...new Set([...(got[k] || []), ...p])]));
  const L = all.filter((e) => e[1] !== 'mine'),
    ks = [...new Set(L.map((e) => e[1]))],
    parts = Object.keys(PN)
      .map((p) => [p, ks.filter((k) => got[k].includes(p)).length])
      .sort((a, b) => b[1] - a[1]),
    fq = {};
  ks.forEach((k) => T[k].tag.forEach((g) => (fq[g] = (fq[g] || 0) + 1)));
  const tags = Object.entries(fq).sort((a, b) => b[1] - a[1]),
    top = tags[0]?.[0],
    months = Array.from({ length: 12 }, (_, i) => L.filter((e) => e[0] === i + 1).map((e) => e[1]));
  I = {
    ks,
    parts,
    fq,
    top,
    tn: tags[0]?.[1] || 0,
    months,
    total: parts.reduce((a, b) => a + b[1], 0),
    widgets: parts.filter((p) => WD[p[0]]).reduce((a, b) => a + b[1], 0),
    type: TYPE[top] || ['새내기형', ''],
  };
  const main = T[ks.filter((k) => T[k].tag.includes(top)).at(-1)] || T.star,
    src = ks.length ? ks : ['star'];
  photos = src.map((k) =>
    cv(620, 620, 1, (c) => {
      c.scale(0.53, 0.53);
      c.translate(0, -1330);
      wall(c, T[k]);
    }),
  );
  T.mine = {
    mine: 1,
    n: '나의 2026',
    d: '올해 받은 테마를 한 화면에 모았어요',
    a: main.a,
    b: main.b,
    ic: main.ic,
    gl: main.gl,
    ink: main.ink,
    dk: main.dk,
    tag: [],
  };
  memo.clear();
}
const score = (k) =>
  T[k].tag.reduce((a, g) => a + (I.fq[g] || 0) + (pref.has(g) ? 10 : 0), 0) + (fol.has(T[k].by) ? 6 : 0);
const recs = () =>
  Object.keys(T)
    .filter((k) => k !== 'mine' && !got[k] && !hid.has(k))
    .sort((a, b) => score(b) - score(a));
const why = (k) => {
  if (fol.has(T[k].by)) return `팔로우한 ${BY[T[k].by]}의 테마예요`;
  const g = [...T[k].tag].sort(
    (a, b) => pref.has(b) * 10 + (I.fq[b] || 0) - (pref.has(a) * 10 + (I.fq[a] || 0)),
  )[0];
  return pref.has(g)
    ? `'${g}' 취향에 맞춰 골랐어요`
    : I.fq[g]
      ? `${g} 테마를 ${I.fq[g]}개 받아서 골랐어요`
      : '새로운 분위기를 골랐어요';
};
const saveLog = (k, p) => {
  const n = p.filter((x) => !(got[k] || []).includes(x));
  if (n.length) {
    log.push([now.getMonth() + 1, k, n]);
    store.set('log', log);
  }
  learn();
};
function recap(c) {
  const t = T.mine;
  c.fillStyle = '#f2807b';
  c.fillRect(0, 0, 1080, 1350);
  const ink = '#2a0d0c';
  tx(c, '2026 나의 폰꾸 결산', 70, 112, 44, 700, ink);
  tx(c, I.type[0], 66, 226, 98, 850, ink);
  tx(c, `테마 ${I.ks.length}개, 위젯 ${I.widgets}개를 받았어요`, 70, 292, 38, 650, ink);
  I.months.forEach((m, i) => {
    const x = 70 + (i % 4) * 240,
      y = 350 + Math.floor(i / 4) * 290;
    c.save();
    c.beginPath();
    c.roundRect(x, y, 220, 220, 44);
    c.clip();
    c.fillStyle = '#ffffff45';
    c.fillRect(x, y, 220, 220);
    if (m.length) c.drawImage(mini(m.at(-1)), x, y, 220, 220);
    c.restore();
    tx(c, `${i + 1}월`, x + 110, y + 256, 28, 650, ink, 'center');
  });
  tx(c, I.total ? `가장 많이 받은 건 ${PN[I.parts[0][0]]}` : '', 70, 1290, 40, 750, ink);
}
const mini = (k) =>
  cv(300, 300, 1, (c) => {
    c.scale(0.255, 0.255);
    c.translate(0, -1330);
    wall(c, T[k]);
  });

/* 화면 */
let sel = new Set(),
  filter = '테마',
  cur;
const mount = (sl, e) => {
  const n = document.querySelector(sl);
  if (n) n.replaceChildren(e);
};
const go = (h) => {
  if (location.hash === '#' + h) draw();
  else location.hash = h;
};
const ART = {
  home: (t) =>
    cv(W, 1900, 0.32, (c) => {
      c.translate(0, -200);
      home(c, t);
    }),
  full: (t) => cv(W, H, 0.32, (c) => home(c, t)),
  wall: (t) =>
    cv(W, 1650, 0.32, (c) => {
      c.translate(0, -900);
      wall(c, t);
    }),
  tall: (t) => cv(W, H, 0.32, (c) => wall(c, t)),
  icons: (t) => cv(640, 640, 0.62, (c) => iconSheet(c, t)),
  cal: (t) => cv(995, 452, 0.6, (c) => WD.cal(c, t)),
  dday: (t) => cv(452, 452, 0.8, (c) => WD.dday(c, t)),
  photo: (t) => cv(452, 452, 0.8, (c) => WD.photo(c, t)),
  card: () => cv(1080, 1350, 0.36, recap),
  zoom: (t) =>
    cv(900, 1125, 0.42, (c) => {
      c.fillStyle = lg(c, 0, 0, 300, 1125, t.a, t.b);
      c.fillRect(0, 0, 900, 1125);
      mot(c, t, 470, 560, 1060, -0.16, 0);
    }),
  set: (t) =>
    cv(1000, 1300, 0.38, (c) => {
      c.save();
      c.translate(-90, -1150);
      wall(c, t);
      c.restore();
      at(c, 50, 60, () => {
        c.scale(0.96, 0.96);
        WD.photo(c, t);
      });
      at(c, 520, 60, () => {
        c.scale(0.96, 0.96);
        WD.dday(c, t);
      });
      for (let i = 0; i < 4; i++) at(c, 56 + i * 236, 540, () => icon(c, t, i + 4));
      at(c, 50, 800, () => {
        c.scale(0.905, 0.905);
        WD.cal(c, t);
      });
    }),
};
const RT = {
    home: 1900 / W,
    full: H / W,
    wall: 1650 / W,
    tall: H / W,
    icons: 1,
    cal: 452 / 995,
    dday: 1,
    photo: 1,
    card: 1.25,
    zoom: 1.25,
    set: 1.3,
  },
  memo = new Map();
const art = (k, a) => {
  const id = k + a;
  let m = memo.get(id);
  if (!m) memo.set(id, (m = ART[a](T[k])));
  const e = document.createElement('canvas');
  e.width = m.width;
  e.height = m.height;
  e.getContext('2d').drawImage(m, 0, 0);
  return e;
};
const BY = ['몽글작업실', '새벽네시', '말랑상점', '종이별'],
  slot = (k, a) =>
    `<b class="art" data-a="${k}|${a}" style="aspect-ratio:1/${RT[a]};background:${T[k].b}"></b>`;
const NM = {
  home: '',
  full: '',
  wall: ' 배경화면',
  tall: ' 배경화면',
  icons: ' 아이콘',
  cal: ' 달력',
  dday: ' 디데이',
  photo: ' 위젯',
};
const pin = (k, a, cls = 'pin', nm) =>
  `<button class="${cls}" data-go="${a === 'card' ? 'recap' : 'theme-' + k}">${slot(k, a)}<span class="nm">${nm || T[k].n + NM[a]}</span></button>`;
const fill = () => {
  seen?.disconnect();
  seen = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          seen.unobserve(e.target);
          const [k, a] = e.target.dataset.a.split('|');
          e.target.replaceChildren(art(k, a));
        }
      }),
    { root: $('main'), rootMargin: '500px' },
  );
  document.querySelectorAll('[data-a]').forEach((e) => seen.observe(e));
};
const pinw = (k, a, o = {}) =>
  `<div class="pinw"><button class="pin" data-go="theme-${k}" aria-label="${T[k].n}, ${T[k].d}">${o.badge ? `<em>${o.badge}</em>` : ''}${slot(k, a)}${o.cta ? `<span class="buy">한 번에 받기${SVG('M7 17L17 7M8 7h9v9', 20)}</span>` : ''}</button><div class="cap"><span><strong>${T[k].n}</strong>${o.why ? `<br>${why(k)}` : ''}</span><button data-more="${k}" aria-label="${T[k].n} 더보기">${SVG('M5 12h.01M12 12h.01M19 12h.01', 24)}</button></div></div>`;
const FORM = ['home', 'zoom', 'set', 'full', 'photo', 'wall', 'zoom', 'home', 'set', 'icons', 'full', 'zoom'];
const feed = (ks, o = {}) => {
  const c = ['', ''],
    h = [0, 0],
    F2 = o.form || FORM;
  ks.forEach((k, i) => {
    const a = F2[(i + (o.st || 0)) % F2.length],
      j = h[0] <= h[1] ? 0 : 1;
    c[j] += pinw(k, a, {
      why: o.why && i < 4,
      cta: o.cta && i % 5 === 1,
      badge: fol.has(T[k].by) ? '팔로우' : o.cta && !o.st && i === 0 ? '추천' : '',
    });
    h[j] += RT[a] + 0.2;
  });
  return `<div class="feed"><div>${c[0]}</div><div>${c[1]}</div></div>`;
};
function year(c) {
  c.fillStyle = '#f2807b';
  c.fillRect(0, 0, 1080, 1130);
  [
    ['2', 24, 545],
    ['0', 546, 545],
    ['2', 24, 1080],
    ['6', 546, 1080],
  ].forEach(([s, x, y], i) => {
    const o = cv(540, 620, 1, (q) => {
      q.font = `900 700px ${F}`;
      const k = 490 / q.measureText(s).width;
      q.save();
      q.translate(10, 545);
      q.scale(k, 1);
      q.fillText(s, 0, 0);
      q.restore();
      q.globalCompositeOperation = 'source-in';
      cover(q, photos[(photos.length - 1 - i + photos.length * 4) % photos.length], 0, 0, 540, 620);
    });
    c.save();
    c.shadowColor = '#5a10102e';
    c.shadowOffsetY = 10;
    c.drawImage(o, x - 6, y - 545);
    c.restore();
  });
}
const top_ = (h, b) =>
  `<div class="top">${b ? `<button class="round" data-back aria-label="뒤로">${BACK}</button><span></span>` : `<h2>${h}</h2>`}<span class="tag">비공식 콘셉트</span></div>`;
const all = () => Object.keys(T).filter((k) => k !== 'mine');
const GAL = {
  테마: () =>
    feed(
      all().filter((k) => !hid.has(k)),
      { form: ['full', 'home', 'set', 'full', 'home'] },
    ),
  배경화면: () =>
    feed(
      all().filter((k) => !hid.has(k)),
      { form: ['wall', 'zoom', 'tall', 'wall', 'zoom'] },
    ),
  위젯: () =>
    `<div class="bento">${all()
      .map((k, i) => pin(k, ['cal', 'photo', 'photo', 'dday', 'photo'][i % 5], i % 5 ? 'tile' : 'tile w2'))
      .join('')}</div>`,
  아이콘: () =>
    `<div class="bento">${all()
      .map((k) => pin(k, 'icons', 'tile', T[k].n))
      .join('')}</div>`,
};
const owned = () =>
  Object.keys(got)
    .filter((k) => T[k])
    .reverse();
const ownedRow = (ks) =>
  `<div class="bento">${ks.map((k) => `<button class="tile" data-go="theme-${k}">${slot(k, 'tall')}<span class="nm">${T[k].n}<br><span class="mut">구성품 ${got[k].length}개</span></span></button>`).join('')}</div>`;
function draw() {
  const h = location.hash.slice(1) || 'home',
    m = $('main');
  $('modal').replaceChildren();
  m.inert = false;
  $('story').replaceChildren();
  $('cta').innerHTML = '';
  m.style.paddingBottom = '';
  const th = h.startsWith('theme-') && T[h.slice(6)],
    rc = h === 'recap' && I.ks.length;
  m.classList.toggle('dots', /^(gallery|my|revenue)$/.test(h));
  m.classList.toggle('list', !!th);
  if (th) {
    const k = h.slice(6),
      t = T[k],
      P = PARTS(t);
    if (cur !== k) {
      cur = k;
      sel = new Set(P.map((p) => p[0]));
    }
    m.innerHTML =
      top_('', 1) +
      `<div class="show"><div id="pv" style="display:contents"></div></div><h2 style="font-size:25px;margin-top:24px">${t.n}</h2><p class="mut">${t.d}</p>${t.mine ? '' : `<div class="maker"><span class="av">${BY[t.by][0]}</span><span><strong>${BY[t.by]}</strong><br><span class="sm mut">예시 작가</span></span><button data-fol="${t.by}" aria-pressed="${fol.has(t.by)}">${fol.has(t.by) ? '팔로잉' : '팔로우'}</button></div>`}<div class="sec"><h3>테마 구성</h3><span class="sm mut" id="n"></span></div>` +
      P.map(
        (p) =>
          `<button class="row" role="checkbox" id="p-${p[0]}" data-part="${p[0]}" aria-checked="${sel.has(p[0])}"><span class="pic"></span><span><strong>${p[1]}</strong><br><span class="sm mut">${(got[k] || []).includes(p[0]) ? '받음' : p[2]}</span></span><span class="ck">${CK}</span></button>`,
      ).join('') +
      (t.mine
        ? ''
        : `<div class="hd" style="padding-inline:0"><h3>비슷한 분위기</h3></div>${feed(
            all()
              .filter((x) => x !== k && !hid.has(x))
              .map((x) => [T[x].tag.filter((g) => t.tag.includes(g)).length * 2 + (T[x].by === t.by), x])
              .sort((a, b) => b[0] - a[0])
              .slice(0, 8)
              .map((x) => x[1]),
            { form: ['zoom', 'home', 'set', 'photo', 'home', 'zoom'] },
          )}`);
    P.forEach((p) =>
      mount(
        `#p-${p[0]} .pic`,
        p[0] === 'wall'
          ? cv(W, W, 0.2, (c) => {
              c.translate(0, -1330);
              wall(c, t);
            })
          : p[0] === 'cal'
            ? cv(995, 995, 0.2, (c) => {
                c.fillStyle = t.b;
                c.fillRect(0, 0, 995, 995);
                c.translate(60, 300);
                c.scale(0.88, 0.88);
                WD.cal(c, t);
              })
            : ART[p[0]](t),
      ),
    );
    m.style.paddingBottom = '150px';
    part();
  } else if (rc) {
    m.innerHTML = '';
    story();
  } else if (h === 'gallery')
    m.innerHTML =
      top_('갤러리') +
      `<div class="seg">${Object.keys(GAL)
        .map((f) => `<button data-f="${f}" aria-pressed="${f === filter}">${f}</button>`)
        .join('')}</div>` +
      GAL[filter]();
  else if (h === 'my') {
    const ks = owned();
    m.innerHTML =
      top_('마이') +
      (I.ks.length
        ? `<div class="bento">${pin('mine', 'card', 'tile w2 r2', '2026 폰꾸 결산')}<div class="stat"><b>${I.ks.length}</b>받은 테마</div><div class="stat"><b>${I.widgets}</b>받은 위젯</div></div><h3 style="margin:28px 0 14px">받은 테마, 광고 없이 다시 쓰기</h3>${ownedRow(ks)}`
        : `<div class="empty"><strong>아직 받은 테마가 없어요</strong><p class="mut">테마를 받으면 취향과 결산이 여기에 쌓여요.</p><button class="btn" data-go="gallery">갤러리 보기</button></div>`) +
      `<button class="sw" role="switch" aria-checked="${useSample}" id="smp"><span><strong>예시 1년 기록 사용</strong><br><span class="sm mut">끄면 이 기기에서 직접 받은 기록만으로 결산해요.</span></span><i></i></button>` +
      (hid.size
        ? `<button class="btn alt" id="unhide" style="margin-top:12px;background:var(--app)">숨긴 테마 ${hid.size}개 다시 보기</button>`
        : '') +
      `<button class="btn alt" data-go="revenue" style="margin-top:12px;background:var(--app)">기획 노트: 광고 수익 계산</button>`;
  } else if (h === 'revenue') {
    m.innerHTML = calcHTML;
    calc();
  } else {
    const r = recs(),
      o = owned()
        .filter((k) => k !== 'mine')
        .slice(0, 3),
      tg = [...new Set([...Object.keys(I.fq).sort((a, b) => I.fq[b] - I.fq[a]), ...Object.keys(TYPE)])];
    m.innerHTML =
      top_('포토위젯') +
      (I.ks.length
        ? `<button class="year" data-go="recap" aria-label="2026 폰꾸 결산 시작하기"><b id="yr" style="display:contents"></b><span><strong>올해 테마 ${I.ks.length}개로<br>나를 꾸몄어요</strong><i>${SVG('M5 12h14M13 6l6 6-6 6', 26)}</i></span></button>`
        : `<div class="empty" style="background:var(--sky)"><h3 style="font-size:24px">첫 테마를 받으면<br>2026 결산이 시작돼요</h3><p class="mut">받은 테마와 위젯이 기록으로 쌓여요.</p></div>`) +
      `<div class="hd"><h3>내 취향에 맞춘 다음 테마</h3><p class="sm mut">좋아하는 분위기를 누르면 순서가 바로 바뀌어요.</p></div><div class="chips" role="group" aria-label="취향 고르기">${tg.map((g) => `<button data-tag="${g}" aria-pressed="${pref.has(g)}">${g}</button>`).join('')}</div>` +
      (r.length
        ? feed(r.slice(0, 10), { why: 1, cta: 1 })
        : `<p class="mut" style="padding:20px 8px">보여 줄 새 테마가 없어요. 마이에서 숨긴 테마를 다시 볼 수 있어요.</p>`) +
      (o.length
        ? `<div class="hd"><h3>오랜만에 다시 꾸미기</h3><p class="sm mut">이미 받은 테마라 광고 없이 쓸 수 있어요.</p></div><div style="padding:0 6px">${ownedRow(o)}</div>`
        : '') +
      (r.length > 10
        ? `<div class="hd"><h3>더 둘러보기</h3></div>${feed(r.slice(10), { cta: 1, st: 3 })}`
        : '');
    if (I.ks.length) mount('#yr', cv(1080, 1130, 0.75, year));
  }
  if (!rc) fill();
  const on = h === 'revenue' ? 'my' : /^(gallery|my)$/.test(h) ? h : 'home';
  $('nav').style.display = th || rc ? 'none' : '';
  $('nav').innerHTML = [
    ['home', '홈', 'M4 11l8-7 8 7v9H4z'],
    ['gallery', '갤러리', 'M4 4h7v9H4zM14 4h6v5h-6zM14 12h6v8h-6zM4 16h7v4H4z'],
    ['my', '마이', 'M12 4a4 4 0 1 0 .01 0zM4 21c0-4 4-6 8-6s8 2 8 6z'],
  ]
    .map(
      ([k, n, p]) =>
        `<button data-go="${k}" aria-label="${n}" title="${n}" ${k === on ? 'aria-current="page"' : ''}>${SVG(p, 27)}</button>`,
    )
    .join('');
}
const CV = { n: 10000, e: 19000, a: 1.4, p: 70, b: 1 };
const calcHTML =
  top_('', 1) +
  `<h2 style="font-size:27px">광고 한 번으로 줄이면<br>수익은 어떻게 될까?</h2><p class="mut" style="margin:8px 0 20px">숫자는 모두 가정이에요. 실제 값으로 바꿔 보세요.</p>` +
  [
    ['n', '테마 구성을 본 사람 (한 달)', 1000, 200000, 1000],
    ['e', '광고 1,000회 수익', 3000, 40000, 500],
    ['a', '지금 한 사람이 보는 평균 광고', 0.2, 5, 0.1],
    ['p', '한 번에 받기를 끝내는 비율', 5, 100, 1],
  ]
    .map(
      ([k, l, a, b, s]) =>
        `<label class="sl"><span>${l}</span><output id="o-${k}"></output><input type="range" id="c-${k}" min="${a}" max="${b}" step="${s}" value="${CV[k]}"></label>`,
    )
    .join('') +
  `<div class="sl"><span>테마 전체를 받는 데 필요한 광고</span></div><div class="seg" style="grid-template-columns:repeat(3,1fr)">${[1, 2, 3].map((b) => `<button data-b="${b}">${b}번</button>`).join('')}</div><div class="res" aria-live="polite"><div><span>지금</span><i id="b0"></i><b id="r0"></b></div><div><span>한 번에</span><i id="b1"></i><b id="r1"></b></div><p id="rm"></p></div><p class="sm mut" style="margin-top:14px">사람 수 × 한 사람당 광고 수 × 광고 1회 수익으로 계산해요. 광고가 없어 못 보여준 경우와 구독 수익은 넣지 않았어요.</p>`;
function calc() {
  const ko = (x) => Math.round(x).toLocaleString('ko-KR'),
    up = () => {
      for (const k of ['n', 'e', 'a', 'p']) CV[k] = +$('c-' + k).value;
      $('o-n').textContent = ko(CV.n) + '명';
      $('o-e').textContent = `${ko(CV.e)}원 (1회 ${ko(CV.e / 1000)}원)`;
      $('o-a').textContent = CV.a.toFixed(1) + '번';
      $('o-p').textContent = CV.p + '%';
      document
        .querySelectorAll('[data-b]')
        .forEach((e) => e.setAttribute('aria-pressed', +e.dataset.b === CV.b));
      const x = (CV.n * CV.a * CV.e) / 1000,
        y = (((CV.n * CV.p) / 100) * CV.b * CV.e) / 1000,
        mx = Math.max(x, y),
        q = (CV.a / CV.b) * 100,
        d = (y / x - 1) * 100;
      $('b0').style.width = (x / mx) * 100 + '%';
      $('b1').style.width = (y / mx) * 100 + '%';
      $('r0').textContent = ko(x) + '원';
      $('r1').textContent = ko(y) + '원';
      $('rm').innerHTML =
        `<strong>${Math.abs(d) < 0.5 ? '광고 수익이 거의 같아요.' : `광고 수익이 ${Math.abs(d).toFixed(0)}% ${d > 0 ? '늘어요' : '줄어요'}.`}</strong> ${q > 100.01 ? `광고 ${CV.b}번으로는 모두가 받아도 지금 수익에 못 미쳐요.` : `지금과 같으려면 ${Math.ceil(q - 0.01)}%가 끝까지 받아야 해요.`}`;
    };
  for (const k of ['n', 'e', 'a', 'p']) $('c-' + k).oninput = up;
  document.querySelectorAll('[data-b]').forEach(
    (e) =>
      (e.onclick = () => {
        CV.b = +e.dataset.b;
        up();
      }),
  );
  up();
}
const follow = (b) => {
  fol.has(b) ? fol.delete(b) : fol.add(b);
  store.set('fol', [...fol]);
};
function more(k) {
  const t = T[k];
  open_(
    `<div class="veil"><div class="sheet" role="dialog" aria-modal="true" aria-label="${t.n} 더보기"><h2>${t.n}</h2><p class="mut" style="margin-bottom:14px">${BY[t.by]}, ${t.tag.join(', ')}</p><button class="btn alt" id="mm">'${t.tag[0]}' 분위기 더 보기</button><button class="btn alt" id="mf" style="margin-top:8px">${BY[t.by]} ${fol.has(t.by) ? '팔로우 취소' : '팔로우'}</button><button class="btn alt" id="mh" style="margin-top:8px">이 테마 숨기기</button><button class="btn" id="mx" style="margin-top:16px">닫기</button></div></div>`,
  );
  const end = () => {
    const y = $('main').scrollTop;
    close();
    draw();
    $('main').scrollTop = y;
  };
  $('mx').onclick = close;
  $('mm').onclick = () => {
    pref.add(t.tag[0]);
    store.set('pref', [...pref]);
    end();
  };
  $('mf').onclick = () => {
    follow(t.by);
    end();
  };
  $('mh').onclick = () => {
    hid.add(k);
    store.set('hid', [...hid]);
    end();
  };
}
function story() {
  const r = recs()[0],
    mt = T[r],
    tagged = I.ks.filter((k) => T[k].tag.includes(I.top)),
    busy = I.months.filter((m) => m.length).length;
  $('story').innerHTML =
    `<div class="prog">${'<i></i>'.repeat(5)}</div><button class="round sx" data-go="home" aria-label="결산 닫기">${SVG('M6 6l12 12M18 6L6 18')}</button><div class="story" id="st" tabindex="0" aria-label="2026 폰꾸 결산, 5장" style="color:#22252b">
 <section class="pg" style="background:#f2807b"><b id="s0" style="display:contents"></b><h2>나의 폰꾸 결산</h2><p>올해 포토위젯에서 받은 테마와 위젯을 모았어요.</p>${useSample ? '<p style="font-size:14px">예시 사용자의 기록에, 이 기기에서 받은 테마가 더해져요.</p>' : ''}</section>
 <section class="pg" style="background:#ffdc4a"><p>올해 내 폰에 담은 테마</p><h2 class="big">${I.ks.length}개</h2><div class="bars">${I.parts.map(([p, n]) => `<div><span>${PN[p]}</span><i style="width:${(n / I.parts[0][1]) * 100}%"></i><b>${n}</b></div>`).join('')}</div><p><strong>가장 많이 받은 건 ${PN[I.parts[0][0]]}. 위젯은 모두 ${I.widgets}개예요.</strong></p></section>
 <section class="pg" style="background:#d6f0cf"><h2>12개월 중 ${busy}번,<br>새로 갈아입었어요</h2><div class="yr">${I.months.map((m, i) => `<div><b data-m="${m.at(-1) || ''}"></b><span>${i + 1}월</span></div>`).join('')}</div></section>
 <section class="pg" style="background:#ffc9d3"><p>그래서 나는</p><h2 style="font-size:clamp(40px,12vw,54px)">${I.type[0]}</h2><p>${I.type[1]}</p><b id="s2" style="display:contents"></b><p><strong>받은 테마 ${I.ks.length}개 중 ${tagged.length}개가 '${I.top}' 분위기였어요.</strong></p></section>
 <section class="pg" style="background:linear-gradient(140deg,#ffd9df,#ffefab 55%,#c9f3ca)">${r ? `<p>${why(r)}</p><h2 style="font-size:34px">다음 테마는<br>${mt.n} 어때요?</h2><div style="display:grid;place-items:center"><div id="s5" class="phone" style="width:41%"></div></div><button class="btn" data-go="theme-${r}">광고 1번으로 전부 받기</button>` : '<h2>모든 테마를 모았어요</h2>'}<button class="btn alt" data-go="theme-mine">내 기록으로 만든 '나의 2026' 테마</button><button class="btn alt" id="sv">결산 카드 저장</button><p class="msg" id="sm2" role="status"></p></section></div>
 <div class="ar"><button class="round" id="pr" aria-label="이전 장">${BACK}</button><button class="round" id="nx" aria-label="다음 장">${SVG('M9 5l7 7-7 7')}</button></div>`;
  mount('#s0', cv(1080, 1130, 0.7, year));
  document.querySelectorAll('[data-m]').forEach((e) => {
    if (e.dataset.m) e.append(mini(e.dataset.m));
  });
  if (r)
    mount(
      '#s5',
      cv(W, H, 0.32, (c) => home(c, mt)),
    );
  mount(
    '#s2',
    cv(1000, 820, 0.7, (c) => {
      const a = tagged.slice(-4),
        n = a.length;
      for (let i = 0; i < n; i++) {
        const d = i - (n - 1) / 2;
        c.save();
        c.translate(500 + d * 190, 410 + Math.abs(d) * 24);
        c.rotate(d * 0.11);
        rr(c, -170, -365, 340, 730, 52, '#1b1c20');
        c.beginPath();
        c.roundRect(-160, -355, 320, 710, 44);
        c.clip();
        c.translate(-160, -355);
        c.scale(320 / W, 710 / H);
        home(c, T[a[i]]);
        c.restore();
      }
    }),
  );
  const s = $('st');
  let n = 0;
  const mv = (d) =>
      s.scrollTo({
        left: Math.max(0, Math.min(4, n + d)) * s.clientWidth,
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
      }),
    up = () => {
      n = Math.round(s.scrollLeft / s.clientWidth);
      document.querySelectorAll('.prog i').forEach((e, i) => (e.className = i <= n ? 'on' : ''));
      $('pr').disabled = !n;
      $('nx').disabled = n === 4;
      [...s.children].forEach((e, i) => (e.inert = i !== n));
    };
  s.onscroll = up;
  up();
  $('pr').onclick = () => mv(-1);
  $('nx').onclick = () => mv(1);
  $('story').onkeydown = (e) => {
    if (e.key === 'ArrowRight') mv(1);
    else if (e.key === 'ArrowLeft') mv(-1);
    else if (e.key === 'Escape') go('home');
    else return;
    e.preventDefault();
  };
  $('sv').onclick = async () => {
    const say = (x) => {
      if ($('sm2')) $('sm2').textContent = x;
    };
    try {
      const f = new File([await png(cv(1080, 1350, 1, recap))], '2026_폰꾸결산.png', { type: 'image/png' });
      if (!inFrame && navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] });
      else await save(f.name, f);
      say('결산 카드를 보냈어요.');
    } catch (x) {
      if (x?.name !== 'AbortError')
        say(/[가-힣]/.test(x?.message) ? x.message : '저장이 취소됐거나 막혔어요. 다시 눌러 주세요.');
    }
  };
}
function part() {
  const t = T[cur],
    n = sel.size,
    need = [...sel].filter((k) => !(got[cur] || []).includes(k)).length;
  mount(
    '#pv',
    cv(W, H, 0.4, (c) => home(c, t, { sel })),
  );
  document
    .querySelectorAll('[data-part]')
    .forEach((e) => e.setAttribute('aria-checked', sel.has(e.dataset.part)));
  $('n').textContent = `${n}개 선택`;
  $('cta').innerHTML =
    `<div class="cta"><p>${!n ? '받을 구성을 골라 주세요' : !need ? '이미 받은 구성이에요' : need > 1 ? `<s>하나씩 받으면 광고 ${need}번</s> &nbsp;<strong>한 번에 받으면 1번</strong>` : '광고 1번으로 받아요'}</p><button class="btn" id="get" ${n ? '' : 'disabled'}>${n && !need ? '광고 없이 다시 쓰기' : `광고 1번 보고 ${need === 5 ? '전부' : need + '개'} 받기`}</button></div>`;
  $('get').onclick = () => (need ? ad(cur) : sheet(cur));
}

/* 모달 */
let timer, last;
const close = () => {
  clearInterval(timer);
  $('modal').replaceChildren();
  $('main').inert = false;
  $('cta').inert = false;
  last?.focus?.();
  if (location.hash === '#my') draw();
  else if (location.hash.startsWith('#theme-')) part();
};
const open_ = (h) => {
  last = document.activeElement;
  $('main').inert = true;
  $('cta').inert = true;
  $('modal').innerHTML = h;
  $('modal').querySelector('button')?.focus();
};
function ad(k) {
  open_(
    `<div class="veil ad" role="dialog" aria-modal="true" aria-label="광고"><div><p class="sm">광고 자리 (시연용 5초)</p><h2 style="font-size:28px">이 광고 한 번으로<br>고른 구성을 모두 받아요</h2><div class="bar"><i id="bar"></i></div><p id="left" role="timer">5초 남음</p><button id="quit">그만 보기</button></div></div>`,
  );
  const s = performance.now();
  $('quit').onclick = close;
  timer = setInterval(() => {
    const q = (performance.now() - s) / 5000;
    $('bar').style.width = Math.min(100, q * 100) + '%';
    $('left').textContent = Math.max(0, Math.ceil(5 - q * 5)) + '초 남음';
    if (q >= 1) {
      clearInterval(timer);
      saveLog(k, [...sel]);
      sheet(k);
    }
  }, 100);
}
const stepsOf = (k) => {
  const g = got[k] || [],
    a = [];
  if (g.some((x) => x !== 'icons')) a.push('img');
  if (g.includes('icons')) a.push('icons');
  if (g.includes('wall')) a.push('wall');
  if (g.some((x) => WD[x])) a.push('widget');
  return a;
};
const inFrame = !!self.claude,
  png = (e) => new Promise((r) => e.toBlob(r, 'image/png'));
async function images(k) {
  const t = T[k],
    g = got[k],
    o = [],
    add = async (n, e) => o.push(new File([await png(e)], n, { type: 'image/png' }));
  if (g.includes('wall'))
    await add(
      '01_배경화면.png',
      cv(W, H, 1, (c) => wall(c, t)),
    );
  for (const [w, n, x] of [
    ['dday', '02_디데이위젯.png', 452],
    ['photo', '03_사진위젯.png', 452],
    ['cal', '04_달력위젯.png', 995],
  ])
    if (g.includes(w))
      await add(
        n,
        cv(x, 452, 1.6, (c) => WD[w](c, t)),
      );
  if (k === 'mine') await add('05_결산카드.png', cv(1080, 1350, 1, recap));
  return o;
}
const uid = () =>
  crypto.randomUUID?.() ||
  '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) =>
    (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16),
  );
function profile(k) {
  const t = T[k],
    id = 'concept.onetap.' + k,
    x = (a, b) => `<key>${a}</key><string>${b}</string>`;
  const it = APPS.map((a, i) => {
    const e = cv(180, 180, 1, (c) => {
      c.fillStyle = t.ic;
      c.fillRect(0, 0, 180, 180);
      icon(c, t, i);
    });
    return `<dict><key>FullScreen</key><true/><key>IsRemovable</key><true/><key>Precomposed</key><true/><key>Icon</key><data>${e.toDataURL('image/png').split(',')[1]}</data>${x('Label', a[0])}${x('URL', a[1])}${x('PayloadType', 'com.apple.webClip.managed')}${x('PayloadIdentifier', id + '.' + i)}${x('PayloadUUID', uid())}<key>PayloadVersion</key><integer>1</integer></dict>`;
  }).join('');
  return new Blob(
    [
      `<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict><key>PayloadContent</key><array>${it}</array>${x('PayloadDisplayName', t.n + ' 아이콘팩')}${x('PayloadDescription', '홈 화면에 아이콘 바로가기만 추가합니다. 프로필을 지우면 함께 사라집니다.')}${x('PayloadType', 'Configuration')}${x('PayloadIdentifier', id)}${x('PayloadUUID', uid())}<key>PayloadVersion</key><integer>1</integer></dict></plist>`,
    ],
    { type: 'application/x-apple-aspen-config' },
  );
}
async function save(name, blob) {
  if (inFrame) {
    const d = await claude.use('downloads');
    if (!d) throw Error('이 화면에서는 저장할 수 없어요. 배포한 웹 주소에서 열어 주세요.');
    await d.save({ filename: name, data: blob });
    return;
  }
  const a = document.createElement('a'),
    u = URL.createObjectURL(blob);
  a.href = u;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 6e4);
}
async function zip(k) {
  if (!self.JSZip) throw Error('압축 도구를 불러오지 못했어요. 새로고침해 주세요.');
  const z = new JSZip(),
    t = T[k];
  for (const f of await images(k)) z.file(f.name, await f.arrayBuffer());
  if (got[k].includes('icons')) {
    z.file('아이콘설치.mobileconfig', await profile(k).arrayBuffer());
    for (let i = 0; i < APPS.length; i++)
      z.file(
        `아이콘/${APPS[i][0]}.png`,
        await (await png(cv(180, 180, 3, (c) => icon(c, t, i)))).arrayBuffer(),
      );
  }
  return z.generateAsync({ type: 'blob' });
}
function sheet(k) {
  const t = T[k],
    st = stepsOf(k),
    d = new Set(done[k] || []);
  if (!$('modal').firstChild) last = document.activeElement;
  const TX = {
    img: ['이미지 모두 저장', '고른 이미지를 사진에 한꺼번에 넣어요.', '사진에 모두 저장'],
    icons: [
      '아이콘 한 번에 설치',
      `아이폰 Safari에서 누른 뒤 설정 앱에서 [설치]를 누르면 ${APPS.length}개가 함께 추가돼요.`,
      '아이콘 설치 파일 열기',
    ],
    wall: ['배경화면 지정', '사진 앱에서 배경화면을 열고 공유 버튼, [배경화면으로 사용]을 눌러요.', '했어요'],
    widget: [
      '위젯 올리기',
      '포토위젯 앱의 사진 위젯에서 저장한 이미지를 고르고 홈 화면에 추가해요.',
      '했어요',
    ],
  };
  open_(
    `<div class="veil"><div class="sheet" role="dialog" aria-modal="true" aria-label="${t.n} 적용하기"><h2>${d.size === st.length ? '적용을 마쳤어요' : '광고는 끝, 이제 적용만'}</h2><p class="mut">${t.n}. 설정 앱에 다녀와도 진행 상황이 남아 있어요.</p><button class="btn" id="all" style="margin-top:16px">전체 파일 한 번에 받기 (.zip)</button><p class="msg" id="sm" role="status"></p>${st.map((s) => `<div class="step ${d.has(s) ? 'ok' : ''}"><span class="ck">${CK}</span><div><strong>${TX[s][0]}</strong><p>${TX[s][1]}</p><button class="go" data-s="${s}">${d.has(s) && (s === 'wall' || s === 'widget') ? '완료 취소' : TX[s][2]}</button>${s === 'icons' ? `<details><summary>설치 방법과 안 될 때</summary><ol><li>버튼을 누르고 [허용]을 눌러요.</li><li>8분 안에 설정 앱을 열고 [프로필이 다운로드됨]을 눌러요. 8분이 지나면 파일이 사라져요.</li><li>오른쪽 위 [설치]를 누르고 화면 안내를 따라가요.</li><li>홈 화면에 아이콘이 한꺼번에 생겨요. 원래 앱은 지우지 말고 [홈 화면에서 제거]만 하세요.</li></ol><p>설치가 막히면 '도난당한 기기 보호'가 켜져 있을 수 있어요. 집처럼 자주 가는 곳에서 다시 해 보세요.</p><p>되돌리기: 설정, 일반, VPN 및 기기 관리에서 프로필을 지우면 아이콘도 함께 사라져요.</p></details>` : ''}</div></div>`).join('')}<button class="btn alt" id="x" style="margin-top:16px">닫기</button></div></div>`,
  );
  const say = (s) => {
      if ($('sm')) $('sm').textContent = s;
    },
    mark = (s, v = true) => {
      v ? d.add(s) : d.delete(s);
      done[k] = [...d].filter((q) => st.includes(q));
      store.set('done', done);
    };
  let ready;
  const imgs = () => (ready ??= images(k));
  imgs();
  $('x').onclick = close;
  $('all').onclick = async (e) => {
    e.target.disabled = true;
    say('파일을 묶는 중이에요.');
    try {
      await save(`${t.n.replace(/ /g, '_')}_테마.zip`, await zip(k));
      say('파일을 보냈어요. 저장 위치를 확인해 주세요.');
    } catch (x) {
      say(
        x?.message && /[가-힣]/.test(x.message) ? x.message : '저장이 취소됐거나 막혔어요. 다시 눌러 주세요.',
      );
    }
    if ($('all')) $('all').disabled = false;
  };
  document.querySelectorAll('[data-s]').forEach(
    (b) =>
      (b.onclick = async () => {
        const s = b.dataset.s;
        if (s === 'wall' || s === 'widget') {
          mark(s, !d.has(s));
          sheet(k);
          return;
        }
        try {
          if (s === 'img') {
            const f = await imgs();
            if (!inFrame && navigator.canShare?.({ files: f })) await navigator.share({ files: f });
            else if (inFrame) {
              const z = new JSZip();
              for (const q of f) z.file(q.name, await q.arrayBuffer());
              await save('배경화면과_위젯.zip', await z.generateAsync({ type: 'blob' }));
            } else for (const q of f) await save(q.name, q);
          } else await save('아이콘설치.mobileconfig', profile(k));
          mark(s);
          sheet(k);
          say(s === 'icons' ? '설정 앱에서 다운로드된 프로필을 확인해 주세요.' : '저장했어요.');
        } catch (x) {
          if (x?.name !== 'AbortError')
            say(
              /[가-힣]/.test(x?.message)
                ? x.message
                : s === 'icons'
                  ? '이 화면에서는 설치 파일을 열 수 없어요. 전체 파일로 받아 주세요.'
                  : '저장이 취소됐거나 막혔어요. 다시 눌러 주세요.',
            );
        }
      }),
  );
}

$('app').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.go) go(d.go);
  else if ('back' in d) go(location.hash === '#revenue' ? 'my' : cur === 'mine' ? 'recap' : 'home');
  else if (d.f) {
    filter = d.f;
    draw();
    document.querySelector(`[data-f="${d.f}"]`).focus();
  } else if (d.more) more(d.more);
  else if (d.fol) {
    follow(+d.fol);
    const y = $('main').scrollTop;
    draw();
    $('main').scrollTop = y;
    document.querySelector('[data-fol]').focus({ preventScroll: true });
  } else if (b.id === 'unhide') {
    hid.clear();
    store.set('hid', []);
    draw();
  } else if (d.tag) {
    pref.has(d.tag) ? pref.delete(d.tag) : pref.add(d.tag);
    store.set('pref', [...pref]);
    const y = $('main').scrollTop,
      x = document.querySelector('.chips').scrollLeft;
    draw();
    $('main').scrollTop = y;
    document.querySelector('.chips').scrollLeft = x;
    document.querySelector(`[data-tag="${d.tag}"]`).focus({ preventScroll: true });
  } else if (b.id === 'smp') {
    useSample = !useSample;
    store.set('sample', useSample);
    learn();
    draw();
    $('smp').focus();
  } else if (d.part) {
    sel.has(d.part) ? sel.delete(d.part) : sel.add(d.part);
    part();
  }
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('modal').firstChild) close();
});
addEventListener('hashchange', () => {
  clearInterval(timer);
  $('cta').inert = false;
  draw();
  $('main').scrollTop = 0;
});
(async () => {
  learn();
  draw();
  try {
    await Promise.all(
      ['600', '700', '800', '900'].map((w) =>
        document.fonts.load(`${w} 40px "Pretendard Variable"`, '가월화수목금토일새해까지D-0123456789'),
      ),
    );
  } catch {}
  memo.clear();
  learn();
  if (!$('modal').firstChild) draw();
})();
