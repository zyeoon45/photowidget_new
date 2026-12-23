const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt() + ';'),
  $ = (i) => document.getElementById(i),
  F = '"Pretendard Variable",Pretendard,"Noto Sans KR",sans-serif';
const store = {
  mem: null,
  get(k, d) {
    if (store.mem) return k in store.mem ? store.mem[k] : d;
    try {
      return JSON.parse(localStorage.getItem('pw1-' + k)) ?? d;
    } catch {
      return d;
    }
  },
  set(k, v) {
    if (store.mem) {
      store.mem[k] = v;
      return;
    }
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
  if (t.me) {
    cover(c, t.img, 0, 0, W, H);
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
    else if (t.me) cover(c, t.img, 0, 0, 452, 452);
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
  ['photo', t.mine ? '올해의 테마 위젯' : t.me ? '작품 위젯' : '문구 위젯', '작은 크기'],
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
  const mb = [0, 0, 0, 0, 0];
  ks.forEach((k) => mb[T[k].by]++);
  const fav = mb.indexOf(Math.max(...mb));
  I = {
    fav,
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
  all()
    .filter((k) => !got[k] && !hid.has(k))
    .sort((a, b) => score(b) - score(a));
const why = (k) => {
  if (fol.has(T[k].by)) return `팔로우한 ${esc(BY[T[k].by])}의 테마예요`;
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
    if (T[k].by != null) hit(T[k].by, 1);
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
  tx(c, I.total ? `올해의 작가는 ${BY[I.fav]}` : '', 70, 1290, 40, 750, ink);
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
  `<button class="${cls}" data-go="${a === 'card' ? 'recap' : 'theme-' + k}">${slot(k, a)}<span class="nm">${esc(nm || T[k].n + NM[a])}</span></button>`;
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
  `<div class="pinw"><button class="pin" data-go="theme-${k}" aria-label="${esc(T[k].n)}, ${esc(T[k].d)}">${o.badge ? `<em>${o.badge}</em>` : ''}${slot(k, a)}${o.cta ? `<span class="buy">한 번에 받기${SVG('M7 17L17 7M8 7h9v9', 20)}</span>` : ''}</button><button class="bm" data-bm="${k}" aria-pressed="${bms.has(k)}" aria-label="${esc(T[k].n)} 북마크">${SVG('M7 4h10v16l-5-4-5 4z', 24)}</button><div class="cap"><span><strong>${esc(T[k].n)}</strong>${o.why ? `<br>${why(k)}` : ''}</span><button data-more="${k}" aria-label="${esc(T[k].n)} 더보기">${SVG('M5 12h.01M12 12h.01M19 12h.01', 24)}</button></div></div>`;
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
const all = () => Object.keys(T).filter((k) => k !== 'mine' && (k !== 'me' || mine_()?.ok));
const GAL = {
  테마: (f) => feed(f, { form: ['full', 'home', 'set', 'full', 'home'] }),
  배경화면: (f) => feed(f, { form: ['wall', 'zoom', 'tall', 'wall', 'zoom'] }),
  위젯: (f) =>
    `<div class="bento">${f.map((k, i) => pin(k, ['cal', 'photo', 'photo', 'dday', 'photo'][i % 5], i % 5 ? 'tile' : 'tile w2')).join('')}</div>`,
  아이콘: (f) => `<div class="bento">${f.map((k) => pin(k, 'icons', 'tile', T[k].n)).join('')}</div>`,
};
const owned = () =>
  Object.keys(got)
    .filter((k) => T[k])
    .reverse();
const ownedRow = (ks) =>
  `<div class="bento">${ks.map((k) => `<button class="tile" data-go="theme-${k}">${slot(k, 'tall')}<span class="nm">${esc(T[k].n)}<br><span class="mut">구성품 ${got[k].length}개</span></span></button>`).join('')}</div>`;
/* 작가 협업: 작가 이름과 성과 숫자는 예시, 이 기기에서 한 행동은 실제로 더해진다 */
const BIO = [
  '손그림 과일과 꽃을 그려요',
  '밤과 빛을 모으는 디지털 작업실',
  '말랑하고 졸린 친구들을 그려요',
  '종이와 펜으로 채운 낙서장',
];
const EX = [
  [860, 361, 118],
  [1420, 582, 204],
  [1200, 540, 210],
  [730, 299, 96],
];
let ev = store.get('ev', {}),
  bms = new Set(store.get('bm', [])),
  viaLink = /^#maker-/.test(location.hash),
  homeTab = '추천',
  myTab = '받은 테마',
  gt = '전체',
  qy = '',
  trail = [location.hash.slice(1) || 'home'],
  goingBack = false,
  share = 50;
const hit = (b, i) => {
  (ev[b] ??= [0, 0, 0])[i]++;
  store.set('ev', ev);
};
const loadImg = (u) =>
  new Promise((r, j) => {
    const i = new Image();
    i.onload = () => r(i);
    i.onerror = j;
    i.src = u;
  });
const makerThemes = (b) =>
  all()
    .filter((k) => T[k].by === b)
    .sort((a, c) => !!got[a] - !!got[c]);
const av = (b, c = '') => `<span class="av ${c}">${esc(BY[b][0])}</span>`;
const site = () => location.href.split('#')[0];
async function copy(text, say) {
  try {
    await navigator.clipboard.writeText(text);
    say('링크를 복사했어요.');
  } catch {
    say('복사가 막혀 있어요. 이 주소를 길게 눌러 복사하세요: ' + text);
  }
}
/* 작가가 올린 그림 한 장으로 테마 만들기 */
function setMine(d, im) {
  const s = cv(24, 24, 1, (c) => c.drawImage(im, 0, 0, 24, 24))
      .getContext('2d')
      .getImageData(0, 0, 24, 24).data,
    bins = Array(12).fill(0);
  let L = 0,
    S = 0;
  for (let i = 0; i < s.length; i += 4) {
    const r = s[i] / 255,
      g = s[i + 1] / 255,
      b = s[i + 2] / 255,
      x = Math.max(r, g, b),
      n = Math.min(r, g, b),
      q = x - n;
    L += (x + n) / 2;
    S += q;
    if (q)
      bins[
        Math.floor((x === r ? ((g - b) / q + 6) % 6 : x === g ? (b - r) / q + 2 : (r - g) / q + 4) * 2) % 12
      ] += q;
  }
  const n = s.length / 4,
    h = bins.indexOf(Math.max(...bins)) * 30 + 15,
    sat = S / n < 0.03 ? 0 : 1,
    hs = (a, l) => `hsl(${h} ${a * sat}% ${l}%)`;
  L /= n;
  BY[4] = d.name;
  BIO[4] = d.bio || '내 그림으로 폰을 꾸며요';
  M.me = (c) => {
    c.save();
    c.beginPath();
    c.roundRect(-0.45, -0.45, 0.9, 0.9, 0.2);
    c.clip();
    cover(c, im, -0.45, -0.45, 0.9, 0.9);
    c.restore();
  };
  T.me = {
    by: 4,
    me: 1,
    img: im,
    m: 'me',
    n: d.theme,
    d: `${d.name} 작가의 그림으로 만든 테마`,
    tag: [L < 0.38 ? '밤' : S / n > 0.32 ? '반짝이는' : L > 0.68 ? '파스텔' : '차분한'],
    a: hs(60, 93),
    b: hs(55, 80),
    ic: hs(70, 96),
    gl: hs(52, 34),
    ink: hs(40, 20),
    dk: L < 0.45 ? 1 : 0,
    q: d.theme,
  };
  memo.clear();
}
const mine_ = () => store.get('mk', null);

const season = `<div class="season"><svg viewBox="0 0 390 250" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g fill="#fff">${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 83) % 390}" cy="${((i * 47) % 170) + 8}" r="${1.5 + (i % 3)}"/>`).join('')}</g></svg></div>`;
const hdr = (t, s = 1) =>
  `<div class="hdr"><h2>${t}</h2><span class="tag">비공식 콘셉트</span>${s ? `<button class="round" data-find aria-label="테마 찾기">${SVG('M10.500 4a6.500 6.500 0 1 0 .01 0M15.500 15.500L20 20')}</button>` : ''}</div>`;
const tabs = (a, v, k) =>
  `<div class="tabs">${a.map((x) => `<button data-${k}="${x}" aria-pressed="${x === v}">${x}</button>`).join('')}</div>`;
const hd = (t, p, g, l = '더보기') =>
  `<div class="hd ${g ? 'go' : ''}"><div><h3>${t}</h3>${p ? `<p class="sm mut">${p}</p>` : ''}</div>${g ? `<button data-go="${g}">${l}</button>` : ''}</div>`;
const rail = (ks, a) => `<div class="rail">${ks.map((k) => pinw(k, a)).join('')}</div>`;
const mk = (b) => {
  const ks = makerThemes(b);
  return `<button class="mk" data-go="maker-${b}"><span class="th">${ks
    .slice(0, 3)
    .map((k) => slot(k, 'zoom'))
    .join(
      '',
    )}</span><span class="who">${av(b)}<span><strong>${esc(BY[b])}</strong><br><span class="sm mut">${esc(BIO[b])}</span></span><span class="sm mut">테마 ${ks.length}개</span></span></button>`;
};
const makers = () => [...(T.me && mine_()?.ok ? [4] : []), 2, 0, 1, 3];
const Q = [
  [
    '결산',
    'recap',
    'M12 3l2.600 5.700 6.200.700-4.600 4.200 1.300 6.100L12 16.600l-5.500 3.100 1.300-6.100L3.200 9.400l6.200-.700z',
  ],
  ['테마', 'g:테마', 'M5 4h14v16H5zM9 17h6'],
  ['작가', 'community', 'M12 4a4 4 0 1 0 .01 0zM4 21c0-4 4-6 8-6s8 2 8 6z'],
  ['위젯', 'g:위젯', 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h16v7H4z'],
  ['아이콘', 'g:아이콘', 'M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z'],
  ['배경화면', 'g:배경화면', 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4'],
];

function homeHTML() {
  const r = recs(),
    o = owned().filter((k) => k !== 'mine'),
    tg = [...new Set([...Object.keys(I.fq).sort((a, b) => I.fq[b] - I.fq[a]), ...Object.keys(TYPE)])];
  let s =
    season +
    hdr('홈') +
    `<div class="quick">${Q.map(([n, g, p]) => `<button ${g.startsWith('g:') ? `data-gal="${g.slice(2)}"` : g === 'community' ? 'data-ht="커뮤니티"' : `data-go="${g}"`}><i>${SVG(p, 25)}</i>${n}</button>`).join('')}</div>` +
    tabs(['추천', '커뮤니티'], homeTab, 'ht');
  if (homeTab === '추천') {
    s +=
      `<div class="bans"><button class="ban" style="background:#f2807b" data-go="${I.ks.length ? 'recap' : 'gallery'}"><span><h3>2026<br>폰꾸 결산</h3><p>${I.ks.length ? `올해 테마 ${I.ks.length}개로 꾸민 나는 어떤 유형일까?` : '첫 테마를 받으면 결산이 시작돼요'}</p><em>${I.ks.length ? '내 결산 보기' : '테마 고르기'}</em></span><b id="yr" style="display:contents"></b></button><button class="ban" style="background:#ffe39a" data-go="maker-2"><span><h3>말랑상점<br>작가의 테마</h3><p>좋아하는 그림을 광고 한 번으로 내 폰에</p><em>작가 만나기</em></span>${slot('cat', 'zoom')}</button></div>` +
      (r.length
        ? hd('광고 한 번으로 전부 받기', '배경화면, 위젯, 아이콘이 한 세트예요.', 'gallery', '전체 보기') +
          rail(r.slice(0, 7), 'full')
        : '') +
      hd('작가와 함께 만든 테마', '팔로우하면 새 테마가 추천 위쪽에 보여요.') +
      `<div class="mks">${makers().slice(0, 2).map(mk).join('')}</div>` +
      hd('내 취향에 맞춘 테마', '좋아하는 분위기를 누르면 순서가 바로 바뀌어요.') +
      `<div class="chips" role="group" aria-label="취향 고르기">${tg.map((g) => `<button data-tag="${g}" aria-pressed="${pref.has(g)}">${g}</button>`).join('')}</div>` +
      (r.length
        ? feed(r.slice(0, 10), { why: 1, cta: 1 })
        : '<p class="mut" style="padding:20px 8px">보여 줄 새 테마가 없어요.</p>') +
      (o.length ? hd('다시 꺼내 쓰기', '이미 받은 테마라 광고가 없어요.', 'my') + rail(o, 'full') : '');
  } else
    s +=
      hd('포토위젯 공식 작가', '작가 이름과 소개는 모두 예시예요.') +
      `<div class="mks">${makers().map(mk).join('')}</div>` +
      hd('SNS에서 만난 작가의 테마', '작가 게시물에서 받기까지 이어지는 흐름이에요.') +
      `<button class="btn alt" data-go="post-2">게시물 예시부터 따라가 보기</button>` +
      hd('작가님을 기다려요', '그림 한 장이면 배경화면, 위젯, 아이콘이 만들어져요.') +
      `<button class="btn" data-go="join">내 그림으로 테마 만들기</button><div style="height:8px"></div><button class="btn alt" data-go="studio">작가 스튜디오 보기</button>` +
      hd('배경화면 모아보기', '') +
      rail(
        all()
          .filter((k) => !hid.has(k))
          .slice(4, 14),
        'wall',
      );
  return s;
}
const found = () =>
  all().filter(
    (k) =>
      !hid.has(k) &&
      (gt === '전체' || T[k].tag.includes(gt)) &&
      (!qy || [T[k].n, T[k].d, BY[T[k].by], ...T[k].tag].join(' ').toLowerCase().includes(qy.toLowerCase())),
  );
const results = () => {
  const f = found();
  $('res').innerHTML = f.length
    ? GAL[filter](f)
    : `<div class="empty" style="background:var(--soft)"><strong>찾는 테마가 없어요</strong><p class="mut">다른 말이나 분위기로 찾아보세요.</p></div>`;
  fill();
};
function makerHTML(b) {
  const ks = makerThemes(b),
    k = ks.find((x) => !got[x]) || ks[0],
    t = T[k];
  return (
    top_('', 1) +
    (viaLink
      ? `<p class="via">${esc(BY[b])} 작가님의 링크로 오셨네요. 광고 한 번이면 아래 테마를 전부 받아요.</p>`
      : '') +
    `<div class="cover">${slot(k, 'zoom')}</div>${av(b, 'face')}<div class="maker" style="grid-template-columns:1fr auto;margin-top:8px"><span><strong style="font-size:23px">${esc(BY[b])}</strong><br><span class="mut">${esc(BIO[b])}${b < 4 ? ' (예시 작가)' : ''}</span></span><button data-fol="${b}" aria-pressed="${fol.has(b)}">${fol.has(b) ? '팔로잉' : '팔로우'}</button></div>
 <div class="show" style="margin-top:18px">${`<div id="mp" style="display:contents"></div>`}</div><h3 style="font-size:21px;margin-top:18px">${esc(t.n)}</h3><p class="mut" style="margin-bottom:13px">배경화면, 아이콘 ${APPS.length}개, 위젯 3개</p><div class="duo2"><button class="btn alt" data-go="theme-${k}">구성 고르기</button><button class="btn alt" data-copy="maker-${b}">작가 링크 복사</button></div><p class="msg" id="cm" role="status"></p>` +
    (ks.length > 1
      ? hd('다른 테마', '') +
        feed(
          ks.filter((x) => x !== k),
          { form: ['home', 'zoom', 'set'] },
        )
      : '')
  );
}
const postHTML = (b) => {
  const k = makerThemes(b)[0];
  return (
    top_('', 1) +
    `<p class="sm mut" style="margin-bottom:12px">작가의 SNS 게시물 예시예요. 팬이 처음 보는 화면입니다.</p><div class="post"><div class="who">${av(b)}<span><strong>${esc(BY[b])}</strong><br><span class="sm mut">포토위젯과 협업한 콘텐츠예요</span></span></div>${slot(k, 'set')}<div class="tx"><p>새 테마 '${esc(T[k].n)}'가 나왔어요. 배경화면이랑 위젯, 아이콘까지 한 번에 받아 가세요.</p><button class="btn" data-via="${b}" style="margin-top:14px">프로필 링크 열기</button></div></div>`
  );
};
const joinHTML = () => {
  const d = store.get('jf', {});
  return (
    top_('', 1) +
    `<h2 style="font-size:27px">내 그림으로<br>테마 만들기</h2><p class="mut" style="margin:8px 0 20px">그림 한 장을 올리면 배경화면, 위젯, 아이콘 색을 맞춰 드려요.</p><form id="jf"><label class="fld">활동명<input id="j-name" maxlength="16" autocomplete="off" value="${esc(d.name || '')}"></label><label class="fld">한 줄 소개<input id="j-bio" maxlength="30" autocomplete="off" value="${esc(d.bio || '')}"></label><label class="fld">테마 이름<input id="j-theme" maxlength="14" autocomplete="off" value="${esc(d.theme || '')}"></label><label class="pickart"><span id="j-pv">그림 고르기<br><span class="sm" style="font-weight:500">세로 그림이 가장 잘 맞아요 (JPG, PNG)</span></span><input type="file" id="j-file" accept="image/*"></label><h3 style="margin:24px 0 4px">함께 확인해요</h3>${['직접 그렸거나 사용할 권리가 있는 작품이에요.', '다른 회사의 캐릭터, 로고, 연예인 사진이 없어요.', '공개 기간, 수익 배분, 종료 조건은 계약서로 따로 정해요.'].map((x, i) => `<label class="chk"><input type="checkbox" id="j-c${i}"><span>${x}</span></label>`).join('')}<p class="msg" id="jm" role="alert"></p><button class="btn" type="submit">테마 미리보기 만들기</button></form><p class="sm mut" style="margin-top:12px">프로토타입이라 실제로 접수되지 않아요. 그림과 입력 내용은 이 기기에만 저장돼요.</p>`
  );
};
let artImg = null;
function joinWire() {
  const D = () => ({
    name: $('j-name').value.trim(),
    bio: $('j-bio').value.trim(),
    theme: $('j-theme').value.trim(),
  });
  $('jf').oninput = () => store.set('jf', D());
  if (artImg) $('j-pv').replaceChildren(cv(300, 300, 1, (c) => cover(c, artImg, 0, 0, 300, 300)));
  $('j-file').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const u = URL.createObjectURL(f);
    try {
      const i = await loadImg(u),
        k = Math.min(1, 1300 / Math.max(i.width, i.height));
      artImg = cv(i.width, i.height, k, (c) => c.drawImage(i, 0, 0));
      $('j-pv').replaceChildren(
        cv(300, 300, 0.5, (c) => cover(c, artImg, 0, 0, 300, 300)),
        '다른 그림으로 바꾸기',
      );
      $('jm').textContent = '';
    } catch {
      $('jm').textContent = '이 그림은 열 수 없어요. JPG나 PNG로 골라 주세요.';
    }
    URL.revokeObjectURL(u);
  };
  $('jf').onsubmit = (e) => {
    e.preventDefault();
    const d = D(),
      no = !d.name
        ? ['활동명을 적어 주세요.', 'j-name']
        : !d.theme
          ? ['테마 이름을 적어 주세요.', 'j-theme']
          : !artImg
            ? ['그림을 골라 주세요.', 'j-file']
            : [0, 1, 2].some((i) => !$('j-c' + i).checked)
              ? ['확인 항목을 모두 살펴봐 주세요.', 'j-c0']
              : 0;
    if (no) {
      $('jm').textContent = no[0];
      $(no[1]).focus();
      return;
    }
    setMine(d, artImg);
    store.set('mk', { ...d, art: artImg.toDataURL('image/jpeg', 0.82), ok: false });
    log = log.filter((x) => x[1] !== 'me');
    store.set('log', log);
    delete done.me;
    store.set('done', done);
    delete ev[4];
    store.set('ev', ev);
    learn();
    go('studio');
  };
}
const STEPS = [
  ['찾기', '직접 그린 작품이 있고 팬과 소통하는 작가를 찾아요.'],
  ['제안', '전용 페이지, 수익 배분, 작업 지원을 안내해요.'],
  ['계약', '권리, 기간, 독점 여부, 배분, 종료 조건을 정해요.'],
  ['제작', '작가의 그림을 배경화면, 위젯, 아이콘 규격으로 바꿔요.'],
  ['검수', '작가가 미리보기를 보고 최종 승인해요.'],
  ['공개', '작가가 전용 링크를 올려요. 협업 사실도 함께 밝혀요.'],
  ['정산', '방문, 받기, 팔로우와 예상 수익을 확인해요.'],
  ['다음 작업', '반응을 보고 시즌 테마나 한정판을 정해요.'],
];
function studioHTML() {
  const me = T.me && mine_(),
    b = me ? 4 : 2,
    E = ev[b] || [0, 0, 0],
    x = (me ? [0, 0, 0] : EX[2]).map((v, i) => v + E[i]),
    at_ = me ? (me.ok ? 5 : 4) : 6,
    mx = Math.max(1, ...x),
    pc = (a, c) => (c ? Math.round((a / c) * 100) + '%' : '-');
  return (
    top_('', 1) +
    `<div class="maker" style="margin:0 0 16px">${av(b)}<span><strong style="font-size:20px">${esc(BY[b])} 스튜디오</strong><br><span class="sm mut">${me ? '내가 만든 작가 페이지' : '예시 작가의 화면'}</span></span><span></span></div>` +
    (me
      ? `<div class="pan"><h3>${me.ok ? '공개 중인 테마' : '미리보기를 확인해 주세요'}</h3><div style="display:grid;grid-template-columns:42% 1fr;gap:12px">${slot('me', 'full')}<div style="display:grid;gap:10px;align-content:start">${slot('me', 'photo')}${slot('me', 'icons')}</div></div><div style="height:14px"></div>${me.ok ? `<button class="btn" data-go="maker-4">내 작가 페이지 보기</button>` : `<button class="btn" id="okme">승인하고 공개하기</button><div style="height:8px"></div><button class="btn alt" data-go="join">그림 다시 고르기</button>`}</div>`
      : '') +
    `<div class="pan"><h3>링크로 들어온 팬</h3><div class="fun">${[
      ['방문', x[0]],
      ['받기', x[1]],
      ['팔로우', x[2]],
    ]
      .map(
        ([n, v]) =>
          `<div><span>${n}</span><i style="width:${(v / mx) * 100}%"></i><b>${v.toLocaleString('ko-KR')}</b></div>`,
      )
      .join(
        '',
      )}</div><p style="margin-top:12px"><strong>방문한 팬의 ${pc(x[1], x[0])}가 테마를 받고, 받은 팬의 ${pc(x[2], x[1])}가 팔로우했어요.</strong></p><p class="sm mut">${me ? '이 기기에서 한 행동만 세요.' : '예시 숫자에 이 기기에서 한 행동이 더해져요.'}</p></div>
 <div class="pan"><h3>작가 예상 수익</h3><div class="seg" style="grid-template-columns:repeat(3,1fr)">${[30, 50, 70].map((v) => `<button data-sh="${v}" aria-pressed="${v === share}">${v}%</button>`).join('')}</div><p style="font-size:30px;font-weight:850">${Math.round((x[1] * 19 * share) / 100).toLocaleString('ko-KR')}원</p><p class="sm mut">받기 ${x[1].toLocaleString('ko-KR')}번 × 광고 1회 19원(가정) × 배분 ${share}%. 광고만으로는 크지 않아 구독이나 한정판 수익을 함께 나누는 조건이 필요해요.</p></div>
 <div class="pan"><h3>협업 과정</h3><ol class="flow">${STEPS.map(([n, p], i) => `<li class="${i < at_ ? 'ok' : i === at_ ? 'now' : ''}"><span class="ck">${CK}</span><div><strong>${n}${i === at_ ? ' (지금)' : ''}</strong><p>${p}</p></div></li>`).join('')}</ol></div><button class="btn" data-copy="maker-${b}">작가 링크 복사</button><p class="msg" id="cm" role="status"></p><button class="btn alt" data-go="post-${b === 4 && !me.ok ? 2 : b}" style="background:var(--app)">팬이 보는 흐름 따라가기</button>`
  );
}
function myHTML() {
  const ks = owned(),
    B = [...bms].filter((k) => T[k] && (k !== 'me' || mine_()?.ok)),
    fs = [...fol].filter((b) => BY[b]);
  return (
    hdr('마이페이지') +
    (I.ks.length
      ? `<button class="ban" style="background:#f2807b;width:100%;margin-bottom:16px" data-go="recap"><span><h3>${I.type[0]}</h3><p>테마 ${I.ks.length}개, 위젯 ${I.widgets}개를 받았어요</p><em>2026 결산 보기</em></span><b id="yr" style="display:contents"></b></button>`
      : '') +
    tabs(['받은 테마', '북마크', '작가'], myTab, 'mt') +
    (myTab === '받은 테마'
      ? ks.length
        ? ownedRow(ks)
        : `<div class="empty" style="background:var(--soft)"><strong>아직 받은 테마가 없어요</strong><p class="mut">테마를 받으면 취향과 결산이 쌓여요.</p><button class="btn" data-go="gallery">갤러리 보기</button></div>`
      : myTab === '북마크'
        ? B.length
          ? feed(B, { form: ['home', 'zoom', 'set'] })
          : `<div class="empty" style="background:var(--soft)"><strong>저장한 테마가 없어요</strong><p class="mut">갤러리에서 책갈피를 눌러 모아 두세요.</p></div>`
        : fs.length
          ? `<div class="mks">${fs.map(mk).join('')}</div>`
          : `<div class="empty" style="background:var(--soft)"><strong>팔로우한 작가가 없어요</strong><p class="mut">작가를 팔로우하면 새 테마를 먼저 볼 수 있어요.</p></div>`) +
    `<button class="sw" role="switch" aria-checked="${useSample}" id="smp" style="background:var(--soft)"><span><strong>예시 1년 기록 사용</strong><br><span class="sm mut">끄면 이 기기에서 직접 받은 기록만으로 결산해요.</span></span><i></i></button>${hid.size ? `<button class="btn alt" id="unhide" style="margin-top:10px">숨긴 테마 ${hid.size}개 다시 보기</button>` : ''}<div class="duo2" style="margin-top:10px"><button class="btn alt" data-go="studio">작가 스튜디오</button><button class="btn alt" data-go="revenue">광고 수익 계산</button></div>`
  );
}

function draw() {
  const h = location.hash.slice(1) || 'home',
    m = $('main'),
    fresh = trail.drawn !== h;
  trail.drawn = h;
  $('modal').replaceChildren();
  m.inert = false;
  $('story').replaceChildren();
  $('cta').innerHTML = '';
  m.style.paddingBottom = '';
  const th = h.startsWith('theme-') && T[h.slice(6)],
    rc = h === 'recap' && I.ks.length,
    [pg, pn] = h.split('-'),
    b = +pn,
    ok = /^\d$/.test(pn || '') && BY[b] && (b < 4 || mine_()?.ok);
  m.classList.toggle('dots', /^(revenue|studio)$/.test(h));
  m.classList.toggle('plain', /^(gallery|my|join)$/.test(h) || /^(maker|post)$/.test(pg));
  m.classList.toggle('list', !!th);
  let bare = th || rc;
  if (th) {
    const k = h.slice(6),
      t = T[k],
      P = PARTS(t);
    if (cur !== k || fresh) {
      cur = k;
      sel = new Set(P.map((p) => p[0]));
    }
    m.innerHTML =
      top_('', 1) +
      `<div class="show"><div id="pv" style="display:contents"></div></div><h2 style="font-size:25px;margin-top:24px">${esc(t.n)}</h2><p class="mut">${esc(t.d)}</p>${t.mine ? '' : `<div class="maker"><button data-go="maker-${t.by}" aria-label="${esc(BY[t.by])} 작가 페이지" style="padding:0;background:none">${av(t.by)}</button><span><strong>${esc(BY[t.by])}</strong><br><span class="sm mut">${t.me ? '내 작품' : '예시 작가'}</span></span><button data-fol="${t.by}" aria-pressed="${fol.has(t.by)}">${fol.has(t.by) ? '팔로잉' : '팔로우'}</button></div>`}<div class="sec"><h3>테마 구성</h3><span class="sm mut" id="n"></span></div>` +
      P.map(
        (p) =>
          `<button class="row" role="checkbox" id="p-${p[0]}" data-part="${p[0]}" aria-checked="${sel.has(p[0])}"><span class="pic"></span><span><strong>${p[1]}</strong><br><span class="sm mut">${(got[k] || []).includes(p[0]) ? '받음' : p[2]}</span></span><span class="ck">${CK}</span></button>`,
      ).join('') +
      (t.mine
        ? ''
        : hd('비슷한 분위기', '') +
          feed(
            all()
              .filter((x) => x !== k && !hid.has(x))
              .map((x) => [T[x].tag.filter((g) => t.tag.includes(g)).length * 2 + (T[x].by === t.by), x])
              .sort((a, c) => c[0] - a[0])
              .slice(0, 8)
              .map((x) => x[1]),
            { form: ['zoom', 'home', 'set', 'photo', 'home', 'zoom'] },
          ));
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
  } else if (h === 'gallery') {
    m.innerHTML =
      hdr('갤러리', 0) +
      `<label class="fld" style="margin-bottom:4px"><input id="q" type="search" placeholder="테마, 분위기, 작가 찾기" aria-label="테마 찾기" value="${esc(qy)}" style="margin-top:0;border-radius:26px;background:var(--soft)"></label>` +
      tabs(Object.keys(GAL), filter, 'f') +
      `<div class="chips" style="padding-inline:0;margin-bottom:8px">${['전체', ...Object.keys(TYPE)].map((g) => `<button data-gt="${g}" aria-pressed="${g === gt}">${g}</button>`).join('')}</div><div id="res"></div>`;
    results();
    $('q').oninput = (e) => {
      qy = e.target.value.trim();
      results();
    };
  } else if (h === 'my') m.innerHTML = myHTML();
  else if (h === 'revenue') {
    m.innerHTML = calcHTML;
    calc();
  } else if (h === 'join') {
    bare = 1;
    m.innerHTML = joinHTML();
    joinWire();
  } else if (h === 'studio') {
    m.innerHTML = studioHTML();
    const o = $('okme');
    if (o)
      o.onclick = () => {
        store.set('mk', { ...mine_(), ok: true });
        draw();
        m.scrollTop = 0;
      };
  } else if (pg === 'maker' && ok) {
    bare = 1;
    if (fresh) hit(b, 0);
    m.innerHTML = makerHTML(b);
    const ks = makerThemes(b);
    const k = ks.find((x) => !got[x]) || ks[0],
      own = PARTS(T[k]).every((p) => (got[k] || []).includes(p[0]));
    mount(
      '#mp',
      cv(W, H, 0.4, (c) => home(c, T[k])),
    );
    m.style.paddingBottom = '150px';
    $('cta').innerHTML =
      `<div class="cta"><p>${own ? '이미 받은 테마예요' : `<strong>${esc(T[k].n)}</strong> 구성품 5개`}</p><button class="btn" data-quick="${k}">${own ? '광고 없이 다시 쓰기' : '광고 1번 보고 전부 받기'}</button></div>`;
  } else if (pg === 'post' && ok) {
    bare = 1;
    m.innerHTML = postHTML(b);
  } else m.innerHTML = homeHTML();
  if ($('yr')) mount('#yr', cv(1080, 1130, 0.4, year));
  if (!rc) fill();
  const on = /^(my|revenue|studio)$/.test(h) ? 'my' : h === 'gallery' ? h : 'home';
  $('nav').style.display = bare ? 'none' : '';
  $('nav').innerHTML = [
    ['home', '홈', 'M4 11l8-7 8 7v9H4z'],
    ['gallery', '갤러리', 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],
    ['my', '마이페이지', 'M12 4a4 4 0 1 0 .01 0zM4 21c0-4 4-6 8-6s8 2 8 6z'],
  ]
    .map(
      ([k, n, p]) =>
        `<button data-go="${k}" ${k === on ? 'aria-current="page"' : ''}>${SVG(p, 22)}${n}</button>`,
    )
    .join('');
}
/* 구성 화면을 거치지 않고 바로 한 번에 받기 */
function quick(k) {
  cur = k;
  sel = new Set(PARTS(T[k]).map((p) => p[0]));
  [...sel].every((p) => (got[k] || []).includes(p)) ? sheet(k) : ad(k);
}
const again = () => {
  const y = $('main').scrollTop;
  draw();
  $('main').scrollTop = y;
};
function tap(b, d) {
  if (d.gal) {
    filter = d.gal;
    gt = '전체';
    qy = '';
    go('gallery');
  } else if ('find' in d) {
    go('gallery');
    setTimeout(() => $('q')?.focus(), 80);
  } else if (d.ht) {
    homeTab = d.ht;
    again();
  } else if (d.mt) {
    myTab = d.mt;
    again();
  } else if (d.gt) {
    gt = d.gt;
    again();
  } else if (d.bm) {
    bms.has(d.bm) ? bms.delete(d.bm) : bms.add(d.bm);
    store.set('bm', [...bms]);
    document
      .querySelectorAll(`[data-bm="${d.bm}"]`)
      .forEach((e) => e.setAttribute('aria-pressed', bms.has(d.bm)));
  } else if (d.quick) quick(d.quick);
  else if (d.copy)
    copy(site() + '#' + d.copy, (s) => {
      if ($('cm')) $('cm').textContent = s;
    });
  else if (d.via) {
    viaLink = true;
    go('maker-' + d.via);
  } else if (d.sh) {
    share = +d.sh;
    again();
  } else return false;
  return true;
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
  fol.has(b) ? fol.delete(b) : (fol.add(b), hit(b, 2));
  store.set('fol', [...fol]);
};
function more(k) {
  const t = T[k];
  open_(
    `<div class="veil"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(t.n)} 더보기"><h2>${esc(t.n)}</h2><p class="mut" style="margin-bottom:14px">${esc(BY[t.by])}, ${t.tag.join(', ')}</p><button class="btn alt" id="mm">'${t.tag[0]}' 분위기 더 보기</button><button class="btn alt" id="mf" style="margin-top:8px">${esc(BY[t.by])} ${fol.has(t.by) ? '팔로우 취소' : '팔로우'}</button><button class="btn alt" id="mh" style="margin-top:8px">이 테마 숨기기</button><button class="btn" id="mx" style="margin-top:16px">닫기</button></div></div>`,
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
  const nt =
      [...new Set(all().flatMap((k) => T[k].tag))].find(
        (g) => !I.fq[g] && recs().some((k) => T[k].tag.includes(g)),
      ) || [...new Set(recs().flatMap((k) => T[k].tag))].sort((a, b) => (I.fq[a] || 0) - (I.fq[b] || 0))[0],
    nw = recs()
      .slice()
      .reverse()
      .find((k) => T[k].tag.includes(nt));
  const r = recs()[0],
    mt = T[r],
    tagged = I.ks.filter((k) => T[k].tag.includes(I.top)),
    busy = I.months.filter((m) => m.length).length;
  $('story').innerHTML =
    `<div class="prog">${'<i></i>'.repeat(5)}</div><button class="round sx" data-go="home" aria-label="결산 닫기">${SVG('M6 6l12 12M18 6L6 18')}</button><div class="story" id="st" tabindex="0" aria-label="2026 폰꾸 결산, 5장" style="color:#22252b">
 <section class="pg" style="background:#f2807b"><b id="s0" style="display:contents"></b><h2>나의 폰꾸 결산</h2><p>올해 포토위젯에서 받은 테마와 위젯을 모았어요.</p>${useSample ? '<p style="font-size:14px">예시 사용자의 기록에, 이 기기에서 받은 테마가 더해져요.</p>' : ''}</section>
 <section class="pg" style="background:#ffdc4a"><p>올해 내 폰에 담은 테마</p><h2 class="big">${I.ks.length}개</h2><div class="bars">${I.parts.map(([p, n]) => `<div><span>${PN[p]}</span><i style="width:${(n / I.parts[0][1]) * 100}%"></i><b>${n}</b></div>`).join('')}</div><p><strong>가장 많이 받은 건 ${PN[I.parts[0][0]]}. 위젯은 모두 ${I.widgets}개예요.</strong></p><p>가장 자주 만난 작가는 <strong>${esc(BY[I.fav])}</strong>예요.</p></section>
 <section class="pg" style="background:#d6f0cf"><h2>12개월 중 ${busy}번,<br>새로 갈아입었어요</h2><div class="yr">${I.months.map((m, i) => `<div><b data-m="${m.at(-1) || ''}"></b><span>${i + 1}월</span></div>`).join('')}</div></section>
 <section class="pg" style="background:#ffc9d3"><p>그래서 나는</p><h2 style="font-size:clamp(40px,12cqw,54px)">${I.type[0]}</h2><p>${I.type[1]}</p><b id="s2" style="display:contents"></b><p><strong>받은 테마 ${I.ks.length}개 중 ${tagged.length}개가 '${I.top}' 분위기였어요.</strong></p></section>
 <section class="pg" style="background:linear-gradient(140deg,#ffd9df,#ffefab 55%,#c9f3ca)">${r ? `<p>${why(r)}</p><h2 style="font-size:34px">다음 테마는<br>${esc(mt.n)} 어때요?</h2><div style="display:grid;place-items:center"><div id="s5" class="phone" style="width:41%"></div></div><button class="btn" data-go="theme-${r}">광고 1번으로 전부 받기</button>` : '<h2>모든 테마를 모았어요</h2>'}${nw ? `<button class="btn alt" data-go="theme-${nw}">올해 안 입어 본 '${nt}' 분위기 보기</button>` : ''}<button class="btn alt" data-go="theme-mine">내 기록으로 만든 '나의 2026' 테마</button><div class="duo2"><button class="btn alt" id="sv">결산 카드 저장</button><button class="btn alt" id="ask">친구에게 묻기</button></div><p class="msg" id="sm2" role="status"></p></section></div>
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
      store.mem
        ? slide(s, Math.max(0, Math.min(4, n + d)) * s.clientWidth)
        : s.scrollTo({
            left: Math.max(0, Math.min(4, n + d)) * s.clientWidth,
            behavior: store.mem || matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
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
  $('ask').onclick = () =>
    copy(`나는 ${I.type[0]}! 너의 폰꾸 유형은? ${site()}`, (x) => {
      $('sm2').textContent = x === '링크를 복사했어요.' ? '물어볼 말과 링크를 복사했어요.' : x;
    });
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
    left = [...sel].filter((k) => !(got[cur] || []).includes(k)),
    need = left.length,
    ads = need + left.includes('icons');
  /* 아이콘은 받을 때 1번, 설치할 때 1번 */ mount(
    '#pv',
    cv(W, H, 0.4, (c) => home(c, t, { sel })),
  );
  document
    .querySelectorAll('[data-part]')
    .forEach((e) => e.setAttribute('aria-checked', sel.has(e.dataset.part)));
  $('n').textContent = `${n}개 선택`;
  $('cta').innerHTML =
    `<div class="cta"><p>${!n ? '받을 구성을 골라 주세요' : !need ? '이미 받은 구성이에요' : ads > 1 ? `<s>하나씩 받으면 광고 ${ads}번</s> &nbsp;<strong>한 번에 받으면 1번</strong>` : '광고 1번으로 받아요'}</p><button class="btn" id="get" ${n ? '' : 'disabled'}>${n && !need ? '광고 없이 다시 쓰기' : `광고 1번 보고 ${need === 5 ? '전부' : need + '개'} 받기`}</button></div>`;
  $('get').onclick = () => (need ? ad(cur) : sheet(cur));
}

/* 모달 */
let timer, last;
const close = () => {
  clearInterval(timer);
  $('modal').replaceChildren();
  $('main').inert = false;
  $('cta').inert = false;
  if (location.hash !== '#recap') {
    const y = $('main').scrollTop;
    draw();
    $('main').scrollTop = y;
  }
  $('main').focus({ preventScroll: true });
};
const open_ = (h) => {
  last = document.activeElement;
  $('main').inert = true;
  $('cta').inert = true;
  $('modal').innerHTML = h;
  $('modal').querySelector('button')?.focus();
};
function ad(k) {
  preGuide();
  const adMs = store.mem ? 2200 * SLOW : 5000;
  open_(
    `<div class="veil ad" role="dialog" aria-modal="true" aria-label="광고"><div><p class="sm">${store.mem ? '광고 자리 (시연이라 짧게 줄였어요)' : '광고 자리 (시연용 5초)'}</p><h2 style="font-size:28px">이 광고 한 번으로<br>고른 구성을 모두 받아요</h2><div class="bar"><i id="bar"></i></div><p id="left" role="timer">5초 남음</p><button id="quit">그만 보기</button></div></div>`,
  );
  const s = performance.now();
  $('quit').onclick = close;
  timer = setInterval(() => {
    const q = (performance.now() - s) / adMs;
    $('bar').style.width = Math.min(100, q * 100) + '%';
    $('left').textContent = Math.max(0, Math.ceil((1 - q) * (store.mem ? 2 : 5))) + '초 남음';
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
      `<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict><key>PayloadContent</key><array>${it}</array>${x('PayloadDisplayName', esc(t.n) + ' 아이콘팩')}${x('PayloadDescription', '홈 화면에 아이콘 바로가기만 추가합니다. 프로필을 지우면 함께 사라집니다.')}${x('PayloadType', 'Configuration')}${x('PayloadIdentifier', id)}${x('PayloadUUID', uid())}<key>PayloadVersion</key><integer>1</integer></dict></plist>`,
    ],
    { type: 'application/x-apple-aspen-config' },
  );
}
async function save(name, blob) {
  if (store.mem) return;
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
/* 설치 영상 작은 창: 화면이 다시 그려져도 끊기지 않게 영상 하나를 따로 둔다. */
let GUIDE = 'install-guide.mp4',
  asked = false,
  pv;
/* 광고가 나오는 동안 영상을 미리 받아 둔다. 실패하면 원래 주소로 재생한다. */
const preGuide = () => {
  if (asked || GUIDE.startsWith('blob:')) return;
  asked = true;
  fetch(GUIDE)
    .then((r) => (r.ok ? r.blob() : Promise.reject()))
    .then((b) => {
      GUIDE = URL.createObjectURL(new Blob([b], { type: 'video/mp4' }));
    })
    .catch(() => {
      asked = false;
    });
};
const pipOn = () =>
  !!pv && (document.pictureInPictureElement === pv || pv.webkitPresentationMode === 'picture-in-picture');
async function pip() {
  if (store.mem) {
    pipShow(0);
    return;
  }
  if (!pv) {
    pv = document.createElement('video');
    Object.assign(pv, { src: GUIDE, muted: true, loop: true, playsInline: true });
    pv.setAttribute('playsinline', '');
    pv.setAttribute('aria-hidden', 'true');
    pv.tabIndex = -1;
    pv.className = 'pv';
    document.body.append(pv);
  }
  if (pipOn()) return;
  const pl = pv.play();
  if (pv.readyState < 1)
    await new Promise((y, n) => {
      pv.onloadedmetadata = y;
      pv.onerror = n;
    });
  await pl;
  if (pv.requestPictureInPicture) await pv.requestPictureInPicture();
  else pv.webkitSetPresentationMode('picture-in-picture');
}
function pipOff() {
  if (!pv) return;
  try {
    if (document.pictureInPictureElement === pv) document.exitPictureInPicture();
    else if (pipOn()) pv.webkitSetPresentationMode('inline');
  } catch {}
  pv.pause();
}
/* 적용: 지금 할 일을 한 단계씩만 보여준다. 아이콘은 파일을 연 것과 설치를 마친 것을 구분한다. */
let pend = store.get('pend', {});
const HOW = [
  '팝업에서 [허용]을 눌러요.',
  '[설정으로 바로가기]를 눌러요. 버튼이 없으면 설정 앱을 열어요.',
  '설정 맨 위 [프로필이 다운로드됨]을 눌러요.',
  '오른쪽 위 [설치]를 눌러요.',
  '확인 화면이 나오면 [설치]를 한 번 더 눌러요.',
  '[완료]를 누르면 홈 화면에 아이콘이 생겨요.',
];
function sheet(k, pick) {
  const t = T[k],
    st = stepsOf(k),
    d = new Set(done[k] || []);
  if (!$('modal').firstChild) last = document.activeElement;
  const TX = {
    img: ['이미지 저장', '사진에 모두 저장', `${esc(t.n)}의 배경화면과 위젯 이미지를 한꺼번에 저장해요.`],
    icons: [
      '아이콘 설치',
      '설치 파일 열기',
      `아이콘 ${APPS.length}개를 한 번에 추가해요. 처음이라면 20초 영상을 먼저 봐 주세요.`,
    ],
    wall: [
      '배경화면 지정',
      '지정했어요',
      '사진 앱에서 배경화면을 열고 공유 버튼, [배경화면으로 사용]을 눌러요.',
    ],
    widget: [
      '위젯 올리기',
      '올렸어요',
      '포토위젯 앱의 사진 위젯에서 저장한 이미지를 고르고 홈 화면에 추가해요.',
    ],
  };
  const nx = st.find((s) => !d.has(s)),
    at = pick || nx;
  const wait = at === 'icons' && pend[k] && !d.has('icons'),
    fin = !at;
  const first = !Object.values(done).some((a) => a.includes('icons')),
    pipOK =
      store.mem ||
      (!inFrame &&
        (document.pictureInPictureEnabled || HTMLVideoElement.prototype.webkitSetPresentationMode));
  const vd = `<video class="gv" src="${GUIDE}" poster="install-guide.jpg" muted loop playsinline controls preload="metadata" aria-label="아이콘 설치 방법 영상, 20초. 같은 내용이 아래 글 순서에도 있어요."></video><div class="ch" role="group" aria-label="막힌 단계부터 영상 보기">${HOW.map((h, i) => `<button data-at="${i}" aria-label="${i + 1}단계부터 보기: ${h}">${i + 1}</button>`).join('')}</div>${pipOK ? '<button class="btn alt" data-pip>영상을 작은 창으로 띄우기</button><p class="sm mut">설정으로 이동하면 이 안내가 가려져요. 작은 창을 먼저 띄우면 설정에서도 보면서 따라 할 수 있어요.</p>' : ''}`;
  const txt = `<details><summary>글로 보기</summary><ol>${HOW.map((h) => `<li>${h}</li>`).join('')}</ol></details>`;
  const guide = pipOn()
    ? `<p class="sm mut">작은 창의 영상을 보면서 진행하면 돼요. 창을 닫았다면 아래에서 다시 볼 수 있어요.</p><details><summary>막힌 단계부터 영상 보기</summary>${vd}</details>`
    : first || wait
      ? vd + txt
      : `<details><summary>설치 방법 다시 보기 (20초 영상)</summary>${vd}</details>`;
  const help = `<details><summary>안 되거나 되돌리고 싶을 때</summary><p>설치 버튼이 막히면 '도난당한 기기 보호'가 켜져 있을 수 있어요. 집처럼 자주 가는 곳에서 다시 해 보세요.</p><p>원래 앱은 지우지 말고 [홈 화면에서 제거]만 하세요.</p><p>되돌리기: 설정, 일반, VPN 및 기기 관리에서 프로필을 지우면 아이콘도 함께 사라져요.</p></details>`;
  const rc = recs()[0];
  const body = fin
    ? `<p>홈 화면을 확인해 보세요. 이 테마는 언제든 광고 없이 다시 받을 수 있어요.</p><label class="sea"><input type="checkbox" id="sea" ${store.get('sea', false) ? 'checked' : ''}><span><strong>계절이 바뀌면 새 테마 알림 받기</strong><small>시연용이라 실제 알림은 가지 않아요.</small></span></label>${rc ? `<button class="btn" data-next="${rc}">다음 테마 보기: ${esc(T[rc].n)}</button>` : ''}`
    : wait
      ? `<p>설정에서 [설치]까지 마쳐 주세요. 막히면 돌아와서 영상 아래 번호를 눌러 보세요.</p>${guide}<button class="btn" data-s="icok">홈 화면에 아이콘이 생겼어요</button><button class="btn alt" data-s="icons">다시 열기 (광고 없음)</button>${help}`
      : `<p>${TX[at][2]}</p>${at === 'icons' ? guide + '<p class="sm mut">아이폰 Safari에서 열어 주세요. 화면 문구는 iOS 버전에 따라 조금 다를 수 있어요.</p>' : ''}<button class="btn" data-s="${at}">${TX[at][1]}</button>${at === 'icons' ? help : ''}`;
  open_(
    `<div class="veil"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(t.n)} 적용하기"><p class="mut sm">${esc(t.n)}</p><h2>${fin ? '적용을 마쳤어요' : `${st.indexOf(at) + 1}. ${TX[at][0]}`}</h2><div class="wz" style="grid-template-columns:repeat(${st.length},1fr)">${st.map((s) => `<button data-p="${s}" class="${d.has(s) ? 'ok' : ''}" ${s === at ? 'aria-current="step"' : ''} aria-label="${TX[s][0]}${d.has(s) ? ', 완료' : ''}"><i></i><span>${d.has(s) ? '✓ ' : ''}${TX[s][0]}</span></button>`).join('')}</div><div class="now">${body}</div><p class="msg" id="sm" role="status"></p><button class="go2" id="all">파일로 한꺼번에 받기 (.zip)</button><button class="btn alt" id="x">닫기</button></div></div>`,
  );
  $('modal').querySelector('.now .btn')?.focus({ preventScroll: true });
  const say = (s) => {
      if ($('sm')) $('sm').textContent = s;
    },
    mark = (s, v = true) => {
      v ? d.add(s) : d.delete(s);
      done[k] = [...d].filter((q) => st.includes(q));
      store.set('done', done);
    },
    setP = (v) => {
      v ? (pend[k] = v) : delete pend[k];
      store.set('pend', pend);
    };
  clearInterval(timer);
  let ready;
  const imgs = () => (ready ??= images(k));
  if (at === 'img') imgs();
  $('x').onclick = close;
  $('all').onclick = async (e) => {
    e.target.disabled = true;
    say('파일을 묶는 중이에요.');
    try {
      await save(`${t.n.replace(/[^\p{L}\p{N}]+/gu, '_')}_테마.zip`, await zip(k));
      say('파일을 보냈어요. 저장 위치를 확인해 주세요.');
    } catch (x) {
      say(
        x?.message && /[가-힣]/.test(x.message) ? x.message : '저장이 취소됐거나 막혔어요. 다시 눌러 주세요.',
      );
    }
    if ($('all')) $('all').disabled = false;
  };
  document.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => sheet(k, b.dataset.p)));
  if ($('sea')) $('sea').onchange = (e) => store.set('sea', e.target.checked);
  const gv = $('modal').querySelector('.now>.gv');
  if (gv && !pipOn() && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    gv.playbackRate = Math.max(0.0625, 1 / SLOW);
    gv.play().catch(() => {});
  }
  document.querySelectorAll('[data-at]').forEach(
    (b) =>
      (b.onclick = () => {
        const v = b.closest('.ch').previousElementSibling;
        v.currentTime = (b.dataset.at * 10) / 3 + 0.05;
        v.play().catch(() => {});
        b.parentNode.querySelectorAll('button').forEach((q) => q.setAttribute('aria-pressed', q === b));
      }),
  );
  document.querySelectorAll('[data-pip]').forEach(
    (b) =>
      (b.onclick = async () => {
        try {
          await pip();
          say('작은 창이 떴어요. 이제 설치 파일을 열어 주세요.');
        } catch {
          say('이 브라우저에서는 작은 창을 띄울 수 없어요. 영상을 먼저 보고 진행해 주세요.');
        }
      }),
  );
  document.querySelectorAll('[data-next]').forEach(
    (b) =>
      (b.onclick = () => {
        close();
        go('theme-' + b.dataset.next);
      }),
  );
  document.querySelectorAll('[data-s]').forEach(
    (b) =>
      (b.onclick = async () => {
        const s = b.dataset.s;
        if (s === 'wall' || s === 'widget') {
          mark(s);
          sheet(k);
          return;
        }
        if (s === 'icok') {
          pipOff();
          mark('icons');
          setP(0);
          sheet(k);
          return;
        }
        try {
          if (s === 'img') {
            const f = await imgs();
            if (store.mem);
            else if (!inFrame && navigator.canShare?.({ files: f })) await navigator.share({ files: f });
            else if (inFrame) {
              const z = new JSZip();
              for (const q of f) z.file(q.name, await q.arrayBuffer());
              await save('배경화면과_위젯.zip', await z.generateAsync({ type: 'blob' }));
            } else for (const q of f) await save(q.name, q);
            mark(s);
            sheet(k);
            say('저장했어요.');
          } else {
            await save('아이콘설치.mobileconfig', profile(k));
            mark('icons', false);
            setP(Date.now());
            sheet(k, 'icons');
          }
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
  else if ('back' in d) {
    trail.pop();
    goingBack = true;
    go(trail.at(-1) || 'home');
  } else if (tap(b, d));
  else if (d.f) {
    filter = d.f;
    draw();
    document.querySelector(`[data-f="${d.f}"]`).focus();
  } else if (d.more) more(d.more);
  else if (d.fol) {
    follow(+d.fol);
    again();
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
$('main').addEventListener('scroll', () => $('stb').classList.toggle('sc', $('main').scrollTop > 6), {
  passive: true,
});
addEventListener('hashchange', () => {
  const h = location.hash.slice(1) || 'home';
  if (!goingBack) trail.push(h);
  goingBack = false;
  if (!/^(maker|theme|post)-/.test(h)) viaLink = false;
  clearInterval(timer);
  $('cta').inert = false;
  draw();
  $('main').scrollTop = 0;
});

/* 시연: 왼쪽 글과 오른쪽 화면을 같은 순서로 움직인다. 기록은 메모리에만 두고, 끝내면 원래 기록으로 돌아온다. */
const SLOW = +(new URLSearchParams(location.search).get('slow') || 1),
  WIDE = matchMedia('(min-width:900px) and (min-height:480px)'),
  CALM = matchMedia('(prefers-reduced-motion:reduce)');
if (new URLSearchParams(location.search).has('rec')) document.body.classList.add('rec');
/* 폰 몸체(393×852와 테두리)가 창보다 크면 줄인다 */
let Z = 1;
const fit = () => {
  const f = innerWidth >= 600 && innerHeight >= 480;
  Z = f ? Math.min(1, (innerHeight - 28) / 874) : 1;
  $('app').style.setProperty('--z', Z);
};
fit();
addEventListener('resize', fit);
const TOUR = () => WIDE.matches && !location.hash;
const K = 'ribbon',
  ALLP = () => PARTS(T[K]).map((p) => p[0]);
let run = 0,
  held = false,
  now_ = 0,
  touring = false;
function loadState() {
  for (const k in done) delete done[k];
  Object.assign(done, store.get('done', {}));
  fol = new Set(store.get('fol', []));
  hid = new Set(store.get('hid', []));
  log = store.get('log', []);
  useSample = store.get('sample', true);
  pref = new Set(store.get('pref', []));
  ev = store.get('ev', {});
  bms = new Set(store.get('bm', []));
  pend = store.get('pend', {});
  homeTab = '추천';
  learn();
}
const nap = (ms, id) =>
  new Promise((y, n) => {
    let left = ms * SLOW,
      t = performance.now();
    const f = () => {
      if (id !== run) return n(new Error('stop'));
      const q = performance.now();
      if (!held) left -= q - t;
      t = q;
      left <= 0 ? y() : setTimeout(f, Math.min(40, Math.max(4, left)));
    };
    f();
  });
const cells = (n, m, now) =>
  `<div class="cnt ${now ? 'now' : ''}"><span>${now ? '한 번에' : '하나씩'}</span><div>${Array.from({ length: 6 }, (_, i) => (i < m ? `<i class="${i < n ? 'on' : ''}"></i>` : '')).join('')}</div><span>${n}번</span></div>`;
const beat = (i) =>
  document
    .querySelectorAll('#say .beats li')
    .forEach((e, j) => (e.className = j < i ? 'ok' : j === i ? 'on' : ''));
const layer = (h) => {
  $('layer').innerHTML = h;
  $('layer').className = h ? 'on' : '';
};
function pipShow(i) {
  const m = $('mini');
  if (i < 0) {
    m.className = '';
    m.replaceChildren();
    return;
  }
  let v = m.firstChild;
  if (!v) {
    v = document.createElement('video');
    Object.assign(v, { src: GUIDE, muted: true, playsInline: true });
    v.playbackRate = Math.max(0.0625, 1 / SLOW);
    m.append(v);
  }
  m.className = $('layer').className ? 'on' : 'on up';
  const t = (i * 10) / 3 + 0.35;
  const f = () => {
    v.currentTime = t;
    v.play().catch(() => {});
  };
  v.readyState ? f() : (v.onloadedmetadata = f);
}
const hand = () => $('hand');
/* 손가락이 버튼으로 가서 누른다 */
async function press(sel, id, { act = true, rest = 350, at = 0.74 } = {}) {
  const e =
    typeof sel === 'string'
      ? [...$('app').querySelectorAll(sel)].find((x) => x.getClientRects().length)
      : sel;
  if (!e) return;
  const box = e.closest('main,.sheet');
  if (box) {
    const r = e.getBoundingClientRect(),
      q = box.getBoundingClientRect(),
      low = (box.id === 'main' ? ($('cta').firstChild ? 150 : 110) : 30) * Z;
    let dy = 0;
    if (r.bottom > q.bottom - low) dy = r.bottom - q.bottom + low;
    else if (r.top < q.top + 110 * Z) dy = r.top - q.top - 110 * Z;
    if (Math.abs(dy) > 2) {
      await glide(box, dy / Z, id);
    }
  }
  const a = $('app'),
    o = a.getBoundingClientRect(),
    r = e.getBoundingClientRect(),
    h = hand();
  h.style.transform = `translate(${(r.left - o.left + r.width * at) / Z}px,${(r.top - o.top + r.height * 0.62) / Z}px)`;
  h.classList.add('on');
  await nap(560, id);
  h.classList.add('dn');
  e.classList.add('hit');
  await nap(170, id);
  h.classList.remove('dn');
  e.classList.remove('hit');
  if (act) e.click();
  await nap(rest, id);
  return e;
}
function slide(s, to) {
  const a = s.scrollLeft,
    t0 = performance.now();
  s.style.scrollSnapType = 'none';
  const f = () => {
    const t = Math.min(1, (performance.now() - t0) / (420 * SLOW));
    s.scrollLeft = a + (to - a) * (t * t * (3 - 2 * t));
    t < 1 ? requestAnimationFrame(f) : (s.style.scrollSnapType = '');
  };
  f();
}
async function glide(b, dy, id) {
  const y = b.scrollTop,
    n = 14;
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    b.scrollTop = y + dy * (t * t * (3 - 2 * t));
    await nap(26, id);
  }
  await nap(80, id);
}
function base(h, { log: l = [], ...m } = {}) {
  clearInterval(timer);
  store.mem = { sample: true, log: l, ...m };
  loadState();
  layer('');
  pipShow(-1);
  hand().className = '';
  trail.drawn = null;
  viaLink = false;
  if (location.hash.slice(1) !== h && !(h === 'home' && !location.hash))
    history.replaceState(null, '', h === 'home' ? location.pathname + location.search : '#' + h);
  draw();
  $('main').scrollTop = 0;
}
const have = () => [[new Date().getMonth() + 1, K, ALLP()]];
const pic = (p) => {
  const c = document.querySelector(`#p-${p} .pic canvas`);
  return c ? `<img alt="" src="${c.toDataURL()}">` : '';
};
const setUI = (i, t) => {
  const row = (w) => `<div class="sr"><i></i><u style="width:${w}%"></u></div>`,
    tag = '<p class="demo">설명을 위한 예시 화면</p>';
  return [
    `<div class="os dim">${tag}<div class="pop"><b>프로필을 다운로드할까요?</b><div class="two"><span>무시</span><button data-h>허용</button></div></div></div>`,
    `<div class="os dim">${tag}<div class="pop"><b>아이콘팩을 받았어요</b><button data-h>설정으로 바로가기</button></div></div>`,
    `<div class="os">${tag}<h3>설정</h3><button class="hotrow" data-h>프로필이 다운로드됨</button>${row(46) + row(60) + row(38) + row(54)}</div>`,
    `<div class="os">${tag}<h3>프로필<button class="tr" data-h>설치</button></h3><div class="card2"><i></i><b>${esc(T[K].n)} 아이콘팩</b></div>${row(70) + row(48)}</div>`,
    `<div class="os">${tag}<h3>프로필</h3><div class="card2"><i></i><b>${esc(T[K].n)} 아이콘팩</b></div><div class="act"><p>한 번 더 확인하는 화면</p><button data-h>설치</button></div></div>`,
    `<div class="os">${tag}<h3>설치 완료<button class="tr" data-h>완료</button></h3><div class="card2"><i></i><b>${esc(T[K].n)} 아이콘팩</b></div>${row(64)}</div>`,
  ][i];
};
const GR = ['겪은 불편', '찾은 근거', '제안한 기능', '수익으로 잇기'];
const SC = [
  {
    g: 0,
    h: '테마 하나에<br>광고 여섯 번',
    p: '배경화면, 위젯 3개, 아이콘까지 따로 받아야 했어요. 아이콘은 설치할 때 광고가 한 번 더 나왔어요.',
    x: () => cells(0, 6),
    async go(id) {
      base('theme-' + K);
      const P = PARTS(T[K]),
        R = [P[0], P[2], P[3], P[4], P[1]];
      layer(
        `<div class="old"><p class="demo">지금 방식을 설명하려고 재현한 화면</p><h3>테마 구성 보기</h3>${R.map((p) => `<div class="or"><span class="pc">${pic(p[0])}</span><b>${p[1]}</b><button data-h>받기</button></div>`).join('')}<div class="mad"></div></div>`,
      );
      await nap(1100, id);
      const bt = [...$('layer').querySelectorAll('.or button')];
      for (let i = 0; i < 6; i++) {
        const b = bt[Math.min(i, 4)];
        await press(b, id, { act: false, rest: 0 });
        const m = $('layer').querySelector('.mad');
        m.innerHTML = `<p>광고</p><b>${i + 1}번째</b>`;
        m.className = 'mad on';
        hand().classList.remove('on');
        $('say').querySelector('.xx').innerHTML = cells(i + 1, 6);
        await nap(i < 2 ? 560 : 430, id);
        m.className = 'mad';
        b.textContent = i === 4 ? '설치' : i === 5 ? '설치됨' : '받음';
        b.classList.toggle('okb', i !== 4);
      }
      await nap(900, id);
    },
  },
  {
    g: 1,
    h: '저만 겪은<br>불편이 아니었어요',
    p: '한국 앱스토어 리뷰 400개를 AI로 분류해 보니 76개가 광고를 불편해했어요. 광고 한 번에 테마를 모두 저장하게 해 달라는 리뷰도 있었어요.',
    async go(id) {
      base('home');
      layer(
        `<div class="ev"><p class="demo">한국 앱스토어 리뷰 400개</p><p class="num"><b id="nn">0</b><span>개가 광고 불만</span></p><div class="grid">${'<i></i>'.repeat(400)}</div><div class="rq"><small>★★★★★ 2026년 1월</small><strong>광고 한 번 보면 테마가 전부 저장되게 해 주세요</strong></div><p class="src">2026.1.15~12.21 공개 리뷰를 AI로 분류했고, 리뷰 문장은 줄여 적었어요. 3점 이하 106개에서는 유료화 불만이 41개, 광고 불만이 27개였어요.</p></div>`,
      );
      await nap(500, id);
      const d = $('layer').querySelectorAll('.grid i');
      for (let i = 0; i < 76; i += 4) {
        for (let j = i; j < i + 4; j++) d[j].className = 'on';
        $('nn').textContent = i + 4;
        await nap(45, id);
      }
      await nap(500, id);
      $('layer').querySelector('.rq').classList.add('on');
      await nap(2700, id);
    },
  },
  {
    g: 1,
    h: '받은 뒤에도<br>설치에서 막혔어요',
    p: '아이콘 프로필을 설치하다 막혔다는 리뷰가 3개 있었어요. 저도 설정 앱에서 같은 어려움을 겪었어요.',
    async go(id) {
      base('home');
      layer(
        `<div class="ev"><p class="demo">한국 앱스토어 리뷰 400개</p><p class="num"><b>3</b><span>개가 설치에서 막힘</span></p>${[
          ['★★★ 2026년 11월', '열 번을 시도해도 설치가 안 돼서 광고만 열 번 봤어요'],
          ['★★★★★ 2026년 11월', '‘프로필이 다운로드됨’이 보이지 않아요'],
          ['★★★★★ 2026년 4월', '설정에서 한참 찾다가 나중에야 방법을 알았어요'],
        ]
          .map((a) => `<div class="rq"><small>${a[0]}</small><strong>${a[1]}</strong></div>`)
          .join('')}<p class="src">리뷰 문장은 줄여 적었어요.</p></div>`,
      );
      await nap(500, id);
      for (const e of $('layer').querySelectorAll('.rq')) {
        e.classList.add('on');
        await nap(620, id);
      }
      await nap(1900, id);
    },
  },
  {
    g: 1,
    h: '친구 따라 오고,<br>시즌마다 바꿔요',
    p: '친구와 권하고 권유받은 리뷰가 6개, 시즌에 맞춰 꾸민다는 리뷰가 1개 있었어요. 컴투스 직원 인터뷰에서도 2명이 계절마다 바꿨어요.',
    async go(id) {
      base('home');
      const S = [
        ['봄', 'tulip'],
        ['여름', 'sea'],
        ['가을', 'haze'],
        ['겨울', 'heart'],
      ];
      layer(
        `<div class="ev"><p class="demo">다시 올 이유를 찾은 단서</p><h3>친구 소개 리뷰 6개</h3><div class="ppl">${'<i><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.500"/><path d="M3.500 21a8.500 8.500 0 0 1 17 0Z"/></svg></i>'.repeat(6)}</div><h3>계절마다 바꾸는 화면</h3><div class="ths four">${S.map(([n, k]) => `<span><span class="tm" data-k="${k}"></span>${n}</span>`).join('')}</div><p class="src">시즌 리뷰 1개와 컴투스 직원 인터뷰 2명이에요. 수가 적어서 증거보다 단서로 봤어요. 화면 그림은 예시예요.</p></div>`.replaceAll(
          '.500',
          '.5',
        ),
      );
      $('layer')
        .querySelectorAll('.tm')
        .forEach((e) => e.append(cv(W, H, 0.2, (c) => home(c, T[e.dataset.k]))));
      await nap(400, id);
      for (const e of $('layer').querySelectorAll('.ppl i')) {
        e.className = 'on';
        await nap(130, id);
      }
      await nap(300, id);
      for (const e of $('layer').querySelectorAll('.tm')) {
        e.classList.add('on');
        await nap(330, id);
      }
      await nap(1500, id);
    },
  },
  {
    g: 2,
    h: '테마 하나에<br>광고도 한 번',
    p: '광고는 그대로 두고, 광고가 나오는 단위를 구성품에서 테마로 바꿨어요.',
    async go(id) {
      base('theme-' + K);
      await nap(1500, id);
      await glide($('main'), 330, id);
      await nap(300, id);
    },
  },
  {
    g: 2,
    s: '근거: 광고 불만 리뷰 76개',
    h: '이제<br>한 번이면 돼요',
    p: '필요한 구성품을 고르고 광고 한 번으로 전부 받아요. 다시 받을 때는 광고가 없어요.',
    x: () => cells(6, 6) + cells(0, 1, 1),
    async go(id) {
      base('theme-' + K);
      $('main').scrollTop = 330;
      await nap(700, id);
      await press('#get', id, { rest: 150 });
      hand().classList.remove('on');
      $('say').querySelector('.xx').innerHTML = cells(6, 6) + cells(1, 1, 1);
      while (!$('modal').querySelector('.sheet')) await nap(80, id);
      await nap(1300, id);
      await press('[data-s=img]', id, { rest: 1100 });
    },
  },
  {
    g: 2,
    s: '근거: 설치에서 막힌 리뷰 3개',
    h: '설정 앱에서도<br>안내가 따라와요',
    p: '지금은 설정으로 넘어가는 순간 안내가 사라져요. 20초 영상을 작은 창으로 띄우면 보면서 설치할 수 있어요.',
    b: ['영상을 작은 창으로 띄우기', '설정 앱에서 보면서 누르기', '아이콘 12개 한 번에 추가'],
    async go(id) {
      base('theme-' + K, { log: have(), done: { [K]: ['img'] } });
      $('main').scrollTop = 330;
      sheet(K, 'icons');
      beat(0);
      await nap(900, id);
      await press('[data-pip]', id, { rest: 900 });
      await press('.now [data-s=icons]', id, { act: false, rest: 100 });
      beat(1);
      for (let i = 0; i < 6; i++) {
        layer(setUI(i));
        pipShow(i);
        await nap(i ? 220 : 460, id);
        await press('#layer [data-h]', id, { act: false, rest: 130 });
      }
      beat(2);
      pipShow(-1);
      hand().className = '';
      layer('<div class="hm"></div>');
      $('layer').firstChild.append(cv(W, H, 0.62, (c) => home(c, T[K])));
      await nap(1700, id);
    },
  },
  {
    g: 3,
    h: '광고가 줄면<br>수익도 줄어요',
    p: '줄어든 만큼은 두 곳에서 채워요. 창작자가 새로운 사람을 데려오고, 계절 알림과 연말결산이 다시 오게 해요.',
    b: ['테마마다 보는 광고는 줄이고', '새로 오는 사람은 늘리고', '다시 오는 횟수도 늘려요'],
    async go(id) {
      base('home');
      const row = (t, a, g) =>
        `<div class="mx"><strong>${t}</strong><div><i></i></div><small>${a}</small>${g ? `<em>${g}</em>` : ''}</div>`;
      layer(
        `<div class="ev"><p class="demo">광고 수익을 만드는 세 가지</p>${row('테마 하나에 보는 광고', '6번에서 1번으로')}<b class="x">×</b>${row('새로 오는 사람', '창작자의 팬이 링크로 들어와요', '창작자 연결')}<b class="x">×</b>${row('다시 오는 횟수', '계절마다, 연말마다 돌아와요', '계절 알림 · 연말결산')}<p class="src">막대 길이는 방향을 보여주는 예시예요. 얼마나 늘어나는지는 실제 앱에서 확인해야 해요.</p></div>`,
      );
      const m = $('layer').querySelectorAll('.mx');
      m[0].classList.add('dnn');
      beat(0);
      await nap(900, id);
      m[0].classList.add('go');
      await nap(1100, id);
      for (const i of [1, 2]) {
        beat(i);
        m[i].classList.add('go');
        await nap(1350, id);
      }
      await nap(700, id);
    },
  },
  {
    g: 3,
    s: '새로 오는 사람 늘리기 (가설)',
    h: '막 시작한 창작자의<br>첫 배포 공간',
    p: '창작자는 전용 페이지에서 팬을 모으고, 팬은 링크를 눌러 테마를 바로 받아요.',
    b: ['창작자의 게시물', '전용 페이지로 이동', '팔로우하고 전부 받기'],
    async go(id) {
      base('post-2');
      beat(0);
      await nap(1200, id);
      await press('[data-via]', id, { rest: 200 });
      beat(1);
      await nap(1200, id);
      beat(2);
      await press('.maker [data-fol]', id, { rest: 900 });
      await press('#cta .btn', id, { act: false, rest: 900 });
    },
  },
  {
    g: 3,
    s: '다시 오는 횟수 늘리기',
    h: '계절이 바뀌면<br>다시 만나요',
    p: '계절에 맞춰 테마를 바꾸는 사용자가 있어요. 그때를 알리고, 연말결산에서는 안 써 본 분위기까지 권해요.',
    b: ['계절 알림 받기', '연말결산 돌아보기', '안 써 본 분위기 만나기'],
    async go(id) {
      base('theme-' + K, { log: have(), done: { [K]: ['img', 'icons', 'wall', 'widget'] } });
      sheet(K);
      beat(0);
      await nap(700, id);
      await press('#sea', id, { rest: 800 });
      base('recap', { log: have() });
      beat(1);
      await nap(700, id);
      for (let i = 0; i < 4; i++) {
        if (i === 3) beat(2);
        await press('#nx', id, { rest: i === 3 ? 600 : 380 });
      }
      await press('#st .pg:last-child [data-go^="theme-"]:not([data-go="theme-mine"]).alt', id, {
        rest: 1100,
      });
    },
  },
  {
    g: 3,
    s: '광고 수익 되찾기',
    h: '두 번째 테마부터<br>수익이 돌아와요',
    p: '하나만 받고 떠나면 광고 수익은 절반이에요. 두 개를 받으면 지금과 같아지고, 세 개부터 더 많아져요.',
    async go(id) {
      base('home');
      const th = [K, 'cat', 'haze'],
        V = [133, 266, 399],
        box = (i) =>
          `<div class="rv"><p class="demo">가정으로 계산한 예시</p><h3>한 사람이 받은 테마</h3><div class="ths">${th.map((k, j) => `<span class="tm ${j <= i ? 'on' : ''}" data-k="${k}"></span>`).join('')}</div><div class="bar2"><span>지금</span><div><i style="width:66.6%"></i></div><b>266,000원</b></div><div class="bar2 nw"><span>한 번에</span><div><i style="width:${(V[i] / 399) * 100}%"></i></div><b>${V[i]},000원</b></div><button class="btn" data-h>다른 테마 하나 더 받기</button><p class="sm mut">1만 명, 광고 1회 19원, 지금은 한 사람이 광고를 평균 1.4번 본다고 가정했어요. 한 번에 받기는 70%가 끝까지 받고, 테마마다 광고를 1번 보는 경우예요.</p></div>`;
      layer(box(0));
      $('layer')
        .querySelectorAll('.tm')
        .forEach((e) => e.append(cv(W, H, 0.2, (c) => home(c, T[e.dataset.k]))));
      const set = (i) => {
        $('layer')
          .querySelectorAll('.tm')
          .forEach((e, j) => e.classList.toggle('on', j <= i));
        const n = $('layer').querySelector('.nw');
        n.querySelector('i').style.width = (V[i] / 399) * 100 + '%';
        n.querySelector('b').textContent = V[i] + ',000원';
      };
      await nap(1400, id);
      await press('#layer .btn', id, { act: false, rest: 0 });
      set(1);
      await nap(1200, id);
      await press('#layer .btn', id, { act: false, rest: 0 });
      set(2);
      hand().className = '';
      await nap(1400, id);
    },
  },
  {
    g: 3,
    s: '다음 수익모델 (제안)',
    h: '광고 다음의<br>수익도 열려요',
    p: '사람이 모이고 다시 오면 유료 창작자 테마와 시즌 한정 테마를 팔 수 있어요. 지금 무료인 기능은 그대로 둬요.',
    b: ['무료 테마는 지금처럼 광고로', '창작자 연결은 유료 테마로', '계절과 연말은 시즌 한정 테마로'],
    async go(id) {
      base('home');
      const C = [
        ['지금도, 앞으로도 광고', '무료 테마', '광고 1번 보고 전부 받기', K],
        ['창작자 연결 →', '유료 창작자 테마', '판매 금액을 창작자와 나누기', 'cat'],
        ['계절 알림 · 연말결산 →', '시즌 한정 테마', '원할 때 하나씩 사기', 'heart'],
      ];
      layer(
        `<div class="ev"><p class="demo">다음 단계로 제안하는 수익 구조</p>${C.map((c) => `<div class="rq nx"><span class="tm on" data-k="${c[3]}"></span><div><small>${c[0]}</small><strong>${c[1]}</strong><p>${c[2]}</p></div></div>`).join('')}<p class="src">결제는 프로토타입에 넣지 않은 제안이에요. 3점 이하 리뷰에서 유료화 불만이 41개로 가장 많아, 이미 무료인 기능은 유료로 바꾸지 않아요.</p></div>`,
      );
      $('layer')
        .querySelectorAll('.tm')
        .forEach((e) => e.append(cv(W, H, 0.2, (c) => home(c, T[e.dataset.k]))));
      await nap(400, id);
      const q = $('layer').querySelectorAll('.nx');
      for (let i = 0; i < 3; i++) {
        beat(i);
        q[i].classList.add('on');
        await nap(1050, id);
      }
      await nap(2300, id);
    },
  },
];
function say(i) {
  const s = SC[i];
  now_ = i;
  $('say').innerHTML =
    `<p class="no"><span>${s.g + 1}. ${GR[s.g]}</span>${s.s ? `<em>${s.s}</em>` : ''}</p><h1>${s.h}</h1><p class="ld">${s.p}</p>${s.x ? `<div class="xx">${s.x()}</div>` : ''}${s.b ? `<ul class="beats">${s.b.map((b) => `<li><i></i>${b}</li>`).join('')}</ul>` : ''}`;
  document.querySelectorAll('#scn button').forEach((b, g) => {
    g === s.g ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
    b.querySelectorAll('i').forEach(
      (e) => (e.className = +e.dataset.n < i ? 'ok' : +e.dataset.n === i ? 'on' : ''),
    );
  });
}
function ctl() {
  $('play').textContent = !touring ? '시연 보기' : held ? '계속 보기' : '잠시 멈춤';
  $('free').textContent = '직접 써 보기';
  $('free').hidden = !touring;
  document.body.classList.toggle('touring', touring);
  /* 직접 써 보기: 설명을 모두 빼고 앱만 보여준다 */ document.body.classList.toggle(
    'solo',
    !touring && !TOUR(),
  );
}
async function play(i = 0) {
  const id = ++run;
  touring = true;
  held = false;
  ctl();
  try {
    await imgOK;
    for (let j = i; j < SC.length; j++) {
      say(j);
      await SC[j].go(id);
    }
    held = true;
    touring = true;
    document.body.dataset.end = '1';
    $('play').textContent = '처음부터 다시 보기';
  } catch (e) {
    if (e.message !== 'stop') console.error(e);
  }
}
const imgOK = Promise.resolve();
function tourOn() {
  preGuide();
  if (CALM.matches) {
    store.mem = { sample: true, log: [] };
    loadState();
    base('home');
    say(0);
    touring = true;
    held = true;
    ctl();
    return;
  }
  play(0);
}
function tourOff() {
  run++;
  touring = false;
  held = false;
  store.mem = null;
  clearInterval(timer);
  layer('');
  pipShow(-1);
  hand().className = '';
  loadState();
  trail.drawn = null;
  history.replaceState(null, '', '#app');
  trail = ['home'];
  draw();
  $('main').scrollTop = 0;
  ctl();
  $('main').focus({ preventScroll: true });
}
$('scn').innerHTML = GR.map((n, g) => {
  const m = SC.map((s, i) => (s.g === g ? i : -1)).filter((i) => i >= 0);
  return `<li style="flex:${m.length}"><button data-i="${m[0]}"><span>${m.map((i) => `<i data-n="${i}"></i>`).join('')}</span>${n}</button></li>`;
}).join('');
say(0);
ctl();
$('scn').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) play(+b.dataset.i);
};
$('free').onclick = tourOff;
$('catch').onclick = tourOff;
$('play').onclick = () => {
  if (!touring || document.body.dataset.end || (CALM.matches && !run)) {
    delete document.body.dataset.end;
    play(0);
  } else {
    held = !held;
    ctl();
  }
};
WIDE.addEventListener('change', () => {
  if (!WIDE.matches && touring) tourOff();
});
(async () => {
  const d = mine_();
  if (d)
    try {
      setMine(d, await loadImg(d.art));
    } catch {}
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
  if (TOUR()) {
    tourOn();
    return;
  }
  if (!$('modal').firstChild) {
    draw();
    const w = Object.keys(pend)
      .filter((k) => T[k] && stepsOf(k).includes('icons') && Date.now() - pend[k] < 36e5)
      .sort((a, b) => pend[b] - pend[a])[0];
    if (w) sheet(w, 'icons');
  }
})();
