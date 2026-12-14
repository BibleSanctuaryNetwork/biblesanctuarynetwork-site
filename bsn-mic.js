(function () {
  'use strict';
  if (window.BSNMic) return;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var UA = navigator.userAgent || '';
  var PHONE = /Android|iPhone|iPad|iPod/i.test(UA);

  var T = {
    en: { talk: '🎤 Talk', stop: '⏹ Stop', title: 'Talk instead of typing: press, speak, then press Stop. Your words appear here.',
          listen: 'Listening… speak now', blocked: 'The microphone is blocked. Allow it for this page, or type instead.',
          net: 'No internet: the microphone needs it. Type instead, or try again.', none: 'No words heard. Press 🎤 Talk and speak again.' },
    fr: { talk: '🎤 Parler', stop: '⏹ Arrêter', title: 'Parler au lieu d\'écrire : appuyez, parlez, puis appuyez sur Arrêter. Vos mots apparaissent ici.',
          listen: 'J\'écoute… parlez maintenant', blocked: 'Le micro est bloqué. Autorisez-le pour cette page, ou écrivez au clavier.',
          net: 'Pas d\'internet : le micro en a besoin. Écrivez au clavier, ou réessayez.', none: 'Aucun mot entendu. Appuyez sur 🎤 Parler et parlez encore.' },
    es: { talk: '🎤 Hablar', stop: '⏹ Parar', title: 'Hablar en vez de escribir: pulse, hable y luego pulse Parar. Sus palabras aparecen aquí.',
          listen: 'Escuchando… hable ahora', blocked: 'El micrófono está bloqueado. Permítalo para esta página, o escriba.',
          net: 'Sin internet: el micrófono lo necesita. Escriba, o inténtelo de nuevo.', none: 'No se oyeron palabras. Pulse 🎤 Hablar y hable otra vez.' }
  };
  var SPEECH = { en: 'en-US', fr: 'fr-FR', es: 'es-ES' };
  var lang = function () {
    var l = '';
    try { if (typeof NB_LANG === 'string') l = NB_LANG; } catch (e) {}
    if (!T[l]) l = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    if (!T[l]) { try { l = localStorage.getItem('bsn-lang') || ''; } catch (e) {} }
    return T[l] ? l : 'en';
  };
  var tx = function (k) { return T[lang()][k]; };

  var css = document.createElement('style');
  css.textContent =
    '.bsn-mic{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:999px;background:#1f6fb2;color:#fff;cursor:pointer;' +
    'font:700 15px/1 system-ui,Segoe UI,Arial,sans-serif;padding:8px 14px;min-height:36px;box-shadow:0 1px 3px rgba(0,0,0,.35)}' +
    '.bsn-mic:hover{filter:brightness(1.12)}.bsn-mic:focus-visible{outline:3px solid #ffe600;outline-offset:2px}' +
    '.bsn-mic.on{background:#c0392b;animation:bsnMicPulse 1.2s infinite}' +
    '@keyframes bsnMicPulse{0%,100%{box-shadow:0 0 0 0 rgba(192,57,43,.6)}50%{box-shadow:0 0 0 8px rgba(192,57,43,0)}}' +
    '.bsn-mic-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 6px}' +
    '.bsn-mic-tip{font:700 14px/1.3 system-ui,Segoe UI,Arial,sans-serif;color:inherit}' +
    '.bsn-mic-tip:empty{display:none}' +
    '.bsn-mic-float{position:absolute;top:8px;right:10px;z-index:5;display:flex;flex-direction:column;align-items:flex-end;gap:4px}' +
    '.bsn-mic-float .bsn-mic-tip,.bsn-mic-inline .bsn-mic-tip{background:#fff8d6;color:#3b3320;border:1px solid #e0c96a;border-radius:8px;padding:4px 8px;max-width:240px;text-align:right}' +
    '@media screen{.bsn-mic-host{position:relative}}' +
    '.bsn-mic-roomy{padding-right:120px}' +
    '.bsn-mic-inline{position:relative;z-index:6;display:flex;justify-content:flex-end;align-items:center;height:34px;margin:0;flex:0 0 auto}' +
    '.bsn-mic-inline .bsn-mic{min-height:32px;padding:4px 16px}' +
    '.bsn-mic-inline .bsn-mic-tip{position:absolute;right:0;top:34px;z-index:5}' +
    '.bsn-mic-dock{position:fixed;right:14px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;flex-direction:column-reverse;align-items:flex-end;gap:6px}' +
    '.bsn-mic-dock .bsn-mic{font-size:18px;min-height:52px;padding:10px 20px;box-shadow:0 3px 10px rgba(0,0,0,.45)}' +
    '.bsn-mic-dock .bsn-mic-tip{background:#fff8d6;color:#3b3320;border:1px solid #e0c96a;border-radius:8px;padding:6px 10px;max-width:250px;text-align:right}' +
    '.bsn-mic .w{margin-left:2px}' +
    '@media print{.bsn-mic,.bsn-mic-row,.bsn-mic-float,.bsn-mic-dock{display:none!important}}';
  document.head.appendChild(css);

  var mics = [];
  var current = null;

  var fire = function (box) {
    var ev;
    try { ev = new InputEvent('input', { bubbles: true, inputType: 'insertText' }); } catch (e) { ev = document.createEvent('Event'); ev.initEvent('input', true, false); }
    box.dispatchEvent(ev);
  };
  var isCE = function (box) { return box.isContentEditable && box.tagName !== 'TEXTAREA'; };

  var textareaWriter = function (box, at) {
    var v = box.value, pos = (typeof at === 'number') ? at : v.length;
    var pre = v.slice(0, pos), post = v.slice(pos);
    var gap = pre && !/\s$/.test(pre) ? ' ' : '';
    var max = box.maxLength > 0 ? box.maxLength : Infinity;
    return {
      set: function (said) {
        var s = said.replace(/^\s+/, ''); if (!s) return;
        var mid = (gap + s);
        var room = max - pre.length - post.length; if (room < mid.length) mid = mid.slice(0, Math.max(0, room));
        box.value = pre + mid + post;
        var c = pre.length + mid.length;
        try { box.setSelectionRange(c, c); } catch (e) {}
        fire(box);
      },
      end: function () { return box.selectionEnd; }
    };
  };
  var ceWriter = function (box, range) {
    var node = document.createTextNode('');
    var r = range;
    if (!r || !box.contains(r.startContainer)) { r = document.createRange(); r.selectNodeContents(box); r.collapse(false); }
    try { r.deleteContents(); r.insertNode(node); }
    catch (e) { r = document.createRange(); r.selectNodeContents(box); r.collapse(false); r.insertNode(node); }
    var before = '';
    var prev = node.previousSibling;
    if (prev && prev.nodeType === 3) before = prev.data;
    else if (prev && prev.textContent) before = prev.textContent;
    var gap = before && !/[\s ]$/.test(before) ? ' ' : '';
    var caret = function () {
      try { var s = window.getSelection(), rr = document.createRange(); rr.setStart(node, node.data.length); rr.collapse(true); s.removeAllRanges(); s.addRange(rr); } catch (e) {}
    };
    return {
      set: function (said) {
        var s = said.replace(/^\s+/, ''); if (!s || !box.contains(node)) return;
        node.data = gap + s; caret(); fire(box);
      },
      range: function () { var rr = document.createRange(); rr.setStart(node, node.data.length); rr.collapse(true); return rr; }
    };
  };

  var attach = function (box) {
    if (box.__bsnMic || box.hasAttribute('data-nomic') || box.readOnly || box.disabled) return;
    box.__bsnMic = true;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'bsn-mic'; btn.setAttribute('aria-pressed', 'false');
    var tip = document.createElement('span'); tip.className = 'bsn-mic-tip'; tip.setAttribute('role', 'status'); tip.setAttribute('aria-live', 'polite');
    var wrap = document.createElement('div');
    if (isCE(box) && box.parentElement) {
      var host = box.parentElement, head = box.previousElementSibling;
      if (!(head && /^H[1-6]$/.test(head.tagName))) head = null;
      host.classList.add('bsn-mic-host');
      wrap.appendChild(btn); wrap.appendChild(tip);
      var narrow = window.matchMedia ? window.matchMedia('(max-width:520px), (max-height:520px) and (max-width:1024px)') : { matches: false };
      var place = function () {
        if (narrow.matches) { wrap.className = 'bsn-mic-dock'; document.body.appendChild(wrap); if (head) head.classList.remove('bsn-mic-roomy'); }
        else { wrap.className = 'bsn-mic-float'; host.appendChild(wrap); if (head) head.classList.add('bsn-mic-roomy'); }
      };
      place();
      if (narrow.addEventListener) narrow.addEventListener('change', place); else if (narrow.addListener) narrow.addListener(place);
    } else {
      wrap.className = 'bsn-mic-row';
      wrap.appendChild(btn); wrap.appendChild(tip);
      box.parentNode.insertBefore(wrap, box);
    }

    var rec = null, wanted = false, writer = null, lastAt = null, lastRange = null, heard = false, quick = 0, startedAt = 0, tipTimer = 0;
    var label = function () {
      var s = wanted ? tx('stop') : box.getAttribute('data-mic-talk-' + lang()) || tx('talk'), i = s.indexOf(' ');
      btn.textContent = s.slice(0, i);
      var w = document.createElement('span'); w.className = 'w'; w.textContent = s.slice(i + 1); btn.appendChild(w);
      btn.title = tx('title'); btn.setAttribute('aria-label', s.slice(i + 1) + ': ' + btn.title);
    };
    var say = function (k, keep) { clearTimeout(tipTimer); tip.textContent = k ? tx(k) : ''; if (k && !keep) tipTimer = setTimeout(function () { tip.textContent = ''; }, 6000); };
    var remember = function () {
      if (isCE(box)) { var s = window.getSelection(); if (s && s.rangeCount && box.contains(s.getRangeAt(0).startContainer)) lastRange = s.getRangeAt(0).cloneRange(); }
      else if (document.activeElement === box) lastAt = box.selectionEnd;
    };
    ['keyup', 'mouseup', 'touchend', 'input', 'focus'].forEach(function (n) { box.addEventListener(n, function () { if (!wanted) remember(); }); });
    document.addEventListener('selectionchange', function () { if (!wanted && document.activeElement === box) remember(); });

    var idle = function () {
      wanted = false; rec = null; btn.classList.remove('on'); btn.setAttribute('aria-pressed', 'false'); label();
      if (current === api) current = null;
    };
    var newWriter = function () {
      if (isCE(box)) { var r = writer && writer.range ? writer.range() : (lastRange && box.contains(lastRange.startContainer) ? lastRange : null); writer = ceWriter(box, r); }
      else writer = textareaWriter(box, writer ? writer.end() : (lastAt === null ? box.value.length : Math.min(lastAt, box.value.length)));
    };
    var listen = function () {
      newWriter();
      rec = new SR();
      rec.lang = SPEECH[lang()];
      rec.interimResults = true;
      rec.continuous = !PHONE;
      rec.maxAlternatives = 1;
      startedAt = Date.now();
      rec.onresult = function (e) {
        var said = '';
        for (var i = 0; i < e.results.length; i++) said += e.results[i][0].transcript;
        if (said.trim()) { heard = true; quick = 0; if (tip.textContent === tx('listen')) say(''); }
        writer.set(said);
      };
      rec.onerror = function (e) {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { wanted = false; say('blocked'); }
        else if (e.error === 'network') { wanted = false; say('net'); }
        else if (e.error === 'audio-capture') { wanted = false; say('blocked'); }
      };
      rec.onend = function () {
        if (wanted) {
          quick = (Date.now() - startedAt < 1500) ? quick + 1 : 0;
          if (quick < 4) { try { listen(); return; } catch (err) {} }
        }
        var none = !heard;
        idle();
        if (none && !tip.textContent) say('none');
      };
      rec.start();
    };
    var start = function () {
      if (current && current !== api) current.stop();
      current = api; wanted = true; heard = false; quick = 0; writer = null;
      btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true'); label(); say('listen', true);
      if (wrap.className === 'bsn-mic-dock') {
        var br = box.getBoundingClientRect();
        if (br.bottom < 60 || br.top > window.innerHeight - 120) { try { box.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { box.scrollIntoView(); } }
      }
      try { listen(); } catch (err) { idle(); say('blocked'); }
    };
    var stop = function () { if (!wanted) return; wanted = false; heard = true; say(''); if (rec) { try { rec.stop(); } catch (e) { idle(); } } else idle(); };
    btn.addEventListener('mousedown', function (e) { e.preventDefault(); });
    btn.addEventListener('click', function () { if (wanted) stop(); else start(); });
    var api = { box: box, btn: btn, tip: tip, wrap: wrap, stop: stop, relabel: label, listening: function () { return wanted; } };
    label();
    mics.push(api);
    return api;
  };

  var wants = function (el) {
    if (!el.isConnected || el.__bsnMic || el.hasAttribute('data-nomic') || el.closest('[data-nomic]')) return false;
    if (el.tagName === 'TEXTAREA' ? (el.readOnly || el.disabled) : !el.isContentEditable) return false;
    if (el.isContentEditable && el.parentElement && el.parentElement.isContentEditable) return false;
    var r = el.getBoundingClientRect();
    return r.width >= 120 && (r.height >= 20 || el.isContentEditable);
  };
  var scan = function () {
    if (!SR) return;
    document.querySelectorAll('textarea,[contenteditable="true"],[contenteditable=""]').forEach(function (el) { if (wants(el)) attach(el); });
    for (var i = mics.length - 1; i >= 0; i--) {
      var m = mics[i];
      if (!m.box.isConnected) { m.stop(); if (m.wrap.parentNode) m.wrap.parentNode.removeChild(m.wrap); mics.splice(i, 1); continue; }
      var shown = m.box.getClientRects().length > 0;
      m.wrap.style.display = shown ? '' : 'none';
      if (!shown) m.stop();
    }
  };
  var relabel = function () { mics.forEach(function (m) { m.relabel(); }); };

  window.BSNMic = { scan: scan, attach: function (el) { return SR ? attach(el) : null; }, supported: !!SR, mics: mics, version: 1 };
  if (!SR) return;
  var go = function () {
    scan();
    var t = 0;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 250); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
    new MutationObserver(relabel).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    setInterval(scan, 2000);
    window.addEventListener('pagehide', function () { mics.forEach(function (m) { m.stop(); }); });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
