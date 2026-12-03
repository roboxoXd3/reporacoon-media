// Ep23 JPL Open Source Rover. Format 3 "shart": the intern bets a home-built Mars rover is impossible; the answer is held back until the reveal.
const T = (i) => wt(i) - 0.1;
const camK = (sh, t, K) => {
  let c = K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) { if (t >= K[i][0]) { const q = eIO(prog(t, K[i][0], K[i + 1][0])); c = [1, 2, 3].map((j) => lerp(K[i][j], K[i + 1][j], q)); } }
  sh.cam(c[0], c[1], c[2]);
};
const ROVER = (w, c = '#fff', s = '#1d2340') => `<svg viewBox="0 0 200 130" width="${w}"><rect x="58" y="14" width="90" height="44" rx="8" fill="${c}" stroke="${s}" stroke-width="7"/><path d="M40 58 L78 58 L100 92 M78 58 L56 92 M130 58 L160 58 L156 96" fill="none" stroke="${s}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M150 14 V2" stroke="${s}" stroke-width="6" stroke-linecap="round"/><circle cx="34" cy="100" r="18" fill="${s}"/><circle cx="100" cy="104" r="18" fill="${s}"/><circle cx="160" cy="104" r="18" fill="${s}"/></svg>`;
const NO = (inner) => `<div style="position:relative;width:170px;height:170px;border-radius:40px;background:#fff;border:7px solid #1d2340;display:flex;align-items:center;justify-content:center;font-size:96px">${inner}<svg viewBox="0 0 100 100" style="position:absolute;inset:0;width:100%;height:100%"><path d="M12 12 L88 88" stroke="#E5352B" stroke-width="10" stroke-linecap="round"/></svg></div>`;
SKIT({
  accent: [1, 4, 7, 8, 15, 18, 26, 27, 30, 34, 35, 36, 37, 38, 41, 46, 47, 54, 55, 60, 61, 68, 69, 71, 72, 76, 80, 81, 89, 91],
  panels: [
    [0, T(14), (l, h) => {
      const k = h.kick(l, 'SHART', 200, 'rgba(255,255,255,.7)');
      const amt = h.el(l, `<div style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:260px;padding:10px 50px;border-radius:30px;background:#9FF0CF;border:8px solid ${h.ink};font-family:Sans;font-weight:800;font-size:140px;color:${h.ink}">₹1000</div>`);
      const w = h.words(l, [['Ghar', 0, wt(5)], ['pe', 0, wt(6)], ['Mars', 1, wt(7), '#FFB4A8'], ['rover?', 1, wt(8), '#FFC83D']], 500, 110, '#fff');
      const house = h.el(l, `<div style="position:absolute;left:170px;top:700px;font-size:170px">🏠</div>`);
      const rv = h.el(l, `<div style="position:absolute;left:520px;top:700px">${ROVER(380, '#FFB4A8')}</div>`);
      const st = h.el(l, `<div class="stamp" style="left:330px;top:920px;font-size:58px;background:#fff">IMPOSSIBLE?</div>`);
      return (t) => { k.style.opacity = prog(t, 0, 0.2); h.popIn(amt, t, wt(1), -4); w(t); h.popIn(house, t, wt(5), -6); h.popIn(rv, t, wt(10), 5); rv.style.marginLeft = (t > wt(10) ? Math.sin(t * 5) * 10 : 0) + 'px'; h.popIn(st, t, wt(13), -6, 0.22); };
    }],
    [T(14), T(23), (l, h) => {
      const sc = h.el(l, `<div style="position:absolute;left:80px;right:80px;top:230px;display:flex;justify-content:space-between;align-items:center;font-family:Sans;font-weight:800;font-size:60px;color:#fff"><span>🐧 Intern</span><span style="font-size:48px;padding:8px 24px;border-radius:999px;background:#9FF0CF;color:${h.ink}">₹1000</span><span>Raccoon 🦝</span></div>`);
      const w = h.words(l, [['Shart', 0, wt(14)], ['manzoor.', 1, wt(15), '#FFC83D']], 380, 120, '#fff');
      const ph = h.el(l, `<div style="position:absolute;left:0;right:0;margin:auto;width:170px;top:620px">${NO('📞')}</div>`);
      const lab = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:830px;font-size:44px;background:#fff">NASA ko call not allowed</div>`);
      return (t) => { h.popIn(sc, t, T(14) + 0.05, 0); w(t); h.popIn(ph, t, wt(18), 5); h.popIn(lab, t, wt(20), -3); };
    }],
    [T(23), T(37), (l, h) => h.reveal(l, {
      kick: 'CALL KYA KARNA',
      logo: ROVER(150, '#FFC83D', '#fff'),
      logoBg: 'linear-gradient(140deg,#ff7a45,#b3261e)', logoAt: wt(26), name: 'Open Source Rover', nameAt: wt(34), nameSize: 112,
      row1: [['NASA JPL', wt(27), '#FFC83D'], ['Free', wt(30)], ['Apache-2.0', wt(35)]],
      row2: [['Build-it-yourself · 6-wheel rover', wt(36)]],
    })],
    [T(37), T(64), (l, h) => {
      const top = h.el(l, `<div style="position:absolute;left:0;right:0;top:170px;display:flex;justify-content:center;gap:14px"></div>`);
      const ps = [['🛞 6 wheels', wt(37)], ['🪨 Rocker-bogie', wt(41)], ['🧠 Raspberry Pi', wt(46)]].map(([s, at]) => { const e = $(`<div class="pill" style="font-size:36px;padding:8px 20px">${s}</div>`); top.appendChild(e); return [e, at]; });
      const s1 = shot(l, 'osr_side.png', 1400, 1050, { x: 60, y: 260, w: 960, h: 600 });
      const tags = [['🛒 Off-the-shelf parts', wt(48), 70, '#9FF0CF'], ['🔧 No metal machining', wt(54), 560, '#FFC83D']].map(([s, at, x, bg]) => [h.el(l, `<div class="pill" style="position:absolute;left:${x}px;top:885px;font-size:34px;background:${bg}">${s}</div>`), at]);
      const st = h.el(l, `<div class="stamp" style="left:560px;top:700px;font-size:60px;background:#fff">~100 GHANTE</div>`);
      footer(l, 'JPL Open Source Rover · Apache-2.0 · photo: project README');
      return (t) => {
        ps.forEach(([e, at]) => h.popIn(e, t, at, 3, 0.22));
        const k = eOut(prog(t, T(37), T(37) + 0.45)); s1.el.style.opacity = k; s1.el.style.transform = `translateY(${(1 - k) * 120}px)`;
        camK(s1, t, [[T(37), 700, 525, 1400], [wt(38), 700, 525, 1400], [wt(38) + 0.4, 640, 720, 1000], [wt(41) - 0.2, 640, 720, 1000], [wt(41) + 0.3, 520, 560, 760], [wt(45), 520, 560, 760], [wt(46) + 0.3, 1030, 300, 640], [wt(48) - 0.1, 1030, 300, 640], [wt(48) + 0.4, 700, 525, 1400]]);
        tags.forEach(([e, at], i) => h.popIn(e, t, at, i % 2 ? 3 : -3, 0.22));
        h.popIn(st, t, wt(60), -6, 0.22);
      };
    }],
    [T(64), T(73), (l, h) => {
      const w1 = h.words(l, [['Sau', 1, wt(64), '#FFB4A8'], ['ghante?', 1, wt(65), '#FFB4A8']], 230, 130, '#fff');
      const m = h.el(l, `<div style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:430px;padding:6px 40px;border-radius:26px;background:#9FF0CF;border:7px solid ${h.ink};font-family:Sans;font-weight:800;font-size:110px;color:${h.ink}">₹1000</div>`);
      const cal = h.el(l, `<div style="position:absolute;left:0;right:0;margin:auto;width:460px;top:640px;border-radius:30px;background:#fff;border:7px solid ${h.ink};overflow:hidden;font-family:Sans;font-weight:800;text-align:center"><div style="background:${h.red};color:#fff;font-size:44px;padding:10px">WEEKEND</div><div style="font-size:64px;color:${h.ink};padding:26px 0">Sat · Sun</div></div>`);
      const st = h.el(l, `<div class="stamp" style="left:330px;top:760px;font-size:72px;background:#fff">CANCEL</div>`);
      return (t) => { w1(t); h.popIn(m, t, wt(66), 0); const f = eIO(prog(t, wt(69), wt(69) + 0.8)); if (t > wt(69)) { m.style.transform = `translate(${f * 460}px,${f * 60}px) rotate(${f * 40}deg) scale(${1 - 0.5 * f})`; m.style.opacity = 1 - f * 0.7; } h.popIn(cal, t, wt(71), -3); h.popIn(st, t, wt(72), -8, 0.22); };
    }],
    [T(73), 99, (l, h) => {
      const r = h.cta(l, { h1: [['Parts', 0, wt(74)], ['ke', 0, wt(75)], ['paise', 0, wt(76)]], h2: [['intern', 1, wt(78), '#FFC83D'], ['dega.', 1, wt(79), '#FFC83D']], size2: 120, word: 'ROVER', at: wt(80), handleAt: wt(82) });
      const send = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:1010px;font-size:40px;background:#9FF0CF">↗ robotics wale dost ko bhejo</div>`);
      return (t) => { r(t); h.popIn(send, t, wt(89), 3, 0.25); };
    }],
  ],
  raccoon: [[0, null], [wt(14) - 0.15, 'r_cross', 1], [wt(23), 'r_present'], [wt(37), 'point'], [wt(54), 'laptop'], [wt(68), 'thumbs'], [wt(73), 'wave'], [wt(85), 'phone']],
  intern: [[0, 'p_smug'], [wt(14), 'p_think'], [wt(16), 'p_smug'], [wt(26), 'p_shock'], [wt(44), 'p_think'], [wt(64), 'p_shock'], [wt(68), 'p_embar'], [wt(85), 'p_celebrate']],
});
