(function () {
  var VAL = {}, $ = function (id) { return { value: VAL[id] || '' }; };
  var PLACES = ('Afghanistan|Albania|Algeria|Algérie|Argelia|Angola|Argentina|Argentine|Armenia|Arménie|Australia|Australie|Austria|Autriche|' +
    'Bahamas|Bangladesh|Barbados|Belgium|Belgique|Bélgica|Belize|Benin|Bénin|Bolivia|Bolivie|Bosnia|Botswana|Brazil|Brésil|Brasil|Bulgaria|Bulgarie|' +
    'Burkina Faso|Burundi|Cambodia|Cambodge|Camboya|Cameroon|Cameroun|Camerún|Canada|Canadá|Chad|Tchad|Chile|Chili|China|Chine|Colombia|Colombie|Congo|' +
    'Costa Rica|Croatia|Croatie|Cuba|Cyprus|Chypre|Czechia|Denmark|Danemark|Dinamarca|Dominica|Dominican Republic|République dominicaine|República Dominicana|' +
    'Ecuador|Équateur|Egypt|Égypte|Egipto|El Salvador|England|Angleterre|Inglaterra|Eritrea|Estonia|Ethiopia|Éthiopie|Etiopía|Fiji|Finland|Finlande|Finlandia|' +
    'France|Francia|Gabon|Gambia|Georgia|Germany|Allemagne|Alemania|Ghana|Greece|Grèce|Grecia|Grenada|Guatemala|Guinea|Guinée|Guyana|Haiti|Haïti|Haití|Honduras|' +
    'Hungary|Hongrie|Hungría|Iceland|Islande|India|Inde|Indonesia|Indonésie|Iran|Iraq|Irak|Ireland|Irlande|Irlanda|Israel|Israël|Italy|Italie|Italia|Ivory Coast|' +
    'Côte d\'Ivoire|Jamaica|Jamaïque|Japan|Japon|Japón|Jordan|Jordanie|Jordania|Kenya|Kenia|Korea|Corée|Corea|Kuwait|Laos|Latvia|Lebanon|Liban|Líbano|Lesotho|' +
    'Liberia|Libya|Libye|Libia|Lithuania|Luxembourg|Luxemburgo|Madagascar|Malawi|Malaysia|Malaisie|Malasia|Mali|Malta|Malte|Mauritius|Maurice|Mexico|Mexique|México|' +
    'Moldova|Mongolia|Morocco|Maroc|Marruecos|Mozambique|Myanmar|Namibia|Namibie|Nepal|Népal|Netherlands|Holland|Pays-Bas|Países Bajos|New Zealand|' +
    'Nouvelle-Zélande|Nueva Zelanda|Nicaragua|Niger|Nigeria|Nigéria|Norway|Norvège|Noruega|Oman|Pakistan|Panama|Panamá|Papua New Guinea|Paraguay|Peru|Pérou|Perú|' +
    'Philippines|Filipinas|Poland|Pologne|Polonia|Portugal|Puerto Rico|Porto Rico|Qatar|Romania|Roumanie|Rumania|Russia|Russie|Rusia|Rwanda|Samoa|Saudi Arabia|' +
    'Scotland|Écosse|Escocia|Senegal|Sénégal|Serbia|Serbie|Sierra Leone|Singapore|Singapour|Singapur|Slovakia|Slovenia|South Africa|Afrique du Sud|Sudáfrica|' +
    'South Sudan|Spain|Espagne|España|Sri Lanka|Sudan|Soudan|Sudán|Suriname|Sweden|Suède|Suecia|Switzerland|Suisse|Suiza|Syria|Syrie|Siria|Taiwan|Tanzania|' +
    'Tanzanie|Thailand|Thaïlande|Tailandia|Togo|Tonga|Trinidad|Tobago|Tunisia|Tunisie|Túnez|Turkey|Turquie|Turquía|Uganda|Ouganda|Ukraine|Ucrania|' +
    'United Kingdom|Royaume-Uni|Reino Unido|United States|USA|États-Unis|Estados Unidos|America|Amérique|Uruguay|Venezuela|Vietnam|Viêt Nam|Wales|Galles|' +
    'Gales|Yemen|Zambia|Zambie|Zimbabwe|' +
    'Lima|Bogota|Bogotá|Quito|Caracas|Santiago|Buenos Aires|Montevideo|Asunción|La Paz|Brasilia|Brasília|São Paulo|Rio de Janeiro|Mexico City|Guadalajara|' +
    'Monterrey|Havana|La Habana|Santo Domingo|Port-au-Prince|Kingston|San José|Managua|Tegucigalpa|San Salvador|Panama City|Ottawa|Toronto|Montreal|Montréal|' +
    'Québec|Quebec|Vancouver|Calgary|Edmonton|Winnipeg|Halifax|New York|Los Angeles|Chicago|Houston|Dallas|Miami|Atlanta|Boston|Washington|Seattle|Phoenix|' +
    'London|Londres|Paris|Lyon|Marseille|Madrid|Barcelona|Barcelone|Lisbon|Lisbonne|Lisboa|Rome|Roma|Berlin|Berlín|Brussels|Bruxelles|Bruselas|Amsterdam|' +
    'Geneva|Genève|Ginebra|Dublin|Dublín|Athens|Athènes|Atenas|Warsaw|Varsovie|Varsovia|Kyiv|Kiev|Moscow|Moscou|Moscú|Cairo|Le Caire|El Cairo|Lagos|Abuja|' +
    'Accra|Nairobi|Kampala|Kigali|Kinshasa|Dakar|Abidjan|Johannesburg|Cape Town|Le Cap|Addis Ababa|Manila|Manille|Manila|Jakarta|Singapore|Tokyo|Seoul|Séoul|' +
    'Beijing|Pékin|Pekín|Delhi|New Delhi|Mumbai|Sydney|Melbourne|Auckland|Jerusalem|Jérusalem|Jerusalén|Bethlehem|Bethléem|Belén').split('|');
  var fold = function (s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var PW = {};
  PLACES.forEach(function (p) { p.split(/[\s-]+/).forEach(function (w) { if (w.length > 1 && !PW[fold(w)]) PW[fold(w)] = w; }); });
  var COUNTRY = {}; PLACES.slice(0, PLACES.indexOf('Lima')).forEach(function (p) { COUNTRY[fold(p)] = 1; p.split(/[\s-]+/).forEach(function (w) { COUNTRY[fold(w)] = 1; }); });
  var TYPO = { teh: 'the', adn: 'and', hte: 'the', taht: 'that', thier: 'their', recieve: 'receive', recieved: 'received', beleive: 'believe', belive: 'believe',
    freind: 'friend', freinds: 'friends', famly: 'family', familly: 'family', helath: 'health', healt: 'health', hospitol: 'hospital', hospitle: 'hospital',
    prayr: 'prayer', preyer: 'prayer', prayor: 'prayer', pary: 'pray', healling: 'healing', heeling: 'healing', blesing: 'blessing', blesings: 'blessings',
    surgury: 'surgery', sugery: 'surgery', canser: 'cancer', strenght: 'strength', strengh: 'strength', mercey: 'mercy', fiath: 'faith', faithfull: 'faithful',
    goverment: 'government', untill: 'until', alot: 'a lot', wich: 'which', becuase: 'because', becasue: 'because', thru: 'through', jesue: 'Jesus', jeus: 'Jesus',
    jesu: 'Jesus', lrod: 'Lord', gd: 'God', mothr: 'mother', fathr: 'father', daugther: 'daughter', doughter: 'daughter', brohter: 'brother', sistr: 'sister',
    husbend: 'husband', wif: 'wife', childen: 'children', childern: 'children', peopel: 'people', poeple: 'people', sickniss: 'sickness', pease: 'peace', peice: 'peace',
    dieing: 'dying', greif: 'grief', loosing: 'losing', anxeity: 'anxiety', anxity: 'anxiety', depresion: 'depression', addicion: 'addiction', comming: 'coming',
    priere: 'prière', famile: 'famille', sante: 'santé', guerison: 'guérison', oracion: 'oración', sanacion: 'sanación',
    familai: 'familia', senor: 'Señor' };
  function dist(a, b) {
    var m = a.length, n = b.length, d = [], i, j; for (i = 0; i <= m; i++) d[i] = [i]; for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function nearPlace(t) {
    var f = fold(t); if (f.length < 3 || PW[f] || /\d/.test(f)) return null;
    var best = null, bd = 9, lim = f.length >= 6 ? 2 : 1;
    Object.keys(PW).forEach(function (w) { if (Math.abs(w.length - f.length) > lim) return; var x = dist(f, w); if (x < bd) { bd = x; best = w; } });
    return bd <= lim && best ? PW[best] : null;
  }
  function suggest(id) {
    var v = $(id).value.trim(); if (!v) return null;
    if (id === 'cn') {
      var toks = v.split(/[\s,]+/).filter(Boolean), bad = false;
      var out = toks.map(function (t) { var p = nearPlace(t); if (p) { bad = true; return p; } return t; });
      if (!bad) return null;
      var last = fold(out[out.length - 1]);
      if (out.length >= 2 && v.indexOf(',') < 0 && COUNTRY[last]) return out.slice(0, -1).join(' ') + ', ' + out[out.length - 1];
      return out.join(' ');
    }
    var changed = false, prev = '';
    var s = v.replace(/[A-Za-zÀ-ÿ']+/g, function (w) {
      var f = fold(w), fix = TYPO[f];
      if (f === prev && f.length > 1 && !/^(that|had|is)$/.test(f)) { changed = true; prev = f; return '\u0000'; }
      prev = f;
      if (!fix) return w;
      changed = true; return w[0] === w[0].toUpperCase() ? fix[0].toUpperCase() + fix.slice(1) : fix;
    }).replace(/\s*\u0000/g, '');
    s = (id === 'fw' || id === 'nm') ? fixWho(s) : fixPrayer(s);
    if (s === v + '.') return null;
    return s !== v ? s : null;
  }
  var KIN = 'father|mother|dad|mom|mum|son|daughter|brother|sister|husband|wife|grandmother|grandfather|grandma|grandpa|granddaughter|grandson|uncle|aunt|cousin|nephew|niece|friend|boss|pastor|neighbor|neighbour|fiance|fiancee|baby|child|stepfather|stepmother|stepson|stepdaughter|father-in-law|mother-in-law';
  var KIN_RE = new RegExp('^\\s*(?:(my|our)\\s+)?(' + KIN + ')\\s+([\\p{L}\\-\']+(?:\\s+[\\p{L}\\-\']+)?)\\s*$', 'iu');
  var cap = function (w) { return w.replace(/(^|[\s\-'])(\p{Ll})/gu, function (m, a, b) { return a + b.toUpperCase(); }); };
  function fixWho(s) {
    var m = s.match(KIN_RE);
    if (m) return (m[1] ? m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase() : 'My') + ' ' + m[2].toLowerCase() + ', ' + cap(m[3]);
    return /^[\p{L}\s\-']+$/u.test(s) && s.split(/\s+/).length <= 4 && /(^|\s)\p{Ll}/u.test(s) && !/\b(the|and|for|of|my|our|family|healing|peace|job)\b/i.test(s) ? cap(s) : s;
  }
  var TXT = { pls: 'please', plz: 'please', u: 'you', ur: 'your', bc: 'because', b4: 'before', thx: 'thanks', tx: 'thanks', gonna: 'going to', wanna: 'want to',
    cuz: 'because', abt: 'about', tmrw: 'tomorrow', ppl: 'people', dr: 'doctor', bro: 'brother', sis: 'sister', fam: 'family', im: 'I\'m', dont: 'don\'t', cant: 'can\'t' };
  function fixPrayer(s) {
    s = s.replace(/\b[A-Za-z0-9]+\b/g, function (w) { var f = w.toLowerCase(); return TXT[f] && !(f === 'dr' && /\./.test(s)) ? TXT[f] : w; });
    s = s.replace(/^(\s*)just i (need|want|ask)\b/i, '$1I just $2')
         .replace(new RegExp('\\b(so|that|and)\\s+(my|our)\\s+(' + KIN + ')\\s+(his|her|their)\\s+', 'gi'), function (m, a, b, c) { return a + (/^so$/i.test(a) ? ' that ' : ' ') + b + ' ' + c + '\'s '; })
         .replace(new RegExp('\\b(my|our)\\s+(' + KIN + ')\\s+(his|her|their)\\s+', 'gi'), '$1 $2\'s ')
         .replace(/(^|[.!?]\s+)(\p{Ll})/gu, function (m, a, b) { return a + b.toUpperCase(); })
         .replace(/\b(i|god|jesus|christ|lord)\b(?=[\s.,!?;:']|$)/g, function (w) { return w.charAt(0).toUpperCase() + w.slice(1); })
         .replace(/\s{2,}/g, ' ').trim();
    if (s.length > 12 && !/[.!?…"”)]$/.test(s)) s += '.';
    return s;
  }
  window.BSNCheck = function (kind, text) { VAL[kind] = String(text || ''); try { return suggest(kind); } catch (e) { return null; } };
})();
