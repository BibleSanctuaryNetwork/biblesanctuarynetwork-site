/* Listen and Watch (Marco 16 Dec 2026: "the same pop-up trick that we used inside our notebook ... a pop-up where we could show another
   new page, brand new, and we can have a back to the front page"). One yellow button in the middle box opens a full page of pictures.
   New things go in TILES below, never on the front page. TEST site only until Marco's real-site go: then LISTEN_LIVE = true. */
(function () {
  'use strict';
  var LISTEN_LIVE = true;   // real site 22 Dec 2026 (Marco: the newest version, the one with the buttons)
  if (!LISTEN_LIVE && !/^bsn-notebook-test\.pages\.dev$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)) return;
  var ME = document.currentScript, HERE = ME.src.replace(/[^\/]*(\?.*)?$/, ''), NB = /\.pages\.dev$|^localhost$|^127\.0\.0\.1$/.test(location.hostname) && /front\/$/.test(HERE) ? HERE.replace(/front\/$/, '') : 'https://bsn-notebook.pages.dev/', YT = 'https://www.youtube.com/playlist?list=';
  var W = {
    en: { pray: 'Prayer', go: 'Listen and Watch', h: 'Listen and Watch', p: 'Press a picture.', back: 'Back to the front page' },
    fr: { pray: 'Prière', go: 'Écouter et regarder', h: 'Écouter et regarder', p: 'Appuyez sur une image.', back: 'Retour à la page d’accueil' },
    es: { pray: 'Oración', go: 'Escuchar y ver', h: 'Escuchar y ver', p: 'Pulsa una imagen.', back: 'Volver a la página principal' }
  };
  /* picture, link, names; a name left out = not shown in that language */
  /* 21 Dec 2026: our own tools (Good Morning, Sleep Sounds, Audio Bible, Podcast) come from THE ONE tool list (bsn-tools.js, group
     listen, with a picture); below are only our YouTube playlists, which are not tools */
  var TOOL_TILES = function (l) {
    var L = window.BSN_TOOLS; if (!L) return [];
    return L.listen(l).filter(function (t) { return t.id !== 'podcast' && t.id !== 'morning'; /* not on the real site yet */ }).map(function (t) { var o = { i: t.pic, u: NB + t.page, tool: t.id }; o[l] = [L.name(t.id, l), L.line(t.id, l)]; return o; });
  };
  var TILES = [
    { i: 'yt-kjv.jpg', u: YT + 'PLaXnflIeNWlQ', en: ['Bible Chapters', 'Read along: each word lights up as you hear it'] },
    { i: 'yt-study.jpg', u: 'https://youtu.be/TBzFqEndaJ0', en: ['Bible Study', 'A chapter explained in simple words'] },
    { i: 'yt-worship.jpg', u: YT + 'PLOSwVMZ-BZbQ', en: ['Worship Music', 'Hours of calm music for prayer, with no words'] },
    { i: 'yt-spirit.jpg', u: YT + 'PLEvjTd978sYw', en: ['Music for Your Spirit', 'Our own new songs for your quiet time with God'] },
    { i: 'yt-spirit-fr.jpg', u: YT + 'PLfiJ2l7Y_OnA', fr: ['Musique pour votre esprit', 'Musique calme pour la prière, sans paroles'] },
    { i: 'yt-spirit-es.jpg', u: YT + 'PLQAyuYqxiARI', es: ['Música para tu espíritu', 'Música tranquila para orar, sin palabras'] }
  ];
  var lang = function () { var l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase(); return W[l] ? l : 'en'; };
  var css = document.createElement('style');
  css.textContent =
    '#one>.two>#rot .dots{display:none!important}' +   /* Previous / Next: all of it is in the pop-up now; the box still turns by itself */
    '#lwRow{display:flex;justify-content:center;align-items:stretch;gap:0 .5em;flex:none;width:100%;container-type:inline-size}' +   /* 17 Dec 2026 'Yes, build it': Prayer beside Listen and Watch */
    '#lwGo,#prGo{all:unset;box-sizing:border-box;cursor:pointer;display:block;flex:none;margin:2px 0 6px;padding:.45em .8em;white-space:nowrap;border-radius:999px;background:#ffe600;color:#000;font-weight:bold;font-size:min(clamp(17px,2.5vh,26px),5.4cqw);line-height:1.2;text-align:center;display:flex;align-items:center}' + '@container(min-width:440px){#lwGo,#prGo{padding:.45em 1.3em;font-size:min(clamp(17px,2.5vh,26px),4.9cqw)}}@media(max-width:600px) and (min-height:600px){#lwGo,#prGo{min-height:42px}}#lwRow i{font-style:normal}@media(max-height:480px){#lwRow i{display:none}#lwGo,#prGo{padding:.3em .6em;min-height:34px;font-size:min(16px,6.4cqw)}}@media(max-width:340px){#lwGo,#prGo{min-height:36px}}' +
    '#lwGo:hover,#lwGo:focus-visible,#prGo:hover,#prGo:focus-visible{background:#fff27a}#lwGo:focus-visible,#prGo:focus-visible,#lw a:focus-visible,#lw button:focus-visible{outline:3px solid #fff;outline-offset:3px}' +
    '#lw{position:fixed;inset:0;z-index:9000;display:none;flex-direction:column;align-items:center;justify-content:space-evenly;gap:1vh;padding:1.6vh 14px;box-sizing:border-box;color:#f2f4f7;background:#050812;background:radial-gradient(120% 60% at 50% 0,#13224a,#050812 70%);text-align:center;overflow:hidden}' +
    '#lw.up{display:flex}#lw h2{margin:0;color:#e6cc8c;font:700 clamp(25px,5vh,52px)/1.1 "Palatino Linotype",Palatino,serif}#lw p{margin:.3em 0 0;font-size:clamp(15px,2.3vh,22px);color:#c5d2ea}' +
    '#lwG{--c:4;--r:2;--w:min(calc((100vw - 28px - (var(--c) - 1)*18px)/var(--c)),calc(((100vh - 27vh)/var(--r) - 13.5vh)*16/9));display:grid;grid-template-columns:repeat(var(--c),var(--w));justify-content:center;gap:2vh 18px}' +
    '#lwG a{display:flex;flex-direction:column;gap:.8vh;align-items:center;color:#fff;text-decoration:none;font-weight:700;font-size:clamp(14px,2.5vh,24px);line-height:1.15;min-width:0}' +
    '#lwG .p{width:100%;aspect-ratio:16/9;border:3px solid #ffe600;border-radius:14px;overflow:hidden;box-sizing:border-box;background:#0b1020}#lwG img{width:100%;height:100%;object-fit:cover;display:block}#lwG a:hover{color:#ffe600}' +
    '#lwG span{display:block;max-width:100%}#lwG b{display:block}#lwG i{display:block;font-style:normal;font-weight:400;color:#c5d2ea;font-size:.87em;line-height:1.25;margin-top:.15em;text-wrap:balance}' +
    '#lwB{all:unset;cursor:pointer;box-sizing:border-box;background:#ffe600;color:#000;font-weight:bold;font-size:clamp(16px,2.5vh,24px);line-height:1.2;padding:.55em 1.4em;border-radius:999px}#lwB:hover{background:#fff27a}' +
    '@media(max-aspect-ratio:1/1){#lwG{--c:2;--r:4;gap:1.4vh 14px;--w:min(calc((100vw - 42px)/2),calc(((100vh - 24vh)/var(--r) - 12.5vh)*16/9))}#lwG a{font-size:min(clamp(13.5px,2.1vh,24px),4.1vw)}}' +
    '#lwG.few span{white-space:normal;text-wrap:balance}#lwG.few{--c:3;--r:1}@media(max-aspect-ratio:1/1){#lwG.few{--c:1;--r:3}}@media(max-aspect-ratio:1/1){#lwG,#lwG.few{--c:1;--r:8;grid-template-columns:100%;width:100%;gap:1.1vh}#lwG a{flex-direction:row;text-align:left;gap:12px;font-size:clamp(15px,2.05vh,24px)}#lwG .p{flex:none;width:calc((100vh - 25vh)/8*16/9 - 4px);max-width:36vw;border-width:2px;border-radius:10px}#lwG span{flex:1;min-width:0}#lwG.few a{font-size:19px}#lwG.few .p{width:40vw;max-width:40vw}}@media(max-height:430px){#lwG a{font-size:14px;gap:.5vh}#lw p{display:none}#lw h2{font-size:22px}}';
  document.head.appendChild(css);
  var box = document.createElement('div'), open = false, last = null;
  box.id = 'lw'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'lwH');
  box.innerHTML = '<div><h2 id="lwH"></h2><p id="lwP"></p></div><div id="lwG"></div><button type="button" id="lwB"></button>';
  document.body.appendChild(box);
  var $ = function (i) { return document.getElementById(i); };
  function fill() {
    var l = lang(), t = W[l], g = $('lwG'); $('lwH').textContent = t.h; $('lwP').textContent = t.p; $('lwB').textContent = '◀ ' + t.back; g.innerHTML = '';
    TOOL_TILES(l).concat(TILES).forEach(function (x) {
      if (!x[l]) return;
      var a = document.createElement('a'), p = document.createElement('div'), m = document.createElement('img'), s = document.createElement('span');
      a.href = x.u; if (/youtu/.test(x.u)) { a.target = '_blank'; a.rel = 'noopener'; } if (x.tool) a.setAttribute('data-tool', x.tool);
      p.className = 'p'; m.src = HERE + x.i; m.alt = ''; s.innerHTML = '<b></b><i></i>'; s.firstChild.textContent = x[l][0]; s.lastChild.textContent = x[l][1]; p.appendChild(m); a.appendChild(p); a.appendChild(s); g.appendChild(a);
    });
    g.className = g.children.length < 5 ? 'few' : ''; g.style.removeProperty('--c'); if (g.children.length < 3 && innerWidth > innerHeight) g.style.setProperty('--c', g.children.length);
  }
  function show() { if (open) return; open = true; last = document.activeElement; fill(); box.style.zoom = 1 / (parseFloat(document.documentElement.style.zoom) || 1); box.className = 'up'; document.documentElement.style.overflow = 'hidden'; $('lwB').focus({ preventScroll: true }); }
  function hide() { if (!open) return; open = false; box.className = ''; document.documentElement.style.overflow = ''; if (last && last.focus) last.focus({ preventScroll: true }); }
  /* the address ends in #listen while it is open, so the phone's own Back button closes it, and Back from a tool page opens it again */
  var mine = false;
  function sync() { if (location.hash === '#listen') show(); else hide(); }
  function close() { if (mine) { mine = false; history.back(); } else { history.replaceState(null, '', location.pathname + location.search); hide(); } }
  addEventListener('hashchange', sync); addEventListener('popstate', sync); addEventListener('pageshow', sync);
  $('lwB').onclick = close;
  addEventListener('keydown', function (e) {
    if (!open) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { var f = box.querySelectorAll('a,button'), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  var dots = document.querySelector('#rot .dots'), b = document.createElement('button');
  b.type = 'button'; b.id = 'lwGo';
  var row = document.createElement('div'), pr = document.createElement('a'); row.id = 'lwRow'; pr.id = 'prGo'; pr.href = NB + 'prayer';
  var name = function () {
    b.innerHTML = '<i>▶&nbsp;</i>' + W[lang()].go; pr.innerHTML = '<i>🙏&nbsp;</i>' + W[lang()].pray;
    // 21 Dec 2026: Prayer keeps the chosen language, the same way the Notebook button (#go) does
    var g = document.getElementById('go'), q = g && /[?&]lang=(en|fr|es)\b/.exec(g.href); pr.href = NB + 'prayer' + (q ? '?lang=' + q[1] : '');
    if (open) fill();
  };
  b.onclick = function () { mine = true; location.hash = 'listen'; };
  row.appendChild(b); row.appendChild(pr); dots.parentNode.insertBefore(row, dots); name();
  new MutationObserver(name).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  /* the box has one more thing in it now: its own fitters (index.html) measure again, button included, in every language */
  function room() { ['bsnFitRot', 'bsnFitPhone'].forEach(function (f) { if (window[f]) window[f](); }); }
  var later = 0, soon = function () { clearTimeout(later); later = setTimeout(room, 120); };
  addEventListener('load', soon); if (document.fonts) document.fonts.ready.then(soon);
  new MutationObserver(soon).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'style'] });
  if (window.ResizeObserver) new ResizeObserver(soon).observe(b);
  room(); soon();
  sync();
})();
