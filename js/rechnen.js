/* Kopffit – Rechenaufgaben: vier Bereiche mit je 8 Stufen. Jede Aufgabe bringt ihren Rechenweg als Tipp mit.
   R.neu(bereich, stufe) → { frage, ant (Zahl), einheit, tipp }                                            */
(function () {
  'use strict';
  var r = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (l) { return l[Math.floor(Math.random() * l.length)]; };
  var rund = function (x) { return Math.round(x * 100) / 100; };

  /** Zahl deutsch schreiben: Komma, Tausenderpunkt ab 10.000, höchstens 2 Nachkommastellen. */
  function zahl(n) {
    n = rund(n);
    var neg = n < 0; n = Math.abs(n);
    var ganz = Math.floor(n + 1e-9), rest = Math.round((n - ganz) * 100);
    var s = String(ganz);
    if (ganz >= 10000) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    if (rest) s += ',' + (rest < 10 ? '0' + rest : String(rest).replace(/0$/, ''));
    return (neg ? '−' : '') + s;
  }
  function euro(n) { var s = zahl(n); if (/,\d$/.test(s)) s += '0'; return s + ' €'; }

  // ---------- Tipps (Rechenwege) ----------
  function teile(b) {             // 347 → [300, 40, 7]
    var t = [], h = Math.floor(b / 100) * 100, z = Math.floor((b % 100) / 10) * 10, e = b % 10;
    if (b >= 1000) { var tsd = Math.floor(b / 1000) * 1000; t.push(tsd); h = Math.floor((b % 1000) / 100) * 100; }
    if (h) t.push(h); if (z) t.push(z); if (e) t.push(e);
    return t.length ? t : [0];
  }
  function kette(a, b, plus) {   // „347 + 200 = 547, + 80 = 627, + 5 = 632“
    var t = teile(b), x = a, s = [];
    t.forEach(function (p, i) { x = plus ? x + p : x - p; s.push((i ? '' : zahl(a) + ' ') + (plus ? '+ ' : '− ') + zahl(p) + ' = ' + zahl(x)); });
    return s.join(', ');
  }
  function tippPlus(a, b) {
    var e = b % 10;
    if (b > 10 && b < 100 && e >= 7) {
      var auf = b + 10 - e;
      return 'Aufrunden: ' + zahl(a) + ' + ' + auf + ' = ' + zahl(a + auf) + ', dann − ' + (10 - e) + ' = ' + zahl(a + b) + '.';
    }
    if (b < 10) {
      var bis = 10 - a % 10;
      if (a % 10 && b > bis) return 'Erst zum vollen Zehner: ' + zahl(a) + ' + ' + bis + ' = ' + zahl(a + bis) + ', dann + ' + (b - bis) + ' = ' + zahl(a + b) + '.';
      return a >= 10 ? 'Nur die Einer zählen: ' + (a % 10) + ' + ' + b + ' = ' + (a % 10 + b) + ' → ' + zahl(a + b) + '.' : '';
    }
    return 'Stück für Stück: ' + kette(a, b, true) + '.';
  }
  function tippMinus(a, b) {
    var e = b % 10;
    if (b > 10 && b < 100 && e >= 7) {
      var auf = b + 10 - e;
      return 'Aufrunden: ' + zahl(a) + ' − ' + auf + ' = ' + zahl(a - auf) + ', dann + ' + (10 - e) + ' zurück = ' + zahl(a - b) + '.';
    }
    if (b < 10) {
      var bis = a % 10;
      if (b > bis && bis) return 'Erst zum Zehner: ' + zahl(a) + ' − ' + bis + ' = ' + zahl(a - bis) + ', dann − ' + (b - bis) + ' = ' + zahl(a - b) + '.';
      if (!bis) return 'Vom Zehner zurück: 10 − ' + b + ' = ' + (10 - b) + ' → ' + zahl(a - b) + '.';
      return a >= 10 ? 'Nur die Einer: ' + (a % 10) + ' − ' + b + ' = ' + (a % 10 - b) + ' → ' + zahl(a - b) + '.' : '';
    }
    if (a - b < 60 && b > 20) return 'Ergänzen: Von ' + zahl(b) + ' bis ' + zahl(a) + ' fehlen ' + zahl(a - b) + '. (' + kette(a, b, false) + ')';
    return 'Stück für Stück: ' + kette(a, b, false) + '.';
  }
  function tippMal(a, b) {      // a = die größere Zahl
    if (b === 10) return 'Mal 10: einfach eine Null anhängen → ' + zahl(a * 10) + '.';
    if (b === 5) return '× 5 = × 10 und halbieren: ' + zahl(a * 10) + ' ÷ 2 = ' + zahl(a * 5) + '.';
    if (b === 25) return '× 25 = × 100 und durch 4: ' + zahl(a * 100) + ' ÷ 4 = ' + zahl(a * 25) + '.';
    if (b === 50) return '× 50 = × 100 und halbieren: ' + zahl(a * 100) + ' ÷ 2 = ' + zahl(a * 50) + '.';
    if (b === 9) return '× 9 = × 10 minus einmal: ' + zahl(a * 10) + ' − ' + zahl(a) + ' = ' + zahl(a * 9) + '.';
    if (b === 11) return '× 11 = × 10 plus einmal: ' + zahl(a * 10) + ' + ' + zahl(a) + ' = ' + zahl(a * 11) + '.';
    if (b % 10 === 0 && b > 10) return 'Null weglassen, am Ende anhängen: ' + a + ' × ' + (b / 10) + ' = ' + zahl(a * b / 10) + ', mal 10 = ' + zahl(a * b) + '.';
    if (a <= 10 && b <= 10) {
      if (b >= 6) return a + ' × ' + b + ' = ' + a + ' × 5 + ' + a + ' × ' + (b - 5) + ' = ' + (a * 5) + ' + ' + (a * (b - 5)) + ' = ' + (a * b) + '.';
      return a + ' × ' + b + ' = ' + Array(b + 1).join(a + ' + ').replace(/ \+ $/, '') + ' = ' + (a * b) + '.';
    }
    if (a < 10 && b >= 10) { var t = a; a = b; b = t; }
    var z = Math.floor(a / 10) * 10, e = a % 10;
    if (a >= 100) { z = Math.floor(a / 100) * 100; e = a % 100; }
    if (b >= 10 && b < 100) {
      var bz = Math.floor(b / 10) * 10, be = b % 10;
      return zahl(a) + ' × ' + zahl(b) + ' = ' + zahl(a) + ' × ' + bz + (be ? ' + ' + zahl(a) + ' × ' + be : '') + ' = ' + zahl(a * bz) + (be ? ' + ' + zahl(a * be) : '') + ' = ' + zahl(a * b) + '.';
    }
    return 'Zerlegen: ' + zahl(a) + ' × ' + b + ' = ' + z + ' × ' + b + (e ? ' + ' + e + ' × ' + b : '') + ' = ' + zahl(z * b) + (e ? ' + ' + zahl(e * b) : '') + ' = ' + zahl(a * b) + '.';
  }
  function tippDurch(a, b) {
    var q = a / b;
    if (q <= 10) return 'Umkehraufgabe: ? × ' + b + ' = ' + a + ' → ' + q + ' × ' + b + ' = ' + a + '.';
    var qz = Math.floor(q / 10) * 10, t1 = qz * b, t2 = a - t1;
    return 'Zerlegen: ' + zahl(a) + ' = ' + zahl(t1) + ' + ' + zahl(t2) + ' → ' + zahl(t1) + ' ÷ ' + b + ' = ' + qz + ', ' + zahl(t2) + ' ÷ ' + b + ' = ' + zahl(t2 / b) + ' → zusammen ' + zahl(q) + '.';
  }
  /** Kommazahl mal Zahl: 3,5 × 2,5 = 3 × 2,5 + 0,5 × 2,5 */
  function tippKomma(x, n) {
    var g = Math.floor(x), d = rund(x - g), hilf = { 0.5: 'die Hälfte', 0.25: 'ein Viertel', 0.75: 'drei Viertel' };
    if (!d) return zahl(x) + ' × ' + zahl(n) + ' = ' + zahl(x * n) + '.';
    if (!g) return zahl(x) + ' ist ' + (hilf[d] || zahl(d)) + ' → ' + zahl(x) + ' × ' + zahl(n) + ' = ' + zahl(x * n) + '.';
    return zahl(x) + ' × ' + zahl(n) + ' = ' + g + ' × ' + zahl(n) + ' + ' + zahl(d) + ' × ' + zahl(n) + ' = ' + zahl(g * n) + ' + ' + zahl(d * n) + ' = ' + zahl(x * n) + '.';
  }

  function tippProzent(p, g) {
    var z = g / 10, erg = rund(g * p / 100);
    var w = {
      1: '1 % = durch 100: ' + zahl(g) + ' ÷ 100 = ' + zahl(erg) + '.',
      5: '5 % = die Hälfte von 10 %: 10 % sind ' + zahl(z) + ', die Hälfte ' + zahl(erg) + '.',
      10: '10 % = durch 10 (Komma eine Stelle nach links): ' + zahl(erg) + '.',
      15: '15 % = 10 % + 5 %: ' + zahl(z) + ' + ' + zahl(z / 2) + ' = ' + zahl(erg) + '.',
      20: '20 % = 10 % mal 2: ' + zahl(z) + ' × 2 = ' + zahl(erg) + '.',
      25: '25 % = ein Viertel – zweimal halbieren: ' + zahl(g / 2) + ' → ' + zahl(erg) + '.',
      30: '30 % = 10 % mal 3: ' + zahl(z) + ' × 3 = ' + zahl(erg) + '.',
      40: '40 % = 10 % mal 4: ' + zahl(z) + ' × 4 = ' + zahl(erg) + '.',
      50: '50 % = die Hälfte: ' + zahl(erg) + '.',
      60: '60 % = 10 % mal 6: ' + zahl(z) + ' × 6 = ' + zahl(erg) + '.',
      75: '75 % = drei Viertel: ' + zahl(g) + ' ÷ 4 = ' + zahl(g / 4) + ', mal 3 = ' + zahl(erg) + '.',
      80: '80 % = alles minus 20 %: ' + zahl(g) + ' − ' + zahl(z * 2) + ' = ' + zahl(erg) + '.',
      2: '2 % = 1 % mal 2: ' + zahl(g / 100) + ' × 2 = ' + zahl(erg) + '.',
      3: '3 % = 1 % mal 3: ' + zahl(g / 100) + ' × 3 = ' + zahl(erg) + '.'
    };
    return w[p] || (p + ' % von ' + zahl(g) + ' = ' + zahl(g) + ' × ' + p + ' ÷ 100 = ' + zahl(erg) + '.');
  }

  // ---------- Bereiche ----------
  var A = function (frage, ant, tipp, einheit) { return { frage: frage, ant: rund(ant), tipp: tipp || '', einheit: einheit || '' }; };

  function plusMinus(s) {
    var a, b, plus = Math.random() < 0.5;
    switch (s) {
      case 1: if (plus) { a = r(2, 9); b = r(1, 9); } else { a = r(6, 18); b = r(1, Math.min(9, a - 1)); } break;
      case 2: a = r(12, 89); b = r(3, 9); if (!plus && a % 10 >= b) b = r(a % 10 + 1, 9) || 9; break;
      case 3: if (plus) { a = r(11, 79); b = r(11, 98 - a); } else { a = r(40, 99); b = r(11, a - 10); } break;
      case 4: if (plus) { a = r(25, 99); b = r(25, 99); } else { a = r(101, 199); b = r(25, 99); } break;
      case 5: a = r(101, 899); b = r(11, 99); break;
      case 6: if (plus) { a = r(101, 799); b = r(101, 699); } else { a = r(400, 999); b = r(101, a - 50); } break;
      case 7:
        if (Math.random() < 0.35) { a = r(101, 989); return A('Wie viel fehlt von ' + zahl(a) + ' bis 1000?', 1000 - a, 'Ergänzen: erst zum Zehner, dann zum Hunderter, dann bis 1000. ' + zahl(a) + ' + ' + zahl(1000 - a) + ' = 1000.'); }
        a = r(1001, 9999); b = r(101, 999); if (!plus && b > a) b = r(101, a - 1); break;
      default: {
        var c = [0, 0.25, 0.5, 0.75, 0.2, 0.8, 0.9, 0.1];
        a = r(10, 99) + pick(c); b = r(5, 49) + pick(c);
        if (!plus && b > a) { var t = a; a = b; b = t; }
        var e = plus ? a + b : a - b;
        return A(euro(a) + (plus ? ' + ' : ' − ') + euro(b), e,
          'Erst die ganzen Euro: ' + Math.floor(a) + (plus ? ' + ' : ' − ') + Math.floor(b) + ' = ' + (plus ? Math.floor(a) + Math.floor(b) : Math.floor(a) - Math.floor(b)) +
          ', dann die Cent dazu' + (plus ? '' : ' bzw. weg') + ' → ' + euro(e) + '.', '€');
      }
    }
    if (!plus && b >= a) plus = true;
    return plus ? A(zahl(a) + ' + ' + zahl(b), a + b, tippPlus(a, b)) : A(zahl(a) + ' − ' + zahl(b), a - b, tippMinus(a, b));
  }

  function malDurch(s) {
    var a, b, q;
    switch (s) {
      case 1: a = pick([2, 5, 10]); b = r(1, 10); return Math.random() < 0.5 ? A(a + ' × ' + b, a * b, tippMal(b, a)) : A(b + ' × ' + a, a * b, tippMal(b, a));
      case 2: a = r(3, 9); b = r(3, 9); return A(a + ' × ' + b, a * b, tippMal(a, b));
      case 3: b = r(2, 9); q = r(2, 10); if (Math.random() < 0.6) return A(b * q + ' ÷ ' + b, q, tippDurch(b * q, b)); return A(b + ' × ' + q, b * q, tippMal(Math.max(b, q), Math.min(b, q)));
      case 4: a = r(12, 99); b = r(3, 9); return A(a + ' × ' + b, a * b, tippMal(a, b));
      case 5: {
        var k = pick(['5', '9', '11', '25', '50', 'zehner']);
        if (k === 'zehner') { a = r(12, 49); b = pick([20, 30, 40]); }
        else if (k === '25') { a = r(2, 24) * 4; b = 25; }
        else { a = r(12, 99); b = +k; }
        return A(a + ' × ' + b, a * b, tippMal(a, b));
      }
      case 6: a = r(11, 25); b = r(11, 19); return A(a + ' × ' + b, a * b, tippMal(a, b));
      case 7:
        if (Math.random() < 0.5) { b = r(3, 9); q = r(12, 99); return A(zahl(b * q) + ' ÷ ' + b, q, tippDurch(b * q, b)); }
        a = r(101, 499); b = r(3, 9); return A(zahl(a) + ' × ' + b, a * b, tippMal(a, b));
      default: {
        var f = pick([1.5, 2.5, 1.25, 0.75, 0.5, 1.2, 0.25, 2.4]), n = r(2, 24);
        if (f === 1.25 || f === 0.75 || f === 0.25) n = r(1, 12) * 4;
        return A(zahl(f) + ' × ' + n, f * n, tippKomma(f, n));
      }
    }
  }

  function prozent(s) {
    var p, g;
    switch (s) {
      case 1: p = pick([10, 50]); g = r(2, 99) * 10; break;
      case 2: p = pick([25, 20, 5]); g = p === 25 ? r(2, 60) * 4 : p === 20 ? r(2, 99) * 5 : r(1, 40) * 20; if (p === 20) g = r(2, 60) * 10; break;
      case 3: p = pick([15, 30, 75, 40, 1, 60]); g = p === 75 ? r(2, 50) * 4 : p === 1 ? r(2, 99) * 100 : r(1, 40) * 20; break;
      case 4: {
        var n = r(1, 99) * 10;
        return A(euro(n) + ' netto + 20 % MwSt. = ? brutto', n * 1.2, 'Brutto = Netto + 20 %: 10 % = ' + zahl(n / 10) + ', 20 % = ' + zahl(n / 5) + ' → ' + zahl(n) + ' + ' + zahl(n / 5) + ' = ' + zahl(n * 1.2) + ' €.', '€');
      }
      case 5: {
        var b = r(3, 99) * 100, sp = pick([2, 3]);
        if (Math.random() < 0.5) return A('Rechnung ' + euro(b) + ', ' + sp + ' % Skonto. Wie viel Skonto?', b * sp / 100, tippProzent(sp, b), '€');
        return A('Rechnung ' + euro(b) + ', ' + sp + ' % Skonto. Wie viel zahlst du?', b * (100 - sp) / 100, sp + ' % von ' + zahl(b) + ' = ' + zahl(b * sp / 100) + ' → ' + zahl(b) + ' − ' + zahl(b * sp / 100) + ' = ' + zahl(b * (100 - sp) / 100) + ' €.', '€');
      }
      case 6: {
        p = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80]); g = r(2, 30) * 20;
        if (p === 75 || p === 25) g = r(2, 50) * 4;
        var t = rund(g * p / 100);
        return A('Wie viel Prozent sind ' + zahl(t) + ' von ' + zahl(g) + '?', p,
          zahl(t) + ' ÷ ' + zahl(g) + ' = ' + zahl(p / 100) + ' → ' + p + ' %. Oder: 10 % von ' + zahl(g) + ' sind ' + zahl(g / 10) + ' – wie oft passt das in ' + zahl(t) + '?', '%');
      }
      case 7: {
        p = pick([10, 15, 20, 25, 30]); g = r(2, 60) * 20; if (p === 25) g = r(2, 60) * 4 * 5;
        return A(euro(g) + ' minus ' + p + ' % Rabatt = ?', g * (100 - p) / 100, tippProzent(p, g).replace(/\.$/, '') + ' → ' + zahl(g) + ' − ' + zahl(g * p / 100) + ' = ' + zahl(g * (100 - p) / 100) + ' €.', '€');
      }
      default: {
        if (Math.random() < 0.5) {
          var nn = r(1, 99) * 10, br = nn * 1.2;
          return A(euro(br) + ' brutto (inkl. 20 % MwSt.). Wie viel netto?', nn, 'Netto = Brutto ÷ 1,2 – einfacher: ÷ 6 × 5. ' + zahl(br) + ' ÷ 6 = ' + zahl(br / 6) + ', × 5 = ' + zahl(nn) + ' €.', '€');
        }
        var alt = r(2, 20) * 20, pp = pick([10, 20, 25, 50, 5, 15]), neu = alt * (100 + pp) / 100;
        return A('Preis steigt von ' + euro(alt) + ' auf ' + euro(neu) + '. Um wie viel Prozent?', pp,
          'Unterschied ' + zahl(neu - alt) + ', geteilt durch den alten Preis ' + zahl(alt) + ' = ' + zahl(pp / 100) + ' → ' + pp + ' %.', '%');
      }
    }
    return A(p + ' % von ' + zahl(g), g * p / 100, tippProzent(p, g));
  }

  function baustelle(s) {
    switch (s) {
      case 1: {
        var k = r(0, 2);
        if (k === 0) { var m = r(1, 40) / 2; return A(zahl(m) + ' m = ? cm', m * 100, '1 m = 100 cm → mal 100: ' + zahl(m) + ' × 100 = ' + zahl(m * 100) + '.', 'cm'); }
        if (k === 1) { var c = r(2, 99); return A(c + ' cm = ? mm', c * 10, '1 cm = 10 mm → mal 10.', 'mm'); }
        var mm = r(1, 24) / 4; return A(zahl(mm) + ' m = ? mm', mm * 1000, '1 m = 1000 mm → Komma drei Stellen nach rechts.', 'mm');
      }
      case 2: {
        if (Math.random() < 0.5) { var x = r(2, 80) * 50; return A(x + ' mm = ? m', x / 1000, '1000 mm = 1 m → durch 1000, Komma drei Stellen nach links: ' + zahl(x / 1000) + ' m.', 'm'); }
        var cm = r(15, 480); return A(cm + ' cm = ? m', cm / 100, '100 cm = 1 m → Komma zwei Stellen nach links: ' + zahl(cm / 100) + ' m.', 'm');
      }
      case 3: {
        var l = r(2, 16) / 2, b = r(2, 8) / 2;
        return A('Fläche: ' + zahl(l) + ' m × ' + zahl(b) + ' m = ? m²', l * b, 'Länge × Breite: ' + (l % 1 ? tippKomma(l, b) : tippKomma(b, l)), 'm²');
      }
      case 4: {
        var w = pick([0.5, 0.6, 0.8, 1, 1.2, 1.25, 1.5, 2, 2.5]), n = r(3, 12);
        return A('Wie viele Platten zu ' + zahl(w) + ' m passen auf ' + zahl(n * w) + ' m?', n, zahl(n * w) + ' ÷ ' + zahl(w) + ' = ' + n + ' (Probe: ' + n + ' × ' + zahl(w) + ' = ' + zahl(n * w) + ').', 'Stk');
      }
      case 5: {
        var menge = r(2, 25), preis = pick([1.5, 2.5, 3.2, 4.5, 8.5, 12, 15, 25, 0.8, 1.25]);
        var g = Math.floor(preis), d = rund(preis - g);
        return A(menge + ' m Profil zu ' + euro(preis) + '/m = ?', menge * preis,
          (d ? menge + ' × ' + g + ' = ' + zahl(menge * g) + ', ' + menge + ' × ' + zahl(d) + ' = ' + zahl(menge * d) + ' → zusammen ' : '') + euro(menge * preis) + '.', '€');
      }
      case 6: {
        var fb = r(5, 25) / 10, fh = r(5, 25) / 10;
        return A('Fenster ' + zahl(fb) + ' m × ' + zahl(fh) + ' m: Umfang = ?', 2 * (fb + fh), 'Umfang = 2 × (Breite + Höhe) = 2 × ' + zahl(fb + fh) + ' = ' + zahl(2 * (fb + fh)) + ' m.', 'm');
      }
      case 7: {
        var wb = r(4, 12), wh = pick([2.5, 3, 3.5, 2.8]), anz = r(1, 3), ff = pick([1.5, 2, 1.2, 2.5, 3]);
        var ges = wb * wh;
        return A('Wand ' + wb + ' m × ' + zahl(wh) + ' m, ' + anz + ' Fenster zu je ' + zahl(ff) + ' m². Fläche ohne Fenster?', ges - anz * ff,
          'Wand ' + wb + ' × ' + zahl(wh) + ' = ' + zahl(ges) + ' m², Fenster ' + anz + ' × ' + zahl(ff) + ' = ' + zahl(anz * ff) + ' m² → ' + zahl(ges) + ' − ' + zahl(anz * ff) + ' = ' + zahl(ges - anz * ff) + ' m².', 'm²');
      }
      default: {
        var art = r(0, 2);
        if (art === 0) { var gp = pick([1, 2, 3]), lg = r(2, 16) / 2; return A(gp + ' % Gefälle auf ' + zahl(lg) + ' m = ? cm', gp * lg, gp + ' % = ' + gp + ' cm pro Meter → ' + zahl(lg) + ' × ' + gp + ' = ' + zahl(gp * lg) + ' cm.', 'cm'); }
        if (art === 1) { var mo = r(2, 4), ta = r(2, 6), st = pick([8, 9, 10]); return A(mo + ' Monteure × ' + ta + ' Tage × ' + st + ' Std. = ?', mo * ta * st, mo + ' × ' + ta + ' = ' + (mo * ta) + ' Mann-Tage, × ' + st + ' = ' + (mo * ta * st) + ' Stunden.', 'Std'); }
        var mon = r(2, 4), tag = r(2, 8), std = 8;
        return A((mon * tag * std) + ' Stunden Arbeit, ' + mon + ' Monteure zu je ' + std + ' Std./Tag. Wie viele Tage?', tag,
          'Pro Tag schaffen ' + mon + ' Monteure ' + (mon * std) + ' Stunden → ' + (mon * tag * std) + ' ÷ ' + (mon * std) + ' = ' + tag + ' Tage.', 'Tage');
      }
    }
  }

  var BEREICHE = {
    pm: { name: 'Plus & Minus', kurz: '＋ −', f: plusMinus,
      stufen: ['bis 20', 'Zehner überschreiten', 'zweistellig bis 100', 'bis 200', 'dreistellig + zweistellig', 'dreistellig', 'vierstellig, Ergänzen', 'Euro und Cent'] },
    md: { name: 'Mal & Geteilt', kurz: '× ÷', f: malDurch,
      stufen: ['2er, 5er, 10er', 'kleines Einmaleins', 'Geteilt', 'zweistellig × einstellig', 'Rechentricks (×5, ×9, ×11, ×25)', 'zweistellig × zweistellig', 'große Divisionen', 'mit Komma'] },
    pr: { name: 'Prozent & Geld', kurz: '%', f: prozent,
      stufen: ['10 % und 50 %', '25 %, 20 %, 5 %', '15 %, 30 %, 75 % …', 'MwSt. dazurechnen', 'Skonto', 'Wie viel Prozent?', 'Rabatt', 'Netto aus Brutto'] },
    bau: { name: 'Baustelle', kurz: 'm²', f: baustelle,
      stufen: ['m, cm, mm', 'mm und cm in Meter', 'Flächen', 'Stückzahlen', 'Menge × Preis', 'Umfang', 'Wand minus Fenster', 'Gefälle, Mann-Stunden'] }
  };

  /** Passende Regelkarte (regeln.js) zur Aufgabe – erkannt am Bereich, an der Frage und am Rechenweg. */
  function regelVon(a, b) {
    var t = a.tipp, f = a.frage;
    if (b === 'pr') return /brutto|netto/.test(f) ? 'r-mwst' : /Skonto|Rabatt/.test(f) ? 'r-rabatt' : /Prozent/.test(f) ? 'r-wieviel' : 'r-prozent';
    if (b === 'bau') return /Gefälle|Monteure|Stunden/.test(f) ? 'r-gefaelle' : /Platten/.test(f) ? 'r-stueck' : /Fläche|Umfang|Wand/.test(f) ? 'r-flaeche' : /Profil/.test(f) ? 'r-komma' : 'r-einheiten';
    if (/^Aufrunden/.test(t)) return 'r-runden';
    if (/^Ergänzen/.test(t)) return 'r-ergaenzen';
    if (/^Stück für Stück/.test(t)) return 'r-zerlegen';
    if (/^Erst die ganzen Euro/.test(t)) return 'r-geld';
    if (b === 'pm') return 'r-zehner';
    if (/^× (25|50) /.test(t)) return 'r-mal25';
    if (/^× 9 /.test(t)) return 'r-mal9';
    if (/^× 11 /.test(t)) return 'r-mal11';
    if (/^× 5 /.test(t)) return 'r-mal5';
    if (/^(Null weglassen|Mal 10)/.test(t)) return 'r-zehnermal';
    if (/÷/.test(f)) return 'r-umkehr';
    if (/,/.test(f)) return 'r-komma';
    return a.ant <= 100 ? 'r-einmaleins' : 'r-zerlegen-mal';
  }

  /** Aufgabe erzeugen: meist die eigene Stufe, manchmal eine darunter (Abwechslung, Wiederholung).
      Bereiche dürfen die Regel selbst setzen (a.regel), Antworten mit Auswahl liefern (a.opts) oder negativ sein (a.neg). */
  function neu(bereich, stufe) {
    var s = stufe;
    if (s > 1 && Math.random() < 0.25) s = r(Math.max(1, s - 2), s - 1);
    var a = R.BEREICHE[bereich].f(s);
    a.bereich = bereich; a.stufe = s; a.regel = a.regel || regelVon(a, bereich);
    return a;
  }

  var R = window.R = { neu: neu, BEREICHE: BEREICHE, zahl: zahl, euro: euro, rund: rund, MAX: 8,
    max: function (b) { return R.BEREICHE[b].stufen.length; },
    // für die Kinder-Bereiche (rechnen-kids.js)
    f: { plusMinus: plusMinus, malDurch: malDurch, prozent: prozent, baustelle: baustelle },
    hilf: { r: r, pick: pick, rund: rund, A: A, tippKomma: tippKomma, tippProzent: tippProzent, tippMal: tippMal, tippDurch: tippDurch, tippPlus: tippPlus, tippMinus: tippMinus } };
})();
