// Ep20 Concat. Format 4 "relatable dard": intern opens on the export-watermark pain, raccoon walks in with the fix. Hinglish.
const T = (i) => wt(i) - 0.1;
const CLAP = (w) => `<svg viewBox="0 0 120 110" width="${w}"><rect x="10" y="40" width="100" height="62" rx="10" fill="#fff"/><path d="M10 26 L104 8 L108 30 L14 48 Z" fill="#fff"/><path d="M30 22 L42 42 M56 17 L68 37 M82 12 L94 32" stroke="#6b3df2" stroke-width="9" stroke-linecap="round"/><path d="M50 60 L50 88 L76 74 Z" fill="#6b3df2"/></svg>`;
SKIT({
  accent: [4, 5, 6, 9, 10, 11, 13, 15, 22, 23, 24, 31, 33, 36, 37, 38, 39, 40, 41, 47, 49, 51, 53, 55, 57, 63, 64, 70, 76, 77],
  panels: [
    // 1. pain: export -> watermark -> popups
    [0, T(15), (l, h) => h.task(l, {
      kick: 'HAR CREATOR KA DARD',
      l1: [['Reel', 0, wt(1)], ['ready.', 0, wt(2)], ['Export...', 1, wt(4), h.red]],
      l2: [['aur', 0, wt(5)], ['WATERMARK.', 1, wt(6), h.red]],
      visual: (l) => {
        const vid = h.el(l, `<div style="position:absolute;left:100px;top:560px;width:400px;height:400px;border-radius:30px;background:linear-gradient(150deg,#ffb36b,#ff6f91 60%,#7b5cff);border:7px solid ${h.ink};overflow:hidden"><div style="position:absolute;left:150px;top:130px;width:0;height:0;border-left:120px solid rgba(255,255,255,.9);border-top:72px solid transparent;border-bottom:72px solid transparent"></div><div class="wm" style="position:absolute;left:-50px;top:300px;width:500px;text-align:center;font-family:Sans;font-weight:800;font-size:46px;color:rgba(255,255,255,.85);letter-spacing:4px;transform:rotate(-14deg);opacity:0">WATERMARK</div></div>`);
        const wm = vid.querySelector('.wm');
        const pops = [['Pro lo 👑', wt(9), '#FFC83D'], ['Account banao', wt(11), '#fff'], ['Upload karo ☁️', wt(13), '#fff']].map(([s, at, bg], i) => [h.el(l, `<div style="position:absolute;left:530px;top:${590 + i * 125}px;width:430px;padding:18px 22px;white-space:nowrap;border-radius:22px;background:${bg};border:6px solid ${h.ink};box-sizing:border-box;font-family:Sans;font-weight:800;font-size:42px;color:${h.ink};box-shadow:0 10px 0 rgba(0,0,0,.15)">${s}</div>`), at]);
        return (t) => {
          const k = eOut(prog(t, wt(1), wt(1) + 0.4)); vid.style.opacity = k; vid.style.transform = `translateY(${(1 - k) * 200}px) rotate(-2deg)`;
          const kw = eBack(prog(t, wt(6), wt(6) + 0.25)); wm.style.opacity = prog(t, wt(6), wt(6) + 0.05); wm.style.transform = `rotate(-14deg) scale(${2 - kw})`;
          pops.forEach(([e, at], i) => h.popIn(e, t, at, i % 2 ? 4 : -4, 0.25));
        };
      },
    })],
    // 2. "Concat use kar." / "Concat? Wo kya hai?"
    [T(15), T(22), (l, h) => {
      const w1 = h.words(l, [['Concat', 1, wt(15), '#FFC83D'], ['use', 0, wt(16)], ['kar.', 0, wt(17)]], 280, 120, '#fff');
      const lap = h.el(l, `<div style="position:absolute;left:250px;top:500px">${h.LAPTOP(560)}</div>`);
      const clap = h.el(l, `<div style="position:absolute;left:470px;top:560px">${CLAP(130)}</div>`);
      const bub = h.el(l, `<div style="position:absolute;left:150px;top:470px;width:170px;height:140px;border-radius:40px;background:#fff;border:7px solid ${h.ink};display:flex;align-items:center;justify-content:center;font-family:Serif;font-weight:800;font-size:96px;color:${h.ink}">?</div>`);
      return (t) => { w1(t); h.popIn(lap, t, wt(15) + 0.1, -3); h.popIn(clap, t, wt(16), 8); h.popIn(bub, t, wt(18), -8); };
    }],
    // 3. reveal
    [T(22), T(36), (l, h) => h.reveal(l, {
      kick: 'CAPCUT KA OPEN-SOURCE ALTERNATIVE',
      logo: `<svg viewBox="0 0 120 120" width="150"><rect x="16" y="30" width="40" height="60" rx="10" fill="#fff"/><rect x="64" y="30" width="40" height="60" rx="10" fill="#FFC83D"/><path d="M60 14 V106" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="10 9"/></svg>`,
      logoBg: 'linear-gradient(140deg,#7b5cff,#2a1a7a)', logoAt: wt(22), name: 'Concat', nameAt: wt(22) + 0.2, nameSize: 160,
      row1: [['Free', wt(22)], ['Open source', wt(23), '#FFC83D'], ['Video editor', wt(25)]],
      row2: [['GitHub: "open-source CapCut alternative"', wt(31)], ['AGPL-3.0', wt(34)]],
    })],
    // 4. real UI + feature cards
    [T(36), T(48), (l, h) => {
      const sh = shot(l, 'concat_shot.png', 1600, 890, { x: 50, y: 190, w: 980, h: 545 }); sh.cam(800, 445, 1600);
      const feats = [['💬 Auto-captions', wt(36), '#FFC83D'], ['🎤 Voice isolation', wt(37), '#9FF0CF'], ['🧍 Background removal', wt(39), '#FFB4A8'], ['🎞️ 4K export', wt(41), '#BFD0FF']];
      const fe = feats.map(([s, at, bg], i) => [h.el(l, `<div class="pill" style="position:absolute;left:${i % 2 ? 545 : 60}px;top:${770 + Math.floor(i / 2) * 100}px;font-size:38px;padding:12px 26px;background:${bg};border:5px solid ${h.ink}">${s}</div>`), at]);
      const off = h.el(l, `<div class="stamp" style="left:640px;top:200px;font-size:54px;background:rgba(255,255,255,.9)">OFFLINE ✓</div>`);
      footer(l, 'Concat · AGPL-3.0 · screenshot: project README');
      return (t) => {
        const k = eOut(prog(t, T(36), T(36) + 0.45)); sh.el.style.opacity = k; sh.el.style.transform = `translateY(${(1 - k) * 120}px)`;
        const K = [[wt(36), 800, 445, 1600], [wt(36) + 0.4, 800, 445, 1600], [wt(37) + 0.2, 800, 330, 900], [wt(39) - 0.1, 800, 330, 900], [wt(39) + 0.3, 1050, 640, 1150], [wt(43), 1050, 640, 1150], [wt(43) + 0.5, 800, 445, 1600]];
        let c = K[0].slice(1);
        for (let i = 0; i < K.length - 1; i++) { if (t >= K[i][0]) { const q = eIO(prog(t, K[i][0], K[i + 1][0])); c = [1, 2, 3].map((j) => lerp(K[i][j], K[i + 1][j], q)); } }
        sh.cam(c[0], c[1], c[2]);
        fe.forEach(([e, at], i) => h.popIn(e, t, at, i % 2 ? 4 : -4, 0.25));
        h.popIn(off, t, wt(47), 7, 0.22);
      };
    }],
    // 5. na watermark, na account, na subscription
    [T(48), T(54), (l, h) => {
      h.board(l); h.kick(l, 'CONCAT MEIN', 250);
      const items = [['Watermark', wt(49)], ['Account', wt(51)], ['Subscription', wt(53)]].map(([s, at], i) => {
        const e = h.el(l, `<div class="hand" style="left:170px;top:${360 + i * 190}px;font-size:110px;color:${h.ink}">${s}</div>`);
        const x = h.el(l, `<div style="position:absolute;left:860px;top:${370 + i * 190}px;font-family:Sans;font-weight:800;font-size:110px;color:${h.red}">✗</div>`);
        const ln = h.svg(l, `<line x1="160" y1="${430 + i * 190}" x2="${180 + s.length * 52}" y2="${425 + i * 190}" stroke="${h.red}" stroke-width="14" stroke-linecap="round"/>`);
        return [e, x, ln.children[0], at];
      });
      return (t) => items.forEach(([e, x, ln, at]) => { h.wipe(e, t, at - 0.35, 0.3); h.stroke(ln, t, at + 0.15, 0.2); h.popIn(x, t, at + 0.15, -10, 0.22); });
    }],
    // 6. captions bhi free?! / platforms
    [T(54), T(63), (l, h) => {
      const w1 = h.words(l, [['Captions', 0, wt(55)], ['bhi', 0, wt(56)], ['free?!', 1, wt(57), '#FFC83D']], 250, 120, '#fff');
      const st = h.el(l, `<div class="stamp" style="left:300px;top:430px;font-size:90px;background:rgba(255,255,255,.92)">HAAN, FREE</div>`);
      const pl = [['🍎 Mac', wt(59)], ['🪟 Windows', wt(60)], ['🐧 Linux', wt(61)], ['🤖 Android', wt(62)]].map(([s, at], i) => [h.el(l, `<div class="pill" style="position:absolute;left:${i % 2 ? 560 : 120}px;top:${680 + Math.floor(i / 2) * 130}px;font-size:50px;border:5px solid ${h.ink}">${s}</div>`), at]);
      return (t) => {
        w1(t); h.popIn(st, t, wt(58), -6, 0.22); pl.forEach(([e, at], i) => h.popIn(e, t, at, i % 2 ? 5 : -5, 0.25));
        const sh = prog(t, wt(58), wt(58) + 0.6); l.style.transform = sh > 0 && sh < 1 ? `translateX(${Math.sin(sh * 40) * 12 * (1 - sh)}px)` : '';
      };
    }],
    // 7. CTA
    [T(63), 99, (l, h) => {
      const r = h.cta(l, { h1: [['Edit', 0, wt(63)], ['karo,', 0, wt(63) + 0.1]], h2: [['watermark', 1, wt(64), '#FFC83D'], ['nahi.', 0, wt(64) + 0.15]], size2: 110, word: 'EDIT', at: wt(64) + 0.1, handleAt: wt(66) });
      const send = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:1010px;font-size:38px;background:#9FF0CF">↗ watermark crop karne wale dost ko bhejo</div>`);
      return (t) => { r(t); h.popIn(send, t, wt(70), 3, 0.25); };
    }],
  ],
  raccoon: [[0, null], [wt(15) - 0.15, 'r_cross', 1], [wt(16), 'point'], [wt(22), 'r_present'], [wt(36), 'laptop'], [wt(48), 'r_cross'], [wt(58), 'thumbs'], [wt(63), 'point'], [wt(68), 'phone']],
  intern: [[0, 'p_embar'], [wt(9), 'p_shock'], [wt(18), 'p_think'], [wt(36), 'p_shock'], [wt(48), 'p_smug'], [wt(54), 'p_shock'], [wt(59), 'p_celebrate']],
});
