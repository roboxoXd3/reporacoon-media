// Ep19 Ultimate Vocal Remover. Format 6 "before / after": left PEHLE (YouTube hunt), big wipe to AB (UVR splits the song). Hinglish.
const T = (i) => wt(i) - 0.1;
const MIC = (w, col = '#1d2340') => `<svg viewBox="0 0 100 160" width="${w}"><rect x="28" y="6" width="44" height="78" rx="22" fill="${col}"/><path d="M14 64 C 14 104, 86 104, 86 64" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round"/><line x1="50" y1="100" x2="50" y2="140" stroke="${col}" stroke-width="9" stroke-linecap="round"/><line x1="26" y1="148" x2="74" y2="148" stroke="${col}" stroke-width="9" stroke-linecap="round"/></svg>`;
const NOTE = (w, col) => `<svg viewBox="0 0 100 120" width="${w}"><path d="M38 92 V18 L86 8 V80" fill="none" stroke="${col}" stroke-width="10" stroke-linejoin="round"/><ellipse cx="26" cy="94" rx="20" ry="15" fill="${col}"/><ellipse cx="74" cy="84" rx="20" ry="15" fill="${col}"/></svg>`;
const WAVE = (w, col, seed = 1, n = 34) => { let p = ''; for (let i = 0; i < n; i++) { const a = 12 + Math.abs(Math.sin(i * 0.9 * seed) * 38 + Math.sin(i * 0.37 + seed) * 20); p += `<rect x="${i * 14}" y="${60 - a / 2}" width="8" height="${a}" rx="4" fill="${col}"/>`; } return `<svg viewBox="0 0 ${n * 14} 120" width="${w}">${p}</svg>`; };
SKIT({
  accent: [0, 4, 10, 11, 14, 15, 16, 17, 18, 21, 23, 28, 30, 33, 37, 40, 43, 45, 46, 48, 55, 58, 59, 61, 74, 75],
  panels: [
    // 1. PEHLE: YouTube hunt, results all X'd, 2 ghante
    [0, T(15), (l, h) => {
      h.board(l);
      const tag = h.el(l, `<div class="badge" style="left:110px;top:230px;background:${h.red};color:#fff">PEHLE</div>`);
      const w1 = h.words(l, [['Karaoke', 1, wt(4), h.red], ['track', 0, wt(5)], ['chahiye.', 0, wt(6)]], 330, 92);
      const search = h.el(l, `<div style="position:absolute;left:120px;right:120px;top:480px;height:96px;border-radius:48px;background:#fff;border:6px solid ${h.ink};display:flex;align-items:center;padding:0 34px;font-family:Sans;font-weight:700;font-size:40px;color:${h.ink};box-sizing:border-box">🔍&nbsp; <span class="q"></span></div>`);
      const q = search.querySelector('.q'); const QS = 'song karaoke version original';
      const res = [0, 1, 2].map((i) => h.el(l, `<div style="position:absolute;left:120px;right:120px;top:${600 + i * 100}px;height:86px;border-radius:22px;background:#e9e5d8;display:flex;align-items:center;gap:24px;padding:0 24px;box-sizing:border-box;font-family:Sans;font-weight:700;font-size:34px;color:#5b6075"><div style="width:120px;height:64px;border-radius:12px;background:#c9c3b0"></div>${['Karaoke (vocals ke saath 🙄)', 'Karaoke — 0:30 preview', 'Instrumental?? (galat gaana)'][i]}<div class="x" style="margin-left:auto;font-size:60px;color:${h.red};opacity:0">✗</div></div>`));
      const tm = h.el(l, `<div class="timer" style="left:640px;top:224px;font-size:56px;opacity:0">0:00</div>`);
      const st = h.el(l, `<div class="stamp" style="left:300px;top:895px;font-size:56px">SAB BEKAAR</div>`);
      return (t) => {
        h.popIn(tag, t, 0.05, -6); w1(t);
        const ks = eOut(prog(t, wt(8) - 0.2, wt(8) + 0.2)); search.style.opacity = ks; search.style.transform = `translateY(${(1 - ks) * 40}px)`;
        q.textContent = QS.slice(0, Math.floor(QS.length * prog(t, wt(8), wt(10))));
        res.forEach((e, i) => { const at = wt(10) + i * 0.25; h.popIn(e, t, at, 0, 0.22); e.querySelector('.x').style.opacity = prog(t, wt(13) + i * 0.12, wt(13) + i * 0.12 + 0.05); });
        if (t >= wt(10)) { tm.style.opacity = 1; const m = Math.min(120, Math.floor(prog(t, wt(10), wt(14)) * 120)); tm.textContent = `${m} min`; } else tm.style.opacity = 0;
        h.popIn(st, t, wt(14), -6, 0.22);
      };
    }],
    // 2. AB: big wipe, UVR name, two steps
    [T(15), T(24), (l, h) => {
      const pe = h.el(l, `<div style="position:absolute;left:60px;top:190px;width:960px;height:820px;border-radius:44px;background:#e9e5d8;overflow:hidden"><div class="badge" style="left:50px;top:40px;background:${h.red};color:#fff">PEHLE</div><div style="position:absolute;left:0;right:0;top:330px;text-align:center;font-family:Serif;font-weight:800;font-size:110px;color:#b9b3a0">2 ghante ✗</div></div>`);
      const ab = h.el(l, `<div style="position:absolute;left:60px;top:190px;width:960px;height:820px;border-radius:44px;background:linear-gradient(150deg,#1fd8a4,#0b7f6f);overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,.35)"></div>`);
      const bar = h.el(l, `<div style="position:absolute;top:170px;width:24px;height:860px;border-radius:12px;background:#FFC83D;box-shadow:0 0 40px #FFC83D"></div>`);
      const tag = h.el(l, `<div class="badge y" style="left:110px;top:230px">AB</div>`);
      const nm = h.words(l, [['Ultimate', 0, wt(16)], ['Vocal', 0, wt(17)], ['Remover', 1, wt(18), '#FFC83D']], 340, 104, '#fff', 'Sans');
      const steps = [['🎵 Gaana daalo', wt(19)], ['▶ Start dabao', wt(21)]].map(([s, at], i) => [h.el(l, `<div class="pill" style="position:absolute;left:${170 + i * 60}px;top:${620 + i * 130}px;font-size:56px;padding:20px 44px;border:6px solid ${h.ink}">${s}</div>`), at]);
      const bas = h.el(l, `<div class="stamp" style="left:600px;top:860px;background:#fff">BAS?!</div>`);
      const tap = ripple(l);
      return (t) => {
        const k = eIO(prog(t, T(15), T(15) + 0.5)); ab.style.clipPath = `inset(0 0 0 ${100 - 100 * k}%)`; bar.style.left = (60 + 960 * (1 - k) - 12) + 'px'; bar.style.opacity = k < 1 ? 1 : 0;
        pe.style.opacity = 1 - prog(t, T(15) + 0.4, T(15) + 0.6);
        h.popIn(tag, t, T(15) + 0.45, -6); nm(t); steps.forEach(([e, at], i) => h.popIn(e, t, at, i ? 4 : -4)); tap(t, wt(22), 400, 830); h.popIn(bas, t, wt(23), 8, 0.22);
      };
    }],
    // 3. The split: one song wave becomes two files
    [T(24), T(40), (l, h) => {
      h.board(l); h.kick(l, 'AI KA KAMAAL', 240);
      const song = h.el(l, `<div style="position:absolute;left:120px;top:300px;width:840px;height:170px;border-radius:30px;background:#fff;border:6px solid ${h.ink};box-sizing:border-box;display:flex;align-items:center;gap:20px;padding:0 26px">${NOTE(80, h.ink)}${WAVE(640, h.ink, 1.3, 46)}</div>`);
      const v = h.el(l, `<div style="position:absolute;left:100px;top:600px;width:420px;height:300px;border-radius:30px;background:#FFC83D;border:6px solid ${h.ink};box-sizing:border-box;padding:24px;font-family:Sans;font-weight:800;color:${h.ink}"><div style="display:flex;align-items:center;gap:16px;font-size:52px">${MIC(46)} Vocals</div><div style="margin-top:26px">${WAVE(360, h.ink, 2.1, 26)}</div><div style="font-size:30px;opacity:.7">vocals.wav</div></div>`);
      const m = h.el(l, `<div style="position:absolute;left:560px;top:600px;width:420px;height:300px;border-radius:30px;background:#9FF0CF;border:6px solid ${h.ink};box-sizing:border-box;padding:24px;font-family:Sans;font-weight:800;color:${h.ink}"><div style="display:flex;align-items:center;gap:16px;font-size:52px">${NOTE(50, h.ink)} Music</div><div style="margin-top:26px">${WAVE(360, h.ink, 0.6, 26)}</div><div style="font-size:30px;opacity:.7">instrumental.wav</div></div>`);
      const sv = h.svg(l, `<path d="M540 480 C 540 540, 310 540, 310 590" fill="none" stroke="${h.ink}" stroke-width="10" stroke-linecap="round"/><path d="M540 480 C 540 540, 770 540, 770 590" fill="none" stroke="${h.ink}" stroke-width="10" stroke-linecap="round"/>`);
      return (t) => {
        const k = eOut(prog(t, T(24), T(24) + 0.4)); song.style.opacity = k; song.style.transform = `translateY(${(1 - k) * -80}px)`;
        const sh = prog(t, wt(30), wt(30) + 0.5); song.style.transform += sh > 0 && sh < 1 ? ` translateX(${Math.sin(sh * 40) * 10 * (1 - sh)}px)` : '';
        h.stroke(sv.children[0], t, wt(30), 0.35); h.stroke(sv.children[1], t, wt(30), 0.35);
        h.popIn(v, t, wt(33), -4, 0.3); h.popIn(m, t, wt(37), 4, 0.3);
      };
    }],
    // 4. Screenshot + facts
    [T(40), T(52), (l, h) => {
      const sh = shot(l, 'uvr_shot.png', 682, 735, { x: 60, y: 200, w: 520, h: 780 }); sh.cam(341, 367, 682);
      const pills = [['Free', wt(40), '#FFC83D'], ['Open source', wt(41), '#9FF0CF'], ['MIT license', wt(43), '#fff'], ['Windows', wt(45), '#BFD0FF'], ['Mac', wt(46), '#BFD0FF'], ['Linux', wt(48), '#BFD0FF']]
        .map(([s, at, bg], i) => [h.el(l, `<div class="pill" style="position:absolute;left:620px;top:${230 + i * 125}px;font-size:46px;background:${bg};border:5px solid ${h.ink}">${s}</div>`), at]);
      footer(l, 'Ultimate Vocal Remover · MIT · screenshot: project README');
      return (t) => {
        const k = eOut(prog(t, T(40), T(40) + 0.45)); sh.el.style.opacity = k; sh.el.style.transform = `translateY(${(1 - k) * 120}px)`;
        const z = eIO(prog(t, wt(43), wt(45))); sh.cam(lerp(341, 341, z), lerp(367, 300, z), lerp(682, 560, z));
        pills.forEach(([e, at], i) => h.popIn(e, t, at, i % 2 ? 4 : -4, 0.25));
      };
    }],
    // 5. Singer main? + stamp
    [T(52), T(60), (l, h) => {
      h.board(l);
      const w1 = h.words(l, [['Sangeet', 0, wt(53)], ['ka', 0, wt(54)], ['singer:', 0, wt(55)]], 280, 90);
      const w2 = h.words(l, [['Intern', 1, wt(56), h.red]], 400, 130);
      const mic = h.el(l, `<div style="position:absolute;left:450px;top:530px">${MIC(180)}</div>`);
      const notes = [0, 1, 2].map((i) => h.el(l, `<div style="position:absolute;left:${230 + i * 260}px;top:560px;opacity:0">${NOTE(90, ['#E5352B', '#2443E8', '#0b7f6f'][i])}</div>`));
      const st = h.el(l, `<div class="stamp" style="left:150px;top:875px;font-size:62px">BHAGWAAN BACHAYE</div>`);
      return (t) => {
        w1(t); w2(t); h.popIn(mic, t, wt(55), -6, 0.3); mic.style.marginTop = Math.sin(t * 6) * 6 + 'px';
        notes.forEach((e, i) => { const k = prog(t, wt(56) + i * 0.15, wt(56) + i * 0.15 + 1.2); e.style.opacity = k > 0 && k < 1 ? 1 - k * 0.6 : 0; e.style.transform = `translateY(${-k * 120}px) rotate(${(i - 1) * 15}deg)`; });
        h.popIn(st, t, wt(58), -6, 0.22); const s2 = prog(t, wt(58), wt(58) + 0.6); l.style.transform = s2 > 0 && s2 < 1 ? `translateX(${Math.sin(s2 * 40) * 12 * (1 - s2)}px)` : '';
      };
    }],
    // 6. CTA
    [T(60), 99, (l, h) => {
      const r = h.cta(l, { h1: [['Ghar', 0, wt(60)], ['pe', 0, wt(60) + 0.15], ['karaoke', 0, wt(61)]], h2: [['ready.', 1, wt(62), '#FFC83D']], size2: 130, word: 'KARAOKE', at: wt(61), handleAt: wt(63) + 0.2 });
      const send = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:1010px;font-size:40px;background:#9FF0CF">↗ Mic chheen-ne wale dost ko bhejo 🎤</div>`);
      return (t) => { r(t); h.popIn(send, t, wt(65), 3, 0.25); };
    }],
  ],
  raccoon: [[0, null], [wt(15) - 0.15, 'r_present', 1], [wt(19), 'laptop'], [wt(24), 'point'], [wt(40), 'thumbs'], [wt(57), 'facepalm'], [wt(60), 'point'], [wt(65), 'phone']],
  intern: [[0, 'p_embar'], [wt(8), 'p_think'], [wt(13), 'p_embar'], [wt(23), 'p_shock'], [wt(33), 'p_think'], [wt(52), 'p_celebrate'], [wt(57), 'p_embar'], [wt(61), 'p_smug']],
});
