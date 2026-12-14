/* Kopffit – Oberfläche: Startseite, Üben (Zahlenfeld, Auswahl, Diktat mit eigener Tastatur), Auswertung.
   Daten im localStorage „kopffit-1“: Stufen fürs Rechnen, Lernkartei (sr) für die Rechtschreibung, Tageszähler.
   Kinder-Fassung (kids.html setzt window.KOPF = { kids: true }): mehrere Kinder am selben Gerät, jedes mit Klasse und eigenem
   Lernstand („kopffit-kids“ = Liste der Kinder, „kopffit-kids-<id>“ = Lernstand), Bereiche je Klasse, Sterne und Pokale. */
(function () {
  'use strict';
  var $ = function (s, e) { return (e || document).querySelector(s); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var mischen = function (l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; };
  var CFG = window.KOPF || {}, KIDS = !!CFG.kids;
  var T = window.TEXTE, SPEICHER = 'kopffit-1', PROFILE = 'kopffit-kids';
  var RG = {}; window.REGELN.forEach(function (r) { RG[r.id] = r; });
  var TAGESZIEL = 10;                         // so viele Aufgaben zählen als „geübt“ (für die Tage in Folge)
  var INT = [0, 1, 2, 4, 8, 16, 32];          // Lernkartei: nach so vielen Tagen kommt ein Eintrag wieder
  var POKALE = [[50, '🥉'], [150, '🥈'], [300, '🥇'], [600, '🏆'], [1000, '👑'], [2000, '💎'], [5000, '🚀']];
  var TIERE = ['🦊', '🐼', '🐯', '🦄', '🐸', '🐧', '🐨', '🦁', '🐶', '🐱', '🐵', '🐙'];
  // Schatzkiste (Kids): mit gesammelten Sternen neue Tiere und Farben freischalten. Pokale zählen alle je gesammelten Sterne,
  // ausgegeben wird vom Guthaben (D.sterne − D.ausgegeben).
  var SCHATZ_TIERE = [['🐢', 'Schildkröte', 15], ['🐝', 'Biene', 15], ['🦋', 'Schmetterling', 20], ['🐬', 'Delfin', 25], ['🦔', 'Igel', 25],
    ['🦦', 'Otter', 30], ['🦜', 'Papagei', 30], ['🦩', 'Flamingo', 35], ['🦚', 'Pfau', 40], ['🐳', 'Wal', 40], ['🦈', 'Hai', 50], ['🦅', 'Adler', 50],
    ['🤖', 'Roboter', 60], ['🦖', 'T-Rex', 70], ['👽', 'Alien', 80], ['🐉', 'Drache', 90], ['🧙', 'Zauberer', 100], ['🧚', 'Fee', 100], ['🦸', 'Superheld', 120]];
  var FARBEN = [
    ['standard', 'Lila', 0, 'linear-gradient(135deg, #4f46e5, #7c3aed 60%, #db2777)', '#4f46e5', '#eef2ff'],
    ['ozean', 'Ozean', 30, 'linear-gradient(135deg, #0369a1, #0891b2 55%, #14b8a6)', '#0369a1', '#ecfeff'],
    ['dschungel', 'Dschungel', 30, 'linear-gradient(135deg, #166534, #16a34a 55%, #65a30d)', '#15803d', '#f0fdf4'],
    ['sonne', 'Sonnenuntergang', 40, 'linear-gradient(135deg, #c2410c, #ea580c 50%, #db2777)', '#c2410c', '#fff7ed'],
    ['erdbeere', 'Erdbeere', 40, 'linear-gradient(135deg, #be123c, #e11d48 55%, #f472b6)', '#be123c', '#fff1f2'],
    ['eis', 'Eisblau', 50, 'linear-gradient(135deg, #1e40af, #3b82f6 55%, #38bdf8)', '#1d4ed8', '#eff6ff'],
    ['lava', 'Lava', 60, 'linear-gradient(135deg, #7f1d1d, #dc2626 50%, #f97316)', '#b91c1c', '#fef2f2'],
    ['galaxie', 'Galaxie', 80, 'linear-gradient(135deg, #0f172a, #312e81 55%, #7e22ce)', '#312e81', '#eef2ff'],
    ['regenbogen', 'Regenbogen', 120, 'linear-gradient(120deg, #ef4444, #f59e0b, #22c55e, #3b82f6, #8b5cf6)', '#7c3aed', '#faf5ff'],
    ['gold', 'Gold', 150, 'linear-gradient(135deg, #78350f, #b45309 50%, #d97706)', '#b45309', '#fffbeb']];
  // Rechenzeichen wie in der österreichischen Schule: · und : statt × und ÷
  var sw = KIDS ? function (t) { return String(t).replace(/×/g, '·').replace(/÷/g, ':'); } : function (t) { return String(t); };

  // ---------- Kinder (nur Kids) ----------
  var P = KIDS ? profileLaden() : null, KIND = null, F = null, ansicht = 'start';
  function profileLaden() {
    try { var p = JSON.parse(localStorage.getItem(PROFILE)); if (p && p.liste) return p; } catch (e) { /* neu */ }
    return { v: 1, liste: [], aktiv: null };
  }
  function profileSichern() { try { localStorage.setItem(PROFILE, JSON.stringify(P)); } catch (e) { /* voll */ } }
  var klasse = function () { return KIND ? KIND.klasse : 4; };

  // ---------- Daten ----------
  var D = null;
  function speicherName() { return KIDS ? PROFILE + '-' + KIND.id : SPEICHER; }
  function laden(key) {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(key)); } catch (e) { /* neu anfangen */ }
    if (!d || d.v !== 1) d = { v: 1, stufe: {}, sr: {}, tage: {} };
    d.offen = d.offen || {}; d.gesehen = d.gesehen || {}; d.eigene = d.eigene || []; d.ausgegeben = d.ausgegeben || 0; d.besitz = d.besitz || { t: [], f: [] }; d.stufe = d.stufe || {}; d.sterne = d.sterne || 0;
    return d;
  }
  /** Neue Bereiche (z. B. nach einem Klassenwechsel) bekommen ihre Startstufe; zu hohe Stufen werden gekappt. */
  function stufenAuffuellen() {
    bereiche().forEach(function (b) {
      var B = R.BEREICHE[b];
      if (!D.stufe[b]) D.stufe[b] = KIDS && B.start ? (B.start[klasse()] || 1) : 1;
      D.stufe[b] = Math.min(D.stufe[b], maxStufe(b));
    });
  }
  function sichern() { if (D) try { localStorage.setItem(speicherName(), JSON.stringify(D)); } catch (e) { /* voll */ } }
  window.KopfSichern = sichern;

  function datum(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function tagNr(s) { var p = s.split('-'); return Math.round(Date.UTC(+p[0], p[1] - 1, +p[2]) / 864e5); }
  function heute() { return datum(); }
  function tag(s) { s = s || heute(); return D.tage[s] || (D.tage[s] = { n: 0, r: 0, rn: 0, rr: 0, sn: 0, sr: 0 }); }
  function serie(d) {
    d = d || D;
    var n = 0, t = new Date();
    if (!((d.tage[datum(t)] || {}).n >= TAGESZIEL)) t.setDate(t.getDate() - 1);
    while ((d.tage[datum(t)] || {}).n >= TAGESZIEL) { n++; t.setDate(t.getDate() - 1); }
    return n;
  }

  // ---------- Sprachausgabe (App: Android-Stimme, Browser: speechSynthesis) ----------
  var Sprache = {
    status: function () {                      // ja | nein | lädt
      if (window.KopfApp && KopfApp.sprachOk) return KopfApp.sprachOk();
      return 'speechSynthesis' in window ? 'ja' : 'nein';
    },
    ok: function () { return Sprache.status() === 'ja'; },
    sag: function (t, langsam) {
      if (window.KopfApp && KopfApp.sprechen) { KopfApp.sprechen(t, !!langsam); return; }
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t), st = speechSynthesis.getVoices().filter(function (v) { return /^de/i.test(v.lang); });
      var at = st.filter(function (v) { return /AT/i.test(v.lang); });
      u.lang = 'de-DE'; if (at[0] || st[0]) u.voice = at[0] || st[0];
      u.rate = langsam ? 0.55 : 0.9;
      speechSynthesis.speak(u);
    },
    stopp: function () { if (window.KopfApp && KopfApp.stopp) KopfApp.stopp(); else if ('speechSynthesis' in window) speechSynthesis.cancel(); },
    // iPhone/iPad: die erste Sprachausgabe muss direkt aus einem Antippen kommen
    frei: false,
    freischalten: function () {
      if (Sprache.frei || window.KopfApp || !('speechSynthesis' in window)) return;
      Sprache.frei = true;
      try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { /* egal */ }
    }
  };
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  window.KopfSpracheBereit = function () { if (!S && D && ansicht === 'start') startseite(); };   // die App meldet, sobald die Stimme geladen ist

  // ---------- Lernkartei für die Rechtschreibung ----------
  var MEINE = !KIDS && !!window.EIGENE;        // „Meine Wörter“: eigene Problemwörter (nur Kopffit für Erwachsene)
  var KAT = window.KATEGORIEN || {
    eigene: { name: 'Meine Wörter', sym: '★', info: 'deine eigenen Problemwörter' },
    woerter: { name: 'Fehlerwörter', sym: 'Aa', info: 'Welche Schreibweise stimmt?' },
    dass: { name: 'das oder dass', sym: 'dass', info: 'Lückensätze' },
    gross: { name: 'Groß oder klein', sym: 'Gg', info: 'Lückensätze' },
    sz: { name: 's, ss oder ß', sym: 'ß', info: 'Lücke im Wort' },
    aehnlich: { name: 'Ähnliche Wörter', sym: 'seit|seid', info: 'seit/seid, wieder/wider …' },
    diktat: { name: 'Diktat', sym: '🔊', info: 'hören und schreiben' }
  };
  var SK = {};
  if (MEINE) T.eigene = []; else delete KAT.eigene;
  Object.keys(KAT).forEach(function (k) { if (!T[k]) return; SK[k] = KAT[k]; T[k].forEach(function (it) { it.kat = k; }); });
  /** Einträge eines Bereichs – bei Kindern nur die für ihre Klasse. */
  var lst = function (k) { return T[k].filter(function (it) { return !KIDS || (it.ab || 1) <= klasse(); }); };
  var alleSchreib = function (ohneDiktat) { var l = []; Object.keys(SK).forEach(function (k) { if (!(ohneDiktat && k === 'diktat')) l = l.concat(lst(k)); }); return l; };

  function srBuchen(key, ok) {
    var s = D.sr[key] || { b: 0, f: 0, due: 0 };
    if (ok) s.b = Math.min(INT.length - 1, s.b + 1); else { s.b = 0; s.f++; }
    s.due = tagNr(heute()) + INT[s.b];
    D.sr[key] = s;
  }
  var sicher = function (l) { return l.filter(function (x) { var s = D.sr[x.key]; return s && s.b >= 3; }).length; };
  var offeneFehler = function () { return alleSchreib().filter(function (x) { var s = D.sr[x.key]; return s && s.f > 0 && s.b < 3; }); };

  /** n Einträge wählen: fällige zuerst (die schwächsten vorn), dann neue, dann die bald fälligen. */
  function waehle(pool, n) {
    var t = tagNr(heute()), faellig = [], neu = [], spaeter = [];
    pool.forEach(function (it) { var s = D.sr[it.key]; if (!s) neu.push(it); else if (s.due <= t) faellig.push(it); else spaeter.push(it); });
    mischen(faellig).sort(function (a, b) { return D.sr[a.key].b - D.sr[b.key].b; });
    mischen(neu);
    spaeter.sort(function (a, b) { return D.sr[a.key].due - D.sr[b.key].due; });
    var anteil = Math.ceil(n * 0.6), aus = faellig.slice(0, anteil);
    aus = aus.concat(neu.slice(0, n - aus.length), faellig.slice(anteil), spaeter).slice(0, n);
    return mischen(aus);
  }

  // ---------- Aufgaben ----------
  var luecke = function (t, m, zeichen) { return esc(t).replace(m, '<span class="luecke">' + (zeichen || (m === '_' ? '?' : '…')) + '</span>'); };

  /** Rechenbereiche, die das Kind schon hat (Erwachsene: alle). */
  function bereiche() { return Object.keys(R.BEREICHE).filter(function (b) { return !KIDS || (R.BEREICHE[b].ab || 1) <= klasse(); }); }
  function maxStufe(b) { var B = R.BEREICHE[b], m = B.stufen.length; return KIDS && B.bis && B.bis[klasse()] ? Math.min(m, B.bis[klasse()]) : m; }

  function rechenAufgabe(b) {
    var a = R.neu(b, D.stufe[b]);
    return { art: 'zahl', bereich: b, kopf: R.BEREICHE[b].name + ' · Stufe ' + a.stufe, frage: sw(a.frage), ant: a.ant, einheit: a.einheit, tipp: sw(a.tipp), regel: a.regel, neg: !!a.neg };
  }

  /** Frage als HTML: „3/4“ als Bruch, „\n“ als neue Zeile, „^?“ als gesuchte Hochzahl, das erste „?“ als Lücke. */
  function frageHtml(t) {
    var f = esc(t), hatLuecke = f.indexOf('?') >= 0;
    f = f.replace(/\^\?/g, '<sup>?</sup>')
      .replace(/(\d+|\?)\/(\d+|\?)/g, function (m, o, u) { return '<span class="bruch"><i>' + o + '</i><i>' + u + '</i></span>'; })
      .replace(/\n/g, '<br>');
    return hatLuecke ? f.replace('?', '<span class="luecke">?</span>') : f + ' =';
  }

  function schreibAufgabe(it) { var a = schreibAufgabe1(it); a.regel = it.regel; return a; }
  function schreibAufgabe1(it) {
    var k = it.kat, s = D.sr[it.key];
    if (k === 'diktat') return { art: 'tippen', it: it, kopf: 'Diktat – hör zu und schreib den Satz', sprich: it.text, ant: it.text };
    if (k === 'woerter' || k === 'eigene') {
      var fv = k === 'eigene' ? EIGENE.falsch(it.richtig, it.falsch) : null;
      if (Sprache.ok() && s && s.b >= 2 && Math.random() < 0.7 || (fv && !fv.length && Sprache.ok()))
        return { art: 'tippen', it: it, wort: true, kopf: 'Hör zu und schreib das Wort', sprich: it.richtig, ant: it.richtig, tipp: it.tipp };
      var a = { art: 'wahl', it: it, kopf: k === 'eigene' ? 'Meine Wörter – welche Schreibweise ist richtig?' : 'Welche Schreibweise ist richtig?', frage: '',
        opts: mischen([it.richtig].concat(fv ? fv.map(function (f) { return f.t; }) : it.falsch)), ant: it.richtig, tipp: it.tipp, ganz: it.richtig };
      if (fv) { a.regelVon = {}; fv.forEach(function (f) { a.regelVon[f.t] = f.r; }); }
      return a;
    }
    if (k === 'sz') return { art: 'wahl', it: it, kopf: 's, ss oder ß?', frage: luecke(it.wort, '_'), opts: ['s', 'ss', 'ß'], ant: it.richtig, tipp: it.tipp, ganz: it.wort.replace('_', it.richtig), wortfrage: true };
    if (k === 'luecke') return { art: 'wahl', it: it, kopf: 'Welcher Buchstabe fehlt?', frage: luecke(it.wort, '_'), opts: it.opts, ant: it.richtig, tipp: it.tipp, ganz: it.wort.replace('_', it.richtig), wortfrage: true };
    if (k === 'komma') return { art: 'wahl', it: it, kopf: 'Beistrich oder nicht?', frage: luecke(it.satz, '___', '?'), opts: ['Beistrich ,', 'kein Beistrich'],
      ant: it.komma ? 'Beistrich ,' : 'kein Beistrich', fuell: it.komma ? ',' : ' ', tipp: it.tipp, ganz: it.satz.replace('___', it.komma ? ',' : '') };
    var opts = k === 'dass' ? (/^___/.test(it.satz) ? ['Das', 'Dass'] : ['das', 'dass']) : mischen([it.richtig, it.falsch]);
    return { art: 'wahl', it: it, kopf: { dass: 'das oder dass?', gross: 'Groß oder klein?', aehnlich: 'Welches Wort passt?' }[k],
      frage: luecke(it.satz, '___'), opts: opts, ant: it.richtig, tipp: it.tipp, ganz: it.satz.replace('___', it.richtig) };
  }

  // ---------- Startseite ----------
  function zeigeSeite(id) {
    $('#start').hidden = id !== 'start'; $('#ueben').hidden = id !== 'ueben';
    window.scrollTo(0, 0);
  }

  function startseite() {
    Sprache.stopp();
    S = null; ansicht = 'start'; zeigeSeite('start');
    var td = D.tage[heute()] || { n: 0 }, ser = serie(), sp = Sprache.ok(), fehler = offeneFehler().length, h;
    if (KIDS) farbeSetzen(D.farbe);
    if (KIDS) h = '<header class="kopf"><button class="ich" data-wer="1"><span class="tier">' + KIND.tier + '</span><span><b>' + esc(KIND.name) + '</b>' +
      '<small>' + KIND.klasse + '. Klasse · wechseln</small></span></button><div class="zahlen"><span class="sterne" title="Sterne zum Ausgeben">⭐ ' + guthaben() + '</span>' +
      '<span class="serie' + (ser ? '' : ' null') + '" title="Tage in Folge geübt">🔥 ' + ser + '</span></div></header>';
    else h = '<header class="kopf"><div><h1>Kopffit</h1><small>Kopfrechnen · Rechtschreibung</small></div>' +
      '<div class="serie' + (ser ? '' : ' null') + '" title="Tage in Folge geübt">🔥 ' + ser + '</div></header>';
    h += '<button class="tages" data-tag="1"><span class="play">' + (td.fertig ? '✓' : '▶') + '</span><span><b>Tägliches Training</b>' +
      '<small>' + (td.fertig ? 'Heute erledigt – gern nochmal!' : '16 gemischte Aufgaben · ca. 5 Minuten') + '</small></span>' +
      '<span class="ring" style="--p:' + Math.min(100, Math.round((td.n || 0) / 16 * 100)) + '"><i>' + (td.n || 0) + '</i></span></button>';
    if (KIDS) h += pokale() + schatzKnopf();

    h += '<h2>Kopfrechnen</h2><div class="kacheln">';
    bereiche().forEach(function (b) {
      var B = R.BEREICHE[b], st = D.stufe[b], mx = maxStufe(b);
      h += '<button class="kachel r" data-r="' + b + '"><b class="sym">' + B.kurz + '</b><span>' + B.name + '</span>' +
        '<i>Stufe ' + st + ' von ' + mx + ' · ' + esc(sw(B.stufen[st - 1])) + '</i><div class="balken"><u style="width:' + (st / mx * 100) + '%"></u></div></button>';
    });
    h += '</div><h2>Rechtschreibung</h2><div class="kacheln">';
    Object.keys(SK).forEach(function (k) {
      var K = SK[k], l = lst(k), si = sicher(l), stumm = k === 'diktat' && !sp, laedt = stumm && Sprache.status() === 'lädt';
      if (k === 'eigene') {
        h += '<button class="kachel s eigen" data-s="eigene"><b class="sym">★</b><span>' + K.name + '</span><i>' +
          (l.length ? l.length + (l.length === 1 ? ' Wort' : ' Wörter') + ' · ' + si + ' sicher' : 'Noch leer – antippen und deine Problemwörter eintragen') + '</i>' +
          '<div class="balken"><u style="width:' + (l.length ? si / l.length * 100 : 0) + '%"></u></div></button>';
        return;
      }
      h += '<button class="kachel s' + (stumm ? ' aus' : '') + '" data-s="' + k + '"><b class="sym">' + K.sym + '</b><span>' + K.name + '</span>' +
        '<i>' + (laedt ? 'Stimme wird geladen …' : stumm ? 'Sprachausgabe fehlt – antippen für Hilfe' : K.info + ' · ' + si + ' von ' + l.length + ' sicher') + '</i>' +
        '<div class="balken"><u style="width:' + (si / l.length * 100) + '%"></u></div></button>';
    });
    h += '</div>';
    if (MEINE) h += '<button class="meineknopf" data-meine="1">＋ Wort dazugeben, das ich oft falsch schreibe</button>';
    h += '<button class="fehlerknopf" data-fehler="1"' + (fehler ? '' : ' disabled') + '>' +
      (fehler ? '↻ Meine Fehler wiederholen <b>' + fehler + '</b>' : 'Keine offenen Fehler 👍') + '</button>';
    h += regelListe();
    h += verlauf();
    if (KIDS) h += '<button class="wechseln" data-wer="1">👥 Kind wechseln oder dazugeben</button>';
    $('#start').innerHTML = h;
  }

  function pokale() {
    var naechster = null, h = '<div class="pokale">';
    POKALE.forEach(function (p) {
      var hat = D.sterne >= p[0];
      if (!hat && !naechster) naechster = p;
      if (hat || p === naechster) h += '<span class="pokal' + (hat ? '' : ' offen') + '" title="ab ' + p[0] + ' Sternen">' + p[1] + '</span>';
    });
    return h + '<small>' + (naechster ? 'Noch ' + (naechster[0] - D.sterne) + ' ⭐ bis zum ' + (D.sterne < POKALE[0][0] ? 'ersten' : 'nächsten') + ' Pokal' : 'Alle Pokale gesammelt!') + '</small></div>';
  }

  function verlauf() {
    var tage = [], d = new Date(); d.setDate(d.getDate() - 13);
    for (var i = 0; i < 14; i++) { var s = datum(d); tage.push({ s: s, w: 'SMDMDFS'[d.getDay()], t: D.tage[s] || { n: 0, r: 0, rn: 0, sn: 0 } }); d.setDate(d.getDate() + 1); }
    var woche = tage.slice(7), wn = 0, wr = 0, max = 16;
    woche.forEach(function (x) { wn += x.t.n; wr += x.t.r; });
    tage.forEach(function (x) { max = Math.max(max, x.t.n); });
    var kurz = wn ? 'Diese Woche ' + wn + ' Aufgaben · ' + Math.round(wr / wn * 100) + ' % richtig' : 'Diese Woche noch nichts geübt';
    var h = '<details class="verlauf" data-merke="verlauf"' + (D.offen.verlauf ? ' open' : '') + '><summary><b>Fortschritt</b><span>' + kurz + '</span></summary><div class="saeulen">';
    tage.forEach(function (x, i) {
      var t = x.t, pr = t.n ? Math.round(t.r / t.n * 100) : 0;
      h += '<div class="tagsp' + (i === 13 ? ' heute' : '') + '" title="' + x.s + ': ' + t.n + ' Aufgaben, ' + pr + ' % richtig">' +
        '<div class="saeule"><u class="s" style="height:' + ((t.sn || 0) / max * 100) + '%"></u><u class="r" style="height:' + ((t.rn || 0) / max * 100) + '%"></u></div>' +
        '<small>' + (t.n ? pr + '%' : '') + '</small><i>' + x.w + '</i></div>';
    });
    h += '</div><p class="legende"><span class="r"></span> Rechnen <span class="s"></span> Rechtschreibung · Zahl = % richtig</p></details>';
    return h;
  }

  // ---------- Schatzkiste (nur Kids) ----------
  var guthaben = function () { return D.sterne - D.ausgegeben; };
  var kaufWahl = null;                         // erst antippen = „Kaufen?“, nochmal antippen = kaufen
  var farbeVon = function (id) { return FARBEN.filter(function (f) { return f[0] === id; })[0] || FARBEN[0]; };
  function farbeSetzen(id) {
    var f = farbeVon(id), st = document.body.style;
    st.setProperty('--k-bg', f[3]); st.setProperty('--akzent', f[4]); st.setProperty('--grund', f[5]);
  }
  /** Was kann sich das Kind leisten, das es noch nicht hat? */
  function leistbar() {
    var g = guthaben(), n = 0;
    SCHATZ_TIERE.forEach(function (t) { if (t[2] <= g && D.besitz.t.indexOf(t[0]) < 0) n++; });
    FARBEN.forEach(function (f) { if (f[2] && f[2] <= g && D.besitz.f.indexOf(f[0]) < 0) n++; });
    return n;
  }
  function schatzKnopf() {
    var n = leistbar();
    return '<button class="schatzknopf" data-schatz="1"><span class="kiste">🎁</span><span><b>Schatzkiste</b><small>Neue Tiere und Farben · ' + guthaben() + ' ⭐ zum Ausgeben</small></span>' +
      (n ? '<i class="neu">' + n + ' leistbar!</i>' : '<i>›</i>') + '</button>';
  }

  function schatzkiste() {
    ansicht = 'schatz'; zeigeSeite('start'); farbeSetzen(D.farbe);
    var g = guthaben();
    var h = '<header class="kopf"><button class="ich" data-heimstart="1"><span class="tier">' + KIND.tier + '</span><span><b>Schatzkiste</b><small>‹ zurück</small></span></button>' +
      '<div class="zahlen"><span class="sterne" title="Sterne zum Ausgeben">⭐ ' + g + '</span></div></header>' +
      '<p class="schatzinfo">Tausch deine Sterne gegen neue Tiere und Farben. Pokale behältst du – sie zählen alle Sterne, die du je gesammelt hast (' + D.sterne + ' ⭐).</p>';
    h += '<h2>Tiere</h2><div class="schatz">';
    SCHATZ_TIERE.map(function (t) { return t[0]; }).concat(TIERE).forEach(function (t) {   // neue zuerst, die gratis Tiere hinten
      var x = SCHATZ_TIERE.filter(function (s) { return s[0] === t; })[0], preis = x ? x[2] : 0, hat = !x || D.besitz.t.indexOf(t) >= 0;
      h += ding('t:' + t, '<span class="bild">' + t + '</span>', x ? x[1] : '', preis, hat, KIND.tier === t, g);
    });
    h += '</div><h2>Farben</h2><div class="schatz farben">';
    FARBEN.forEach(function (f) {
      var hat = !f[2] || D.besitz.f.indexOf(f[0]) >= 0;
      h += ding('f:' + f[0], '<span class="bild farbe" style="background:' + f[3] + '"></span>', f[1], f[2], hat, (D.farbe || 'standard') === f[0], g);
    });
    h += '</div><button class="wechseln" data-heimstart="1">‹ Zurück zum Üben</button>';
    $('#start').innerHTML = h;
  }
  /** Ein Feld der Schatzkiste: aktiv, schon da (antippen = nehmen), leistbar (antippen = kaufen) oder noch zu teuer. */
  function ding(key, bild, name, preis, hat, aktiv, g) {
    var zustand, unten;
    if (aktiv) { zustand = 'aktiv'; unten = '✓ aktiv'; }
    else if (hat) { zustand = 'hat'; unten = preis ? 'nehmen' : 'gratis'; }
    else if (preis <= g) { zustand = kaufWahl === key ? 'frage' : 'kann'; unten = kaufWahl === key ? 'Ja, kaufen!' : preis + ' ⭐'; }
    else { zustand = 'zu'; unten = 'noch ' + (preis - g) + ' ⭐'; }
    return '<button class="ding ' + zustand + '" data-kauf="' + key + '"' + (name ? ' title="' + esc(name) + '"' : '') + '>' + bild +
      (name ? '<span class="name">' + esc(name) + '</span>' : '') + '<small>' + unten + '</small></button>';
  }
  function kaufen(key) {
    var art = key.slice(0, 1), wert = key.slice(2), x, preis, hat, g = guthaben();
    if (art === 't') { x = SCHATZ_TIERE.filter(function (s) { return s[0] === wert; })[0]; preis = x ? x[2] : 0; hat = !x || D.besitz.t.indexOf(wert) >= 0; }
    else { x = farbeVon(wert); preis = x[2]; hat = !preis || D.besitz.f.indexOf(wert) >= 0; }
    if (!hat) {
      if (preis > g) { kaufWahl = null; toast('Noch ' + (preis - g) + ' ⭐ sammeln – dann gehört es dir!'); return schatzkiste(); }
      if (kaufWahl !== key) { kaufWahl = key; return schatzkiste(); }
      D.ausgegeben += preis; D.besitz[art].push(wert); hat = true;
      toast('🎉 Neu freigeschaltet: ' + (art === 't' ? wert + ' ' + x[1] : 'Farbe ' + x[1]) + '!'); konfetti();
    }
    kaufWahl = null;
    if (art === 't') { KIND.tier = wert; profileSichern(); } else D.farbe = wert;
    sichern();
    schatzkiste();
  }

  // ---------- Wer übt? (nur Kids) ----------
  function wer() {
    Sprache.stopp(); S = null; zeigeSeite('start');
    if (!P.liste.length) return kindForm(null);
    ansicht = 'wer'; farbeSetzen(null);
    var h = '<header class="kopf"><div><h1>Kopffit Kids</h1><small>Rechnen und Rechtschreibung · Wer übt heute?</small></div></header><div class="kinder">';
    P.liste.forEach(function (k) {
      var d = laden(PROFILE + '-' + k.id), n = (d.tage[heute()] || {}).n || 0;
      h += '<div class="kind"><button class="waehlen" data-kind="' + k.id + '"><span class="tier">' + k.tier + '</span><span><b>' + esc(k.name) + '</b>' +
        '<small>' + k.klasse + '. Klasse · ⭐ ' + (d.sterne - d.ausgegeben) + ' · 🔥 ' + serie(d) + (n ? ' · heute ' + n + ' Aufgaben' : '') + '</small></span></button>' +
        '<button class="bearb" data-bearb="' + k.id + '" title="Name, Klasse oder Tier ändern">✎</button></div>';
    });
    h += '<button class="kind neu" data-neu="1">＋ Kind dazugeben</button></div>';
    $('#start').innerHTML = h;
  }

  function kindForm(id) {
    ansicht = 'form';
    var k = id ? P.liste.filter(function (x) { return x.id === id; })[0] : { name: '', klasse: 1, tier: TIERE[P.liste.length % TIERE.length] };
    F = { id: id, klasse: k.klasse, tier: k.tier };
    var eigeneTiere = id ? (KIND && KIND.id === id && D ? D : laden(PROFILE + '-' + id)).besitz.t : [];
    var h = '<header class="kopf"><div><h1>' + (id ? 'Ändern' : P.liste.length ? 'Neues Kind' : 'Willkommen!') + '</h1><small>' +
      (id ? esc(k.name) : 'Wer übt mit Kopffit Kids?') + '</small></div></header><div class="formular">' +
      '<label class="feldname" for="kname">Name</label><input id="kname" maxlength="20" autocomplete="off" value="' + esc(k.name) + '" placeholder="Vorname">' +
      '<p class="feldname">Klasse (AHS oder Mittelschule)</p><div class="klassen">' + [1, 2, 3, 4].map(function (n) {
        return '<button data-klasse="' + n + '"' + (n === k.klasse ? ' class="an"' : '') + '>' + n + '.</button>'; }).join('') + '</div>' +
      '<p class="feldname">Dein Tier</p><div class="tiere">' + TIERE.concat(eigeneTiere).map(function (t) {
        return '<button data-tier="' + t + '"' + (t === k.tier ? ' class="an"' : '') + '>' + t + '</button>'; }).join('') + '</div>' +
      '<div class="endknoepfe">' + (P.liste.length ? '<button data-zurueck="1">Abbrechen</button>' : '') + '<button class="haupt" data-speichern="1">Fertig</button></div>' +
      (id ? '<button class="loeschen" data-loeschen="' + id + '">Kind und Lernstand löschen</button>' : '') + '</div>';
    $('#start').innerHTML = h;
    $('#kname').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); formSpeichern(); } });
  }

  function formSpeichern() {
    var name = $('#kname').value.trim();
    if (!name) return hinweis('Bitte einen Namen eingeben.');
    var k = F.id ? P.liste.filter(function (x) { return x.id === F.id; })[0] : null;
    if (!k) { k = { id: Date.now().toString(36) }; P.liste.push(k); }
    k.name = name; k.klasse = F.klasse; k.tier = F.tier;
    profileSichern();
    kindWaehlen(k.id);
  }

  function kindWaehlen(id) {
    KIND = P.liste.filter(function (x) { return x.id === id; })[0];
    if (!KIND) return wer();
    P.aktiv = id; profileSichern();
    D = laden(speicherName()); stufenAuffuellen(); sichern();
    startseite();
  }

  $('#start').addEventListener('click', function (e) {
    var k = e.target.closest('button');
    if (!k || k.disabled) return;
    var d = k.dataset;
    if (d.wer) return wer();
    if (d.schatz) { kaufWahl = null; return schatzkiste(); }
    if (d.kauf) return kaufen(d.kauf);
    if (d.heimstart) return startseite();
    if (d.kind) return kindWaehlen(d.kind);
    if (d.bearb) return kindForm(d.bearb);
    if (d.neu) return kindForm(null);
    if (d.zurueck) return wer();
    if (d.speichern) return formSpeichern();
    if (d.klasse || d.tier) {
      if (d.klasse) F.klasse = +d.klasse; else F.tier = d.tier;
      Array.prototype.forEach.call(k.parentNode.children, function (b) { b.classList.toggle('an', b === k); });
      return;
    }
    if (d.loeschen) {
      if (!d.sicher) { d.sicher = '1'; k.textContent = 'Wirklich löschen? Nochmal tippen'; return; }
      P.liste = P.liste.filter(function (x) { return x.id !== d.loeschen; });
      try { localStorage.removeItem(PROFILE + '-' + d.loeschen); } catch (x) { /* egal */ }
      if (P.aktiv === d.loeschen) P.aktiv = null;
      profileSichern(); KIND = null; D = null;
      return wer();
    }
    if (d.regel) return regelZeigen(d.regel, true);
    if (d.meine || (d.s === 'eigene' && !lst('eigene').length)) return meineWoerter();
    if (d.tag) starten('tag');
    else if (d.r) starten('r', d.r);
    else if (d.s) {
      if (d.s === 'diktat' && Sprache.status() === 'lädt') return hinweis('Die Stimme wird noch geladen – bitte gleich nochmal tippen.');
      if (d.s === 'diktat' && !Sprache.ok()) return hinweis(window.KopfApp ? 'Für das Diktat braucht das Handy eine deutsche Stimme: Einstellungen → Allgemeine Verwaltung → Sprache → Text-zu-Sprache → Deutsch herunterladen. Danach die App neu öffnen.' : 'Dieser Browser kann nicht vorlesen. Bitte in Safari oder Chrome öffnen.');
      starten('s', d.s);
    } else if (d.fehler) starten('fehler');
  });
  $('#start').addEventListener('toggle', function (e) {
    var w = e.target.dataset.merke;
    if (w) { D.offen[w] = e.target.open; sichern(); }
  }, true);

  function hinweis(t) {
    var d = document.createElement('div'); d.className = 'hinweis';
    d.innerHTML = '<div><p>' + esc(t) + '</p><button>OK</button></div>';
    d.addEventListener('click', function (e) { if (e.target.tagName === 'BUTTON' || e.target === d) d.remove(); });
    document.body.appendChild(d);
  }

  // ---------- Meine Wörter (nur Kopffit für Erwachsene) ----------
  /** Aus D.eigene ({w, f: [so falsch geschrieben], t: Datum}) die Übungs-Einträge bauen. */
  function eigeneAufbauen() {
    T.eigene = D.eigene.map(function (e) {
      var bekannt = bekanntesWort(e.w), gut = function (r) { return RG[r] ? r : ''; };
      var r = (e.f || []).map(function (f) { return gut(EIGENE.regelZu(e.w, f)); }).filter(Boolean)[0] || (bekannt && bekannt.regel) || gut(EIGENE.regel(e.w));
      return { kat: 'eigene', key: 'e:' + e.w, richtig: e.w, falsch: (e.f || []).concat(bekannt ? bekannt.falsch : []).slice(0, 2),
        tipp: bekannt ? bekannt.tipp : '', regel: r };
    });
  }
  var bekanntesWort = function (w) { return (T.woerter || []).filter(function (x) { return x.richtig === w; })[0]; };
  var saeubern = function (t) { return String(t || '').replace(/\s+/g, ' ').replace(/^[\s"'„“‚‘»«(]+|[\s"'„“‚‘»«).,;:!?]+$/g, '').slice(0, 40); };

  /** Ein Wort dazugeben. Liefert eine kurze Meldung. Steht das „richtige“ Wort als Fehler in der Wörterliste, wird es ausgebessert. */
  function wortDazu(w, f) {
    w = saeubern(w); f = /[,;]/.test(f || '') ? '' : saeubern(f);
    if (!w) return '';
    var korr = (T.woerter || []).filter(function (x) { return x.falsch.indexOf(w) >= 0; })[0], hinweis = '';
    if (korr) { f = f || w; w = korr.richtig; hinweis = 'Richtig heißt es „' + w + '“ – so übernommen. '; }
    if (f === w) f = '';
    var da = D.eigene.filter(function (e) { return e.w.toLowerCase() === w.toLowerCase(); })[0];
    if (da) {
      if (f && (da.f || []).indexOf(f) < 0) { da.f = (da.f || []).concat(f).slice(-2); sichern(); eigeneAufbauen(); return hinweis + '„' + da.w + '“: Falsch-Schreibweise dazu gemerkt.'; }
      return hinweis + '„' + da.w + '“ ist schon in deiner Liste.';
    }
    D.eigene.push({ w: w, f: f ? [f] : [], t: heute() });
    sichern(); eigeneAufbauen();
    return hinweis + '„' + w + '“ gemerkt.';
  }

  /** Fenster „Meine Wörter“: Wort eintragen (Falsch-Schreibweise freiwillig), Liste mit Löschen. vorschlag = aus einer anderen App geschickt. */
  function meineWoerter(vorschlag, vonAussen) {
    var alt = $('.regelkarte'); if (alt) alt.remove();
    var d = document.createElement('div'); d.className = 'regelkarte meine';
    var tippOk = 'autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"';
    function liste() {
      if (!D.eigene.length) return '<p class="leer">Noch keine Wörter. Trag oben ein Wort ein, bei dem du oft unsicher bist.</p>';
      return '<ul class="wortliste">' + D.eigene.slice().reverse().map(function (e) {
        var q = D.sr['e:' + e.w], st = !q ? 'neu' : q.b >= 3 ? 'sicher ✓' : 'Fach ' + q.b;
        return '<li><b>' + esc(e.w) + '</b>' + (e.f && e.f.length ? ' <s>' + esc(e.f.join(', ')) + '</s>' : '') + '<small>' + st + '</small>' +
          '<button data-weg="' + esc(e.w) + '" title="Aus der Liste nehmen">✕</button></li>';
      }).join('') + '</ul>';
    }
    d.innerHTML = '<div class="karte s"><button class="x" data-zu="1">✕</button><small>Rechtschreibung</small><h3>Meine Wörter</h3>' +
      '<p class="kurz">Wörter, die du im Alltag oft falsch schreibst. Kopffit übt sie mit dir – auch im täglichen Training.</p>' +
      '<label class="feldname" for="mw-w">Wort richtig geschrieben</label><input id="mw-w" autofocus ' + tippOk + ' maxlength="200" placeholder="z. B. Adresse – mehrere mit Beistrich">' +
      '<label class="feldname" for="mw-f">So schreibe ich es oft falsch <span>(freiwillig)</span></label><input id="mw-f" ' + tippOk + ' maxlength="40" placeholder="z. B. Addresse">' +
      '<div class="endknoepfe"><button class="haupt" data-dazu="1">＋ Dazugeben</button></div><p class="meldung" id="mw-m"></p>' +
      (window.KopfApp ? '<p class="tipp2">💡 Schneller: In jeder App (E-Mail, WhatsApp …) ein Wort lange drücken → im Menü ⋮ <b>„In Kopffit üben“</b>.</p>' : '') +
      '<h4>Deine Liste <span id="mw-n">' + D.eigene.length + '</span></h4><div id="mw-l">' + liste() + '</div>' +
      '<div class="endknoepfe">' + (D.eigene.length ? '<button data-ueben="1">Jetzt üben</button>' : '') + '<button class="haupt" data-zu="1">Fertig</button></div></div>';
    function dazu() {
      var w = $('#mw-w').value, f = $('#mw-f').value, teile = w.split(/[,;\n]+/).map(saeubern).filter(Boolean), m = [];
      if (!teile.length) { $('#mw-m').textContent = 'Bitte oben das Wort richtig geschrieben eintragen.'; $('#mw-w').focus(); return; }
      teile.forEach(function (t) { m.push(wortDazu(t, teile.length === 1 ? f : '')); });
      $('#mw-m').textContent = m.length > 1 ? teile.length + ' Wörter dazugegeben.' : m[0];
      $('#mw-w').value = ''; $('#mw-f').value = '';
      $('#mw-l').innerHTML = liste(); $('#mw-n').textContent = D.eigene.length;
      if (!S) startseite();
      if (vonAussen && window.KopfApp && KopfApp.fertig) { vonAussen = false; setTimeout(function () { d.remove(); KopfApp.fertig(); }, 1100); }
      else $('#mw-w').focus();
    }
    d.addEventListener('click', function (e) {
      var k = e.target.closest('button');
      if (e.target === d || (k && k.dataset.zu)) return d.remove();
      if (!k) return;
      if (k.dataset.dazu) return dazu();
      if (k.dataset.ueben) { d.remove(); return starten('s', 'eigene'); }
      if (k.dataset.weg) {
        D.eigene = D.eigene.filter(function (x) { return x.w !== k.dataset.weg; });
        delete D.sr['e:' + k.dataset.weg];
        sichern(); eigeneAufbauen();
        $('#mw-l').innerHTML = liste(); $('#mw-n').textContent = D.eigene.length;
        if (!S) startseite();
      }
    });
    d.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      dazu();
    });
    document.body.appendChild(d);
    if (vorschlag) $('#mw-w').value = saeubern(vorschlag);
    setTimeout(function () { var i = $('#mw-w'); if (i) { i.focus(); if (vorschlag) i.select(); } }, 60);
  }
  /** Die Android-App reicht ein Wort weiter, das in einer anderen App markiert und „In Kopffit üben“ gewählt wurde. */
  window.KopfWort = function (t) { if (MEINE && D) meineWoerter(t, true); };

  // ---------- Regeln & Eselsbrücken ----------
  var EINFUEHRUNG = CFG.einfuehrung || ['dass', 'sz', 'gross', 'aehnlich'];     // beim ersten Üben zuerst die Regeln zeigen
  var regelnVon = function (uebe) { return window.REGELN.filter(function (r) { return r.uebe === uebe && (!KIDS || (r.ab || 1) <= klasse()); }); };

  function regelText(r) {
    var h = '', liste = false;
    r.text.forEach(function (z) {
      z = sw(z);
      if (/^• /.test(z)) { if (!liste) { h += '<ul>'; liste = true; } h += '<li>' + esc(z.slice(2)) + '</li>'; }
      else { if (liste) { h += '</ul>'; liste = false; } h += '<p>' + esc(z) + '</p>'; }
    });
    return h + (liste ? '</ul>' : '');
  }

  /** Regelkarte als Fenster über allem: Erklärung, Eselsbrücke, Beispiele; von der Startseite aus mit „Jetzt üben“. */
  function regelZeigen(id, mitUeben) {
    var r = RG[id]; if (!r) return;
    var alt = $('.regelkarte'); if (alt) alt.remove();
    var d = document.createElement('div'); d.className = 'regelkarte';
    var rk = r.gruppe === 'Kopfrechnen', wo = rk ? R.BEREICHE[r.uebe].name : SK[r.uebe].name;
    d.innerHTML = '<div class="karte ' + (rk ? 'r' : 's') + '"><button class="x" data-zu="1">✕</button>' +
      '<small>' + esc(r.gruppe) + ' · ' + esc(wo) + '</small><h3>' + esc(sw(r.titel)) + '</h3><p class="kurz">' + esc(sw(r.kurz)) + '</p>' + regelText(r) +
      '<div class="esel">🧠 <b>Eselsbrücke</b><p>' + esc(sw(r.merk)) + '</p></div>' +
      '<h4>Beispiele</h4><ul class="bsp">' + r.bsp.map(function (b) { return '<li>' + esc(sw(b)) + '</li>'; }).join('') + '</ul>' +
      '<div class="endknoepfe">' + (mitUeben ? '<button data-ueben="1">Jetzt üben</button>' : '') + '<button class="haupt" data-zu="1">' + (mitUeben ? 'Schließen' : 'Verstanden') + '</button></div></div>';
    d.addEventListener('click', function (e) {
      var k = e.target.closest('button');
      if (e.target === d || (k && k.dataset.zu)) return d.remove();
      if (k && k.dataset.ueben) { d.remove(); starten(rk ? 'r' : 's', r.uebe); }
    });
    document.body.appendChild(d);
  }

  function regelListe() {
    var gruppen = [['Rechtschreibung', Object.keys(SK), function (k) { return SK[k].name; }],
      ['Kopfrechnen', bereiche(), function (k) { return R.BEREICHE[k].name; }]], anzahl = 0;
    var h = '';
    gruppen.forEach(function (g) {
      h += '<h4>' + g[0] + '</h4>';
      g[1].forEach(function (k) {
        var rl = regelnVon(k); if (!rl.length) return;
        anzahl += rl.length;
        h += '<div class="rgruppe"><small>' + esc(g[2](k)) + '</small>' + rl.map(function (r) {
          return '<button class="rzeile ' + (g[0] === 'Kopfrechnen' ? 'r' : 's') + '" data-regel="' + r.id + '"><b>' + esc(sw(r.titel)) + '</b><span>' + esc(sw(r.kurz)) + '</span></button>';
        }).join('') + '</div>';
      });
    });
    return '<details class="verlauf regeln" data-merke="regeln"' + (D.offen.regeln ? ' open' : '') + '><summary><b>Regeln & Eselsbrücken</b><span>' +
      anzahl + ' Regeln zum Nachlesen</span></summary>' + h + '</details>';
  }

  /** Vor dem ersten Üben eines Bereichs: die Regeln kurz mit Eselsbrücke, antippen für die ganze Erklärung. */
  function einfuehrung(typ, kat) {
    S.intro = true;
    var rk = typ === 'r';
    var h = '<div class="leiste"><button class="zu" data-zu="1" title="Beenden">✕</button><div class="fort"><u style="width:0"></u></div><span class="zaehler"></span></div>' +
      '<div class="ende intro"><h2>' + esc(rk ? R.BEREICHE[kat].name : SK[kat].name) + '</h2><p class="unter">' +
      (rk ? 'Bevor du loslegst – so geht’s.' : 'Bevor du loslegst – das sind die Regeln.') + ' Antippen für die ganze Erklärung.</p>';
    regelnVon(kat).forEach(function (r) {
      h += '<button class="introkarte' + (rk ? ' r' : '') + '" data-regel="' + r.id + '"><b>' + esc(sw(r.titel)) + '</b><span>' + esc(sw(r.kurz)) + '</span><i>🧠 ' + esc(sw(r.merk)) + '</i></button>';
    });
    h += '<div class="endknoepfe"><button class="haupt" data-los="1">Los geht’s ›</button></div></div>';
    $('#ueben').innerHTML = h;
  }

  // ---------- Üben ----------
  var S = null;

  function starten(typ, wert) {
    Sprache.freischalten();
    var liste = [], i;
    if (typ === 'r') for (i = 0; i < 15; i++) liste.push({ r: wert });
    else if (typ === 's') liste = waehle(lst(wert), 12).map(function (it) { return { s: it }; });
    else if (typ === 'fehler') liste = mischen(offeneFehler().filter(function (x) { return x.kat !== 'diktat' || Sprache.ok(); })).slice(0, 15).map(function (it) { return { s: it }; });
    else {
      var rb = mischen(bereiche().concat(bereiche())).slice(0, 8);
      var dk = lst('diktat'), diktat = Sprache.ok() && dk.length ? 2 : 0;   // höchstens 2 Diktatsätze
      var tg = tagNr(heute()), eig = MEINE ? waehle(lst('eigene').filter(function (x) { var q = D.sr[x.key]; return !q || q.due <= tg; }), 3) : [];
      var sp = mischen(eig.concat(waehle(alleSchreib(true).filter(function (x) { return eig.indexOf(x) < 0; }), 8 - diktat - eig.length), diktat ? waehle(dk, diktat) : []));
      for (i = 0; i < 16; i++) liste.push(Math.floor(i / 4) % 2 === 0 ? { r: rb.pop() } : { s: sp.pop() });
      liste = liste.filter(function (x) { return x.r || x.s; });
    }
    if (!liste.length) return;
    S = { typ: typ, wert: wert, liste: liste, i: 0, ok: 0, falsch: 0, fehler: [], start: Date.now(), serie: {}, sterne: 0, stufeAlt: JSON.parse(JSON.stringify(D.stufe)) };
    zeigeSeite('ueben');
    if ((typ === 's' || typ === 'r') && EINFUEHRUNG.indexOf(wert) >= 0 && !D.gesehen[wert] && regelnVon(wert).length) {
      D.gesehen[wert] = true; sichern(); return einfuehrung(typ, wert);
    }
    naechste();
  }

  function naechste() {
    if (S.i >= S.liste.length) return ende(true);
    var e = S.liste[S.i];
    if (!e.a) e.a = e.r ? rechenAufgabe(e.r) : schreibAufgabe(e.s);
    S.a = e.a; S.eing = ''; S.t0 = Date.now(); S.fertig = false; S.shift = 0;
    zeichne();
    if (S.a.art === 'tippen') setTimeout(function () { if (S && S.a && S.a.art === 'tippen' && !S.fertig) Sprache.sag(S.a.sprich); }, 350);
  }

  function zeichne() {
    var a = S.a, gesamt = S.liste.length;
    var h = '<div class="leiste"><button class="zu" data-zu="1" title="Beenden">✕</button><div class="fort"><u style="width:' + (S.i / gesamt * 100) + '%"></u></div>' +
      '<span class="zaehler">' + (S.i + 1) + '/' + gesamt + '</span></div>';
    h += '<div class="feld ' + (a.art === 'zahl' ? 'rf' : 'sf') + '"><div class="kopfz">' + esc(a.kopf) + (S.liste[S.i].wdh ? ' · <b>Wiederholung</b>' : '') +
      (a.regel && RG[a.regel] ? ' <button class="regelknopf" data-regel="' + a.regel + '">📖 Regel</button>' : '') + '</div>';
    if (a.art === 'zahl') {
      h += '<div class="frage' + (a.frage.length > 22 ? ' lang' : '') + '">' + frageHtml(a.frage) + '</div>' +
        '<div class="eingabe" id="eing"><span id="ew">' + (S.eing || '&nbsp;') + '</span>' + (a.einheit ? '<small>' + esc(a.einheit) + '</small>' : '') + '</div>';
    } else if (a.art === 'wahl') {
      if (a.frage) h += '<div class="frage ' + (a.wortfrage ? 'wort' : 'satz') + '" id="fr">' + a.frage + '</div>';
    } else {
      h += '<div class="hoeren"><button data-sag="1">🔊 Nochmal</button><button data-sag="2">🐢 Langsam</button></div>' +
        '<div class="eingabe text" id="eing"><span id="ew"></span><span class="cursor"></span></div>';
    }
    h += '</div><div class="unten" id="unten"></div>';
    $('#ueben').innerHTML = h;
    unten();
    if (a.art === 'tippen') textZeigen();
  }

  function unten() {
    var a = S.a, h = '';
    if (a.art === 'zahl') {
      h = '<div class="pad">';
      ['1', '2', '3', '⌫', '4', '5', '6', 'OK', '7', '8', '9', a.neg ? '−' : ',', '0', 'Lösung'].forEach(function (z) {
        var c = z === 'OK' ? 'ok' : z === 'Lösung' ? 'los' : z === '⌫' ? 'weg' : z === '−' ? 'minus' : '';
        h += '<button data-z="' + z + '" class="' + c + '">' + z + '</button>';
      });
      h += '</div>';
    } else if (a.art === 'wahl') {
      var kurz = a.opts.every(function (o) { return o.length <= 9; });
      h = '<div class="wahl' + (kurz ? ' reihe' : '') + '">' + a.opts.map(function (o, i) { return '<button data-w="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div>';
    } else h = tastatur();
    $('#unten').innerHTML = h;
  }

  // eigene Tastatur fürs Diktat (keine Autokorrektur, keine Vorschläge)
  var REIHEN = ['qwertzuiopü', 'asdfghjklöä', '⇧yxcvbnmß⌫', ',-␣.↵'];
  function tastatur() {
    return '<div class="tast">' + REIHEN.map(function (r) {
      return '<div class="zeile">' + Array.from(r).map(function (z) {
        if (z === '⇧') return '<button data-t="⇧" class="breit' + (S.shift ? ' an' : '') + (S.shift === 2 ? ' fest' : '') + '">⇧</button>';
        if (z === '⌫') return '<button data-t="⌫" class="breit">⌫</button>';
        if (z === '␣') return '<button data-t=" " class="leer">Leertaste</button>';
        if (z === '↵') return '<button data-t="↵" class="ok">OK</button>';
        var g = S.shift && z !== 'ß' ? z.toUpperCase() : z;
        return '<button data-t="' + g + '">' + g + '</button>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  }
  function textZeigen() { var e = $('#ew'); if (e) e.textContent = S.eing; }

  function taste(z) {
    if (S.fertig) return;
    var a = S.a;
    if (a.art === 'zahl') {
      if (z === 'OK') return zahlPruefen(true);
      if (z === 'Lösung') return antworten(false, '');
      if (z === '⌫') S.eing = S.eing.slice(0, -1);
      else if (z === '−') S.eing = S.eing.charAt(0) === '−' ? S.eing.slice(1) : '−' + S.eing;
      else if (z === ',') { if (S.eing.indexOf(',') < 0) S.eing = (S.eing.replace('−', '') ? S.eing : S.eing + '0') + ','; }
      else if (S.eing.length < 9) S.eing = (S.eing === '0' ? '' : S.eing === '−0' ? '−' : S.eing) + z;
      $('#ew').innerHTML = S.eing || '&nbsp;';
      return zahlPruefen(false);
    }
    if (a.art === 'tippen') {
      if (z === '↵') return tippPruefen();
      if (z === '⌫') S.eing = S.eing.slice(0, -1);
      else if (z === '⇧') { var jetzt = Date.now(); S.shift = S.shift === 2 ? 0 : (S.shift === 1 && jetzt - (S.tShift || 0) < 450) ? 2 : S.shift ? 0 : 1; S.tShift = jetzt; unten(); return; }
      else if (S.eing.length < 160) {
        S.eing += z;
        if (S.shift === 1) { S.shift = 0; unten(); }
      }
      textZeigen();
    }
  }

  var zahlWert = function (t) { t = t.replace('−', '-'); return t === '' || t === ',' || t === '-' || t === '-,' ? NaN : parseFloat(t.replace(',', '.')); };
  function zahlPruefen(endgueltig) {
    var w = zahlWert(S.eing);
    if (!isNaN(w) && Math.abs(w - S.a.ant) < 1e-6) return antworten(true, S.eing);
    if (endgueltig && S.eing !== '') antworten(false, S.eing);
  }

  var norm = function (t) { return t.replace(/\s+/g, ' ').trim().replace(/[\s.!?,:;]+$/, ''); };
  function tippPruefen() {
    var e = norm(S.eing), r = norm(S.a.ant);
    if (!e) return;
    if (S.a.wort && r.charAt(0) === r.charAt(0).toLowerCase()) e = e.charAt(0).toLowerCase() + e.slice(1);   // Kleinwort allein: Anfangsbuchstabe egal
    antworten(e === r, S.eing);
  }

  function waehlen(i) {
    if (S.fertig) return;
    var o = S.a.opts[i];
    S.gewaehlt = i;
    if (S.a.regelVon && S.a.regelVon[o] && RG[S.a.regelVon[o]]) S.a.regel = S.a.regelVon[o];
    antworten(o === S.a.ant, o);
  }

  function antworten(ok, gegeben) {
    if (S.fertig) return;
    S.fertig = true;
    var a = S.a, td = tag(), e = S.liste[S.i];
    td.n++; if (ok) td.r++;
    S.hoch = null;
    if (a.art === 'zahl') { td.rn++; if (ok) td.rr++; stufeBuchen(a.bereich, ok); }
    else { td.sn++; if (ok) td.sr++; srBuchen(a.it.key, ok); }
    if (ok) { S.ok++; if (KIDS) sterneDazu(1); }
    else {
      S.falsch++;
      if (!e.wdh) { S.fehler.push({ a: a, gegeben: gegeben }); S.liste.splice(Math.min(S.i + 4, S.liste.length), 0, { a: a, wdh: true }); }
    }
    sichern();
    rueckmeldung(ok, gegeben);
  }

  /** Sterne gutschreiben; beim Erreichen eines Pokals kurz feiern. */
  function sterneDazu(n) {
    var vor = D.sterne;
    D.sterne += n; if (S) S.sterne += n;
    var neu = POKALE.filter(function (p) { return vor < p[0] && D.sterne >= p[0]; }).pop();
    if (neu) setTimeout(function () { toast(neu[1] + ' Neuer Pokal – ' + neu[0] + ' Sterne!'); konfetti(); }, 400);
  }

  function stufeBuchen(b, ok) {
    var z = S.serie[b] || (S.serie[b] = { ok: 0, f: 0 });
    if (ok) {
      z.ok++; z.f = 0;
      if (z.ok >= 4 && D.stufe[b] < maxStufe(b)) { D.stufe[b]++; z.ok = 0; S.hoch = b; }
    } else {
      z.f++; z.ok = 0;
      if (z.f >= 2 && D.stufe[b] > 1) { D.stufe[b]--; z.f = 0; }
    }
  }

  function rueckmeldung(ok, gegeben) {
    var a = S.a, feld = $('.feld'), sek = ((Date.now() - S.t0) / 1000).toFixed(1).replace('.', ',');
    if (a.art === 'wahl') {
      var knoepfe = document.querySelectorAll('.wahl button');
      a.opts.forEach(function (o, i) { if (o === a.ant) knoepfe[i].classList.add('gut'); else if (i === S.gewaehlt) knoepfe[i].classList.add('schlecht'); });
      var fr = $('#fr .luecke');
      if (fr) { fr.textContent = a.fuell != null ? a.fuell : a.ant; fr.classList.add('voll'); }
    }
    if (ok) {
      feld.classList.add('gut');
      feld.insertAdjacentHTML('beforeend', '<div class="haken">✓' + (KIDS ? ' <span class="stern">⭐</span>' : '') + ' <small>' + sek + ' s</small></div>');
      if (a.art === 'tippen') $('#eing').classList.add('richtig');
      var warte = a.art === 'zahl' ? 550 : 950;
      if (S.hoch) { toast('⬆ ' + R.BEREICHE[S.hoch].name + ': Stufe ' + D.stufe[S.hoch] + ' – ' + sw(R.BEREICHE[S.hoch].stufen[D.stufe[S.hoch] - 1])); warte = 1500; }
      setTimeout(function () { if (S && S.fertig && S.a === a) { S.i++; naechste(); } }, warte);
      return;
    }
    feld.classList.add('falsch');
    var h = '<div class="loesung">';
    if (a.art === 'zahl') {
      h += (gegeben ? '<div class="nein">✗ Deine Antwort: <s>' + esc(gegeben) + '</s></div>' : '') +
        '<div class="ja">Richtig: <b>' + R.zahl(a.ant) + '</b> ' + esc(a.einheit) + '</div>';
    } else if (a.art === 'tippen') {
      var df = unterschied(norm(gegeben), norm(a.ant));
      h += '<div class="vergleich"><div><small>Du</small><p>' + df.du + '</p></div><div><small>Richtig</small><p>' + df.richtig + '</p></div></div>';
    } else if (a.it && (a.it.kat === 'woerter' || a.it.kat === 'eigene')) h += '<div class="ja">Richtig: <b>' + esc(a.ant) + '</b></div>';
    else if (a.wortfrage) h += '<div class="ja">Richtig: <b>' + esc(a.ganz) + '</b></div>';
    var rg = RG[a.regel], tp = (a.tipp || '').split(/\s*Merk:\s*/), merk = tp[1] || (rg && rg.id !== 'fremd' ? sw(rg.merk) : '');
    if (tp[0] || merk) h += '<div class="tipp">' + (tp[0] ? '💡 ' + esc(tp[0]) : '') + (merk ? '<div class="merk">🧠 <b>Eselsbrücke:</b> ' + esc(merk) + '</div>' : '') + '</div>';
    h += '<div class="knoepfe">' + (a.art === 'tippen' ? '<button data-sag="1" class="neben">🔊</button>' : '') +
      (rg ? '<button data-regel="' + rg.id + '" class="neben regel">📖 Regel</button>' : '') + '<button class="weiter" data-weiter="1">Weiter ›</button></div></div>';
    if (a.art === 'wahl') $('#unten').insertAdjacentHTML('beforeend', h);
    else $('#unten').innerHTML = h;
  }

  /** Längste gemeinsame Folge zweier Listen → Schritte [art, a, b] mit art = (gleich), - (nur a), + (nur b). */
  function lcs(a, b) {
    var n = a.length, m = b.length, L = [], i, j, s = [];
    for (i = 0; i <= n; i++) L.push(new Array(m + 1).fill(0));
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    i = 0; j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && a[i] === b[j]) { s.push(['=', a[i], b[j]]); i++; j++; }
      else if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) { s.push(['-', a[i], null]); i++; }
      else { s.push(['+', null, b[j]]); j++; }
    }
    return s;
  }
  /** Vergleich: erst Wort für Wort, bei vertauschten Wörtern Zeichen für Zeichen – falsche Zeichen rot, fehlende grün. */
  function unterschied(e, r) {
    var schritte = lcs(e.split(' '), r.split(' ')), du = [], ri = [], weg = [], dazu = [];
    function zeichen(a, b) {
      var x = '', y = '';
      lcs(Array.from(a), Array.from(b)).forEach(function (s) {
        if (s[0] === '=') { x += esc(s[1]); y += esc(s[2]); }
        else if (s[0] === '-') x += '<del>' + esc(s[1]) + '</del>';
        else y += '<ins>' + esc(s[2]) + '</ins>';
      });
      du.push(x); ri.push(y);
    }
    function leeren() {
      var k = Math.min(weg.length, dazu.length), i;
      for (i = 0; i < k; i++) zeichen(weg[i], dazu[i]);
      for (i = k; i < weg.length; i++) du.push('<del>' + esc(weg[i]) + '</del>');
      for (i = k; i < dazu.length; i++) ri.push('<ins>' + esc(dazu[i]) + '</ins>');
      weg = []; dazu = [];
    }
    schritte.forEach(function (s) {
      if (s[0] === '=') { leeren(); du.push(esc(s[1])); ri.push(esc(s[2])); }
      else if (s[0] === '-') weg.push(s[1]); else dazu.push(s[2]);
    });
    leeren();
    return { du: du.join(' ') || '–', richtig: ri.join(' ') };
  }

  function toast(t) {
    var d = document.createElement('div'); d.className = 'toast'; d.textContent = t;
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2200);
  }

  function konfetti() {
    var d = document.createElement('div'), z = ['⭐', '🎉', '✨', '🟡', '🔵', '🟢', '🟣'], h = '';
    d.className = 'konfetti';
    for (var i = 0; i < 28; i++) h += '<i style="left:' + Math.round(Math.random() * 100) + '%;animation-delay:' + (Math.random() * 0.6).toFixed(2) + 's;animation-duration:' + (1.6 + Math.random()).toFixed(2) + 's">' + z[i % z.length] + '</i>';
    d.innerHTML = h;
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 3000);
  }

  function ende(komplett) {
    Sprache.stopp();
    if (!S) return startseite();
    var beantwortet = S.ok + S.falsch;
    if (!beantwortet) return startseite();
    var bonus = 0;
    if (komplett && S.typ === 'tag') {
      if (KIDS && !tag().fertig) { bonus = 5; sterneDazu(bonus); }
      tag().fertig = true; sichern();
    }
    var sek = Math.round((Date.now() - S.start) / 1000), quote = Math.round(S.ok / beantwortet * 100);
    var titel = KIDS ? (quote >= 90 ? 'Super gemacht! 🎉' : quote >= 75 ? 'Toll! 👏' : quote >= 50 ? 'Weiter so! 💪' : 'Üben macht stark! 🌱')
      : (quote >= 90 ? 'Ausgezeichnet!' : quote >= 75 ? 'Gut gemacht!' : quote >= 50 ? 'Dranbleiben!' : 'Übung macht den Meister');
    var h = '<div class="ende"><div class="ergebnis"><div class="kreis" style="--p:' + quote + '"><b>' + quote + ' %</b></div>' +
      '<h2>' + titel + '</h2><p>' + S.ok + ' von ' + beantwortet + ' richtig · ' + Math.floor(sek / 60) + ':' + ('0' + sek % 60).slice(-2) + ' min</p>';
    if (KIDS && S.sterne) h += '<p class="sternzahl">+ ' + S.sterne + ' ⭐' + (bonus ? ' <small>(5 Extra-Sterne fürs Training)</small>' : '') + '</p>';
    if (komplett && S.typ === 'tag') h += '<p class="flamme">🔥 ' + serie() + (serie() === 1 ? ' Tag' : ' Tage') + ' in Folge</p>';
    bereiche().forEach(function (b) {
      var v = S.stufeAlt[b], n = D.stufe[b];
      if (v && v !== n) h += '<p class="stufe ' + (n > v ? 'auf' : 'ab') + '">' + R.BEREICHE[b].name + ': Stufe ' + v + ' → ' + n + (n > v ? ' ⬆' : ' (etwas leichter)') + '</p>';
    });
    h += '</div>';
    if (S.fehler.length) {
      h += '<h3>Das übst du nochmal</h3><ul class="fehlerliste">';
      S.fehler.forEach(function (f) {
        var a = f.a, frage, richtig;
        if (a.art === 'zahl') { frage = esc(a.frage.replace(/\n/g, ' ')) + (a.frage.indexOf('?') < 0 ? ' =' : ' →'); richtig = R.zahl(a.ant) + (a.einheit ? ' ' + esc(a.einheit) : ''); }
        else if (a.art === 'tippen') { frage = '🔊'; richtig = esc(a.ant); }
        else { frage = ''; richtig = esc(a.ganz || a.ant); }
        h += '<li>' + (frage ? '<span>' + frage + '</span> ' : '') + '<b>' + richtig + '</b>' + (f.gegeben ? ' <s>' + esc(f.gegeben) + '</s>' : '') + '</li>';
      });
      h += '</ul>';
    }
    h += '<div class="endknoepfe"><button data-nochmal="1">Nochmal</button><button data-heim="1" class="haupt">Fertig</button></div></div>';
    S.ende = true;
    $('#ueben').innerHTML = h;
    if (KIDS && komplett && quote >= 80) konfetti();
  }

  $('#ueben').addEventListener('click', function (e) {
    var k = e.target.closest('button');
    if (!k || !S) return;
    if (k.dataset.regel) return regelZeigen(k.dataset.regel);
    if (k.dataset.los) { S.intro = false; return naechste(); }
    if (k.dataset.zu) return ende(false);
    if (k.dataset.heim) return startseite();
    if (k.dataset.nochmal) return starten(S.typ, S.wert);
    if (k.dataset.weiter) { S.i++; return naechste(); }
    if (k.dataset.sag) return Sprache.sag(S.a.sprich, k.dataset.sag === '2');
    if (k.dataset.z) return taste(k.dataset.z);
    if (k.dataset.t) return taste(k.dataset.t);
    if (k.dataset.w) return waehlen(+k.dataset.w);
  });

  // Tastatur am PC
  document.addEventListener('keydown', function (e) {
    if (!S || S.ende || e.ctrlKey || e.altKey || e.metaKey || $('.regelkarte')) return;
    if (S.intro) { if (e.key === 'Enter') { S.intro = false; naechste(); } return; }
    var a = S.a, k = e.key;
    if (S.fertig) { if ((k === 'Enter' || k === ' ') && $('[data-weiter]')) { e.preventDefault(); S.i++; naechste(); } return; }
    if (k === 'Escape') return ende(false);
    if (a.art === 'zahl') {
      if (/^[0-9]$/.test(k)) taste(k); else if ((k === ',' || k === '.') && !a.neg) taste(','); else if (k === '-' && a.neg) taste('−');
      else if (k === 'Backspace') taste('⌫'); else if (k === 'Enter') taste('OK'); else return;
    } else if (a.art === 'wahl') {
      var n = parseInt(k, 10); if (n >= 1 && n <= a.opts.length) waehlen(n - 1); else return;
    } else {
      if (k === 'Enter') taste('↵'); else if (k === 'Backspace') taste('⌫'); else if (k.length === 1) { S.shift = 0; taste(k); } else return;
    }
    e.preventDefault();
  });

  // Zurück-Taste am Handy: Üben beenden bzw. zur Startseite (Kids: zur Auswahl „Wer übt?“)
  window.KopfZurueck = function () {
    if ($('.hinweis')) { $('.hinweis').remove(); return true; }
    if ($('.regelkarte')) { $('.regelkarte').remove(); return true; }
    if (S && !S.ende) { ende(false); return true; }
    if (S && S.ende) { startseite(); return true; }
    if (KIDS && ansicht === 'form' && P.liste.length) { wer(); return true; }
    if (KIDS && ansicht === 'schatz') { startseite(); return true; }
    if (KIDS && ansicht === 'start' && P.liste.length > 1) { wer(); return true; }
    return false;
  };

  // nur in der Vorschau am PC: aktuellen Stand für automatische Tests lesbar machen
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.KopfTest = function () { return { S: S, D: D, KIND: KIND }; };

  // ---------- Los ----------
  if (KIDS) {
    if (P.liste.length === 1) kindWaehlen(P.liste[0].id); else wer();
  } else {
    D = laden(SPEICHER); stufenAuffuellen(); if (MEINE) eigeneAufbauen(); startseite();
  }
})();
