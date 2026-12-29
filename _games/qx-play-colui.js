/* 群星议会 — 三英模式：阵法技 / 威慑技的牌匾与按钮、开场紫火吞边框、技能三选一窗口与亮出 */
(function () {
  const QX = window.QXUI; if (!QX || !QX.Table) return; const T = QX.Table, P = T.prototype; const E = window.QXEngine;
  // 三英模式的身份小圆标：用三英模式身份牌的图案（座位上、结算窗口里都用这一套）
  const COL_BADGE = { 'seat/badge-vanguard.png': 'qxi/7ce6d42dc27ac5.webp', 'seat/badge-mainstay.png': 'qxi/55d37341c24b3d.webp', 'seat/badge-general.png': 'qxi/3299ddaee62def.webp', 'seat/badge-fiend.png': 'qxi/cb7ec394ee5a6e.webp' };
  { const oa = P.asset; P.asset = function (path) { return COL_BADGE[path] || oa.call(this, path); }; }
  const ART = window.QX_COL_ART = {"formation": {"zh": "qxi/9ce7cf2a7eacff.webp", "en": "qxi/640956221815c3.webp", "boxZh": [24.69, 83.61, 13.09, 25.33, 98.33, 34], "boxEn": [24.69, 129.61, 13.09, 25.33, 144.33, 34], "bt": "qxi/eec8eb7ea640d4.webp", "cap": 22.68}, "menace": {"zh": "qxi/7f95777309d18f.webp", "en": "qxi/19438d6feaf5c0.webp", "boxZh": [21.79, 80.82, 11.9, 25.16, 98.33, 34], "boxEn": [21.79, 126.82, 13.0, 26.26, 144.33, 34], "bt": "qxi/effb3174a1a460.webp", "cap": 21.0}};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sleep = ms => new Promise(r => setTimeout(() => { const P = window.QX_PAUSE; if (!P || !P.on) r(); else P.waits.push(r); }, ms));
  // 技能名牌匾：hvPlaque 按「类别-语言」取图和文字框
  const opq = P.hvPlaques; P.hvPlaques = function () { const o = opq.call(this); if (!o['formation-zh']) for (const k of ['formation', 'menace']) { o[k + '-zh'] = [ART[k].boxZh, ART[k].zh]; o[k + '-en'] = [ART[k].boxEn, ART[k].en]; } return o; };


  // ── 三英模式的身份牌：先锋 / 中坚 / 大将（银色）与魔将 ──
  const IDC = window.QX_COL_ID = {"vanguard-zh": "qxi/b0bd5182844703.webp", "vanguard-zh-small": "qxi/c9e3281588276e.webp", "vanguard-en": "qxi/0d1707500051ca.webp", "vanguard-en-small": "qxi/4d16f8fa2a5f25.webp", "mainstay-zh": "qxi/520efd2ba90eb6.webp", "mainstay-zh-small": "qxi/ad209a1a091342.webp", "mainstay-en": "qxi/0afc36b52c8e4a.webp", "mainstay-en-small": "qxi/bbb139c6ff443d.webp", "general-zh": "qxi/32d32bd1f91fc0.webp", "general-zh-small": "qxi/b4af756146dcde.webp", "general-en": "qxi/80306d3f732992.webp", "general-en-small": "qxi/ded3f6afdcfd4d.webp", "fiend-zh": "qxi/f0e20126b0e73d.webp", "fiend-zh-small": "qxi/25e52bd1cfaa43.webp", "fiend-en": "qxi/7aff24ae585204.webp", "fiend-en-small": "qxi/9d889b45e1cffa.webp"};
  const oid = P.idSrc; P.idSrc = function (role, big) { const k = role + '-' + this.lang + (big ? '' : '-small'); return IDC[k] || oid.call(this, role, big); };

  // ── 开局动画：魔将身份牌冲击魔将座位 → 边框魔化 → 三张盟军身份牌同时亮出，各自飞向座位（你的那张缩进身份标签）──
  const oIntro = P.intro;
  P.intro = async function (tok) {
    const g = this.g; if (!g || !g.colossus) return oIntro.call(this, tok);
    const mult = this.animMult(); if (!mult) return;
    const f = g.players.find(p => p.role === 'fiend'); const allies = g.players.filter(p => p.role !== 'fiend');
    this.introHold = new Set(allies.map(p => p.seat)); this.fiendMarked = false;
    try {
      this.render(); await sleep(300); if (tok !== this.token) return;
      await this.colFiendCard(f.seat, tok); if (tok !== this.token) return; if (this.badgeOn) { this.badgeOn.add(f.seat); this.render(); }
      await this.fiendMarkFx(f.seat, mult); if (tok !== this.token) return;
      this.fiendMarked = true; this.render(); await sleep(250);
      await this.colAllyCards(allies, tok);
    } finally { if (tok === this.token) { this.introHold = null; this.fiendMarked = true; this.render(); } }
  };
  const W0 = 200, H0 = 300;
  const mkCard = (fx, src, x, y) => { const el = document.createElement('div'); el.className = 'qx-intro'; el.style.width = W0 + 'px'; el.style.height = H0 + 'px'; el.innerHTML = `<div class="qx-inr"><img class="qx-inf" src="${src}" alt=""></div>`; el.style.transform = `translate(${x}px,${y}px)`; fx.appendChild(el); return el; };
  P.colFiendCard = async function (seat, tok) {
    const fx = this.$('.qx-fx'); const cx = this.bw() / 2 - W0 / 2, cy = 250 - H0 / 2;
    const el = mkCard(fx, this.idSrc('fiend', true), cx, cy); el.classList.add('qx-idfiend');
    await el.animate([{ opacity: 0, transform: `translate(${cx}px,${cy + 40}px) scale(.6)`, filter: 'brightness(2.2)' }, { opacity: 1, transform: `translate(${cx}px,${cy}px) scale(1.08)`, filter: 'brightness(1.3)', offset: .7 }, { opacity: 1, transform: `translate(${cx}px,${cy}px) scale(1)`, filter: 'none' }], { duration: 560, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'both' }).finished;
    await sleep(900); if (tok !== this.token) { el.remove(); return; }
    const pe = this.porEl(seat); const r = pe ? this.rel(pe) : { x: cx, y: cy, w: W0, h: H0 };
    const s1 = r.w / W0, tx = r.x + r.w / 2 - W0 / 2, ty = r.y + r.h / 2 - H0 / 2;
    // 先往后一收蓄力，再加速撞向座位
    await el.animate([{ transform: `translate(${cx}px,${cy}px) scale(1) rotate(0deg)` }, { transform: `translate(${cx}px,${cy - 18}px) scale(1.12) rotate(-4deg)`, offset: .3 }, { transform: `translate(${tx}px,${ty}px) scale(${s1}) rotate(2deg)` }], { duration: 620, easing: 'cubic-bezier(.55,0,.9,.4)', fill: 'both' }).finished;
    el.remove();
    this.colImpact(r);
    const sw = pe && pe.closest('.qx-sw'); const tgt = pe || sw; if (tgt) tgt.animate([{ transform: 'none' }, { transform: 'translate(-5px,3px) scale(.97)' }, { transform: 'translate(4px,-3px)' }, { transform: 'translate(-2px,2px)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
    await sleep(520);
  };
  // 紫色冲击：一次爆闪、两道扩散的冲击环、一圈向外迸射的紫色火星
  P.colImpact = function (r) {
    const fx = this.$('.qx-fx'); const cx = r.x + r.w / 2, cy = r.y + r.h / 2; const R = Math.max(r.w, r.h);
    const el = document.createElement('div'); el.className = 'qx-imp'; el.style.left = cx + 'px'; el.style.top = cy + 'px'; el.style.setProperty('--R', R + 'px');
    let sp = ''; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283 + Math.random() * .2, d = R * (.55 + Math.random() * .5); sp += `<b style="--dx:${(Math.cos(a) * d).toFixed(1)}px;--dy:${(Math.sin(a) * d).toFixed(1)}px;--dl:${(Math.random() * 90) | 0}ms;--sz:${(2 + Math.random() * 4).toFixed(1)}px"></b>`; }
    el.innerHTML = `<i class="qx-impf"></i><i class="qx-impr"></i><i class="qx-impr qx-impr2"></i>${sp}`;
    fx.appendChild(el); setTimeout(() => el.remove(), 1400);
  };
  P.colAllyCards = async function (allies, tok) {
    const fx = this.$('.qx-fx'); const n = allies.length, K = this.pt ? .8 : 1, gap = this.pt ? 14 : 36, cw = W0 * K, tw = n * cw + (n - 1) * gap; const x0 = this.bw() / 2 - tw / 2 - (W0 - cw) / 2, cy = 250 - H0 / 2;   // 手机竖屏：三张牌缩到八成，刚好并排放得下
    const els = allies.map((p, i) => { const x = x0 + i * (cw + gap); const el = mkCard(fx, this.idSrc(p.role, true), x, cy); el._x = x; return el; });
    await Promise.all(els.map((el, i) => el.animate([{ opacity: 0, transform: `translate(${el._x}px,${cy + 40}px) scale(${.7 * K})` }, { opacity: 1, transform: `translate(${el._x}px,${cy}px) scale(${K})` }], { duration: 460, delay: i * 120, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'both' }).finished));
    await sleep(1100); if (tok !== this.token) { els.forEach(e => e.remove()); return; }
    await Promise.all(allies.map(async (p, i) => {
      const el = els[i]; const pe = this.porEl(p.seat); const mine = p.seat === this.me;
      const bd = mine && pe && pe.querySelector('.qx-sbadge'); const tr = bd ? this.rel(bd) : pe ? this.rel(pe) : { x: el._x, y: cy, w: W0, h: H0 };
      const s1 = mine && bd ? tr.w / W0 : tr.w / W0 * .7; const tx = tr.x + tr.w / 2 - W0 / 2, ty = tr.y + tr.h / 2 - H0 / 2;
      await el.animate([{ transform: `translate(${el._x}px,${cy}px) scale(${K})`, opacity: 1 }, { transform: `translate(${tx}px,${ty}px) scale(${s1})`, opacity: 1, offset: .82 }, { transform: `translate(${tx}px,${ty}px) scale(${s1 * .85})`, opacity: 0 }], { duration: 820, delay: i * 90, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'both' }).finished;
      el.remove(); if (this.badgeOn) this.badgeOn.add(p.seat); if (this.introHold) { this.introHold.delete(p.seat); this.render(); }
      const b = this.porEl(p.seat) && this.porEl(p.seat).querySelector('.qx-sbadge'); if (b) b.animate([{ transform: 'scale(1.7)', filter: 'brightness(2)' }, { transform: 'none', filter: 'none' }], { duration: 500 });
    }));
  };
  // ── 技能三选一窗口：和选将框同样的外框，三张技能卡横排，选中金色流光，下面一个确定 ──
  P.boostPickHTML = function (req) {
    const Tx = this.T, t = Tx.t, zh = this.lang === 'zh', x = (a, b) => zh ? a : b; const men = req.reason === 'menacePick'; const cat = men ? 'menace' : 'formation';
    const sel = this.skSel && req.options.includes(this.skSel) ? this.skSel : null; const me = this.g.p(this.me);
    const card = id => { const d = E.SKILLS[id] || {}; const tk = this.skTagKey(d);
      return `<div class="qx-bsc qx-bsc-${cat}${sel === id ? ' qx-on' : ''}" data-skpk="${id}"><div class="qx-bscpq">${this.hvPlaque(cat, Tx.skillName(id))}</div><div class="qx-bsctg"><i class="qx-tg qx-tg-${tk}"><span class="qx-tgt">${esc(this.skTagText(d))}</span></i>${this.skTag2(tk, 'qx-tg ')}</div><p>${esc(Tx.skillDesc(id))}</p></div>`; };
    const taken = (req.taken || []).filter(Boolean);
    const sub = men ? x('你的威慑技对所有盟军生效，选定后所有人都会看到。', 'Your Menace skill works against every Ally, and everyone will see your choice.')
      : x('阵法技对所有盟军生效，三名盟军的阵法技不会重复。', 'Your Formation skill helps every Ally. No two Allies share the same one.');
    const tk = taken.length ? `<div class="qx-bstaken">${esc(x('盟友已选：', 'Chosen by your allies: '))}${taken.map(id => `<b>${esc(zh ? '【' + Tx.skillName(id) + '】' : Tx.skillName(id))}</b>`).join(zh ? '' : ', ')}</div>` : '';
    return `<div class="qx-box qx-uwin qx-hpk qx-bspk"><i class="qx-optcn qx-optcn1"></i><i class="qx-optcn qx-optcn2"></i><i class="qx-optcn qx-optcn3"></i><i class="qx-optcn qx-optcn4"></i>
      <div class="qx-opthd"><i></i><span>${esc(men ? x('选择威慑技', 'Choose a Menace Skill') : x('选择阵法技', 'Choose a Formation Skill'))}</span><i></i></div>
      <div class="qx-hpkrole">${esc(t('hpkRole'))}<b class="qx-hpkr-${me.role}">${esc(Tx.role(me.role))}</b></div>
      <div class="qx-bssub">${esc(sub)}</div>${tk}
      <div class="qx-bsrow">${req.options.map(card).join('')}</div>
      <div class="qx-hpkft"><button class="qx-dbt qx-primary" data-act="skillOk"${sel ? '' : ' disabled'}>${esc(t('confirm'))}</button></div></div>`;
  };

  // ── 亮出：选好的技能在桌面中央亮出一下，所有人都能看到 ──
  P.boostRevealFx = async function (l, mult) {
    const st = this.$('.qx-stage'); if (!st) return; const Tx = this.T, zh = this.lang === 'zh'; const p = this.g.p(l.seat); const d = E.SKILLS[l.skill] || {}; const tk = this.skTagKey(d);
    const who = p.seat === this.me ? (zh ? '你' : 'You') : `${Tx.heroName(p.hero)}`;
    const el = document.createElement('div'); el.className = 'qx-bsrv qx-bsrv-' + l.cat;
    el.innerHTML = `<div class="qx-bsrvh"><b>${esc(who)}</b><span>${esc(l.cat === 'menace' ? (zh ? '选择了威慑技' : 'chose a Menace skill') : (zh ? '选择了阵法技' : 'chose a Formation skill'))}</span></div><div class="qx-bscpq">${this.hvPlaque(l.cat, Tx.skillName(l.skill))}</div><div class="qx-bsctg"><i class="qx-tg qx-tg-${tk}"><span class="qx-tgt">${esc(this.skTagText(d))}</span></i>${this.skTag2(tk, 'qx-tg ')}</div><p>${esc(Tx.skillDesc(l.skill))}</p>`;
    st.appendChild(el);
    // 位置：牌桌左边缘到对战记录栏左边缘的正中（不算右边对战记录栏的宽度）
    { const sr = st.getBoundingClientRect(), rec = this.$('.qx-rec'), rr = rec ? rec.getBoundingClientRect() : null; const right = rr && rr.width ? rr.left : sr.right; if (sr.width) el.style.left = (((sr.left + right) / 2 - sr.left) / sr.width * 100).toFixed(3) + '%'; }
    // 先把这个窗口要用到的字形加载好再弹出：否则网页字体（按字符分包）晚到，字会在窗口弹出后跳一下
    try { if (document.fonts && document.fonts.load) { const txt = el.textContent || ''; const fams = new Set(); el.querySelectorAll('*').forEach(n => { const cs = getComputedStyle(n); fams.add(`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`); }); await Promise.race([Promise.all([...fams].map(f => document.fonts.load(f, txt).catch(() => {}))), sleep(600)]); } } catch (e) {}
    requestAnimationFrame(() => el.classList.add('qx-in'));
    await sleep(Math.max(1500, 2300 * mult)); el.classList.add('qx-out'); await sleep(380); el.remove();
  };
  // 三英模式：选完武将立刻亮出（座位上金光一闪）
  P.seatRevealFx = async function (seat, mult) {
    const el = seat === this.me ? this.$('.qx-dpor .qx-sw') : this.$(`.qx-st[data-seat="${seat}"] .qx-sw`); if (!el) return;
    el.classList.remove('qx-srvfx'); void el.offsetWidth; el.classList.add('qx-srvfx'); await sleep(Math.max(450, 700 * mult));
  };

  // ── 开场：魔将的边框被紫火吞没 ──
  // 画布上按「噪声 + 自下而上」的燃烧场推进火线：火线前方的普通边框先被烤焦发暗，火线本身是白—紫—品红的高温带，
  // 火线后面露出魔将边框；沿火线不断喷出紫色火舌、火星和烟，结束时一次紫光爆闪
  const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  function noiseField(w, h, seed) {
    let s = seed >>> 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    const layers = [[6, .5], [13, .28], [27, .14], [55, .08]];
    const f = new Float32Array(w * h);
    for (const [n, amp] of layers) {
      const gw = n + 1, gh = Math.ceil(n * h / w) + 1; const g = new Float32Array(gw * gh); for (let i = 0; i < g.length; i++) g[i] = rnd();
      for (let y = 0; y < h; y++) { const gy = y / h * (gh - 1), y0 = gy | 0, ty = gy - y0, sy = ty * ty * (3 - 2 * ty);
        for (let x = 0; x < w; x++) { const gx = x / w * (gw - 1), x0 = gx | 0, tx = gx - x0, sx = tx * tx * (3 - 2 * tx);
          const a = g[y0 * gw + x0], b = g[y0 * gw + Math.min(gw - 1, x0 + 1)], c = g[Math.min(gh - 1, y0 + 1) * gw + x0], d = g[Math.min(gh - 1, y0 + 1) * gw + Math.min(gw - 1, x0 + 1)];
          f[y * w + x] += amp * ((a * (1 - sx) + b * sx) * (1 - sy) + (c * (1 - sx) + d * sx) * sy); } } }
    return f;
  }
  P.fiendMarkFx = async function (seat, mult) {
    const st = this.$('.qx-stage'); const el = seat === this.me ? this.$('.qx-dpor .qx-sw') : this.$(`.qx-st[data-seat="${seat}"] .qx-sw`); if (!st || !el) return;
    const [plain, fiend] = await Promise.all([loadImg(this.asset('seatgen/frame.webp')), loadImg(this.asset('seatgen/frame-fiend.webp'))]); if (!plain || !fiend) return;
    const r = this.rel(el); const scale = this.scale || 1; const dpr = Math.min(this.lite ? 1 : 2, window.devicePixelRatio || 1); const K = scale * dpr;
    const padX = Math.round(r.w * .45), padT = Math.round(r.h * .55), padB = Math.round(r.h * .12);
    const W = r.w + padX * 2, H = r.h + padT + padB;
    const cv = document.createElement('canvas'); cv.className = 'qx-fmk'; cv.width = Math.round(W * K); cv.height = Math.round(H * K);
    Object.assign(cv.style, { left: (r.x - padX) + 'px', top: (r.y - padT) + 'px', width: W + 'px', height: H + 'px' }); st.appendChild(cv);
    const ctx = cv.getContext('2d'); const ox = padX * K, oy = padT * K, cwD = r.w * K, chD = r.h * K;
    // 低分辨率工作层：逐像素合成
    const q = Math.min(1, 420 / cwD); const cw = Math.max(60, Math.round(cwD * q)), ch = Math.round(cw * r.h / r.w);
    const wk = document.createElement('canvas'); wk.width = cw; wk.height = ch; const wx = wk.getContext('2d', { willReadFrequently: true });
    wx.drawImage(plain, 0, 0, cw, ch); const Pd = wx.getImageData(0, 0, cw, ch).data; wx.clearRect(0, 0, cw, ch);
    wx.drawImage(fiend, 0, 0, cw, ch); const Fd = wx.getImageData(0, 0, cw, ch).data; wx.clearRect(0, 0, cw, ch);
    const N = noiseField(cw, ch, 7919 + seat * 131); const fld = new Float32Array(cw * ch); let lo = 9, hi = -9;
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { const i = y * cw + x; const v = .58 * (1 - y / ch) + .14 * Math.abs(x / cw - .5) * 2 + .5 * N[i]; fld[i] = v; if (v < lo) lo = v; if (v > hi) hi = v; }
    for (let i = 0; i < fld.length; i++) fld[i] = (fld[i] - lo) / (hi - lo);
    // 火舌的出生点：边框上的不透明像素
    const pts = []; for (let k = 0; k < 9000 && pts.length < 2600; k++) { const x = (Math.random() * cw) | 0, y = (Math.random() * ch) | 0, i = y * cw + x; if (Math.max(Pd[i * 4 + 3], Fd[i * 4 + 3]) > 150) pts.push([x, y, fld[i]]); }
    const out = wx.createImageData(cw, ch); const O = out.data;
    const parts = []; this.fmkSeat = seat; const hideFr = () => { const e2 = seat === this.me ? this.$('.qx-dpor .qx-sfr') : this.$(`.qx-st[data-seat="${seat}"] .qx-sfr`); if (e2) e2.style.opacity = '0'; }; hideFr();   // 动画期间原边框只由画布绘制：烧到哪里换到哪里，不会和新边框叠在一起
    const D = Math.max(3400, 4200 * Math.min(1.25, Math.max(.8, mult))); const tBurn0 = D * .05, tBurn1 = D * .8;
    const band = .075, pre = .12; const t0 = performance.now(); let last = t0, paused = 0; const tok0 = this.token;
    const ease = u => u < 0 ? 0 : u > 1 ? 1 : u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    const spawn = (kind, x, y) => { const s = K * scale; const R = Math.random;
      if (kind === 'f') parts.push({ k: 'f', x, y, vx: (R() - .5) * 14 * s, vy: -(40 + R() * 70) * s, life: .35 + R() * .45, age: 0, sz: (2.2 + R() * 3.6) * s, hue: 262 + R() * 26, ph: R() * 6 });
      else if (kind === 'e') parts.push({ k: 'e', x, y, vx: (R() - .5) * 34 * s, vy: -(25 + R() * 70) * s, life: .9 + R() * 1.1, age: 0, sz: (.45 + R() * .8) * s, ph: R() * 6 });
      else parts.push({ k: 's', x, y, vx: (R() - .5) * 10 * s, vy: -(14 + R() * 20) * s, life: 1.4 + R() * 1, age: 0, sz: (5 + R() * 7) * s }); };
    await new Promise(done => {
      const frame = now => {
        if (!cv.isConnected || tok0 !== this.token) { cv.remove(); return done(); }   // 新开一局：立即停掉
        if (window.QX_PAUSE && window.QX_PAUSE.on) { paused += now - last; last = now; return requestAnimationFrame(frame); }   // 暂停（确认框、选模式窗口等）：画面停住，时间不走
        const t = now - t0 - paused, dt = Math.min(.05, (now - last) / 1000); last = now;
        const p = -.1 + 1.25 * ease((t - tBurn0) / (tBurn1 - tBurn0)); const fl = .85 + .15 * Math.sin(t / 37) * Math.sin(t / 91);
        for (let i = 0, n = cw * ch; i < n; i++) {
          const j = i * 4, pa = Pd[j + 3], fa = Fd[j + 3]; if (!pa && !fa) { O[j + 3] = 0; continue; }
          const d = p - fld[i];
          if (d >= band) { O[j] = Fd[j]; O[j + 1] = Fd[j + 1]; O[j + 2] = Fd[j + 2]; O[j + 3] = fa; }
          else if (d < 0) { const h = d > -pre ? 1 + d / pre : 0; const c = 1 - .55 * h; O[j] = Pd[j] * c + 70 * h * h; O[j + 1] = Pd[j + 1] * c + 10 * h * h; O[j + 2] = Pd[j + 2] * c + 95 * h * h; O[j + 3] = pa; }
          else { const e = 1 - d / band, ee = Math.pow(e, .8) * fl; // 火线：白热核心 → 紫 → 品红
            const cr = e > .7 ? 255 : 190 + 65 * (e / .7), cg = e > .7 ? 225 : 70 + 120 * (e / .7) * (e / .7), cb = 255;
            O[j] = Fd[j] * (1 - ee) + cr * ee; O[j + 1] = Fd[j + 1] * (1 - ee) + cg * ee; O[j + 2] = Fd[j + 2] * (1 - ee) + cb * ee; O[j + 3] = Math.max(pa, fa); }
        }
        hideFr(); wx.putImageData(out, 0, 0);
        ctx.clearRect(0, 0, cv.width, cv.height);
        // 背后的紫色辉光：随火势变强，结束时一次爆闪后消退
        const burning = p > -.05 && p < 1.08; const flash = t > tBurn1 ? Math.max(0, 1 - (t - tBurn1) / (D * .22)) : 0;
        const glow = (burning ? .35 + .25 * Math.min(1, Math.max(0, p)) : 0) + flash * .9;
        if (glow > .01) { const g = ctx.createRadialGradient(ox + cwD / 2, oy + chD * .55, cwD * .1, ox + cwD / 2, oy + chD * .55, Math.max(cwD, chD) * .85); g.addColorStop(0, `rgba(170,70,255,${.55 * glow})`); g.addColorStop(.55, `rgba(110,30,190,${.25 * glow})`); g.addColorStop(1, 'rgba(60,0,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height); }
        ctx.imageSmoothingEnabled = true; ctx.drawImage(wk, ox, oy, cwD, chD);
        if (flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = flash * .55; ctx.drawImage(wk, ox, oy, cwD, chD); ctx.restore(); }
        // 沿火线喷出火舌和火星；火线走过的地方冒烟
        if (burning) {
          const nF = Math.round(70 * dt * 60 / 6) + 6; let tries = 0, made = 0;
          while (made < nF && tries++ < 400) { const pt = pts[(Math.random() * pts.length) | 0]; const dd = p - pt[2]; if (dd < 0 || dd > band * 1.3) continue; const X = ox + pt[0] / cw * cwD, Y = oy + pt[1] / ch * chD; spawn('f', X, Y); if (Math.random() < .18) spawn('e', X, Y); if (Math.random() < .08) spawn('s', X, Y); made++; }
        }
        if (flash > .6 && !cv._burst) { cv._burst = 1; for (let k = 0; k < 160; k++) { const pt = pts[(Math.random() * pts.length) | 0]; spawn(Math.random() < .55 ? 'e' : 'f', ox + pt[0] / cw * cwD, oy + pt[1] / ch * chD); } el.classList.add('qx-fmkhit'); }
        // 粒子：烟（正常叠加）在下，火舌和火星（叠加发光）在上
        for (let k = parts.length - 1; k >= 0; k--) { const a = parts[k]; a.age += dt; if (a.age >= a.life) { parts.splice(k, 1); continue; } a.x += (a.vx + Math.sin(a.age * 7 + (a.ph || 0)) * 18 * K * scale) * dt; a.y += a.vy * dt; a.vy *= .995; }
        for (const a of parts) if (a.k === 's') { const u = a.age / a.life, R2 = a.sz * (1 + u * 1.6); const g = ctx.createRadialGradient(a.x, a.y, 0, a.x, a.y, R2); g.addColorStop(0, `rgba(36,14,52,${.16 * (1 - u)})`); g.addColorStop(1, 'rgba(36,14,52,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(a.x, a.y, R2, 0, 6.283); ctx.fill(); }
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        for (const a of parts) { const u = a.age / a.life;
          if (a.k === 'f') { const R2 = a.sz * (1 - u * .65); const al = (u < .12 ? u / .12 : 1 - (u - .12) / .88) * .5; const hue = a.hue + 18 * u; const g = ctx.createRadialGradient(a.x, a.y + R2 * .3, 0, a.x, a.y, R2 * 1.6); g.addColorStop(0, `hsla(${hue + 25},100%,90%,${al})`); g.addColorStop(.3, `hsla(${hue},92%,64%,${al * .7})`); g.addColorStop(1, `hsla(${hue - 8},85%,35%,0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(a.x, a.y, R2 * .55, R2 * 1.6, Math.sin(a.age * 9 + a.ph) * .25, 0, 6.283); ctx.fill(); }
          else if (a.k === 'e') { const al = (1 - u) * (.6 + .4 * Math.sin(a.age * 30 + a.ph)); ctx.fillStyle = `rgba(255,${190 + 50 * (1 - u) | 0},255,${al})`; ctx.beginPath(); ctx.arc(a.x, a.y, a.sz, 0, 6.283); ctx.fill(); } }
        ctx.restore();
        if (t < D || parts.length) { if (t > D + 1500) { done(); return; } requestAnimationFrame(frame); } else done();
      };
      requestAnimationFrame(frame);
    });
    if (tok0 !== this.token) { cv.remove(); return; }   // 已经新开一局：不再改动新牌桌
    // 画布先留着：边框图换成魔将边框并解码完成、真正画上屏幕之后再撤掉画布（否则换图的那一帧会闪回原来的边框）
    { const fr0 = seat === this.me ? this.$('.qx-dpor .qx-sfr') : this.$(`.qx-st[data-seat="${seat}"] .qx-sfr`); const fsrc = this.asset('seatgen/frame-fiend.webp'); if (fr0) { fr0.style.opacity = '0'; if (fr0.getAttribute('src') !== fsrc) fr0.setAttribute('src', fsrc); try { await fr0.decode(); } catch (e) {} } }
    this.fiendMarked = true; this.fmkSeat = null; this.render();
    { const fr1 = seat === this.me ? this.$('.qx-dpor .qx-sfr') : this.$(`.qx-st[data-seat="${seat}"] .qx-sfr`); if (fr1 && fr1.decode) { try { await fr1.decode(); } catch (e) {} } }
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); cv.remove(); setTimeout(() => el.classList.remove('qx-fmkhit'), 700);
  };

  if (!document.getElementById('qx-col-style')) {
    const st = document.createElement('style'); st.id = 'qx-col-style';
    st.textContent = `#qx .qx-skf-formation{--skpy:.6px;--skimg:url(${ART.formation.bt});--skcap:27.3px;--skc:#2c2212}
/* 阵法技、威慑技按钮的字号和其他技能一样（不单独放大） */\n/* 每种边框的羊皮纸区域不同（实测）：小图标贴着羊皮纸左缘，技能名在图标右边到羊皮纸右缘之间居中，上下对准羊皮纸正中 */\n#qx .qx-skf.qx-skf-classical{--skpl:22.0px;--skpr:21.33px;--skpy:0.08px}#qx .qx-skf.qx-skf-medieval{--skpl:23.42px;--skpr:23.42px;--skpy:0.5px}#qx .qx-skf.qx-skf-renaissance{--skpl:22.83px;--skpr:22.83px;--skpy:0.5px}#qx .qx-skf.qx-skf-revolution{--skpl:23.17px;--skpr:23.58px;--skpy:0px}#qx .qx-skf.qx-skf-fiend{--skpl:24.5px;--skpr:24.5px;--skpy:-0.83px}#qx .qx-skf.qx-skf-formation{--skpl:29.58px;--skpr:30.92px;--skpy:0.42px}#qx .qx-skf.qx-skf-menace{--skpl:26.17px;--skpr:27.08px;--skpy:0.25px}\n#qx .qx-skf .qx-skic{left:calc(var(--skpl) + 2px)}#qx .qx-skf .qx-skn{left:calc(var(--skpl) + 24px);right:calc(var(--skpr) + 3px)}
#qx .qx-skf-menace{--skpy:.5px;--skimg:url(${ART.menace.bt});--skcap:24.4px;--skc:#3a1008}
#qx i.qx-tg-formlocked,#qx i.qx-tg-formactive{background:linear-gradient(180deg,#3f8a78,#1f5446)!important;color:#effff9!important;border:0;box-shadow:inset 0 0 0 1px #9fd8c4}
#qx i.qx-tg-menlocked,#qx i.qx-tg-menactive{background:linear-gradient(180deg,#b8321c,#5e1209)!important;color:#fff0e6!important;border:0;box-shadow:inset 0 0 0 1px #ff9a6a}
#qx .qx-fmk{position:absolute;z-index:60;pointer-events:none}
#qx .qx-idfiend .qx-inr img{box-shadow:0 0 0 2px rgba(200,140,255,.5),0 0 40px rgba(170,70,255,.55),0 14px 40px rgba(0,0,0,.85)}
#qx .qx-imp{position:absolute;width:0;height:0;z-index:72;pointer-events:none}
#qx .qx-imp i,#qx .qx-imp b{position:absolute;left:0;top:0;border-radius:50%;transform:translate(-50%,-50%)}
#qx .qx-impf{width:calc(var(--R) * 1.3);height:calc(var(--R) * 1.3);background:radial-gradient(circle,rgba(255,236,255,.95) 0%,rgba(200,110,255,.75) 22%,rgba(120,30,200,.35) 50%,rgba(80,0,140,0) 72%);mix-blend-mode:screen;animation:qxImpF .7s ease-out forwards}
#qx .qx-impr{width:40px;height:40px;border:6px solid rgba(214,150,255,.9);box-shadow:0 0 18px rgba(190,100,255,.9),inset 0 0 14px rgba(190,100,255,.7);animation:qxImpR .75s cubic-bezier(.15,.7,.3,1) forwards}
#qx .qx-impr2{border-width:3px;animation-delay:.12s;animation-duration:.9s;opacity:0}
#qx .qx-imp b{width:var(--sz);height:var(--sz);background:#f6dcff;box-shadow:0 0 8px 2px rgba(190,100,255,.9);animation:qxImpS .9s cubic-bezier(.1,.7,.3,1) forwards;animation-delay:var(--dl);opacity:0}
@keyframes qxImpF{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) scale(1.25)}}
@keyframes qxImpR{0%{opacity:1;width:40px;height:40px}100%{opacity:0;width:calc(var(--R) * 2.4);height:calc(var(--R) * 2.4);border-width:1px}}
@keyframes qxImpS{0%{opacity:1;transform:translate(-50%,-50%)}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.4)}}
#qx .qx-sw.qx-fmkhit{animation:qxFmkHit .6s ease}
@keyframes qxFmkHit{0%{transform:none}15%{transform:translate(-3px,1px)}30%{transform:translate(3px,-2px)}45%{transform:translate(-2px,2px)}60%{transform:translate(2px,-1px)}100%{transform:none}}
#qx .qx-sw.qx-srvfx::after{content:'';position:absolute;inset:-4px;border-radius:10px;pointer-events:none;box-shadow:0 0 0 2px #ffd877,0 0 26px 6px rgba(255,205,90,.6);animation:qxSrv .8s ease forwards}
@keyframes qxSrv{0%{opacity:0}25%{opacity:1}100%{opacity:0}}
#qx .qx-box.qx-bspk{width:auto;max-width:none;padding:22px 34px 22px}
#qx .qx-bssub{margin-top:6px;text-align:center;font-size:14px;color:#d8c597}
#qx .qx-bstaken{margin-top:4px;text-align:center;font-size:13.5px;color:#b8a678}#qx .qx-bstaken b{color:#f3e2bd;margin:0 2px}
#qx .qx-bsrow{display:flex;gap:20px;justify-content:center;margin-top:16px}
#qx .qx-bsc{position:relative;width:280px;min-height:250px;box-sizing:border-box;padding:14px 16px 16px;border-radius:10px;cursor:pointer;background:linear-gradient(180deg,rgba(38,30,20,.95),rgba(20,16,10,.95));border:1px solid rgba(214,176,90,.45);box-shadow:0 8px 20px rgba(0,0,0,.55);transition:transform .15s ease,box-shadow .15s ease}
#qx .qx-bsc-formation{background:linear-gradient(180deg,rgba(26,40,36,.95),rgba(14,20,18,.96))}
#qx .qx-bsc-menace{background:linear-gradient(180deg,rgba(44,20,16,.95),rgba(20,10,8,.96))}
#qx .qx-bsc:hover{transform:translateY(-4px);box-shadow:0 0 0 2px rgba(127,208,143,.85),0 12px 24px rgba(0,0,0,.6)}
#qx .qx-bsc.qx-on{transform:translateY(-4px)}
#qx .qx-bsc.qx-on::before{content:'';position:absolute;inset:-5px;padding:4px;border-radius:14px;background:conic-gradient(from var(--qxa,0deg),transparent 0deg 60deg,#fff3c2 90deg,#ffc94a 120deg,transparent 150deg 240deg,#fff3c2 270deg,#ffc94a 300deg,transparent 330deg);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);animation:qxhpkspin 2.2s linear infinite;pointer-events:none;filter:drop-shadow(0 0 6px rgba(255,205,90,.9))}
#qx .qx-bsc.qx-on::after{content:'';position:absolute;inset:-1px;border-radius:10px;box-shadow:0 0 0 2px #ffd877,0 0 22px 4px rgba(255,205,90,.5);pointer-events:none}
#qx .qx-bscpq{display:flex;justify-content:center;zoom:1.45}
/* 中文的上下位置统一在 qx-ui.js 按牌匾种类校准（实测墨迹中心对准羊皮纸中心） */#qx.qx-l-en .qx-bsrv .qx-bscpq .qx-hvpq-formation>span{transform:translateY(2px)}#qx.qx-l-en .qx-bsrv .qx-bscpq .qx-hvpq-menace>span{transform:translateY(0.9px)}
#qx .qx-bsctg{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:8px 0 8px}
#qx .qx-bsctg i.qx-tg{display:inline-block;font:600 12.5px/20px 'Noto Serif SC','Songti SC',Georgia,serif;height:20px;padding:0 8px;border-radius:4px;white-space:nowrap;letter-spacing:.02em}
#qx .qx-bsc p,#qx .qx-bsrv p{margin:0;font:400 14px/1.7 'Noto Serif SC','Songti SC',Georgia,serif;color:#ecdfbf;text-align:justify;letter-spacing:0}
#qx.qx-l-en .qx-bsc p,#qx.qx-l-en .qx-bsrv p{font-family:inherit;font-size:15px;line-height:1.55;text-align:left}
#qx.qx-l-en .qx-bsctg i.qx-tg{font-family:inherit;font-size:11.5px;padding:0 6px;letter-spacing:0}
#qx .qx-bsrv{position:absolute;left:50%;top:44%;z-index:70;width:380px;box-sizing:border-box;padding:16px 20px 18px;border-radius:12px;transform:translate(-50%,-50%) scale(.86);opacity:0;transition:transform .35s cubic-bezier(.2,.9,.3,1.2),opacity .3s ease;background:linear-gradient(180deg,rgba(34,26,16,.97),rgba(16,12,8,.97));border:1px solid rgba(226,188,98,.7);box-shadow:0 0 0 4px rgba(20,14,8,.9),0 0 40px rgba(255,200,90,.25),0 20px 50px rgba(0,0,0,.7);pointer-events:none;text-align:left}
#qx .qx-bsrv-menace{border-color:rgba(255,120,80,.75);box-shadow:0 0 0 4px rgba(20,8,6,.9),0 0 46px rgba(255,80,40,.35),0 20px 50px rgba(0,0,0,.7)}
#qx .qx-bsrv-formation{border-color:rgba(150,220,200,.7);box-shadow:0 0 0 4px rgba(8,18,16,.9),0 0 46px rgba(120,220,190,.28),0 20px 50px rgba(0,0,0,.7)}
#qx .qx-bsrv.qx-in{transform:translate(-50%,-50%) scale(1);opacity:1}
#qx .qx-bsrv.qx-out{transform:translate(-50%,-50%) scale(.96);opacity:0}
#qx .qx-bsrvh{display:flex;align-items:baseline;justify-content:center;gap:8px;margin-bottom:8px}
#qx .qx-bsrvh b{font:900 18px/1.2 'Noto Serif SC',Georgia,serif;color:#f6dc8c}#qx .qx-bsrvh span{font-size:14px;color:#d8c597}`;
    document.head.appendChild(st);
  }
})();
