window.QX_LORD_DRAGON = "qxi/fcaea8d8fb2b70.webp";
/* 群星议会 — 美术补丁：体力上限改动后的武将牌（体力格按新的体力上限）、改过效果的牌面文字。直接内嵌，不依赖网站上的素材包 */
(function () {
  const T = window.QXUI && window.QXUI.Table; if (!T) return;
  const HERO = {"wallace-zh": "qxi/9ea7a9c1bb2e09.webp", "wallace-zh-small": "qxi/f21e004006058c.webp", "wallace-en": "qxi/11351ac092cca8.webp", "wallace-en-small": "qxi/a5989b688bbb59.webp", "catherine-zh": "qxi/d9c222cdb3f2df.webp", "catherine-zh-small": "qxi/866b5c74276f53.webp", "catherine-en": "qxi/1ae6b34d973aa5.webp", "catherine-en-small": "qxi/a69a9625961ab9.webp"};
  const oh = T.prototype.heroSrc;
  T.prototype.heroSrc = function (key, big) { const k = key + '-' + this.lang + (big ? '' : '-small'); return HERO[k] || oh.call(this, key, big); };
  // 改过效果的军备牌：用重新生成的文字面板盖住旧牌面上的文字（含风味文字）
  const PANEL = {"trident_zh": "qxi/e43ec492119c56.webp", "trident_en": "qxi/e8cdb308fdc7b8.webp"}, PBOX = { trident: [50, 762, 650, 290] };
  const ot = T.prototype.tpanelHTML;
  T.prototype.tpanelHTML = function (name) { const k = this.artKey(name), src = PANEL[k + '_' + this.lang]; if (!src) return ot.call(this, name); const b = PBOX[k]; const f = n => +n.toFixed(3); return `<img class="qx-tpanel" src="${src}" alt="" style="left:${f(b[0] / 750 * 100)}%;top:${f(b[1] / 1140 * 100)}%;width:${f(b[2] / 750 * 100)}%;height:${f(b[3] / 1140 * 100)}%">`; };
})();
