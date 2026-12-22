/* Contact us (Marco 14 Dec 2026: "the pill for contact us could be located under the visitor counter ... when somebody clicks it,
   it turns green with a check mark and brings them to a pop-up page where they can write or talk to us").
   Used by front/index.html (the pill under the visits box) and write.html (the short link: the pop-up already open).
   Sends into the SAME private intake as Ask Michael (form + field ids as in ask-michael-answers.js): never a second desk.
   No email = kind 'comment' (Requests desk); with an email = 'question' (Urgent desk); prayer words = 'prayer'. */
(function () {
  'use strict';
  if (window.BSNContact) return;
  var ME = document.currentScript, BASE = ME.src.replace(/[^\/]*(\?.*)?$/, '');
  var MIC = ME.getAttribute('data-mic') || BASE + '../bsn-mic.js?v=20261214';
  var CHECK = ME.getAttribute('data-check') || BASE + '../prayer-checker.js';
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSen0_7ioqubf_fZqa2VwD46UH1Tyv_NZepwB6R92EYfMSrwWQ/formResponse';
  var F = { question: 'entry.1088797154', name: 'entry.1850446240', email: 'entry.1382730396', lang: 'entry.837657739', kind: 'entry.2134021432', updates: 'entry.1262564786', tool: 'entry.338745318' };

  var W = {
    en: { pill: 'Contact us', box: 'Write your message here', talk: '🎤 Press and talk', name: 'Your name (optional)', mail: 'Email (only if you want an answer)',
      priv: 'Your email stays private: used only to answer you, then deleted.', send: 'Send', sending: 'Sending…', sent: '✓ Sent', thanks: 'Thank you. We have your message.',
      thanksMail: 'Thank you. We have your message and will answer you by email.', fail: 'Not sent. Check your internet, then press again. Your words are still here.', close: 'Close',
      gRude: 'Please keep it kind: write it again without rude words.', gLink: 'Please write it without links or code.', gJunk: 'We could not read that. Please write a few clear words.',
      gEmpty: 'Write a few words first.', gMany: 'You sent a lot today. Please send more tomorrow.', gMail: 'Please check your email address, or leave it empty.', mean: 'Did you mean: ',
      help: '<b>If you might hurt yourself or you are in danger, please talk to someone now.</b> Canada and USA: call or text 988. Europe: 112. Elsewhere: <a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a>.' },
    fr: { pill: 'Nous écrire', box: 'Écrivez votre message ici', talk: '🎤 Appuyez et parlez', name: 'Votre nom (facultatif)', mail: 'Courriel (pour avoir une réponse)',
      priv: 'Votre courriel reste privé : utilisé seulement pour vous répondre, puis effacé.', send: 'Envoyer', sending: 'Envoi…', sent: '✓ Envoyé', thanks: 'Merci. Nous avons votre message.',
      thanksMail: 'Merci. Nous avons votre message et vous répondrons par courriel.', fail: 'Pas envoyé. Vérifiez votre internet, puis appuyez encore. Vos mots sont toujours là.', close: 'Fermer',
      gRude: 'Merci de rester aimable : écrivez-le de nouveau sans gros mots.', gLink: 'Écrivez-le sans liens ni code.', gJunk: 'Nous n’avons pas pu lire cela. Écrivez quelques mots clairs.',
      gEmpty: 'Écrivez d’abord quelques mots.', gMany: 'Vous avez beaucoup envoyé aujourd’hui. Envoyez la suite demain.', gMail: 'Vérifiez votre adresse courriel, ou laissez-la vide.', mean: 'Vouliez-vous dire : ',
      help: '<b>Si vous risquez de vous faire du mal ou si vous êtes en danger, parlez à quelqu’un maintenant.</b> Canada et États-Unis : appelez ou textez le 988. Europe : 112. Ailleurs : <a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a>.' },
    es: { pill: 'Escríbenos', box: 'Escribe tu mensaje aquí', talk: '🎤 Pulsa y habla', name: 'Tu nombre (opcional)', mail: 'Correo (si quieres respuesta)',
      priv: 'Tu correo se queda privado: solo se usa para responderte y luego se borra.', send: 'Enviar', sending: 'Enviando…', sent: '✓ Enviado', thanks: 'Gracias. Tenemos tu mensaje.',
      thanksMail: 'Gracias. Tenemos tu mensaje y te responderemos por correo.', fail: 'No enviado. Revisa tu internet y pulsa otra vez. Tus palabras siguen aquí.', close: 'Cerrar',
      gRude: 'Por favor, sé amable: escríbelo de nuevo sin groserías.', gLink: 'Escríbelo sin enlaces ni código.', gJunk: 'No pudimos leer eso. Escribe unas palabras claras.',
      gEmpty: 'Primero escribe unas palabras.', gMany: 'Enviaste mucho hoy. Envía más mañana.', gMail: 'Revisa tu dirección de correo, o déjala vacía.', mean: '¿Quisiste decir: ',
      help: '<b>Si podrías hacerte daño o estás en peligro, por favor habla con alguien ahora.</b> Canadá y EE. UU.: llama o envía un mensaje al 988. Europa: 112. Otros países: <a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a>.' } };
  var lang = function () { var l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase(); return W[l] ? l : 'en'; };
  var T = function (k) { return W[lang()][k]; };

  /* the same guards as the Ask Michael page (copied from ask-michael.html) */
  var CRISIS = /suicid|kill myself|end my life|hurt myself|want to die|me tuer|mourir|me faire du mal|en finir|matarme|quitarme la vida|hacerme da[nñ]o|quiero morir/i;
  var RUDE = /(?:fuck|bullshit|horseshit|dipshit|bitch|asshole|arsehole|motherf|dumbass)|(?:^|[^a-zà-ÿ])(?:shit(?!tim|rai|tah)|cunt|wank|dickhead|cocksuck|slut|nigg|faggot|putain|merde|marde|connard|connasse|salope|salaud|encul|foutre|tabarnak|tabarnac|tabarnaque|tabernak|c[âa]liss|k[âa]liss|crisser|hijueputa|hijoputa|mierda|pendej|cabr[oó]n|jodid|j[oó]dete|gilipoll|ching[aou]|culero|maric[oó]n|pelotud|boludo|malparid|conchetumare|conchatumadre)|(?:^|[^a-zà-ÿ])(?:dick|dicks|twat|pussy|fag|fags|kike|stfu|wtf|pute|putes|bordel|crisse|ostie|osti|estie|esti|viarge|ta gueule|nique (?:ta|sa|ton|vos)|niquer|niquez|puta|putas|puto|putos|coño|joder|jodas|jodan|jode|jodes|verga|culo|marica|pinche|carajo|cojones|concha de tu madre|concha tu madre)(?![a-zà-ÿ])/i;
  var LINKY = /https?:|www\.|\.(com|net|org|ru|xyz|io)\b|<\s*\/?\s*[a-z]|javascript:|\{\{|\bselect\b.+\bfrom\b|drop\s+table/i;
  var PRAYW = /\b(pray|prays|praying|prayer|prayers|pary|prier|priez|pri[eè]re|pri[eè]res|orar|oren|oraci[oó]n|oraciones|rezar|recen|reza)(?![a-zà-ÿ])/i;

  var css = document.createElement('style');
  css.textContent =
    '.cpill{font:800 18px/1.1 system-ui,Segoe UI,Arial,sans-serif;background:#ffe600;color:#101114;border:2px solid #101114;border-radius:999px;padding:6px 16px;min-height:40px;white-space:nowrap;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.45)}' +
    '.cpill:hover{filter:brightness(1.07)}.cpill:focus-visible{outline:3px solid #fff;outline-offset:2px}.cpill.on{background:#2ecc71;color:#06260f}' +
    '.cm-back{position:fixed;inset:0;z-index:2147483100;background:rgba(0,0,0,.68);display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box}' +
    '.cm-back[hidden]{display:none}.cm-back *{box-sizing:border-box}.cm-back [hidden]{display:none!important}' +
    '.cm{background:#171a21;color:#f2f4f7;border:3px solid #ffe600;border-radius:18px;width:min(540px,100%);max-height:100%;overflow:auto;padding:10px 16px 14px;font:16px/1.35 system-ui,Segoe UI,Arial,sans-serif;text-align:left}' +
    '.cm-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}.cm-top h2{margin:0;font-size:24px;color:#ffe600}' +
    '.cm-x{flex:0 0 44px;width:44px;height:44px;border-radius:999px;border:2px solid #ffe600;background:transparent;color:#ffe600;font:800 22px/1 system-ui,sans-serif;cursor:pointer}' +
    '.cm textarea,.cm input{width:100%;background:#fff;color:#101114;border:2px solid #8ab4ff;border-radius:10px;font:500 17px/1.4 system-ui,Segoe UI,Arial,sans-serif;padding:9px 12px;margin:0}' +
    '.cm textarea{height:128px;resize:none;display:block}.cm textarea:focus,.cm input:focus{outline:3px solid #ffe600;outline-offset:1px}' +
    '.cm-form{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}.cm-a,.cm-b{display:flex;flex-direction:column;gap:8px;min-width:0}' +
    '.cm-count{margin-top:-6px;font-size:13px;color:#b4bccb;text-align:right}' +
    '.cm .bsn-mic-row{margin:0;justify-content:center;gap:6px}.cm .bsn-mic{width:100%;justify-content:center;min-height:58px;font-size:21px;font-weight:800;background:#1769e0;border:3px solid #fff;color:#fff;box-shadow:0 0 14px rgba(64,150,255,.75)}' +
    '.cm .bsn-mic .w{margin-left:6px}.cm .bsn-mic.on{background:#c0392b;border-color:#c0392b;color:#fff}.cm .bsn-mic-tip{width:100%;text-align:center;font-size:14px}' +
    '.cm-priv{margin:0;font-size:13px;color:#b4bccb;text-wrap:balance}' +
    '.cm-send{width:100%;min-height:50px;border-radius:999px;border:2px solid #ffe600;background:#ffe600;color:#101114;font:800 20px system-ui,Segoe UI,Arial,sans-serif;cursor:pointer}' +
    '.cm-send:disabled{opacity:.45;cursor:default}.cm-send.ok{background:#2ecc71;border-color:#2ecc71;color:#06260f;opacity:1}' +
    '.cm-mean{width:100%;text-align:left;background:#fff8d6;color:#3b3320;border:1px solid #e0c96a;border-radius:10px;padding:7px 11px;font:600 15px/1.35 system-ui,sans-serif;cursor:pointer}' +
    '.cm-mean span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}' +
    '.cm-stop{padding:8px 12px;border:2px solid #ff7a6b;border-radius:10px;background:#3a0f0b;color:#ffd4cc;font-weight:700}' +
    '.cm-help{padding:8px 12px;border:2px solid #e5322d;border-radius:10px;background:#3a1214;font-size:15px}.cm-help a{color:#ffe600}' +
    '.cm-done{text-align:center;padding:8px 0 2px}.cm-tick{width:76px;height:76px;margin:0 auto 10px;border-radius:50%;background:#2ecc71;color:#06260f;font:900 46px/76px system-ui,sans-serif}' +
    '.cm-done p{margin:0 0 14px;font-size:19px;text-wrap:balance}' +
    '@media (max-height:540px) and (min-width:560px){.cm{width:min(880px,100%)}.cm-form{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}.cm textarea{height:104px}.cm-top h2{font-size:20px}}' +
    '@media (max-height:600px){.cm textarea{height:92px}.cm .bsn-mic,.cm-send{min-height:44px}}';
  document.head.appendChild(css);

  var back, el = {}, opened = false, sentOk = false, meanTimer = 0, loaded = {};
  var pill = document.getElementById('cpill');

  var load = function (src, done) {   // the shared mic and spelling helpers, only when the box is first opened
    if (loaded[src]) return done && done();
    var s = document.createElement('script'); s.src = src;
    s.onload = function () { loaded[src] = 1; if (done) done(); };
    document.body.appendChild(s);
  };
  var mic = function () {
    if (!window.BSNMic || !window.BSNMic.supported) return;
    var m = window.BSNMic.attach(el.text) || window.BSNMic.mics.filter(function (x) { return x.box === el.text; })[0];
    if (m && m.wrap.previousSibling !== el.count) { el.count.parentNode.insertBefore(m.wrap, el.count.nextSibling); }
    if (m) el.mic = m;
  };

  var make = function () {
    back = document.createElement('div'); back.className = 'cm-back'; back.hidden = true;
    back.innerHTML =
      '<div class="cm" role="dialog" aria-modal="true" aria-labelledby="cmTitle">' +
      '<div class="cm-top"><h2 id="cmTitle" data-c="pill"></h2><button type="button" class="cm-x">✕</button></div>' +
      '<div class="cm-wrap"><div class="cm-form">' +
      '<div class="cm-a"><textarea maxlength="300" data-p="box" data-mic-talk-en="' + W.en.talk + '" data-mic-talk-fr="' + W.fr.talk + '" data-mic-talk-es="' + W.es.talk + '"></textarea>' +
      '<div class="cm-count"></div>' +
      '<button type="button" class="cm-mean" hidden></button></div>' +
      '<div class="cm-b"><input type="text" class="cm-name" maxlength="30" autocomplete="given-name" data-p="name">' +
      '<input type="email" class="cm-mail" maxlength="80" autocomplete="email" inputmode="email" data-p="mail">' +
      '<p class="cm-priv" data-c="priv"></p>' +
      '<div class="cm-stop" role="alert" hidden></div><div class="cm-help" role="alert" data-h="help" hidden></div>' +
      '<button type="button" class="cm-send"></button></div>' +
      '</div></div>' +
      '<div class="cm-done" hidden role="status"><div class="cm-tick">✓</div><p></p><button type="button" class="cm-send ok cm-close" data-c="close"></button></div>' +
      '</div>';
    document.body.appendChild(back);
    var q = function (s) { return back.querySelector(s); };
    el = { text: q('textarea'), count: q('.cm-count'), mean: q('.cm-mean'), name: q('.cm-name'), mail: q('.cm-mail'), stop: q('.cm-stop'), help: q('.cm-help'),
      send: q('.cm-form .cm-send'), form: q('.cm-wrap'), done: q('.cm-done'), doneP: q('.cm-done p'), x: q('.cm-x'), closeB: q('.cm-close') };
    el.x.onclick = close; el.closeB.onclick = close;
    back.addEventListener('mousedown', function (e) { if (e.target === back) close(); });
    // the page behind (slides, swipes, arrow keys) must not react to what happens in the box
    ['keydown', 'touchstart', 'touchend', 'click'].forEach(function (n) { back.addEventListener(n, function (e) { if (n === 'keydown' && e.key === 'Escape') close(); e.stopPropagation(); }); });
    el.text.addEventListener('input', function () { changed(); clearTimeout(meanTimer); el.mean.hidden = true; meanTimer = setTimeout(suggest, 1200); });
    el.mail.addEventListener('input', changed);
    el.mean.onclick = function () { el.text.value = el.mean.getAttribute('data-fix').slice(0, 300); el.mean.hidden = true; changed(); };
    el.send.onclick = send;
    words();
  };
  var words = function () {
    if (pill) pill.textContent = (opened ? '✓ ' : '') + T('pill');
    if (!back) return;
    back.querySelectorAll('[data-c]').forEach(function (e) { e.textContent = T(e.getAttribute('data-c')); });
    back.querySelectorAll('[data-p]').forEach(function (e) { e.placeholder = T(e.getAttribute('data-p')); e.setAttribute('aria-label', e.placeholder); });
    el.help.innerHTML = T('help'); el.x.setAttribute('aria-label', T('close'));
    el.send.textContent = sentOk ? T('sent') : T('send');
    if (el.mic) el.mic.relabel();
    changed();
  };
  var changed = function () {
    var t = el.text.value;
    el.count.textContent = t.length + ' / 300';
    var rude = RUDE.test(t);
    el.stop.hidden = !rude; if (rude) el.stop.textContent = T('gRude');
    el.help.hidden = !CRISIS.test(t);
    if (sentOk) { sentOk = false; el.send.classList.remove('ok'); el.send.textContent = T('send'); }
    el.send.disabled = rude;   // stays bright yellow; an empty press says what to do
  };
  var suggest = function () {
    var t = el.text.value.trim(), fix = lang() === 'en' && window.BSNCheck && t.length > 3 ? window.BSNCheck('txt', t) : null;   // English only: the checker's word list turns French 'cœur' into 'cœyour'
    if (!fix || fix === t || fix === t + '.') return;
    el.mean.innerHTML = '<span></span>'; el.mean.firstChild.textContent = T('mean') + fix; el.mean.setAttribute('data-fix', fix); el.mean.hidden = false;
  };
  var say = function (k) { el.stop.textContent = T(k); el.stop.hidden = false; };
  var mailOk = function (m) { return !m || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m); };
  var BADDOM = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'hotmial.com': 'hotmail.com', 'hotmai.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'outlok.com': 'outlook.com' };
  var askedDom = '';

  var send = function () {
    var text = el.text.value.trim(), name = el.name.value.trim(), mail = el.mail.value.trim();
    if (text.length < 3) { say('gEmpty'); el.text.focus(); return; }
    if (RUDE.test(text)) return say('gRude');
    if (LINKY.test(text)) return say('gLink');
    var w = text.match(/[A-Za-zÀ-ÿ]{2,}/g) || [], letters = (text.match(/[A-Za-zÀ-ÿ]/g) || []).length;
    if (!w.length || letters < 0.6 * text.replace(/\s/g, '').length || w.some(function (x) { return x.length > 25; })) return say('gJunk');
    if (!mailOk(mail)) { say('gMail'); el.mail.focus(); return; }
    var dom = (mail.split('@')[1] || '').toLowerCase();
    if (BADDOM[dom] && askedDom !== mail) {   // 'Did you mean' once, never a change by itself: a second press sends what they typed
      askedDom = mail; el.stop.textContent = T('mean') + mail.split('@')[0] + '@' + BADDOM[dom] + ' ?'; el.stop.hidden = false; el.mail.focus(); return; }
    var day = new Date().toDateString(), n = 0;
    try { var c = JSON.parse(localStorage.getItem('bsn-ask-day') || '{}'); n = c.d === day ? c.n : 0; } catch (e) {}
    if (n >= 5) return say('gMany');
    var v = { question: text, name: name, email: mail, lang: lang(), kind: PRAYW.test(text) ? 'prayer' : mail ? 'question' : 'comment', updates: '', tool: '' };
    var fd = new FormData(); Object.keys(v).forEach(function (k) { fd.append(F[k], v[k]); });
    el.stop.hidden = true; el.mean.hidden = true; el.send.disabled = true; el.send.textContent = T('sending');
    if (el.mic) el.mic.stop();
    fetch(FORM, { method: 'POST', mode: 'no-cors', body: fd }).then(function () {
      try { localStorage.setItem('bsn-ask-day', JSON.stringify({ d: day, n: n + 1 })); } catch (e) {}
      sentOk = true; el.send.classList.add('ok'); el.send.textContent = T('sent');
      el.doneP.textContent = mail ? T('thanksMail') : T('thanks');
      el.text.value = ''; el.mail.value = '';
      setTimeout(function () { el.form.hidden = true; el.done.hidden = false; el.closeB.focus(); }, 700);
    }, function () {
      el.send.textContent = T('send'); el.send.disabled = false; say('fail');
    });
  };

  var open = function () {
    if (!back) make();
    opened = true; if (pill) pill.classList.add('on');
    if (!el.done.hidden) { el.done.hidden = true; el.form.hidden = false; sentOk = false; el.send.classList.remove('ok'); }
    back.hidden = false; words();
    load(CHECK);
    load(MIC, mic);
    if (window.matchMedia('(pointer:fine)').matches) el.text.focus();   // on a phone the keyboard would hide the talk button
  };
  var close = function () {
    if (!back || back.hidden) return;
    if (el.mic) el.mic.stop();
    back.hidden = true; opened = false;
    if (pill) { pill.classList.remove('on'); words(); pill.focus({ preventScroll: true }); }
  };

  if (pill) {
    pill.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(); });
    words();
    // computers: the pill sits right under the visits box and is about as wide (the box's own size, whatever the language)
    var vis = document.getElementById('visits');
    var place = function () {
      if (!vis) return;
      var h = vis.offsetHeight, w = vis.offsetWidth;
      if (h) { document.documentElement.style.setProperty('--cpt', (h / 2 + 7) + 'px'); document.documentElement.style.setProperty('--cpw', w + 'px'); }
    };
    if (vis) { place(); if (window.ResizeObserver) new ResizeObserver(place).observe(vis); window.addEventListener('resize', place); }
  }
  new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.BSNContact = { open: open, close: close };
  if (ME.getAttribute('data-open') === '1') open();
})();
