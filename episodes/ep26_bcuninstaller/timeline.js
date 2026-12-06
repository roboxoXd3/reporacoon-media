// Ep26 Bulk Crap Uninstaller. Format 4 "relatable dard": intern drowning in 80 apps and "Are you sure?" popups, raccoon brings the bulk fix. Hinglish.
const T = (i) => wt(i) - 0.1;
const BIN = (w) => `<svg viewBox="0 0 120 120" width="${w}"><rect x="30" y="40" width="60" height="64" rx="8" fill="#fff"/><rect x="22" y="28" width="76" height="12" rx="6" fill="#fff"/><rect x="48" y="18" width="24" height="12" rx="5" fill="#fff"/><g stroke="#c2410c" stroke-width="6" stroke-linecap="round"><line x1="46" y1="54" x2="46" y2="92"/><line x1="60" y1="54" x2="60" y2="92"/><line x1="74" y1="54" x2="74" y2="92"/></g><path d="M8 70 L18 60 M6 88 L20 84 M104 60 L114 50 M102 80 L116 80" stroke="#FFC83D" stroke-width="6" stroke-linecap="round"/></svg>`;
SKIT({
  accent: [2, 3, 6, 7, 16, 17, 18, 19, 20, 22, 23, 24, 31, 33, 35, 36, 40, 41, 47, 48, 50, 51, 56, 58, 59, 62, 66, 79],
  panels: [
    // 1. Pain: 80 app tiles, then a pile of Next / Are you sure? popups
    [0, T(21), (l, h) => h.task(l, {
      kick: 'HAR LAPTOP KI KAHANI',
      l1: [['80', 1, wt(2), h.red], ['apps.', 0, wt(3)]],
      l2: [['Aadhe', 0, wt(4)], ['kabhi', 0, wt(6)], ['khole', 1, wt(7), h.red], ['nahi.', 0, wt(9)]],
      visual: (l) => {
        const cols = ['#FFC83D', '#9FF0CF', '#BFD0FF', '#FFB4A8', '#d9c8ff', '#ffe08a'];
        const tiles = Array.from({ length: 24 }, (_, i) => h.el(l, `<div style="position:absolute;left:${130 + (i % 8) * 104}px;top:${560 + Math.floor(i / 8) * 104}px;width:84px;height:84px;border-radius:20px;background:${cols[i % 6]};border:5px solid ${h.ink};box-sizing:border-box;opacity:0"></div>`));
        const pops = [['Next &gt;', wt(16), 200, 600], ['Next &gt;', wt(17), 300, 650], ['Are you sure?', wt(18), 230, 720]].map(([s, at, x, y], i) => [h.el(l, `<div style="position:absolute;left:${x}px;top:${y}px;width:560px;border-radius:18px;background:#fff;border:6px solid ${h.ink};box-shadow:0 14px 0 rgba(0,0,0,.15);font-family:Sans;color:${h.ink};overflow:hidden"><div style="height:44px;background:#dfe3ee;border-bottom:5px solid ${h.ink};display:flex;align-items:center;justify-content:flex-end;padding-right:14px;font-weight:800;font-size:28px">✕</div><div style="padding:22px 26px;display:flex;align-items:center;justify-content:space-between;font-weight:800;font-size:46px">${i === 2 ? s : 'Setup Wizard'}<span style="font-size:34px;padding:8px 22px;border-radius:12px;background:${i === 2 ? '#FFB4A8' : '#BFD0FF'};border:4px solid ${h.ink}">${i === 2 ? 'Yes' : s}</span></div></div>`), at]);
        const tap = ripple(l);
        return (t) => {
          tiles.forEach((e, i) => h.popIn(e, t, wt(0) + 0.05 + i * 0.035, 0, 0.2));
          tiles.forEach((e) => { if (t > wt(12)) e.style.opacity = Math.min(+e.style.opacity, 1 - 0.6 * prog(t, wt(12), wt(13))); });
          pops.forEach(([e, at], i) => h.popIn(e, t, at, i % 2 ? 3 : -3, 0.22));
          tap(t, wt(16) + 0.15, 680, 710); tap(t, wt(17) + 0.15, 780, 760); tap(t, wt(19), 700, 830);
        };
      },
      stamps: [],
    })],
    // 2. Reveal
    [T(21), T(30), (l, h) => h.reveal(l, {
      kick: 'RUK.',
      logo: BIN(150), logoBg: 'linear-gradient(140deg,#ff9f45,#c2410c)', logoAt: wt(21) + 0.1, name: 'Bulk Crap Uninstaller', nameAt: wt(22), nameSize: 82,
      row1: [['Naam = kaam ✓', wt(27), '#FFC83D']],
      row2: [['Windows app uninstaller', wt(24) + 0.3]],
    })],
    // 3. Tick many, uninstall together
    [T(30), T(38), (l, h) => {
      const sh = shot(l, 'bcu_shot.png', 886, 573, { x: 40, y: 200, w: 1000, h: 647 }); sh.cam(443, 286, 886);
      const ticks = [0, 1, 2, 3, 4].map((i) => h.el(l, `<div style="position:absolute;left:70px;top:${360 + i * 92}px;width:64px;height:64px;border-radius:14px;background:#2443E8;border:5px solid #fff;color:#fff;display:flex;align-items:center;justify-content:center;font-family:Sans;font-weight:800;font-size:44px;opacity:0;z-index:3">✓</div>`));
      const pill = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:880px;font-size:50px;background:#FFC83D;border:6px solid ${h.ink}">Ek saath uninstall ✓</div>`);
      const tap = ripple(l);
      footer(l, 'Bulk Crap Uninstaller · Apache-2.0 · screenshot: project repo');
      return (t) => {
        const k = eOut(prog(t, T(30), T(30) + 0.45)); sh.el.style.opacity = k; sh.el.style.transform = `translateY(${(1 - k) * 120}px)`;
        const z = eIO(prog(t, wt(35), wt(36) + 0.2)); sh.cam(lerp(443, 480, z), lerp(286, 150, z), lerp(886, 600, z));
        ticks.forEach((e, i) => { h.popIn(e, t, wt(33) + i * 0.12, 0, 0.2); e.style.opacity = Math.min(+e.style.opacity, 1 - prog(t, wt(35), wt(35) + 0.15)); });
        tap(t, wt(36) + 0.25, 557, 388); h.popIn(pill, t, wt(37), -3, 0.25);
      };
    }],
    // 4. Leftovers + Steam + Store
    [T(38), T(54), (l, h) => {
      const sh = shot(l, 'bcu_leftover.png', 886, 573, { x: 40, y: 200, w: 1000, h: 647 }); sh.cam(443, 286, 886);
      const pills = [['🧹 Leftover files bhi', wt(40), '#9FF0CF'], ['🎮 Steam games', wt(47), '#BFD0FF'], ['🪟 Windows Store apps', wt(50), '#FFB4A8']]
        .map(([s, at, bg], i) => [h.el(l, `<div class="pill" style="position:absolute;left:${[70, 80, 420][i]}px;top:${[870, 960, 960][i] - (i ? 0 : 0)}px;font-size:${i ? 38 : 44}px;background:${bg};border:5px solid ${h.ink}">${s}</div>`), at]);
      footer(l, 'Bulk Crap Uninstaller · Apache-2.0 · screenshot: project repo');
      return (t) => {
        const k = eOut(prog(t, T(38), T(38) + 0.45)); sh.el.style.opacity = k; sh.el.style.transform = `translateY(${(1 - k) * 120}px)`;
        const z = eIO(prog(t, wt(41), wt(43))); sh.cam(lerp(443, 360, z), lerp(286, 300, z), lerp(886, 600, z));
        pills.forEach(([e, at], i) => h.popIn(e, t, at, i % 2 ? 4 : -4, 0.25));
      };
    }],
    // 5. Paise? Free.
    [T(54), T(65), (l, h) => {
      h.board(l);
      const w1 = h.words(l, [['Paise', 0, wt(54)], ['lagenge?', 1, wt(55), h.red]], 280, 100);
      const big = h.el(l, `<div style="position:absolute;left:0;right:0;top:420px;text-align:center;font-family:Serif;font-weight:800;font-size:210px;color:${h.ink}">₹0</div>`);
      const pills = [['Open source', wt(57), '#9FF0CF'], ['Apache-2.0', wt(59), '#fff'], ['Sirf Windows', wt(61), '#BFD0FF']]
        .map(([s, at, bg], i) => [h.el(l, `<div class="pill" style="position:absolute;left:${[110, 560, 330][i]}px;top:${[700, 700, 810][i]}px;font-size:46px;background:${bg};border:5px solid ${h.ink}">${s}</div>`), at]);
      const st = h.el(l, `<div class="stamp" style="left:640px;top:440px;font-size:70px">FREE</div>`);
      return (t) => {
        w1(t); h.popIn(big, t, wt(56), -4, 0.3); h.popIn(st, t, wt(56) + 0.2, -10, 0.22);
        pills.forEach(([e, at], i) => h.popIn(e, t, at, i % 2 ? 4 : -4, 0.25));
      };
    }],
    // 6. CTA
    [T(65), 99, (l, h) => {
      const r = h.cta(l, { h1: [['Laptop', 0, wt(65)], ['halka', 0, wt(66)]], h2: [['karo.', 1, wt(67), '#FFC83D']], size2: 130, word: 'UNINSTALL', at: wt(65), handleAt: wt(68) + 0.2 });
      const send = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:880px;font-size:38px;background:#9FF0CF;z-index:5">↗ Teen-antivirus wale dost ko bhejo</div>`);
      const cd = l.querySelector('.card'); if (cd) { const row = cd.children[1]; row.style.fontSize = '58px'; row.querySelector('.pill').style.fontSize = '58px'; }
      return (t) => { r(t); h.popIn(send, t, wt(70), 3, 0.25); };
    }],
  ],
  raccoon: [[0, null], [wt(21) - 0.15, 'r_cross', 1], [wt(22), 'r_present'], [wt(30), 'laptop'], [wt(38), 'point'], [wt(56), 'thumbs'], [wt(65), 'point'], [wt(70), 'phone']],
  intern: [[0, 'p_embar'], [wt(16), 'p_shock'], [wt(25), 'p_smug'], [wt(30), 'p_think'], [wt(47), 'p_celebrate'], [wt(54), 'p_think'], [wt(56), 'p_celebrate'], [wt(70), 'p_smug']],
});
