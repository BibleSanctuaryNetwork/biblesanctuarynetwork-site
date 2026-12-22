/* front\tools-list.js (21 Dec 2026): the front page's "Our free tools" icons and its tool tiles come from THE ONE tool list
   (bsn-tools.js, front: ...). A tool is never doubled or missing: what is in the list is shown, once, in the list's order.
   The tiles keep their own counters (people use it / questions asked); names follow the page's language (EN / FR / ES). */
(function () {
  'use strict';
  var L = window.BSN_TOOLS; if (!L) return;   // list did not load: the page keeps the tiles written in it
  var NBU = /^bsn-notebook-test\.pages\.dev$/.test(location.hostname) ? location.origin + '/' : 'https://bsn-notebook.pages.dev/';
  if (!L.drawIcon) L.drawIcon = function (el, id) { var t = L.get(id); if (el && t) el.textContent = t.icon; };   // an older copy of the list (kept by a browser): the emoji
  var tools = L.front();
  // 22 Dec 2026 (approved plan): Ask Eli stands right after Think It Through on the front page
  (function () { var e = L.get('eli'), i = tools.indexOf(e), q = tools.indexOf(L.get('questions')); if (i > -1 && q > -1) { tools.splice(i, 1); tools.splice(tools.indexOf(L.get('questions')) + 1, 0, e); } })();
  function lang() { var l = (document.documentElement.lang || 'en').slice(0, 2); return /^(en|fr|es)$/.test(l) ? l : 'en'; }
  function chosen() { var g = document.getElementById('go'), q = g && /[?&]lang=(en|fr|es)\b/.exec(g.href); return q ? q[1] : ''; }
  function href(t) { var c = chosen(); return NBU + t.front + (c ? '?lang=' + c : ''); }

  // 1) "Our free tools": one icon per tool
  var grid = document.querySelector('.alltools .tgrid');
  if (grid) {
    grid.innerHTML = '';
    tools.forEach(function (t) {
      if (t.front === 'soon') return;   // the icon box shows only tools that open now
      var a = document.createElement('a'); a.className = 'ti'; a.setAttribute('data-p', t.front); a.setAttribute('data-tool', t.id);
      a.innerHTML = '<span class="ic" aria-hidden="true"></span><span class="nm"></span>'; L.drawIcon(a.firstChild, t.id, lang());
      grid.appendChild(a);
    });
  }
  // 2) the tool tiles: an old tile is kept (its counter), a missing one is made from the first tile, a tile not in the list goes
  var row = document.querySelector('section.tools .row');
  if (row) {
    var old = {}, tpl = null;
    [].forEach.call(row.querySelectorAll('a.tool[data-p]'), function (a) { old[a.getAttribute('data-p')] = a; if (!tpl) tpl = a; });
    var soonTpl = row.querySelector('.soon'), placeholders = [].filter.call(row.querySelectorAll('.soon'), function (s) { return /tl11/.test(s.innerHTML); });
    row.innerHTML = '';
    tools.forEach(function (t) {
      var el;
      if (t.front === 'soon') {
        el = soonTpl ? soonTpl.cloneNode(true) : document.createElement('span'); el.className = 'soon'; el.setAttribute('data-tool', t.id);
        L.drawIcon(el.querySelector('.ic'), t.id, lang()); var b = el.querySelector('b'), s = el.querySelector('small');
        if (b) b.removeAttribute('data-t'); if (s) s.removeAttribute('data-t');
      } else {
        el = old[t.front] || (old[t.id] && old[t.id]) || (tpl && tpl.cloneNode(true));
        if (!el) return;
        el.setAttribute('data-p', t.front); el.setAttribute('data-tool', t.id); el.removeAttribute('target'); el.removeAttribute('rel');
        L.drawIcon(el.querySelector('.ic'), t.id, lang());
        var bb = el.querySelector('.tx b'), ss = el.querySelector('.tx small'); if (bb) bb.removeAttribute('data-t'); if (ss) ss.removeAttribute('data-t');
        var go = el.querySelector('.tgo'); if (go) go.innerHTML = '<span data-t="tgo">Get this free tool</span>';
      }
      row.appendChild(el);
    });
    placeholders.forEach(function (p) { row.appendChild(p); });   // the "New tool, being built" boxes stay at the end
  }
  function words() {
    var l = lang();
    [].forEach.call(document.querySelectorAll('[data-tool]'), function (el) {
      var t = L.get(el.getAttribute('data-tool')); if (!t) return;
      var nm = el.querySelector('.nm') || el.querySelector('.tx b') || el.querySelector('b'); if (nm) nm.textContent = L.name(t.id, l);
      var sm = el.querySelector('.tx small') || el.querySelector('small'); if (sm && el.tagName !== 'A' || sm && el.classList.contains('tool')) sm.textContent = L.line(t.id, l);
      var im = el.querySelector('img.bsn-ticon'); if (im) im.alt = L.name(t.id, l);
      if (el.tagName === 'A') el.href = href(t);
    });
  }
  words();
  new MutationObserver(function () { setTimeout(words, 0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  var g = document.getElementById('go'); if (g) new MutationObserver(words).observe(g, { attributes: true, attributeFilter: ['href'] });
})();
