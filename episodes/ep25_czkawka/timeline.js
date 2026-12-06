// Ep25 Krokiet (qarmin/czkawka). Format 6 "before / after": left PEHLE (hand-deleting duplicate photos), big wipe to AB (one scan). Hinglish.
const T = (i) => wt(i) - 0.1;
const PHOTO = (w, hue = 200) => `<svg viewBox="0 0 120 96" width="${w}"><rect x="3" y="3" width="114" height="90" rx="12" fill="hsl(${hue},70%,86%)" stroke="#1d2340" stroke-width="6"/><circle cx="36" cy="32" r="11" fill="#FFC83D"/><path d="M10 84 L46 48 L70 70 L86 56 L112 84 Z" fill="hsl(${hue},45%,45%)"/></svg>`;
const CLOUD = (w, col = '#fff') => `<svg viewBox="0 0 160 110" width="${w}"><path d="M40 96 C 12 96, 8 60, 34 54 C 32 26, 70 16, 84 38 C 96 20, 132 28, 128 56 C 154 58, 152 96, 124 96 Z" fill="${col}" stroke="#1d2340" stroke-width="7" stroke-linejoin="round"/><path d="M80 82 V52 M66 64 L80 50 L94 64" fill="none" stroke="#1d2340" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
SKIT({
  accent: [3, 4, 10, 11, 18, 19, 22, 25, 28, 31, 33, 37, 39, 43, 45, 46, 50, 53, 59, 62, 63, 65, 73],
  panels: [
    // 1. PEHLE: same photo five times, delete one by one, 3 ghante
    [0, T(21), (l, h) => {
      h.board(l);
      const tag = h.el(l, `<div class="badge" style="left:110px;top:230px;background:${h.red};color:#fff">PEHLE</div>`);
      const w1 = h.words(l, [['Storage', 0, wt(3)], ['full.', 1, wt(4), h.red]], 330, 100);
      const names = ['IMG_2031.jpg', 'IMG_2031 (1).jpg', 'IMG_2031 (2).jpg', 'IMG_2031 copy.jpg', 'IMG_2031 (3).jpg'];
      const files = names.map((n, i) => h.el(l, `<div style="position:absolute;left:${110 + (i % 3) * 290}px;top:${480 + Math.floor(i / 3) * 240}px;width:270px;text-align:center;font-family:Sans;font-weight:700;font-size:26px;color:${h.ink}">${PHOTO(170, 200)}<div style="margin-top:6px">${n}</div><div class="x" style="position:absolute;left:0;right:0;top:-10px;font-size:150px;line-height:1;color:${h.red};opacity:0">✗</div></div>`));
      const cnt = h.el(l, `<div class="pill" style="position:absolute;left:690px;top:720px;font-size:46px;background:#FFB4A8;border:5px solid ${h.ink};opacity:0">5 baar!</div>`);
      const tm = h.el(l, `<div class="timer" style="left:640px;top:224px;font-size:56px;opacity:0">0 min</div>`);
      const st = h.el(l, `<div class="stamp" style="left:230px;top:900px;font-size:58px">TEEN GHANTE GAYE</div>`);
      const tap = ripple(l);
      return (t) => {
        h.popIn(tag, t, 0.05, -6); w1(t);
        files.forEach((e, i) => { h.popIn(e, t, wt(7) + i * 0.17, i % 2 ? 4 : -4, 0.25); e.querySelector('.x').style.opacity = prog(t, wt(16) + i * 0.22, wt(16) + i * 0.22 + 0.05); });
        h.popIn(cnt, t, wt(10), 6, 0.25);
        tap(t, wt(14), 250, 560); tap(t, wt(16), 540, 560);
        if (t >= wt(12)) { tm.style.opacity = 1; tm.textContent = `${Math.floor(prog(t, wt(12), wt(19)) * 180)} min`; } else tm.style.opacity = 0;
        h.popIn(st, t, wt(18), -6, 0.22);
      };
    }],
    // 2. AB: big wipe, Krokiet, two steps
    [T(21), T(28), (l, h) => {
      const pe = h.el(l, `<div style="position:absolute;left:60px;top:190px;width:960px;height:820px;border-radius:44px;background:#e9e5d8;overflow:hidden"><div class="badge" style="left:50px;top:40px;background:${h.red};color:#fff">PEHLE</div><div style="position:absolute;left:0;right:0;top:330px;text-align:center;font-family:Serif;font-weight:800;font-size:110px;color:#b9b3a0">3 ghante ✗</div></div>`);
      const ab = h.el(l, `<div style="position:absolute;left:60px;top:190px;width:960px;height:820px;border-radius:44px;background:linear-gradient(150deg,#ff9f45,#c2410c);overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,.35)"></div>`);
      const bar = h.el(l, `<div style="position:absolute;top:170px;width:24px;height:860px;border-radius:12px;background:#FFC83D;box-shadow:0 0 40px #FFC83D"></div>`);
      const tag = h.el(l, `<div class="badge y" style="left:110px;top:230px">AB</div>`);
      const nm = h.words(l, [['Krokiet', 1, wt(22), '#fff']], 340, 140, '#fff', 'Sans');
      const sub = h.el(l, `<div style="position:absolute;left:0;right:0;top:500px;text-align:center;font-family:Sans;font-weight:700;font-size:38px;color:rgba(255,255,255,.85)">Czkawka project ka naya app</div>`);
      const steps = [['📁 Folder chuno', wt(23)], ['🔍 Scan dabao', wt(25)]].map(([s, at], i) => [h.el(l, `<div class="pill" style="position:absolute;left:${170 + i * 60}px;top:${620 + i * 130}px;font-size:56px;padding:20px 44px;border:6px solid ${h.ink}">${s}</div>`), at]);
      const bas = h.el(l, `<div class="stamp" style="left:600px;top:870px;background:#fff">BAS?!</div>`);
      const tap = ripple(l);
      return (t) => {
        const k = eIO(prog(t, T(21), T(21) + 0.5)); ab.style.clipPath = `inset(0 0 0 ${100 - 100 * k}%)`; bar.style.left = (60 + 960 * (1 - k) - 12) + 'px'; bar.style.opacity = k < 1 ? 1 : 0;
        pe.style.opacity = 1 - prog(t, T(21) + 0.4, T(21) + 0.6);
        h.popIn(tag, t, T(21) + 0.45, -6); nm(t); h.popIn(sub, t, wt(22) + 0.3, 0, 0.25);
        steps.forEach(([e, at], i) => h.popIn(e, t, at, i ? 4 : -4)); tap(t, wt(25) + 0.2, 460, 830); h.popIn(bas, t, wt(27), 8, 0.22);
      };
    }],
    // 3. One scan finds everything: checklist
    [T(28), T(45), (l, h) => {
      h.board(l); h.kick(l, 'EK SCAN, SAB MILA', 240);
      const rows = [['🗂️', 'Duplicate files', wt(28), '#FFC83D'], ['🖼️', 'Milti-julti photos', wt(30), '#9FF0CF'], ['🐘', 'Sabse bade files', wt(36), '#BFD0FF'], ['📂', 'Khaali folders', wt(39), '#FFB4A8']]
        .map(([ic, s, at, bg], i) => [h.el(l, `<div style="position:absolute;left:110px;right:110px;top:${310 + i * 135}px;height:112px;border-radius:28px;background:${bg};border:6px solid ${h.ink};box-sizing:border-box;display:flex;align-items:center;gap:26px;padding:0 30px;font-family:Sans;font-weight:800;font-size:54px;color:${h.ink}"><span style="font-size:58px">${ic}</span><span${i === 1 ? ' style="margin-top:-22px"' : ''}>${s}</span><span style="margin-left:auto;font-size:60px">✓</span></div>`), at]);
      const note = h.el(l, `<div style="position:absolute;left:228px;top:518px;font-family:Sans;font-weight:700;font-size:28px;color:${h.ink};opacity:0">resolution alag ho, phir bhi ✓</div>`);
      const st = h.el(l, `<div class="stamp" style="left:300px;top:880px;font-size:66px">EK LIST MEIN</div>`);
      return (t) => {
        rows.forEach(([e, at], i) => { const k = eOut(prog(t, at - 0.05, at + 0.3)); e.style.opacity = prog(t, at - 0.05, at); e.style.transform = `translateX(${(1 - k) * (i % 2 ? 300 : -300)}px)`; });
        note.style.opacity = prog(t, wt(33), wt(33) + 0.15); h.popIn(st, t, wt(41), -6, 0.22);
      };
    }],
    // 4. Real screenshot + facts
    [T(45), T(55), (l, h) => {
      const sh = shot(l, 'krokiet_shot.png', 1800, 975, { x: 40, y: 200, w: 1000, h: 542 }); sh.cam(900, 487, 1800);
      const pills = [['Free', wt(45), '#FFC83D'], ['Open source', wt(46), '#9FF0CF'], ['Internet access: nahi', wt(50), '#fff'], ['Windows · Mac · Linux', wt(52), '#BFD0FF']]
        .map(([s, at, bg], i) => [h.el(l, `<div class="pill" style="position:absolute;left:${i % 2 ? 540 : 70}px;top:${790 + Math.floor(i / 2) * 105}px;font-size:${i > 1 ? 38 : 46}px;background:${bg};border:5px solid ${h.ink}">${s}</div>`), at]);
      footer(l, 'Krokiet / Czkawka · GPL-3.0 + MIT · screenshot: project README');
      return (t) => {
        const k = eOut(prog(t, T(45), T(45) + 0.45)); sh.el.style.opacity = k; sh.el.style.transform = `translateY(${(1 - k) * 120}px)`;
        const z = eIO(prog(t, wt(46), wt(49))); sh.cam(lerp(900, 560, z), lerp(487, 300, z), lerp(1800, 1100, z));
        pills.forEach(([e, at], i) => h.popIn(e, t, at, i % 2 ? 4 : -4, 0.25));
      };
    }],
    // 5. Upload? Kahin nahi.
    [T(55), T(64), (l, h) => {
      h.board(l);
      const w1 = h.words(l, [['Photos', 0, wt(57)], ['upload', 1, wt(59), h.red], ['hoti?', 0, wt(61)]], 280, 96);
      const cl = h.el(l, `<div style="position:absolute;left:340px;top:450px">${CLOUD(400)}</div>`);
      const x = h.svg(l, `<line x1="330" y1="440" x2="750" y2="760" stroke="${h.red}" stroke-width="26" stroke-linecap="round"/><line x1="750" y1="440" x2="330" y2="760" stroke="${h.red}" stroke-width="26" stroke-linecap="round"/>`);
      const st = h.el(l, `<div class="stamp" style="left:290px;top:880px;font-size:70px">KAHIN NAHI</div>`);
      return (t) => {
        w1(t); h.popIn(cl, t, wt(58), -4, 0.3); cl.style.marginTop = Math.sin(t * 4) * 8 + 'px';
        h.stroke(x.children[0], t, wt(62), 0.18); h.stroke(x.children[1], t, wt(62) + 0.12, 0.18);
        h.popIn(st, t, wt(63), -6, 0.22); const s2 = prog(t, wt(63), wt(63) + 0.6); l.style.transform = s2 > 0 && s2 < 1 ? `translateX(${Math.sin(s2 * 40) * 12 * (1 - s2)}px)` : '';
      };
    }],
    // 6. CTA
    [T(64), 99, (l, h) => {
      const r = h.cta(l, { h1: [['Storage', 0, wt(64)], ['wapas', 0, wt(65)]], h2: [['free.', 1, wt(66), '#FFC83D']], size2: 130, word: 'SPACE', at: wt(65), handleAt: wt(68) + 0.2 });
      const send = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:880px;font-size:38px;background:#9FF0CF;z-index:5">↗ "Storage full" wale dost ko bhejo</div>`);
      return (t) => { r(t); h.popIn(send, t, wt(70), 3, 0.25); };
    }],
  ],
  raccoon: [[0, null], [wt(21) - 0.15, 'r_present', 1], [wt(23), 'laptop'], [wt(28), 'point'], [wt(45), 'thumbs'], [wt(62), 'r_cross'], [wt(64), 'point'], [wt(69), 'phone']],
  intern: [[0, 'p_embar'], [wt(12), 'p_think'], [wt(18), 'p_embar'], [wt(27), 'p_shock'], [wt(36), 'p_think'], [wt(55), 'p_think'], [wt(62), 'p_celebrate'], [wt(69), 'p_smug']],
});
