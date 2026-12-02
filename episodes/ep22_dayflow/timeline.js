// Ep22 Dayflow. Format 2 "role ulta": the raccoon blanks in standup, the intern shows him the tool.
const T = (i) => wt(i) - 0.1;
const camK = (sh, t, K) => {
  let c = K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) { if (t >= K[i][0]) { const q = eIO(prog(t, K[i][0], K[i + 1][0])); c = [1, 2, 3].map((j) => lerp(K[i][j], K[i + 1][j], q)); } }
  sh.cam(c[0], c[1], c[2]);
};
SKIT({
  accent: [5, 6, 7, 11, 13, 20, 23, 24, 25, 26, 27, 28, 38, 44, 47, 48, 49, 50, 51, 52, 55, 63, 65, 66, 70, 73, 79, 84, 88, 89, 90],
  panels: [
    [0, T(14), (l, h) => {
      const tag = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:170px;font-size:40px;background:#BFD0FF">☕ STANDUP · 10:00 AM</div>`);
      const boss = h.el(l, `<div style="position:absolute;left:120px;top:290px;padding:26px 40px;border-radius:40px 40px 40px 8px;background:#fff;border:6px solid ${h.ink};font-family:Sans;font-weight:800;font-size:72px;color:${h.ink}">Boss: <span style="color:${h.red}">Kal kya kiya?</span></div>`);
      const pad = h.el(l, `<div style="position:absolute;left:220px;top:470px;width:640px;height:420px;border-radius:24px;background:#FFF6D8;border:6px solid ${h.ink};box-sizing:border-box;padding:40px 46px;font-family:Sans;font-weight:800;font-size:46px;color:${h.ink}">
        <div style="margin-bottom:26px">Kal ka kaam:</div>
        <div class="d" style="font-size:90px;letter-spacing:10px;color:#9aa0b5">. . .</div>
        <div style="position:absolute;left:46px;right:46px;top:150px;border-top:4px dashed #d9cfa8"></div>
        <div style="position:absolute;left:46px;right:46px;top:280px;border-top:4px dashed #d9cfa8"></div></div>`);
      const st = h.el(l, `<div class="stamp" style="left:470px;top:800px;font-size:64px;background:#fff">YAAD NAHI</div>`);
      return (t) => {
        h.popIn(tag, t, 0.05, -2, 0.22); h.popIn(boss, t, wt(4), -3, 0.25);
        const k = eOut(prog(t, wt(8), wt(8) + 0.4)); pad.style.opacity = k; pad.style.transform = `translateY(${(1 - k) * 80}px)`;
        h.popIn(st, t, wt(11), -7, 0.22);
      };
    }],
    [T(14), T(24), (l, h) => {
      const k = h.kick(l, 'INTERN SE SEEKHO', 220, 'rgba(255,255,255,.7)');
      const w1 = h.words(l, [['Main', 0, wt(15)], ['likhta', 0, wt(16)], ['hi', 0, wt(17)], ['nahi.', 1, wt(18), '#FFB4A8']], 300, 96, '#fff');
      const w2 = h.words(l, [['Mera', 0, wt(19)], ['Mac', 1, wt(20), '#9FF0CF'], ['likhta', 0, wt(21)], ['hai.', 0, wt(22)]], 440, 96, '#fff');
      const mac = h.el(l, `<div style="position:absolute;left:340px;top:600px"><svg viewBox="0 0 200 140" width="400"><rect x="30" y="8" width="140" height="92" rx="10" fill="#fff" stroke="${h.ink}" stroke-width="8"/><rect x="44" y="22" width="112" height="64" rx="4" fill="#FFE2C4"/><rect x="54" y="32" width="60" height="9" rx="4" fill="#ff8a3d"/><rect x="54" y="48" width="86" height="9" rx="4" fill="#BFD0FF"/><rect x="54" y="64" width="44" height="9" rx="4" fill="#9FF0CF"/><path d="M10 104 H190 L176 124 H24 Z" fill="#fff" stroke="${h.ink}" stroke-width="8" stroke-linejoin="round"/></svg></div>`);
      const pen = h.el(l, `<div style="position:absolute;left:690px;top:560px;font-size:90px">✍️</div>`);
      return (t) => { k.style.opacity = prog(t, T(14), T(14) + 0.2); w1(t); w2(t); h.popIn(mac, t, wt(20), 3, 0.3); pen.style.opacity = prog(t, wt(21), wt(21) + 0.2); pen.style.transform = `translate(${Math.sin(t * 14) * 14}px,${Math.cos(t * 11) * 8}px)`; };
    }],
    [T(24), T(30), (l, h) => h.reveal(l, {
      kick: 'AUTOMATIC WORK DIARY',
      logo: `<svg viewBox="0 0 120 120" width="150"><circle cx="60" cy="60" r="40" fill="none" stroke="#fff" stroke-width="9"/><path d="M60 34 V60 L78 72" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 96 C44 84 76 84 98 96" fill="none" stroke="#FFC83D" stroke-width="8" stroke-linecap="round"/></svg>`,
      logoBg: 'linear-gradient(140deg,#ff9a4d,#c2410c)', logoAt: wt(24), name: 'Dayflow', nameAt: wt(24) + 0.12, nameSize: 170,
      row1: [['Free', wt(25)], ['Open source', wt(26), '#FFC83D'], ['MIT', wt(27)]],
      row2: [['Mac app · macOS 14+', wt(28)]],
    })],
    [T(30), T(51), (l, h) => {
      const top = h.el(l, `<div style="position:absolute;left:0;right:0;top:180px;display:flex;justify-content:center;gap:14px"></div>`);
      const ps = [['📸 Screen dekhta hai', wt(30)], ['🗓️ Timeline banata hai', wt(38)]].map(([s, at]) => { const e = $(`<div class="pill" style="font-size:38px;padding:8px 20px">${s}</div>`); top.appendChild(e); return [e, at]; });
      const s1 = shot(l, 'df_timeline.png', 1080, 656, { x: 60, y: 290, w: 960, h: 570 });
      const s2 = shot(l, 'df_daily.png', 1280, 832, { x: 60, y: 290, w: 960, h: 570 });
      const tags = [['Kal ke highlights', wt(44), 70, '#FFC83D'], ['Aaj ke tasks', wt(47), 420, '#9FF0CF'], ['Blockers', wt(48), 740, '#FFB4A8']].map(([s, at, x, bg]) => [h.el(l, `<div class="pill" style="position:absolute;left:${x}px;top:880px;font-size:36px;background:${bg}">${s}</div>`), at]);
      const st = h.el(l, `<div class="stamp" style="left:560px;top:700px;font-size:56px;background:#fff;color:#0a7a52;border-color:#0a7a52">STANDUP READY ✓</div>`);
      footer(l, 'Dayflow · MIT · screenshots: project README');
      return (t) => {
        ps.forEach(([e, at]) => h.popIn(e, t, at, 3, 0.22));
        const k = eOut(prog(t, T(30), T(30) + 0.45)); const sw = prog(t, wt(42) - 0.25, wt(42) + 0.1);
        s1.el.style.opacity = k * (1 - sw); s1.el.style.transform = `translateY(${(1 - k) * 120}px)`; s2.el.style.opacity = sw;
        camK(s1, t, [[wt(30), 540, 328, 1080], [wt(34), 540, 328, 1080], [wt(36), 400, 250, 640], [wt(41), 400, 250, 640]]);
        camK(s2, t, [[wt(42), 640, 416, 1280], [wt(44) - 0.1, 640, 416, 1280], [wt(44) + 0.35, 380, 520, 680], [wt(46), 380, 520, 680], [wt(46) + 0.35, 900, 520, 680], [wt(48), 900, 520, 680], [wt(48) + 0.3, 900, 650, 680], [wt(49), 900, 650, 680], [wt(49) + 0.4, 640, 416, 1280]]);
        tags.forEach(([e, at], i) => h.popIn(e, t, at, i % 2 ? 3 : -3, 0.22));
        h.popIn(st, t, wt(50), -6, 0.22);
      };
    }],
    [T(51), T(60), (l, h) => {
      const w1 = h.words(l, [['Local', 1, wt(51), '#9FF0CF'], ['AI', 1, wt(52), '#9FF0CF']], 200, 120, '#fff');
      const lap = h.el(l, `<div style="position:absolute;left:290px;top:390px;width:500px;height:300px;border-radius:30px;background:#fff;border:6px solid ${h.ink};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:24px;font-family:Sans;font-weight:800;font-size:60px;color:${h.ink}"><span style="font-size:110px">🔒</span>Data<br>Mac pe</div>`);
      const cl = h.el(l, `<div style="position:absolute;left:830px;top:420px;font-size:110px">☁️</div>`);
      const x = h.el(l, `<div style="position:absolute;left:840px;top:390px;font-family:Sans;font-weight:900;font-size:160px;color:${h.red}">✕</div>`);
      const note = h.el(l, `<div style="position:absolute;left:60px;right:60px;top:780px;text-align:center;font-family:Sans;font-weight:700;font-size:40px;line-height:1.4;color:rgba(255,255,255,.9)">Free: local AI ya apni API key.<br>(Managed AI wala Pro plan paid hai, optional)</div>`);
      return (t) => { w1(t); h.popIn(lap, t, wt(54), -2, 0.3); h.popIn(cl, t, wt(55), 4, 0.25); h.popIn(x, t, wt(57), -5, 0.2); note.style.opacity = prog(t, wt(56), wt(56) + 0.4); };
    }],
    [T(60), T(72), (l, h) => {
      const card = h.el(l, `<div style="position:absolute;left:90px;top:230px;width:900px;border-radius:28px;background:#fff;border:6px solid ${h.ink};box-sizing:border-box;padding:30px 36px;font-family:Sans;font-weight:800;color:${h.ink}">
        <div style="font-size:38px;color:#9aa0b5;margin-bottom:18px">Raccoon ki timeline · kal</div>
        <div style="display:flex;gap:20px;align-items:center;margin-bottom:18px;font-size:44px"><span style="width:150px;color:#9aa0b5;font-size:34px">10:00</span><span style="padding:10px 20px;border-radius:14px;background:#BFD0FF">💻 Coding</span></div>
        <div class="yt" style="display:flex;gap:20px;align-items:center;margin-bottom:18px;font-size:44px"><span style="width:150px;color:#9aa0b5;font-size:34px">2:00</span><span style="padding:10px 20px;border-radius:14px;background:#FFD2CC">▶️ YouTube · 1 ghanta</span></div>
        <div style="display:flex;gap:20px;align-items:center;font-size:44px"><span style="width:150px;color:#9aa0b5;font-size:34px">3:00</span><span style="padding:10px 20px;border-radius:14px;background:#9FF0CF">🔍 Review</span></div></div>`);
      const yt = card.querySelector('.yt');
      const st = h.el(l, `<div class="stamp" style="left:520px;top:700px;font-size:64px;background:#fff">DISTRACTION</div>`);
      const w = h.words(l, [['Pakda', 1, wt(68), '#FFC83D'], ['gaya!', 1, wt(69), '#FFC83D']], 880, 100, '#fff');
      return (t) => { h.popIn(card, t, T(60) + 0.05, -2, 0.3); const p = prog(t, wt(63), wt(63) + 0.3); yt.style.transform = `scale(${1 + 0.08 * p})`; yt.style.transformOrigin = 'left center'; h.popIn(st, t, wt(70), -7, 0.22); w(t); };
    }],
    [T(72), 99, (l, h) => {
      const r = h.cta(l, { h1: [['Diary', 0, wt(72)], ['khud', 0, wt(72) + 0.15]], h2: [['likhti', 1, wt(73), '#FFC83D'], ['hai.', 1, wt(73) + 0.2, '#FFC83D']], size2: 130, word: 'DIARY', at: wt(73), handleAt: wt(75) });
      const send = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:1012px;font-size:34px;background:#9FF0CF">↗ "same as yesterday" wale dost ko bhejo</div>`);
      return (t) => { r(t); h.popIn(send, t, wt(81), 3, 0.25); };
    }],
  ],
  raccoon: [[0, 'shock'], [wt(8), 'facepalm'], [wt(14), 'r_cross'], [wt(24), 'shock'], [wt(30), 'laptop'], [wt(60), 'facepalm'], [wt(72), 'thumbs']],
  intern: [[0, null], [wt(14) - 0.15, 'p_smug', 1], [wt(25), 'p_explain'], [wt(60), 'p_smug'], [wt(72), 'p_celebrate'], [wt(81), 'p_smug']],
});
