/* Kopffit Kids – Rechenbereiche für die AHS-Unterstufe (1.–4. Klasse), je 8 Stufen.
   Ersetzt R.BEREICHE aus rechnen.js (Plus & Minus und Mal & Geteilt werden von dort übernommen).
   ab = ab welcher Klasse der Bereich erscheint · start = Startstufe je Klasse · bis = höchste Stufe je Klasse (sonst alle).
   Fragen: „3/4“ wird als Bruch gezeigt, „?“ ist die Lücke, „\n“ eine neue Zeile, „^?“ eine gesuchte Hochzahl. */
(function () {
  'use strict';
  var H = R.hilf, r = H.r, pick = H.pick, rund = H.rund, z = R.zahl, euro = R.euro;
  function A(frage, ant, tipp, einheit, regel) { var a = H.A(frage, ant, tipp, einheit); a.regel = regel; return a; }
  var ggT = function (a, b) { while (b) { var t = b; b = a % b; a = t; } return a; };
  var z2 = function (x) { return x.toFixed(2).replace('.', ','); };            // immer zwei Nachkommastellen
  var kl = function (n) { return n < 0 ? '(' + z(n) + ')' : z(n); };          // negative Zahl in Klammer
  var HOCH = { 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };
  var muenze = function () { return Math.random() < 0.5; };

  // ---------- Punkt vor Strich ----------
  function vorrang(s) {
    var a, b, c, d, e, q, p;
    switch (s) {
      case 1: a = r(2, 20); b = r(2, 9); c = r(2, 9);
        return A(a + ' + ' + b + ' · ' + c, a + b * c, 'Punkt vor Strich: zuerst ' + b + ' · ' + c + ' = ' + b * c + ', dann ' + a + ' + ' + b * c + ' = ' + (a + b * c) + '.', '', 'k-vorrang');
      case 2:
        if (muenze()) { b = r(2, 9); c = r(2, 9); a = b * c + r(1, 30);
          return A(a + ' − ' + b + ' · ' + c, a - b * c, 'Punkt vor Strich: zuerst ' + b + ' · ' + c + ' = ' + b * c + ', dann ' + a + ' − ' + b * c + ' = ' + (a - b * c) + '.', '', 'k-vorrang'); }
        c = r(2, 9); b = c * r(2, 9); a = r(2, 30);
        return A(a + ' + ' + b + ' : ' + c, a + b / c, 'Punkt vor Strich: zuerst ' + b + ' : ' + c + ' = ' + b / c + ', dann ' + a + ' + ' + b / c + ' = ' + (a + b / c) + '.', '', 'k-vorrang');
      case 3: a = r(2, 15); b = r(2, 15); c = r(2, 6);
        return A('(' + a + ' + ' + b + ') · ' + c, (a + b) * c, 'Klammer zuerst: ' + a + ' + ' + b + ' = ' + (a + b) + ', dann · ' + c + ' = ' + (a + b) * c + '.', '', 'k-klammer');
      case 4:
        if (muenze()) { b = r(8, 25); c = r(1, b - 2); a = r(2, 9);
          return A(a + ' · (' + b + ' − ' + c + ')', a * (b - c), 'Klammer zuerst: ' + b + ' − ' + c + ' = ' + (b - c) + ', dann ' + a + ' · ' + (b - c) + ' = ' + a * (b - c) + '.', '', 'k-klammer'); }
        c = r(2, 9); d = c * r(2, 9); a = r(1, d - 1); b = d - a;
        return A('(' + a + ' + ' + b + ') : ' + c, d / c, 'Klammer zuerst: ' + a + ' + ' + b + ' = ' + d + ', dann : ' + c + ' = ' + d / c + '.', '', 'k-klammer');
      case 5: a = r(2, 9); b = r(2, 9); c = r(2, 9); d = r(2, 9);
        return A(a + ' · ' + b + ' + ' + c + ' · ' + d, a * b + c * d, 'Beide Punktrechnungen zuerst: ' + a * b + ' + ' + c * d + ' = ' + (a * b + c * d) + '.', '', 'k-vorrang');
      case 6: a = r(2, 12); b = r(2, 12); d = r(2, 9); c = d + r(1, 6);
        return A('(' + a + ' + ' + b + ') · (' + c + ' − ' + d + ')', (a + b) * (c - d), 'Beide Klammern zuerst: ' + (a + b) + ' · ' + (c - d) + ' = ' + (a + b) * (c - d) + '.', '', 'k-klammer');
      case 7: b = r(2, 9); q = r(2, 12); a = b * q; c = r(2, 9); d = r(2, 9); p = c * d; e = r(1, q + p - 1);
        return A(a + ' : ' + b + ' + ' + c + ' · ' + d + ' − ' + e, q + p - e,
          'Erst die Punktrechnungen: ' + a + ' : ' + b + ' = ' + q + ' und ' + c + ' · ' + d + ' = ' + p + '. Dann von links: ' + q + ' + ' + p + ' − ' + e + ' = ' + (q + p - e) + '.', '', 'k-vorrang');
      default:
        do { d = r(2, 9); q = r(2, 9); a = r(3, 12); b = r(3, 12); c = a * b - d * q; } while (c < 1);
        return A('(' + a + ' · ' + b + ' − ' + c + ') : ' + d, q,
          'In der Klammer Punkt vor Strich: ' + a + ' · ' + b + ' = ' + a * b + ', − ' + c + ' = ' + d * q + '. Dann : ' + d + ' = ' + q + '.', '', 'k-klammer');
    }
  }

  // ---------- Kommazahlen ----------
  function komma(s) {
    var a, b, f, n, x, d, q, st;
    switch (s) {
      case 1: a = r(3, 25); b = r(1, 15);
        if (muenze() && a > b) return A(z(a / 10) + ' − ' + z(b / 10), (a - b) / 10, 'In Zehnteln rechnen: ' + a + ' − ' + b + ' = ' + (a - b) + ' Zehntel = ' + z((a - b) / 10) + '.', '', 'k-dez-plus');
        return A(z(a / 10) + ' + ' + z(b / 10), (a + b) / 10, 'In Zehnteln rechnen: ' + a + ' + ' + b + ' = ' + (a + b) + ' Zehntel = ' + z((a + b) / 10) + '.', '', 'k-dez-plus');
      case 2: a = r(105, 999); b = r(12, 499);
        if (muenze() && a > b) return A(z(a / 100) + ' − ' + z(b / 100), (a - b) / 100, 'Komma unter Komma: ' + z2(a / 100) + ' − ' + z2(b / 100) + ' = ' + z2((a - b) / 100) + '.', '', 'k-dez-plus');
        return A(z(a / 100) + ' + ' + z(b / 100), (a + b) / 100, 'Komma unter Komma: ' + z2(a / 100) + ' + ' + z2(b / 100) + ' = ' + z2((a + b) / 100) + '.', '', 'k-dez-plus');
      case 3: a = r(1, 999); f = pick([10, 100, 1000]); st = String(f).length - 1;
        return A(z(a / 100) + ' · ' + z(f), a * f / 100, 'Mal ' + z(f) + ': Komma ' + st + (st === 1 ? ' Stelle' : ' Stellen') + ' nach rechts → ' + z(a * f / 100) + '.', '', 'k-dez-10');
      case 4: f = pick([10, 100, 1000]); n = f === 1000 ? r(1, 99) * 10 : r(2, 999); st = String(f).length - 1;
        return A(z(n) + ' : ' + z(f), n / f, 'Durch ' + z(f) + ': Komma ' + st + (st === 1 ? ' Stelle' : ' Stellen') + ' nach links → ' + z(n / f) + '.', '', 'k-dez-10');
      case 5: x = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.5, 2.5, 1.2, 0.25, 0.75, 1.25]); n = r(2, 9);
        return A(z(x) + ' · ' + n, x * n, H.tippKomma(x, n), '', 'k-dez-mal');
      case 6: {
        var ziel = pick([1, 1, 10, 5, 2]);
        a = ziel === 1 ? r(5, 95) / 100 : r(1, ziel * 10 - 1) / 10;
        if (ziel === 10 && muenze()) a = r(101, 975) / 100;
        return A(z(a) + ' + ? = ' + ziel, rund(ziel - a), 'Ergänzen: ' + ziel + ' − ' + z(a) + ' = ' + z(ziel - a) + '. Probe: ' + z(a) + ' + ' + z(ziel - a) + ' = ' + ziel + '.', '', 'k-dez-plus');
      }
      case 7: a = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 25]); b = r(1, 9);
        return A(z(a / 10) + ' · ' + z(b / 10), a * b / 100,
          'Ohne Komma rechnen: ' + a + ' · ' + b + ' = ' + a * b + '. Beide Zahlen haben eine Nachkommastelle → zusammen 2 Stellen: ' + z2(a * b / 100) + (z(a * b / 100) !== z2(a * b / 100) ? ' = ' + z(a * b / 100) : '') + '.', '', 'k-dez-mal');
      default:
        d = pick([0.5, 0.2, 0.4, 0.3, 0.6, 0.8, 1.5, 1.2, 0.25, 0.1]); q = r(2, 12); a = rund(d * q); f = d === 0.25 ? 100 : 10;
        return A(z(a) + ' : ' + z(d), q, 'Beide Zahlen mal ' + f + ', dann ist der Teiler ohne Komma: ' + z(a * f) + ' : ' + z(d * f) + ' = ' + q + '.', '', 'k-dez-durch');
    }
  }

  // ---------- Brüche ----------
  function gekuerzt() { var b = r(2, 10), a; do { a = r(1, b - 1); } while (ggT(a, b) !== 1); return [a, b]; }
  function brueche(s) {
    var n, k, g, a, b, d, f, p;
    switch (s) {
      case 1: n = pick([2, 3, 4, 5, 10]); g = n * r(2, 12);
        return A('1/' + n + ' von ' + g, g / n, '1/' + n + ' von ' + g + ' = ' + g + ' : ' + n + ' = ' + g / n + '.', '', 'k-bruch-von');
      case 2: n = pick([3, 4, 5, 6, 8, 10]); do { k = r(2, n - 1); } while (ggT(k, n) !== 1); g = n * r(2, 10);
        return A(k + '/' + n + ' von ' + g, g / n * k, 'Erst 1/' + n + ': ' + g + ' : ' + n + ' = ' + g / n + ', dann mal ' + k + ' = ' + g / n * k + '.', '', 'k-bruch-von');
      case 3: p = gekuerzt(); f = r(2, 6);
        if (muenze()) return A(p[0] * f + '/' + p[1] * f + ' = ?/' + p[1], p[0], 'Kürzen: Nenner ' + p[1] * f + ' : ' + f + ' = ' + p[1] + ' → auch den Zähler durch ' + f + ': ' + p[0] * f + ' : ' + f + ' = ' + p[0] + '.', '', 'k-kuerzen');
        return A(p[0] * f + '/' + p[1] * f + ' = ' + p[0] + '/?', p[1], 'Kürzen: Zähler ' + p[0] * f + ' : ' + f + ' = ' + p[0] + ' → auch den Nenner durch ' + f + ': ' + p[1] * f + ' : ' + f + ' = ' + p[1] + '.', '', 'k-kuerzen');
      case 4: p = gekuerzt(); f = r(2, 6);
        return A(p[0] + '/' + p[1] + ' = ?/' + p[1] * f, p[0] * f, 'Erweitern: ' + p[1] + ' · ' + f + ' = ' + p[1] * f + ' → auch den Zähler mal ' + f + ': ' + p[0] + ' · ' + f + ' = ' + p[0] * f + '.', '', 'k-kuerzen');
      case 5: d = r(3, 12); a = r(1, d - 1); b = r(1, d - 1);
        if (muenze() && a !== b) { if (a < b) { var t = a; a = b; b = t; }
          return A(a + '/' + d + ' − ' + b + '/' + d + ' = ?/' + d, a - b, 'Gleicher Nenner: der Nenner bleibt ' + d + ', nur die Zähler rechnen: ' + a + ' − ' + b + ' = ' + (a - b) + '.', '', 'k-bruch-plus'); }
        return A(a + '/' + d + ' + ' + b + '/' + d + ' = ?/' + d, a + b, 'Gleicher Nenner: der Nenner bleibt ' + d + ', nur die Zähler rechnen: ' + a + ' + ' + b + ' = ' + (a + b) + '.', '', 'k-bruch-plus');
      case 6: {
        p = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [1, 20], [3, 20], [1, 25], [2, 25], [1, 50], [7, 100], [13, 100]]);
        var h = p[0] * 100 / p[1];
        if (p[1] <= 5 && Math.random() < 0.35) return A(z(p[0] / p[1]) + ' = ?/' + p[1], p[0], z(p[0] / p[1]) + ' = ' + h + '/100 = ' + p[0] + '/' + p[1] + ' (gekürzt durch ' + 100 / p[1] + ').', '', 'k-bruch-dez');
        return A(p[0] + '/' + p[1] + ' = ? (als Kommazahl)', p[0] / p[1], p[1] === 100 ? p[0] + '/100 = ' + p[0] + ' Hundertstel = ' + z(p[0] / 100) + '.' : 'Auf Hundertstel erweitern: ' + p[0] + '/' + p[1] + ' = ' + h + '/100 = ' + z(p[0] / p[1]) + '.', '', 'k-bruch-dez');
      }
      case 7: {
        var d1 = r(2, 6); k = r(2, 4); var d2 = d1 * k; a = r(1, d1 - 1); b = r(1, d2 - 1);
        if (muenze() && a * k > b) return A(a + '/' + d1 + ' − ' + b + '/' + d2 + ' = ?/' + d2, a * k - b, 'Gleich machen: ' + a + '/' + d1 + ' = ' + a * k + '/' + d2 + ' (mal ' + k + '), dann ' + a * k + ' − ' + b + ' = ' + (a * k - b) + '.', '', 'k-bruch-plus');
        return A(a + '/' + d1 + ' + ' + b + '/' + d2 + ' = ?/' + d2, a * k + b, 'Gleich machen: ' + a + '/' + d1 + ' = ' + a * k + '/' + d2 + ' (mal ' + k + '), dann ' + a * k + ' + ' + b + ' = ' + (a * k + b) + '.', '', 'k-bruch-plus');
      }
      default: {
        var art = r(0, 2), q = gekuerzt(); p = gekuerzt();
        if (art === 0) { n = p[1] * r(1, 5);
          return A(p[0] + '/' + p[1] + ' · ' + n, p[0] * n / p[1], n + ' : ' + p[1] + ' = ' + n / p[1] + ', mal ' + p[0] + ' = ' + p[0] * n / p[1] + '.', '', 'k-bruch-mal'); }
        if (art === 1) return A(p[0] + '/' + p[1] + ' · ' + q[0] + '/' + q[1] + ' = ?/' + p[1] * q[1], p[0] * q[0], 'Zähler mal Zähler: ' + p[0] + ' · ' + q[0] + ' = ' + p[0] * q[0] + ', Nenner mal Nenner: ' + p[1] + ' · ' + q[1] + ' = ' + p[1] * q[1] + '.', '', 'k-bruch-mal');
        d = r(2, 5);
        return A(p[0] + '/' + p[1] + ' : 1/' + d + ' = ?/' + p[1], p[0] * d, 'Durch einen Bruch teilen = mal den Kehrwert: ' + p[0] + '/' + p[1] + ' · ' + d + '/1 = ' + p[0] * d + '/' + p[1] + '.', '', 'k-bruch-mal');
      }
    }
  }

  // ---------- Maße & Flächen ----------
  function masse(s) {
    var a, b, c, x, k;
    switch (s) {
      case 1: k = r(0, 4);
        if (k === 0) { x = r(1, 40) / 2; return A(z(x) + ' km = ? m', x * 1000, '1 km = 1000 m → mal 1000: Komma 3 Stellen nach rechts → ' + z(x * 1000) + ' m.', 'm', 'k-einheiten'); }
        if (k === 1) { x = r(1, 40) / 4; return A(z(x) + ' m = ? cm', x * 100, '1 m = 100 cm → mal 100 → ' + z(x * 100) + ' cm.', 'cm', 'k-einheiten'); }
        if (k === 2) { x = r(4, 99) / 2; return A(z(x) + ' cm = ? mm', x * 10, '1 cm = 10 mm → mal 10 → ' + z(x * 10) + ' mm.', 'mm', 'k-einheiten'); }
        if (k === 3) { x = r(1, 40) * 250; return A(z(x) + ' m = ? km', x / 1000, '1000 m = 1 km → durch 1000: Komma 3 Stellen nach links → ' + z(x / 1000) + ' km.', 'km', 'k-einheiten'); }
        x = r(12, 480); return A(x + ' cm = ? m', x / 100, '100 cm = 1 m → durch 100: Komma 2 Stellen nach links → ' + z(x / 100) + ' m.', 'm', 'k-einheiten');
      case 2: k = r(0, 4);
        if (k === 0) { x = r(1, 20) / 4; return A(z(x) + ' kg = ? g', x * 1000, '1 kg = 1000 g → mal 1000 → ' + z(x * 1000) + ' g.', 'g', 'k-einheiten'); }
        if (k === 1) { x = r(1, 40) * 50; return A(z(x) + ' g = ? kg', x / 1000, '1000 g = 1 kg → durch 1000 → ' + z(x / 1000) + ' kg.', 'kg', 'k-einheiten'); }
        if (k === 2) { x = r(1, 12) / 4; return A(z(x) + ' l = ? ml', x * 1000, '1 l = 1000 ml → mal 1000 → ' + z(x * 1000) + ' ml.', 'ml', 'k-einheiten'); }
        if (k === 3) { a = r(1, 4); b = pick([10, 15, 20, 30, 45]); return A(a + ' h ' + b + ' min = ? min', a * 60 + b, '1 h = 60 min: ' + a + ' · 60 = ' + a * 60 + ', + ' + b + ' = ' + (a * 60 + b) + ' min.', 'min', 'k-einheiten'); }
        x = pick([1.5, 2.5, 0.5, 0.25, 0.75, 1.25]); return A(z(x) + ' h = ? min', x * 60, '1 h = 60 min → ' + z(x) + ' · 60 = ' + z(x * 60) + ' min.', 'min', 'k-einheiten');
      case 3: k = r(0, 2); a = r(3, 20); b = r(2, a);
        if (k === 0) return A('Rechteck ' + a + ' cm × ' + b + ' cm:\nUmfang = ?', 2 * (a + b), 'Umfang = 2 · (Länge + Breite) = 2 · ' + (a + b) + ' = ' + 2 * (a + b) + ' cm.', 'cm', 'k-umfang');
        if (k === 1) return A('Quadrat mit Seite ' + a + ' cm:\nUmfang = ?', 4 * a, 'Quadrat: 4 gleiche Seiten → 4 · ' + a + ' = ' + 4 * a + ' cm.', 'cm', 'k-umfang');
        return A('Quadrat mit Umfang ' + 4 * a + ' m:\nSeite = ?', a, '4 gleiche Seiten → ' + 4 * a + ' : 4 = ' + a + ' m.', 'm', 'k-umfang');
      case 4: k = r(0, 2); a = r(3, 15); b = r(2, 12);
        if (k === 0) return A('Rechteck ' + a + ' m × ' + b + ' m:\nFläche = ?', a * b, 'Fläche = Länge · Breite = ' + a + ' · ' + b + ' = ' + a * b + ' m².', 'm²', 'k-flaeche');
        if (k === 1) return A('Quadrat mit Seite ' + a + ' cm:\nFläche = ?', a * a, 'Fläche = Seite · Seite = ' + a + ' · ' + a + ' = ' + a * a + ' cm².', 'cm²', 'k-flaeche');
        return A('Rechteck: Fläche ' + a * b + ' cm², Länge ' + a + ' cm.\nBreite = ?', b, 'Rückwärts: Fläche : Länge = ' + a * b + ' : ' + a + ' = ' + b + ' cm.', 'cm', 'k-flaeche');
      case 5: k = r(0, 5);
        if (k === 0) { x = r(2, 40); return A(x + ' m² = ? dm²', x * 100, 'Bei Flächen ist die Umrechnungszahl 100: 1 m² = 100 dm² → ' + x * 100 + ' dm².', 'dm²', 'k-flaecheneinheit'); }
        if (k === 1) { x = r(2, 40); return A(x + ' dm² = ? cm²', x * 100, '1 dm² = 100 cm² → ' + x * 100 + ' cm².', 'cm²', 'k-flaecheneinheit'); }
        if (k === 2) { x = r(15, 900); return A(x + ' cm² = ? dm²', x / 100, '100 cm² = 1 dm² → durch 100 → ' + z(x / 100) + ' dm².', 'dm²', 'k-flaecheneinheit'); }
        if (k === 3) { x = r(2, 30); return A(x + ' a = ? m²', x * 100, '1 a (Ar) = 100 m² → ' + x * 100 + ' m².', 'm²', 'k-flaecheneinheit'); }
        if (k === 4) { x = r(2, 30); return A(x + ' ha = ? a', x * 100, '1 ha (Hektar) = 100 a → ' + x * 100 + ' a.', 'a', 'k-flaecheneinheit'); }
        x = r(3, 30) / 2; return A(z(x) + ' m² = ? dm²', x * 100, '1 m² = 100 dm² → Komma 2 Stellen nach rechts → ' + z(x * 100) + ' dm².', 'dm²', 'k-flaecheneinheit');
      case 6: a = r(3, 16); b = r(2, 12);
        if (muenze()) return A('Dreieck: g = ' + a + ' cm, h = ' + b + ' cm.\nFläche = ?', a * b / 2, 'Fläche = g · h : 2 = ' + a + ' · ' + b + ' : 2 = ' + a * b + ' : 2 = ' + z(a * b / 2) + ' cm².', 'cm²', 'k-dreieck');
        return A('Rechtwinkliges Dreieck: Die Seiten am rechten Winkel sind ' + a + ' cm und ' + b + ' cm.\nFläche = ?', a * b / 2, 'Das ist ein halbes Rechteck: ' + a + ' · ' + b + ' : 2 = ' + z(a * b / 2) + ' cm².', 'cm²', 'k-dreieck');
      case 7: k = r(0, 2);
        if (k === 0) { a = r(2, 10); b = r(2, 8); c = r(2, 6); return A('Quader ' + a + ' cm × ' + b + ' cm × ' + c + ' cm:\nVolumen = ?', a * b * c, 'Volumen = Länge · Breite · Höhe = ' + a + ' · ' + b + ' · ' + c + ' = ' + a * b * c + ' cm³.', 'cm³', 'k-volumen'); }
        if (k === 1) { a = r(2, 10); return A('Würfel mit Kante ' + a + ' cm:\nVolumen = ?', a * a * a, 'Würfel: ' + a + ' · ' + a + ' · ' + a + ' = ' + a * a * a + ' cm³.', 'cm³', 'k-volumen'); }
        a = r(1, 5) * 10; b = r(1, 3) * 10; c = r(1, 4) * 5;
        return A('Ein Aquarium ist ' + a + ' cm lang, ' + b + ' cm breit und ' + c + ' cm hoch.\nWie viele Liter passen hinein?', a * b * c / 1000,
          a + ' · ' + b + ' · ' + c + ' = ' + z(a * b * c) + ' cm³. 1000 cm³ = 1 Liter → ' + z(a * b * c / 1000) + ' l.', 'l', 'k-volumen');
      default: k = r(0, 2); x = r(1, 10);
        if (k === 0) return A('Kreis mit r = ' + x + ' cm (π ≈ 3,14):\nUmfang = ?', 2 * x * 3.14, 'u = 2 · r · π = 2 · ' + x + ' · 3,14 = ' + z(2 * x * 3.14) + ' cm.', 'cm', 'k-kreis');
        if (k === 1) { x = r(2, 20); return A('Kreis mit d = ' + x + ' cm (π ≈ 3,14):\nUmfang = ?', x * 3.14, 'u = d · π = ' + x + ' · 3,14 = ' + z(x * 3.14) + ' cm.', 'cm', 'k-kreis'); }
        return A('Kreis mit r = ' + x + ' cm (π ≈ 3,14):\nFläche = ?', x * x * 3.14, 'A = r · r · π = ' + x + ' · ' + x + ' · 3,14 = ' + x * x + ' · 3,14 = ' + z(x * x * 3.14) + ' cm².', 'cm²', 'k-kreis');
    }
  }

  // ---------- Prozent ----------
  var DINGE = ['Rucksack', 'Fußball', 'Kopfhörer', 'Paar Turnschuhe', 'Brettspiel', 'Skateboard', 'Pulli', 'Federpennal'];
  function prozente(s) {
    var p, g, t, w, ding = pick(DINGE);
    switch (s) {
      case 1: p = pick([50, 10, 25]); g = p === 25 ? r(2, 30) * 4 : r(2, 60) * 10; break;
      case 2: p = pick([20, 5, 75, 1, 30]); g = p === 75 ? r(2, 30) * 4 : p === 1 ? r(2, 30) * 100 : r(2, 40) * 10; if (p === 5) g = r(1, 30) * 20; break;
      case 3: {
        p = pick([10, 20, 25, 50, 75, 5, 40]); g = p === 5 ? r(1, 6) * 20 : p === 25 || p === 75 ? r(2, 15) * 4 : r(2, 12) * 10; t = g * p / 100;
        var gg = ggT(t, g);
        return A(t + ' von ' + g + ' Kindern haben ein Haustier.\nWie viel Prozent sind das?', p, t + ' von ' + g + ' = ' + t / gg + '/' + g / gg + ' = ' + p + ' %.', '%', 'k-proz-satz');
      }
      case 4: case 5: {
        p = pick([10, 20, 25, 50, 30]); g = p === 25 ? r(2, 15) * 4 : r(2, 15) * 10; w = g * p / 100;
        if (s === 5 && muenze()) {
          var tg = r(2, 6) * 10, pp = pick([10, 20, 50, 5]);
          return A('Dein Taschengeld von ' + euro(tg) + ' steigt um ' + pp + ' %.\nWie viel bekommst du jetzt?', tg * (100 + pp) / 100, pp + ' % von ' + tg + ' = ' + z(tg * pp / 100) + ' → ' + tg + ' + ' + z(tg * pp / 100) + ' = ' + z(tg * (100 + pp) / 100) + ' €.', '€', 'k-rabatt');
        }
        if (s === 4) return A('Ein ' + ding + ' kostet ' + euro(g) + '. Es gibt ' + p + ' % Rabatt.\nWie viel sparst du?', w, H.tippProzent(p, g), '€', 'k-rabatt');
        return A('Ein ' + ding + ' kostet ' + euro(g) + '. Es gibt ' + p + ' % Rabatt.\nWie viel zahlst du?', g - w, p + ' % von ' + g + ' = ' + z(w) + ' → ' + g + ' − ' + z(w) + ' = ' + z(g - w) + ' €. Oder gleich ' + (100 - p) + ' % von ' + g + '.', '€', 'k-rabatt');
      }
      case 6: {
        p = pick([10, 20, 25, 50, 5, 40]); g = r(2, 30) * (p === 25 || p === 50 ? 4 : p === 40 ? 5 : p === 5 ? 20 : 10); w = g * p / 100;
        return A(p + ' % sind ' + euro(w) + '.\nWie viel sind 100 %?', g, p + ' % = ' + z(w) + ' → 1 % = ' + z(w) + ' : ' + p + ' = ' + z(w / p) + ' → 100 % = ' + z(w / p) + ' · 100 = ' + z(g) + ' €.', '€', 'k-grundwert');
      }
      case 7: {
        var kap = r(1, 20) * 100, zs = pick([1, 2, 3, 4, 5]);
        if (muenze()) return A('Du legst ' + euro(kap) + ' zu ' + zs + ' % Zinsen an.\nWie viele Zinsen bekommst du nach 1 Jahr?', kap * zs / 100, zs + ' % von ' + kap + ' = ' + kap + ' : 100 · ' + zs + ' = ' + z(kap * zs / 100) + ' €.', '€', 'k-zinsen');
        return A('Du legst ' + euro(kap) + ' zu ' + zs + ' % Zinsen an.\nWie viel Geld hast du nach 1 Jahr?', kap * (100 + zs) / 100, 'Zinsen: ' + zs + ' % von ' + kap + ' = ' + z(kap * zs / 100) + ' → ' + kap + ' + ' + z(kap * zs / 100) + ' = ' + z(kap * (100 + zs) / 100) + ' €.', '€', 'k-zinsen');
      }
      default: {
        var pz = pick([10, 20, 25, 50]), vor = r(2, 20) * 20, nach = vor * (100 + pz) / 100, wort = 'steigt';
        if (muenze()) { nach = vor * (100 - pz) / 100; wort = 'sinkt'; }
        var dif = Math.abs(nach - vor);
        return A('Ein Preis ' + wort + ' von ' + euro(vor) + ' auf ' + euro(nach) + '.\nUm wie viel Prozent?', pz,
          'Unterschied ' + z(dif) + ' € vom alten Preis ' + z(vor) + ' € → ' + z(dif) + ' : ' + z(vor) + ' = ' + z(pz / 100) + ' = ' + pz + ' %.', '%', 'k-proz-satz');
      }
    }
    return A(p + ' % von ' + z(g), g * p / 100, H.tippProzent(p, g), '', 'k-prozent');
  }

  // ---------- Schlussrechnung ----------
  var WAREN = [['Hefte', 'Heft'], ['Kugeln Eis', 'Kugel Eis'], ['Semmeln', 'Semmel'], ['Bleistifte', 'Bleistift'], ['Kinokarten', 'Kinokarte'], ['Sticker-Packerl', 'Sticker-Packerl']];
  function schluss(s) {
    var w = pick(WAREN), n1, n2, p, t, prod;
    switch (s) {
      case 1: n1 = r(2, 8); p = r(1, 9);
        return A(n1 + ' ' + w[0] + ' kosten ' + euro(n1 * p) + '.\nWie viel kostet 1 ' + w[1] + '?', p, 'Auf 1 schließen: ' + n1 * p + ' : ' + n1 + ' = ' + p + ' €.', '€', 'k-dreisatz');
      case 2: case 3:
        n1 = r(2, 6); do { n2 = r(2, 10); } while (n2 === n1); p = s === 2 ? r(1, 9) : r(3, 19) / 2;
        return A(n1 + ' ' + w[0] + ' kosten ' + euro(n1 * p) + '.\nWie viel kosten ' + n2 + ' ' + w[0] + '?', n2 * p,
          '1 ' + w[1] + ': ' + z(n1 * p) + ' : ' + n1 + ' = ' + z(p) + ' €. ' + n2 + ' ' + w[0] + ': ' + z(p) + ' · ' + n2 + ' = ' + z(n2 * p) + ' €.', '€', 'k-dreisatz');
      case 4:
        if (muenze()) { var v = pick([10, 12, 15, 16, 18, 20]); t = pick([0.5, 1.5, 2, 2.5, 3]);
          return A('Mit dem Rad fährst du ' + v + ' km in 1 Stunde.\nWie weit kommst du in ' + z(t) + ' Stunden?', v * t, z(t) + ' · ' + v + ' = ' + z(v * t) + ' km.', 'km', 'k-dreisatz'); }
        t = pick([10, 15, 20, 30]); n1 = pick([1, 2, 3]);
        return A('In ' + t + ' Minuten gehst du ' + n1 + ' km.\nWie viele km schaffst du in 1 Stunde?', n1 * 60 / t, '1 Stunde = 60 min = ' + 60 / t + ' · ' + t + ' min → ' + 60 / t + ' · ' + n1 + ' = ' + n1 * 60 / t + ' km.', 'km', 'k-dreisatz');
      case 5: case 6: return indirekt(s);
      case 7: return muenze() ? indirekt(6) : schluss(pick([3, 4, 8]));
      default: {
        var m = pick([[300, 'g Mehl', 'g', 4], [3, 'Eier', 'Eier', 6], [500, 'ml Milch', 'ml', 4], [200, 'g Zucker', 'g', 4], [150, 'g Butter', 'g', 6]]), ziel, ein = m[0] / m[3];
        do { ziel = pick([2, 3, 5, 6, 8, 10, 12]); } while (ziel === m[3] || !Number.isInteger(ein * ziel));
        return A('Für ' + m[3] + ' Personen braucht man ' + m[0] + ' ' + m[1] + '.\nWie viel für ' + ziel + ' Personen?', ein * ziel,
          '1 Person: ' + m[0] + ' : ' + m[3] + ' = ' + z(ein) + '. ' + ziel + ' Personen: ' + z(ein) + ' · ' + ziel + ' = ' + z(ein * ziel) + '.', m[2], 'k-dreisatz');
      }
    }
  }
  function indirekt(s) {
    var k = r(0, 2), n1, n2, t, prod, ln, n = 0;
    if (k === 0) {
      do { n1 = r(2, 6); t = r(2, 12); prod = n1 * t; n2 = r(2, 8); } while (n2 === n1 || prod % n2);
      return A(n1 + ' Pumpen leeren ein Becken in ' + t + ' Stunden.\nWie lange brauchen ' + n2 + ' Pumpen?', prod / n2,
        'Mehr Pumpen → weniger Zeit. 1 Pumpe bräuchte ' + n1 + ' · ' + t + ' = ' + prod + ' h, ' + n2 + ' Pumpen ' + prod + ' : ' + n2 + ' = ' + prod / n2 + ' h.', 'h', 'k-indirekt');
    }
    if (k === 1) {
      do { n1 = r(2, 8); t = r(2, 9); prod = n1 * t; n2 = r(2, 8); } while (n2 === n1 || prod % n2);
      return A('Ein Sackerl Zuckerl wird auf ' + n1 + ' Kinder aufgeteilt, jedes bekommt ' + t + '.\nWie viele bekommt jedes bei ' + n2 + ' Kindern?', prod / n2,
        'Es sind ' + n1 + ' · ' + t + ' = ' + prod + ' Zuckerl. Auf ' + n2 + ' Kinder: ' + prod + ' : ' + n2 + ' = ' + prod / n2 + '.', 'Zuckerl', 'k-indirekt');
    }
    var v1 = pick([40, 50, 60, 80, 100, 120]); t = pick([1, 1.5, 2, 3, 4]); ln = v1 * t;
    var v2; do { v2 = pick([40, 50, 60, 75, 80, 100, 120]); } while ((v2 === v1 || (ln / v2) * 4 !== Math.round((ln / v2) * 4)) && ++n < 60);
    if (n >= 60) v2 = v1 * 2;
    return A('Mit ' + v1 + ' km/h dauert eine Fahrt ' + z(t) + ' Stunden.\nWie lange dauert sie mit ' + v2 + ' km/h?', ln / v2,
      'Schneller → kürzer. Der Weg ist ' + v1 + ' · ' + z(t) + ' = ' + ln + ' km → ' + ln + ' : ' + v2 + ' = ' + z(ln / v2) + ' h.', 'h', 'k-indirekt');
  }

  // ---------- Gleichungen ----------
  var xs = function (a) { return a === 1 ? 'x' : a + 'x'; };
  function gleichung(s) {
    var a, b, c, d, x;
    switch (s) {
      case 1: x = r(2, 40); a = r(2, 40);
        return A('x + ' + a + ' = ' + (x + a) + '\nx = ?', x, 'Rückwärts rechnen: ' + (x + a) + ' − ' + a + ' = ' + x + '. Probe: ' + x + ' + ' + a + ' = ' + (x + a) + '.', '', 'k-gl');
      case 2: x = r(2, 40); a = r(2, 30);
        if (muenze() || x <= 1) return A('x − ' + a + ' = ' + x + '\nx = ?', x + a, 'Rückwärts rechnen: ' + x + ' + ' + a + ' = ' + (x + a) + '. Probe: ' + (x + a) + ' − ' + a + ' = ' + x + '.', '', 'k-gl');
        b = x + a; return A(b + ' − x = ' + a + '\nx = ?', x, 'Was muss man von ' + b + ' wegnehmen, damit ' + a + ' bleibt? ' + b + ' − ' + a + ' = ' + x + '.', '', 'k-gl');
      case 3: a = r(2, 9); x = r(2, 12);
        return A(xs(a) + ' = ' + a * x + '\nx = ?', x, a + 'x heißt ' + a + ' · x. Rückwärts: ' + a * x + ' : ' + a + ' = ' + x + '.', '', 'k-gl');
      case 4: a = r(2, 9); x = r(2, 12);
        if (muenze()) return A('x : ' + a + ' = ' + x + '\nx = ?', a * x, 'Rückwärts: ' + x + ' · ' + a + ' = ' + a * x + '.', '', 'k-gl');
        return A(a * x + ' : x = ' + a + '\nx = ?', x, 'Durch welche Zahl muss man ' + a * x + ' teilen, um ' + a + ' zu bekommen? ' + a * x + ' : ' + a + ' = ' + x + '.', '', 'k-gl');
      case 5: a = r(2, 9); x = r(1, 12); b = r(1, 20);
        return A(xs(a) + ' + ' + b + ' = ' + (a * x + b) + '\nx = ?', x, 'Schritt 1: − ' + b + ' → ' + a + 'x = ' + a * x + '. Schritt 2: : ' + a + ' → x = ' + x + '.', '', 'k-gl2');
      case 6: a = r(2, 9); x = r(2, 12); b = r(1, a * x - 1);
        return A(xs(a) + ' − ' + b + ' = ' + (a * x - b) + '\nx = ?', x, 'Schritt 1: + ' + b + ' → ' + a + 'x = ' + a * x + '. Schritt 2: : ' + a + ' → x = ' + x + '.', '', 'k-gl2');
      case 7: c = r(1, 6); a = c + r(1, 5); x = r(1, 10); b = r(1, 15); d = (a - c) * x + b;
        return A(xs(a) + ' + ' + b + ' = ' + xs(c) + ' + ' + d + '\nx = ?', x, 'Alle x nach links: − ' + xs(c) + ' → ' + xs(a - c) + ' + ' + b + ' = ' + d + '. Dann − ' + b + ' → ' + xs(a - c) + ' = ' + (d - b) + (a - c > 1 ? ', : ' + (a - c) : '') + ' → x = ' + x + '.', '', 'k-gl2');
      default: a = r(2, 9); x = r(1, 12); b = r(1, 9);
        if (muenze() && x > b) return A(a + ' · (x − ' + b + ') = ' + a * (x - b) + '\nx = ?', x, 'Erst : ' + a + ' → x − ' + b + ' = ' + (x - b) + ', dann + ' + b + ' → x = ' + x + '.', '', 'k-gl2');
        return A(a + ' · (x + ' + b + ') = ' + a * (x + b) + '\nx = ?', x, 'Erst : ' + a + ' → x + ' + b + ' = ' + (x + b) + ', dann − ' + b + ' → x = ' + x + '.', '', 'k-gl2');
    }
  }

  // ---------- Minus-Zahlen (ganze Zahlen) ----------
  function negativ(s) {
    var a, b, c, e, k;
    var N = function (frage, ant, tipp, regel) { var x = A(frage, ant, tipp, '', regel); x.neg = true; return x; };
    switch (s) {
      case 1: a = r(-9, 9); b = r(2, 12);
        if (muenze()) return N(z(a) + ' + ' + b, a + b, 'Wie am Thermometer: von ' + z(a) + ' um ' + b + ' nach oben → ' + z(a + b) + '.', 'k-neg-plus');
        a = r(0, 9); return N(z(a) + ' − ' + b, a - b, 'Wie am Thermometer: von ' + z(a) + ' um ' + b + ' nach unten → ' + z(a - b) + '.', 'k-neg-plus');
      case 2: a = -r(2, 15); b = r(2, 15);
        if (muenze()) return N(z(a) + ' − ' + b, a - b, 'Weiter nach unten: ' + z(a) + ' − ' + b + ' = ' + z(a - b) + '.', 'k-neg-plus');
        return N(z(a) + ' + ' + b, a + b, 'Nach oben: ' + z(a) + ' + ' + b + ' = ' + z(a + b) + '.', 'k-neg-plus');
      case 3: a = r(-12, 12); b = -r(2, 12);
        return N(z(a) + ' − ' + kl(b), a - b, 'Minus minus wird plus: ' + z(a) + ' − ' + kl(b) + ' = ' + z(a) + ' + ' + z(-b) + ' = ' + z(a - b) + '.', 'k-neg-minus');
      case 4: a = r(-12, 12); b = -r(2, 15);
        if (muenze()) return N(z(a) + ' + ' + kl(b), a + b, 'Plus minus wird minus: ' + z(a) + ' + ' + kl(b) + ' = ' + z(a) + ' − ' + z(-b) + ' = ' + z(a + b) + '.', 'k-neg-minus');
        return N(z(a) + ' − ' + kl(b), a - b, 'Minus minus wird plus: ' + z(a) + ' − ' + kl(b) + ' = ' + z(a) + ' + ' + z(-b) + ' = ' + z(a - b) + '.', 'k-neg-minus');
      case 5: a = r(2, 9) * (muenze() ? -1 : 1); b = r(2, 9) * (a > 0 || muenze() ? -1 : 1);
        return N(kl(a) + ' · ' + kl(b), a * b, 'Erst ohne Vorzeichen: ' + Math.abs(a) + ' · ' + Math.abs(b) + ' = ' + Math.abs(a * b) + '. ' + (a * b > 0 ? 'Gleiche Vorzeichen → plus' : 'Verschiedene Vorzeichen → minus') + ': ' + z(a * b) + '.', 'k-neg-mal');
      case 6: b = r(2, 9) * (muenze() ? -1 : 1); e = r(2, 9) * (b > 0 || muenze() ? -1 : 1); a = b * e;
        return N(kl(a) + ' : ' + kl(b), e, 'Erst ohne Vorzeichen: ' + Math.abs(a) + ' : ' + Math.abs(b) + ' = ' + Math.abs(e) + '. ' + (e > 0 ? 'Gleiche Vorzeichen → plus' : 'Verschiedene Vorzeichen → minus') + ': ' + z(e) + '.', 'k-neg-mal');
      case 7: k = r(0, 1); a = r(2, 6); b = r(2, 6); c = r(2, 20);
        if (k === 0) return N('−' + a + ' · ' + b + ' + ' + c, -a * b + c, 'Punkt vor Strich: −' + a + ' · ' + b + ' = ' + z(-a * b) + ', dann + ' + c + ' = ' + z(-a * b + c) + '.', 'k-neg-mal');
        return N(c + ' + ' + kl(-a) + ' · ' + b, c - a * b, 'Punkt vor Strich: ' + kl(-a) + ' · ' + b + ' = ' + z(-a * b) + ', dann ' + c + ' − ' + a * b + ' = ' + z(c - a * b) + '.', 'k-neg-mal');
      default: {
        var bas = -pick([1, 2, 3, 4, 5, 10]), h = pick({ '-1': [2, 3, 4, 5], '-2': [2, 3, 4, 5], '-3': [2, 3, 4] }[bas] || [2, 3]), w = Math.pow(bas, h);
        return N('(' + z(bas) + ')' + HOCH[h], w, '(' + z(bas) + ')' + HOCH[h] + ' = ' + Array(h + 1).join('(' + z(bas) + ') · ').replace(/ · $/, '') + ' = ' + z(w) + '. Gerade Hochzahl → plus, ungerade → minus.', 'k-neg-mal');
      }
    }
  }

  // ---------- Potenzen & Wurzeln ----------
  var TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29], [10, 24, 26]];
  function potenz(s) {
    var n, k, t, e;
    switch (s) {
      case 1: n = r(2, 12); return A(n + '²', n * n, n + '² = ' + n + ' · ' + n + ' = ' + n * n + '.', '', 'k-quadrat');
      case 2: n = r(2, 12); return A('√' + n * n, n, 'Welche Zahl mal sich selbst ergibt ' + n * n + '? ' + n + ' · ' + n + ' = ' + n * n + ' → ' + n + '.', '', 'k-wurzel');
      case 3:
        if (Math.random() < 0.3) { e = r(2, 6); return A('10' + HOCH[e], Math.pow(10, e), '10' + HOCH[e] + ' = eine 1 mit ' + e + ' Nullen = ' + z(Math.pow(10, e)) + '.', '', 'k-hoch'); }
        k = pick([[2, 3], [2, 4], [2, 5], [2, 6], [3, 3], [4, 3], [5, 3], [3, 4]]);
        return A(k[0] + HOCH[k[1]], Math.pow(k[0], k[1]), k[0] + HOCH[k[1]] + ' = ' + Array(k[1] + 1).join(k[0] + ' · ').replace(/ · $/, '') + ' = ' + Math.pow(k[0], k[1]) + '.', '', 'k-hoch');
      case 4:
        n = pick([13, 14, 15, 16, 17, 18, 19, 20, 25, 35, 45, 30, 40, 50, 60, 70, 80, 90]);
        if (n % 10 === 5) t = 'Endet auf 5: ' + (n - 5) / 10 + ' · ' + ((n - 5) / 10 + 1) + ' = ' + (n - 5) / 10 * ((n - 5) / 10 + 1) + ', dahinter 25 → ' + n * n + '.';
        else if (n % 10 === 0) t = (n / 10) + ' · ' + (n / 10) + ' = ' + (n / 10) * (n / 10) + ', zwei Nullen dazu → ' + n * n + '.';
        else t = n + ' · ' + n + ' = ' + n + ' · 10 + ' + n + ' · ' + (n - 10) + ' = ' + n * 10 + ' + ' + n * (n - 10) + ' = ' + n * n + '.';
        return A(n + '²', n * n, t, '', 'k-quadrat');
      case 5:
        k = pick([[169, 13], [196, 14], [225, 15], [256, 16], [289, 17], [324, 18], [361, 19], [400, 20], [900, 30], [2500, 50], [0.25, 0.5], [0.04, 0.2], [1.44, 1.2], [0.81, 0.9], [0.09, 0.3]]);
        return A('√' + z(k[0]), k[1], z(k[1]) + ' · ' + z(k[1]) + ' = ' + z(k[0]) + ' → √' + z(k[0]) + ' = ' + z(k[1]) + '.', '', 'k-wurzel');
      case 6: {
        var m = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 1.5, 2.5, 3.2, 4.5, 7.5]); e = r(2, 5);
        if (muenze()) return A(z(m) + ' · 10' + HOCH[e], m * Math.pow(10, e), '· 10' + HOCH[e] + ' heißt: Komma ' + e + ' Stellen nach rechts → ' + z(m * Math.pow(10, e)) + '.', '', 'k-zehnerpot');
        if (m < 1.5 || m === Math.round(m)) m = pick([1.5, 2.5, 3.2, 4.5, 7.5]);
        return A(z(m * Math.pow(10, e)) + ' = ' + z(m) + ' · 10^?', e, 'Von ' + z(m) + ' bis ' + z(m * Math.pow(10, e)) + ' wandert das Komma ' + e + ' Stellen nach rechts → 10' + HOCH[e] + '.', '', 'k-zehnerpot');
      }
      case 7: t = pick(TRIPEL);
        return A('Rechtwinkliges Dreieck: a = ' + t[0] + ' cm, b = ' + t[1] + ' cm.\nWie lang ist die Hypotenuse c?', t[2],
          'c² = a² + b² = ' + t[0] * t[0] + ' + ' + t[1] * t[1] + ' = ' + t[2] * t[2] + ' → c = √' + t[2] * t[2] + ' = ' + t[2] + ' cm.', 'cm', 'k-pyth');
      default: t = pick(TRIPEL); k = muenze();
        return A('Rechtwinkliges Dreieck: c = ' + t[2] + ' cm (Hypotenuse), a = ' + t[k ? 0 : 1] + ' cm.\nWie lang ist b?', t[k ? 1 : 0],
          'b² = c² − a² = ' + t[2] * t[2] + ' − ' + t[k ? 0 : 1] * t[k ? 0 : 1] + ' = ' + t[k ? 1 : 0] * t[k ? 1 : 0] + ' → b = ' + t[k ? 1 : 0] + ' cm.', 'cm', 'k-pyth');
    }
  }

  var ALT = R.BEREICHE;
  R.BEREICHE = {
    pm: { name: 'Plus & Minus', kurz: '＋ −', f: ALT.pm.f, ab: 1, start: { 1: 3, 2: 4, 3: 4, 4: 5 }, stufen: ALT.pm.stufen },
    md: { name: 'Mal & Geteilt', kurz: '· :', f: ALT.md.f, ab: 1, start: { 1: 2, 2: 3, 3: 4, 4: 4 }, stufen: ALT.md.stufen },
    ps: { name: 'Punkt vor Strich', kurz: '( )', f: vorrang, ab: 1, start: { 1: 1, 2: 3, 3: 4, 4: 5 },
      stufen: ['erst mal, dann plus', 'mal, geteilt und minus', 'Klammer zuerst', 'Klammer mit minus und geteilt', 'zwei Punktrechnungen', 'zwei Klammern', 'alles gemischt', 'Klammer mit Punkt vor Strich'] },
    dez: { name: 'Kommazahlen', kurz: '0,5', f: komma, ab: 1, start: { 1: 1, 2: 3, 3: 4, 4: 5 },
      stufen: ['Zehntel', 'Komma unter Komma', 'mal 10, 100, 1000', 'durch 10, 100, 1000', 'Kommazahl mal Zahl', 'Ergänzen', 'Komma mal Komma', 'durch eine Kommazahl'] },
    bruch: { name: 'Brüche', kurz: '½', f: brueche, ab: 1, start: { 1: 1, 2: 3, 3: 4, 4: 5 }, bis: { 1: 6 },
      stufen: ['Hälfte, Drittel, Viertel von', 'Bruchteil von einer Zahl', 'Kürzen', 'Erweitern', 'gleicher Nenner', 'Bruch als Kommazahl', 'verschiedene Nenner', 'Malnehmen und Teilen'] },
    geo: { name: 'Maße & Flächen', kurz: 'cm²', f: masse, ab: 1, start: { 1: 1, 2: 3, 3: 4, 4: 5 }, bis: { 1: 7, 2: 7 },
      stufen: ['km, m, cm, mm', 'kg, g, Liter, Stunden', 'Umfang', 'Fläche', 'm², dm², cm², a, ha', 'Dreieck', 'Quader und Würfel', 'Kreis'] },
    proz: { name: 'Prozent', kurz: '%', f: prozente, ab: 2, start: { 2: 1, 3: 2, 4: 3 }, bis: { 2: 6 },
      stufen: ['50 %, 25 %, 10 %', '20 %, 5 %, 75 %, 1 %', 'Wie viel Prozent?', 'Rabatt: wie viel sparst du?', 'Neuer Preis', 'Grundwert (100 %)', 'Zinsen', 'Um wie viel Prozent?'] },
    schluss: { name: 'Schlussrechnung', kurz: '3→1→5', f: schluss, ab: 2, start: { 2: 1, 3: 3, 4: 4 },
      stufen: ['auf 1 schließen', 'über 1 auf viele', 'mit Komma', 'Weg und Zeit', 'mehr → weniger (indirekt)', 'indirekt', 'direkt oder indirekt?', 'Rezepte umrechnen'] },
    gl: { name: 'Gleichungen', kurz: 'x', f: gleichung, ab: 2, start: { 2: 1, 3: 3, 4: 4 }, bis: { 2: 6 },
      stufen: ['x + 7 = 15', 'x − 4 = 9', '3x = 21', 'x : 4 = 6', '2x + 5 = 17', '3x − 4 = 11', 'x auf beiden Seiten', 'mit Klammer'] },
    neg: { name: 'Minus-Zahlen', kurz: '−3', f: negativ, ab: 3, start: { 3: 1, 4: 3 },
      stufen: ['über die Null', 'im Minus rechnen', 'minus minus', 'plus minus', 'malnehmen', 'teilen', 'Punkt vor Strich', 'Hochzahlen'] },
    pot: { name: 'Potenzen & Wurzeln', kurz: 'x²', f: potenz, ab: 3, start: { 3: 1, 4: 2 },
      stufen: ['Quadratzahlen', 'Wurzeln', 'hoch 3 und Zehnerpotenzen', 'große Quadrate', 'schwierige Wurzeln', 'Zehnerpotenzen', 'Pythagoras: c', 'Pythagoras: Kathete'] }
  };
})();
