// Ep24 three Android apps. Format 5 "cheat-code list": intern opens with "phone itna smooth kaise?", then one quick beat per app with a 1/3, 2/3, 3/3 counter.
const T = (i) => wt(i) - 0.1;
const badge = (l, h, n) => h.el(l, `<div style="position:absolute;left:60px;top:190px;padding:6px 26px;border-radius:999px;background:#FFC83D;border:6px solid ${h.ink};font-family:Mono;font-weight:800;font-size:44px;color:${h.ink}">${n}/3</div>`);
const title = (l, h, name, lic) => h.el(l, `<div style="position:absolute;left:250px;right:40px;top:178px;font-family:Sans;font-weight:800;font-size:80px;color:#fff;white-space:nowrap">${name} <span style="font-size:34px;vertical-align:middle;padding:6px 16px;border-radius:999px;background:#fff;color:${h.ink}">${lic}</span></div>`);
const pillRow = (l, h, top, items) => {
  const row = h.el(l, `<div style="position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center;gap:12px"></div>`);
  return items.map(([s, at, bg]) => { const e = $(`<div class="pill" style="font-size:38px;padding:10px 22px;background:${bg || '#fff'}">${s}</div>`); row.appendChild(e); return [e, at]; });
};
SKIT({
  accent: [4, 8, 9, 10, 12, 13, 17, 26, 28, 33, 39, 46, 48, 50, 55, 56, 57, 60, 62, 64, 65, 66, 67, 68, 69, 71],
  panels: [
    [0, T(15), (l, h) => {
      const ph = h.el(l, `<div style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:600px;font-size:220px">📱</div>`);
      const sp = [[300, 640], [760, 600], [330, 900], [740, 880]].map(([x, y]) => h.el(l, `<div style="position:absolute;left:${x}px;top:${y}px;font-size:80px">✨</div>`));
      const q = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:1000px;font-size:52px;background:#FFC83D">itna smooth?! 🤯</div>`);
      const w1 = h.words(l, [['3', 1, wt(8), '#FFC83D'], ['free', 0, wt(9)], ['Android', 0, wt(10)], ['apps', 0, wt(11)]], 300, 110, '#fff');
      const w2 = h.words(l, [['=', 0, wt(12)], ['cheat', 1, wt(12), '#9FF0CF'], ['codes', 1, wt(13), '#9FF0CF']], 450, 110, '#fff');
      return (t) => {
        h.popIn(ph, t, 0.05, -6);
        sp.forEach((e, i) => h.popIn(e, t, 0.25 + i * 0.12, 0, 0.18));
        h.popIn(q, t, wt(4), 3, 0.22);
        w1(t); w2(t);
      };
    }],
    [T(15), T(37), (l, h) => {
      const b = badge(l, h, 1); const ti = title(l, h, 'Obtainium', 'GPL-3.0'); ti.style.fontSize = '72px';
      const sh = shot(l, 'obt_shot.png', 1080, 2400, { x: 140, y: 300, w: 800, h: 500 }); sh.cam(540, 700, 1080);
      const r1 = pillRow(l, h, 830, [['🐙 GitHub', wt(26)], ['🤖 F-Droid', wt(28)]]);
      const r2 = pillRow(l, h, 915, [['🔔 Naya release = notification', wt(33), '#9FF0CF']]);
      footer(l, 'Obtainium · GPL-3.0 · screenshot: project README');
      return (t) => {
        h.popIn(b, t, T(15) + 0.05, -4); h.popIn(ti, t, wt(17) - 0.2, 0, 0.25);
        sh.el.style.opacity = eOut(prog(t, T(15), T(15) + 0.4));
        const z = eIO(prog(t, wt(30), wt(33))); sh.cam(lerp(540, 600, z), lerp(700, 560, z), lerp(1080, 760, z));
        [...r1, ...r2].forEach(([e, at]) => h.popIn(e, t, at, 3, 0.22));
      };
    }],
    [T(37), T(53), (l, h) => {
      const b = badge(l, h, 2); const ti = title(l, h, 'Hail', 'GPL-3.0');
      const sh = shot(l, 'hail_shot.png', 1080, 2160, { x: 140, y: 300, w: 800, h: 500 }); sh.cam(540, 650, 1080);
      const ice = h.el(l, `<div style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:470px;font-size:200px">❄️</div>`);
      const r1 = pillRow(l, h, 830, [['🧠 RAM', wt(48)], ['🔋 Battery', wt(50)]]);
      const note = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:920px;font-size:32px;background:#fff">⚙️ Shizuku ya root chahiye</div>`);
      footer(l, 'Hail · GPL-3.0 · screenshot: project README');
      return (t) => {
        h.popIn(b, t, T(37) + 0.05, 4); h.popIn(ti, t, wt(39) - 0.2, 0, 0.25);
        sh.el.style.opacity = eOut(prog(t, T(37), T(37) + 0.4));
        const f = prog(t, wt(46), wt(47)); sh.el.style.filter = `saturate(${1 - 0.8 * f}) hue-rotate(${-20 * f}deg)`;
        h.popIn(ice, t, wt(46), -8);
        r1.forEach(([e, at]) => h.popIn(e, t, at, 3, 0.22));
        h.popIn(note, t, wt(51), 0, 0.22);
      };
    }],
    [T(53), T(65), (l, h) => {
      const b = badge(l, h, 3); const ti = title(l, h, 'Organic Maps', 'Apache-2.0'); ti.style.fontSize = '64px';
      const sh = shot(l, 'om_shot.png', 1440, 3040, { x: 140, y: 300, w: 800, h: 500 }); sh.cam(720, 1100, 1440);
      const r1 = pillRow(l, h, 830, [['📴 Offline', wt(57)], ['🧭 Navigation', wt(60)]]);
      const r2 = pillRow(l, h, 915, [['🚫 Ads', wt(61), '#9FF0CF'], ['🚫 Tracking', wt(63), '#9FF0CF']]);
      footer(l, 'Organic Maps · Apache-2.0 · screenshot: project README');
      return (t) => {
        h.popIn(b, t, T(53) + 0.05, -4); h.popIn(ti, t, wt(55) - 0.2, 0, 0.25);
        sh.el.style.opacity = eOut(prog(t, T(53), T(53) + 0.4));
        const z = eIO(prog(t, wt(57), wt(61))); sh.cam(lerp(720, 760, z), lerp(1100, 1250, z), lerp(1440, 1100, z));
        [...r1, ...r2].forEach(([e, at]) => h.popIn(e, t, at, 3, 0.22));
      };
    }],
    [T(65), 99, (l, h) => {
      const r = h.cta(l, { h1: [['Teeno', 0, wt(65)], ['free,', 0, wt(66)]], h2: [['teeno', 1, wt(67), '#FFC83D'], ['open', 1, wt(68), '#FFC83D'], ['source.', 1, wt(69), '#FFC83D']], size2: 96, word: 'ANDROID', at: wt(70), handleAt: wt(72) });
      const sd = h.el(l, `<div class="pill" style="position:absolute;left:0;right:0;margin:auto;width:max-content;top:1015px;font-size:40px;background:#9FF0CF">📲 Us dost ko bhejo jiska phone hang hota hai</div>`);
      return (t) => { r(t); h.popIn(sd, t, wt(73), 3, 0.25); };
    }],
  ],
  intern: [[0, 'p_shock'], [wt(12), 'p_think'], [wt(33), 'p_celebrate'], [wt(36), 'p_smug'], [wt(46), 'p_shock'], [wt(53), 'p_think'], [wt(62), 'p_celebrate']],
  raccoon: [[0, null], [wt(8) - 0.15, 'phone', 1], [wt(15), 'r_present'], [wt(22), 'point'], [wt(39), 'r_present'], [wt(46), 'point'], [wt(55), 'r_present'], [wt(57), 'phone'], [wt(65), 'thumbs'], [wt(70), 'wave']],
});
