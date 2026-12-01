// Ep21 OpenShorts. Format 1 "result pehle": a long video turning into ready 9:16 shorts is on screen from second 0.
const T = (i) => wt(i) - 0.1;
const CL = ['#FF8A65', '#9FF0CF', '#FFC83D'];
SKIT({
  accent: [3, 8, 10, 11, 12, 14, 16, 20, 23, 24, 27, 28, 30, 31, 36, 39, 40, 47, 48, 49, 51, 56, 61, 65, 67, 71, 72, 77, 79],
  panels: [
    [0, T(15), (l, h) => {
      const w1 = h.words(l, [['Lamba', 1, wt(3), '#FFC83D'], ['video', 0, wt(4)], ['→', 0, wt(6)], ['shorts', 1, wt(8), '#9FF0CF']], 190, 92, '#fff');
      const vid = h.el(l, `<div style="position:absolute;left:150px;top:330px;width:780px;height:250px;border-radius:28px;background:${h.ink};border:6px solid #fff;box-sizing:border-box;overflow:hidden">
        <div style="position:absolute;left:0;right:0;top:0;bottom:46px;background:linear-gradient(120deg,#3a4a9a,#6b4dff)"></div>
        <svg viewBox="0 0 60 60" width="90" style="position:absolute;left:345px;top:50px"><circle cx="30" cy="30" r="28" fill="rgba(255,255,255,.9)"/><path d="M24 18 L44 30 L24 42 Z" fill="${h.ink}"/></svg>
        <div style="position:absolute;left:24px;right:150px;bottom:18px;height:10px;border-radius:5px;background:rgba(255,255,255,.25)"><div class="bar" style="width:0;height:100%;border-radius:5px;background:#FF8A65"></div></div>
        <div style="position:absolute;right:20px;bottom:6px;font-family:Sans;font-weight:800;font-size:30px;color:#fff">1:02:14</div></div>`);
      const bar = vid.querySelector('.bar');
      const arrow = h.el(l, `<div style="position:absolute;left:0;right:0;top:590px;text-align:center;font-family:Sans;font-weight:800;font-size:70px;color:#fff;opacity:0">↓</div>`);
      const clips = CL.map((c, i) => h.el(l, `<div style="position:absolute;left:${215 + i * 230}px;top:680px;width:190px;height:300px;border-radius:24px;background:${c};border:6px solid ${h.ink};box-sizing:border-box;overflow:hidden">
        <svg viewBox="0 0 100 100" width="110" style="position:absolute;left:34px;top:46px"><circle cx="50" cy="38" r="22" fill="${h.ink}" opacity=".8"/><path d="M12 100 C14 66 86 66 88 100 Z" fill="${h.ink}" opacity=".8"/></svg>
        <div style="position:absolute;left:14px;right:14px;top:184px;padding:6px 0;border-radius:8px;background:#fff;text-align:center;font-family:Sans;font-weight:800;font-size:22px;color:${h.ink}">CAPTION</div>
        <div style="position:absolute;left:10px;top:8px;font-family:Sans;font-weight:800;font-size:20px;color:${h.ink}">9:16</div></div>`));
      const tick = h.el(l, `<div class="stamp" style="left:610px;top:620px;font-size:46px;background:#fff">AUTOMATIC ✓</div>`);
      return (t) => {
        w1(t); h.popIn(vid, t, 0.05, -2); bar.style.width = (100 * prog(t, 0.3, wt(6))) + '%';
        arrow.style.opacity = prog(t, wt(6) - 0.1, wt(6) + 0.2);
        clips.forEach((e, i) => h.popIn(e, t, wt(7) + i * 0.3, i % 2 ? 4 : -4, 0.3));
        h.popIn(tick, t, wt(14), 6, 0.24);
      };
    }],
    [T(15), T(27), (l, h) => {
      const q = h.el(l, `<div style="position:absolute;left:0;right:0;top:220px;text-align:center;font-family:Serif;font-weight:800;font-size:230px;color:#FFC83D">?!</div>`);
      const w1 = h.words(l, [['Ek', 0, wt(19)], ['short', 1, wt(20), '#9FF0CF'], ['=', 0, wt(22)]], 530, 100, '#fff');
      const w2 = h.words(l, [['do', 0, wt(23), '#FFB4A8'], ['ghante', 1, wt(24), '#FFB4A8']], 650, 110, '#fff');
      const clock = h.el(l, `<div style="position:absolute;left:450px;top:800px"><svg viewBox="0 0 120 120" width="180"><circle cx="60" cy="60" r="52" fill="#fff" stroke="${h.ink}" stroke-width="8"/><path class="hand1" d="M60 60 V22" stroke="${h.red}" stroke-width="8" stroke-linecap="round"/><path d="M60 60 L84 72" stroke="${h.ink}" stroke-width="8" stroke-linecap="round"/></svg></div>`);
      const hand = clock.querySelector('.hand1');
      return (t) => { h.popIn(q, t, wt(15), -6); w1(t); w2(t); h.popIn(clock, t, wt(23), 5); hand.style.transformOrigin = '60px 60px'; hand.style.transform = `rotate(${Math.max(0, t - wt(23)) * 600}deg)`; };
    }],
    [T(27), T(32), (l, h) => h.reveal(l, {
      kick: 'PEHLE SE BANA HUA HAI',
      logo: `<svg viewBox="0 0 120 120" width="150"><rect x="14" y="30" width="56" height="34" rx="6" fill="#fff"/><path d="M36 39 L50 47 L36 55 Z" fill="#ff6a3d"/><path d="M76 47 H88" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M84 41 L91 47 L84 53" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="74" y="64" width="30" height="48" rx="6" fill="#FFC83D"/><rect x="78" y="96" width="22" height="6" rx="3" fill="#1d2340"/></svg>`,
      logoBg: 'linear-gradient(140deg,#ff8a3d,#b0331a)', logoAt: wt(27), name: 'OpenShorts', nameAt: wt(27) + 0.1, nameSize: 140,
      row1: [['Free', wt(28)], ['Open source', wt(30), '#FFC83D'], ['MIT', wt(31)]],
      row2: [['OpusClip ka open-source alternative', wt(31) + 0.25]],
    })],
    [T(32), T(54), (l, h) => {
      const stepRow = h.el(l, `<div style="position:absolute;left:0;right:0;top:190px;display:flex;justify-content:center;gap:12px;flex-wrap:wrap;padding:0 24px"></div>`);
      const steps = [['① Best moments', wt(36)], ['② Viral score', wt(39)], ['③ 9:16 crop', wt(49)]].map(([s, at]) => { const e = $(`<div class="pill" style="font-size:38px;padding:8px 20px">${s}</div>`); stepRow.appendChild(e); return [e, at]; });
      const sh = shot(l, 'os_card.png', 913, 441, { x: 60, y: 380, w: 960, h: 464 }); sh.cam(456, 220, 913);
      const badge = h.el(l, `<div style="position:absolute;left:300px;top:780px;padding:10px;border-radius:18px;background:#000;box-shadow:0 20px 50px rgba(0,0,0,.45)"><img src="img/os_badge.png" style="width:460px;display:block"></div>`);
      const tap = ripple(l);
      footer(l, 'OpenShorts · MIT · screenshot: project README');
      return (t) => {
        steps.forEach(([e, at]) => h.popIn(e, t, at, 4, 0.22));
        const k = eOut(prog(t, T(32), T(32) + 0.45)); sh.el.style.opacity = k; sh.el.style.transform = `translateY(${(1 - k) * 120}px)`;
        const K = [[wt(32), 456, 220, 913], [wt(36) - 0.2, 456, 220, 913], [wt(36) + 0.3, 330, 90, 560], [wt(43) - 0.2, 330, 90, 560], [wt(43) + 0.3, 560, 340, 760], [wt(53) + 0.3, 560, 340, 760]];
        let c = K[0].slice(1);
        for (let i = 0; i < K.length - 1; i++) { if (t >= K[i][0]) { const q = eIO(prog(t, K[i][0], K[i + 1][0])); c = [1, 2, 3].map((j) => lerp(K[i][j], K[i + 1][j], q)); } }
        sh.cam(c[0], c[1], c[2]);
        h.popIn(badge, t, wt(39), -4, 0.3);
        tap(t, wt(45), 700, 700); tap(t, wt(51), 380, 700);
      };
    }],
    [T(54), T(76), (l, h) => {
      const w1 = h.words(l, [['Paisa', 0, wt(55)], ['kitna?', 1, wt(56), '#FFB4A8']], 190, 100, '#fff');
      const dk = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:340px;font-size:44px;background:#BFD0FF">🐳 Apne computer pe Docker</div>`);
      const rows = [['Self-host: <b>free</b> ✓', wt(65), '#9FF0CF'], ['Watermark: <b>nahi</b> ✓', wt(67), '#9FF0CF'], ['Apni Gemini API key 🔑', wt(71), '#FFC83D']]
        .map(([s, at, bg], i) => [h.el(l, `<div class="pill" style="position:absolute;left:${120 + (i % 2) * 60}px;top:${470 + i * 120}px;font-size:52px;background:${bg}">${s}</div>`), at, i % 2 ? 3 : -3]);
      const note = h.el(l, `<div style="position:absolute;left:0;right:0;top:860px;text-align:center;font-family:Sans;font-weight:700;font-size:32px;color:rgba(255,255,255,.7)">(hosted cloud version alag hai, uske paid plans hain)</div>`);
      return (t) => { w1(t); h.popIn(dk, t, wt(61), 2, 0.25); rows.forEach(([e, at, r]) => h.popIn(e, t, at, r, 0.25)); note.style.opacity = prog(t, wt(72), wt(72) + 0.3); };
    }],
    [T(76), 99, (l, h) => {
      const r = h.cta(l, { h1: [['Lamba', 0, wt(76)], ['video?', 0, wt(76) + 0.15]], h2: [['Shorts', 1, wt(77), '#FFC83D'], ['ready.', 1, wt(77) + 0.2, '#FFC83D']], size2: 130, word: 'SHORTS', at: wt(77), handleAt: wt(78) });
      const send = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:990px;font-size:40px;background:#9FF0CF">↗ podcast wale dost ko bhejo</div>`);
      return (t) => { r(t); h.popIn(send, t, wt(79), 3, 0.25); };
    }],
  ],
  raccoon: [[0, 'r_present'], [wt(15), 'r_cross'], [wt(27), 'point'], [wt(32), 'laptop'], [wt(54), 'r_cross'], [wt(61), 'thumbs'], [wt(74), 'phone']],
  intern: [[0, null], [wt(15) - 0.15, 'p_shock', 1], [wt(27), 'p_think'], [wt(49), 'p_smug'], [wt(54), 'p_embar'], [wt(65), 'p_celebrate']],
});
