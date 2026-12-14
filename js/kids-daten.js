/* Kopffit Kids – Rechtschreibung für die AHS-Unterstufe (amtliche Regeln, österreichische Wörter wie Jänner, Jause, Hausübung).
   Zeilen wie in daten.js: „richtig|falsch#Tipp@regel“, Lückensätze „Satz mit ___|richtig|falsch#Tipp@regel“.
   „== 3“ heißt: die folgenden Zeilen erst ab der 3. Klasse. Eine Eselsbrücke zum einzelnen Wort steht im Tipp nach „Merk:“.
   Ersetzt window.TEXTE und legt window.KATEGORIEN fest (Reihenfolge = Reihenfolge der Kacheln). */
(function () {
  'use strict';

  // Lernwörter: Welche Schreibweise ist richtig?
  var WOERTER = `
vielleicht|vieleicht|fielleicht#viel + leicht → zwei l. Merk: Vielleicht ist es viel leicht.@k-zusammen
plötzlich|plözlich|plötzlig#Kurzes ö → tz, am Ende -lich.@k-ck-tz
endlich|entlich#Kommt von „Ende“ → end.@k-endent
eigentlich|eigendlich#eigen + t + lich – mit t, wie hoffentlich.@k-merkwort
nämlich|nähmlich#Ohne h. Merk: Wer nämlich mit h schreibt, ist dämlich.@k-dehnung
wahrscheinlich|warscheinlich#Von „wahr“ (mit h) + scheinlich.@k-zusammen
ziemlich|ziehmlich#Ohne h: ziem-lich.@k-merkwort
gefährlich|gefärlich#Von „Gefahr“ – mit h, a wird zu ä.@k-umlaut
Fahrrad|Farrad|Fahrad#fahren (mit h) + Rad → Fahrrad.@k-zusammen
Geburtstag|Geburztag|Geburtztag#Geburt + s + Tag.@k-zusammen
Mittwoch|Mitwoch#Die Mitte der Woche → tt.@k-zusammen
Mittag|Mitag#Mitte + Tag → tt.@k-zusammen
Donnerstag|Donerstag#Vom Donner – nn.@k-doppel
Weihnachten|Weinachten#Mit h: die geweihte Nacht.@k-zusammen
Jänner|Jenner#In Österreich heißt der erste Monat Jänner – mit ä.@k-merkwort
sechzehn|sechszehn#Bei 16 und 60 fällt das s weg: sechzehn, sechzig.@k-merkwort
sechzig|sechszig#Ohne s: sechzig (wie sechzehn).@k-merkwort
siebzehn|siebenzehn#Bei 17 und 70 fällt -en weg: siebzehn, siebzig.@k-merkwort
Maschine|Maschiene#Fremdwort: langes i ohne e.@k-ie
Kino|Kieno#Fremdwort: i ohne e.@k-ie
Tiger|Tieger#Fremdwort: i ohne e.@k-ie
Igel|Iegel#Ausnahme: langes i ohne e. Merk: Der Igel hat Stacheln, aber kein e.@k-ie
Spiel|Spil#Langes i → ie.@k-ie
Brief|Brif#Langes i → ie.@k-ie
ihr|ier|hir#ihr, ihm, ihn, ihnen – mit ih.@k-ie
Mathematik|Matematik|Mathematick#th wie in Theater, am Ende -ik ohne ck.@k-fremd
Gymnasium|Gimnasium|Gymnasiom#y wie in Gymnastik.@k-fremd
Biologie|Biologi#Endet auf -ie wie Chemie oder Energie.@k-fremd
Computer|Kompjuter#Englisches Wort: Computer.@k-fremd
Hobby|Hobbi|Hoby#Englisch: bb und y am Ende.@k-fremd
Handy|Händy|Hendy#Mit a, am Ende y.@k-fremd
interessant|intressant|interesant#Von Interesse – In-te-res-sant mit ss.@k-fremd
Interesse|Intresse|Interese#In-te-res-se. Merk: Interesse hat „esse“ am Ende – wie Adresse.@k-fremd
Adresse|Addresse|Adrese#Ein d, zwei s.@k-fremd
Toilette|Toillette|Toilete#Toi-let-te: ein l, zwei t.@k-fremd
Restaurant|Restorant|Restaurang#Französisch: au gesprochen wie o.@k-fremd
Garage|Garasche|Garahge#Französisch: g gesprochen wie sch.@k-fremd
Kaffee|Kafee|Kaffe#ff und ee. Merk: Kaffee wie Tee – mit ee.@k-merkwort
Paket|Packet#Langes e → kein ck.@k-doppel
Lehrerin|Lererin|Leherin#Von „lehren“ – mit h nach dem e.@k-dehnung
Fehler|Feler#Mit h.@k-dehnung
Uhr|Ur#Die Uhr mit h (Ur- ohne h heißt uralt).@k-dehnung
Zahl|Zal#Mit h vor l.@k-dehnung
wohnen|wonen#Mit h vor n.@k-dehnung
Schule|Schuhle#Ohne h!@k-dehnung
Ferien|Fehrien#Ohne h: Fe-ri-en.@k-dehnung
Turnsaal|Turnsal#Saal mit aa.@k-dehnung
Erdbeere|Ertbeere|Erdbere#Erde → d, Beere → ee.@k-verl
Mädchen|Medchen|Mätchen#Von „Magd“: a wird zu ä, das d bleibt.@k-umlaut
Gebäude|Gebeude#Von bauen → äu.@k-umlaut
Ecke|Eke|Ekke#Kurzes e → ck (nie kk).@k-ck-tz
Katze|Kaze|Kazze#Kurzes a → tz (nie zz).@k-ck-tz
Herz|Hertz#Nach r nie tz.@k-ck-tz
Onkel|Onckel#Nach n nie ck.@k-ck-tz
Sonne|Sone#Kurzes o → nn.@k-doppel
Himmel|Himel#Kurzes i → mm.@k-doppel
Zimmer|Zimer#Kurzes i → mm.@k-doppel
Kaugummi|Kaugumi#Gummi mit mm.@k-doppel
Vogel|Fogel#Vogel mit V.@k-vf
voll|foll#voll mit v.@k-vf
verlieren|ferlieren#Vorsilbe ver- immer mit v.@k-vf
Fernseher|Vernseher#fern mit f – das ist keine Vorsilbe ver-.@k-vf
Ergebnis|Ergebniss#-nis mit einem s (Ergebnisse).@nis
Zeugnis|Zeugniss#-nis mit einem s (Zeugnisse).@nis
Geheimnis|Geheimniss#-nis mit einem s (Geheimnisse).@nis
Fuchs|Fuks|Fux#chs wie in sechs, wachsen, Dachs.@k-merkwort
== 3
Rhythmus|Rythmus|Rhytmus#Zweimal h: Rh am Anfang, th in der Mitte. Merk: Ohne seine zwei h kommt der Rhythmus aus dem Takt.@k-fremd
Physik|Füsik|Physick#ph = f, y = ü.@k-fremd
Chemie|Kemie|Chemi#ch am Anfang, -ie am Ende.@k-fremd
Philosophie|Filosofie|Philosofie#Zweimal ph.@k-fremd
Theater|Teater|Theather#th am Anfang.@k-fremd
Diskussion|Diskusion|Diskußion#ss vor -ion.@k-fremd
Atmosphäre|Atmosfäre|Athmosphäre#ph und ä.@k-fremd
Sympathie|Sympatie|Simpathie#y und th.@k-fremd
Intelligenz|Inteligenz|Intelligens#ll und -enz.@k-fremd
Karriere|Kariere|Karriehre#rr und ie.@k-fremd
Terrasse|Terasse|Terrase#rr und ss.@k-fremd
Hygiene|Hygene|Hügiene#y und ie.@k-fremd
Ingenieur|Ingeneur|Inschenieur#Französisch: -ieur.@k-fremd
Medizin|Medizien#Fremdwort: i ohne e.@k-fremd
Grammatik|Gramatik|Grammatick#mm, am Ende -ik.@k-fremd
Akkusativ|Akusativ|Akkusatif#kk, am Ende v.@k-fremd
Adjektiv|Adjektif|Atjektiv#Am Ende v.@k-fremd
Präposition|Preposition#prä- (= vor) mit ä.@k-fremd
Hypotenuse|Hypothenuse#Ohne h nach dem t! Merk: Die Hypotenuse hat kein th – nur die Kathete.@k-fremd
Kathete|Katete#th wie in Theater.@k-fremd
Parallele|Paralele|Parralele#Merk: In „parallel“ stehen die zwei l parallel nebeneinander.@k-fremd
Zylinder|Zilinder|Züllinder#y in der ersten Silbe.@k-fremd
Pyramide|Piramide|Püramide#y gesprochen wie ü.@k-fremd
Standard|Standart#Endet auf -d.@k-fremd
Reparatur|Reperatur#Von „reparieren“: Re-pa-ra-tur.@k-fremd
voraussichtlich|vorraussichtlich#voraus = vor + aus → nur ein r.@k-zusammen
Voraussetzung|Vorraussetzung#vor + aus → nur ein r.@k-zusammen
Schifffahrt|Schiffahrt#Schiff + Fahrt → drei f.@k-zusammen
endgültig|entgültig#Gilt bis zum Ende → end.@k-endent
Entschuldigung|Endschuldigung#Vorsilbe ent-.@k-endent
tatsächlich|tatsechlich|tatsächlig#Von „Tatsache“ → ä.@k-umlaut
Erlebnis|Erlebniss#-nis mit einem s (Erlebnisse).@nis
`;

  // Welcher Buchstabe fehlt? „Wort mit _|richtig|falsch“
  var LUECKE = `
Han_|d|t#Verlängern: die Hände → d.@k-verl
Ber_|g|k#Verlängern: die Berge → g.@k-verl
Kor_|b|p#Verlängern: die Körbe → b.@k-verl
Wal_|d|t#Verlängern: die Wälder → d.@k-verl
Zu_|g|k#Verlängern: die Züge → g.@k-verl
Kin_|d|t#Verlängern: die Kinder → d.@k-verl
Bil_|d|t#Verlängern: die Bilder → d.@k-verl
gel_|b|p#Verlängern: der gelbe Ball → b.@k-verl
run_|d|t#Verlängern: der runde Tisch → d.@k-verl
kal_|t|d#Verlängern: die kalte Suppe → t.@k-verl
Mun_|d|t#Verlängern: die Münder → d.@k-verl
Sie_|b|p#Verlängern: die Siebe → b.@k-verl
Ta_|g|k#Verlängern: die Tage → g.@k-verl
Stran_|d|t#Verlängern: die Strände → d.@k-verl
gesun_|d|t#Verlängern: ein gesundes Kind → d.@k-verl
klu_|g|k#Verlängern: ein kluges Kind → g.@k-verl
Flu_zeug|g|k#Von „fliegen“ → g.@k-verl
Pfer_|d|t#Verlängern: die Pferde → d.@k-verl
Schran_|k|g#Verlängern: die Schränke → k.@k-verl
H_user|äu|eu#Von Haus → äu.@k-umlaut
B_me|äu|eu#Von Baum → äu.@k-umlaut
l_ft|äu|eu#Von laufen → äu.@k-umlaut
M_se|äu|eu#Von Maus → äu.@k-umlaut
tr_men|äu|eu#Von Traum → äu.@k-umlaut
F_er|eu|äu#Kein verwandtes Wort mit au → eu.@k-umlaut
Fr_nd|eu|äu#Kein verwandtes Wort mit au → eu.@k-umlaut
h_te|eu|äu#Kein verwandtes Wort mit au → eu.@k-umlaut
G_ste|ä|e#Von Gast → ä.@k-umlaut
k_lter|ä|e#Von kalt → ä.@k-umlaut
W_lder|ä|e#Von Wald → ä.@k-umlaut
H_nde|ä|e#Von Hand → ä.@k-umlaut
schl_ft|ä|e#Von schlafen → ä.@k-umlaut
w_rmer|ä|e#Von warm → ä.@k-umlaut
_rmel|Ä|E#Von Arm → Ä.@k-umlaut
F_lder|e|ä#Von Feld – kein a → e.@k-umlaut
F_nster|e|ä#Kein verwandtes Wort mit a → e.@k-umlaut
Sp_gel|ie|i#Langes i → meistens ie.@k-ie
W_se|ie|i#Langes i → ie.@k-ie
T_r|ie|i#Langes i → ie.@k-ie
K_no|i|ie#Fremdwort → nur i.@k-ie
Kl_ma|i|ie#Fremdwort → nur i.@k-ie
Fabr_k|i|ie#Fremdwort → nur i.@k-ie
So_e|nn|n#Kurzes o → nn.@k-doppel
Ha_er|mm|m#Kurzes a → mm (Hammer).@k-doppel
Na_e|m|mm#Langes a → nur ein m.@k-doppel
Te_er|ll|l#Kurzes e → ll (Teller).@k-doppel
Ka_e|tz|z#Kurzes a → tz.@k-ck-tz
Sa_|tz|z#Kurzes a → tz.@k-ck-tz
Pla_|tz|z#Kurzes a → tz.@k-ck-tz
Hi_e|tz|z#Kurzes i → tz.@k-ck-tz
Hei_ung|z|tz#Nach ei nie tz.@k-ck-tz
Kreu_|z|tz#Nach eu nie tz.@k-ck-tz
Schmer_|z|tz#Nach r nie tz.@k-ck-tz
Pil_|z|tz#Nach l nie tz.@k-ck-tz
Glü_|ck|k#Kurzes ü → ck.@k-ck-tz
Zu_er|ck|k#Kurzes u → ck.@k-ck-tz
We_er|ck|k#Kurzes e → ck.@k-ck-tz
Ban_|k|ck#Nach n nie ck.@k-ck-tz
Mar_t|k|ck#Nach r nie ck.@k-ck-tz
_ogel|V|F#Vogel mit V.@k-vf
_ater|V|F#Vater mit V.@k-vf
_ahne|F|V#Fahne mit F.@k-vf
_ier|v|f#vier mit v.@k-vf
_ergessen|v|f#Vorsilbe ver- immer mit v.@k-vf
_orbei|v|f#vor- immer mit v.@k-vf
_ertig|f|v#fertig mit f – keine Vorsilbe.@k-vf
_ernsehen|F|V#fern mit f – nicht ver-.@k-vf
== 3
Kla_ier|v|w#Klavier: v gesprochen wie w.@k-vf
Ner_en|v|w#Nerven: v gesprochen wie w.@k-vf
Ph_sik|y|ü|i#y gesprochen wie ü.@k-fremd
Z_linder|y|i|ü#y gesprochen wie ü.@k-fremd
_ilosophie|Ph|F#ph statt f.@k-fremd
Theor_|ie|i#-ie am Ende.@k-fremd
Karr_ere|ie|i#Karriere mit ie.@k-fremd
Atmosph_re|ä|e#Atmosphäre mit ä.@k-fremd
Hypo_enuse|t|th#Hypotenuse ohne h!@k-fremd
Ka_ete|th|t#Kathete mit th.@k-fremd
P_ramide|y|i|ü#Pyramide mit y.@k-fremd
`;

  // s, ss oder ß? „Wort mit _|richtig#Tipp“
  var SZ = `
Stra_e|ß#Langes a → ß.
Fu_ball|ß#Fuß: langes u → ß.
gro_|ß#Langes o → ß.
Gru_|ß#Langes u → ß.
Grö_e|ß#Langes ö → ß.
Sü_igkeit|ß#Langes ü → ß.
a_|ß#aß (von essen): langes a → ß.
hei_|ß#Nach ei → ß.
drau_en|ß#Nach au → ß.
bei_en|ß#Nach ei → ß.
rei_en|ß#Nach ei → ß.
Wa_er|ss#Kurzes a → ss.
Schlo_|ss#Kurzes o → ss.
Flu_|ss#Kurzes u → ss.
Ta_e|ss#Kurzes a → ss.
Kla_e|ss#Kurzes a → ss.
Schlü_el|ss#Kurzes ü → ss.
e_en|ss#Kurzes e → ss.
Ri_|ss#Kurzes i → ss.
mü_en|ss#Kurzes ü → ss.
wi_en|ss#Kurzes i → ss.
la_en|ss#Kurzes a → ss.
Nu_|ss#Kurzes u → ss.
Fa_|ss#Kurzes a → ss.
Schü_el|ss#Kurzes ü → ss.
Ha_e|s#Weiches, summendes s → s.
Glä_er|s#Glas – Gläser: weiches s → s.
Hau_|s#Verlängern: Häuser – weiches s → s.
Mau_|s#Verlängern: Mäuse – weiches s → s.
Gra_|s#Verlängern: Gräser → s.
Rie_e|s#Weiches s → s.
Bu_|s#Ausnahme: der Bus mit einem s (aber: die Busse).
Mu_ik|s#Fremdwort, weiches s → s.
Pin_el|s#Nach n → s.
== 3
gewi_|ss#Kurzes i → ss.
Bewu_tsein|ss#bewusst: kurzes u → ss.
Verhältni_|s#-nis: nur ein s.
au_erdem|ß#Nach au → ß.
schlie_lich|ß#Langes ie → ß.
Ma_stab|ß#Maß: langes a → ß.
Mi_verständnis|ss#Vorsilbe miss- mit ss.
mi_trauen|ss#Vorsilbe miss- mit ss.
Prei_|s#Verlängern: Preise → s.
hä_lich|ss#Kurzes ä → ss.
Schlu_|ss#Kurzes u → ss.
blo_|ß#Langes o → ß.
`;

  // Groß oder klein? „Satz mit ___|richtig|falsch#Tipp@regel“
  var GROSS = `
Beim ___ bin ich ganz still.|Lesen|lesen#„beim“ macht aus dem Verb ein Nomen → groß.@k-nominal
Das ___ macht mir Spaß.|Schwimmen|schwimmen#„das“ davor → Nomen → groß.@k-nominal
Zum ___ brauche ich einen Stift.|Zeichnen|zeichnen#„zum“ (= zu dem) → groß.@k-nominal
Ich mag das ___ nicht.|Warten|warten#„das“ davor → groß.@k-nominal
Beim ___ muss man aufpassen.|Radfahren|radfahren#„beim“ → groß und zusammen: das Radfahren.@k-nominal
Ich freue mich aufs ___.|Wiedersehen|wiedersehen#„aufs“ (= auf das) → groß.@k-nominal
Ich wünsche dir alles ___!|Gute|gute#„alles“ + Wie-Wort → groß.@k-etwas
Er hat nichts ___ erzählt.|Neues|neues#„nichts“ + Wie-Wort → groß.@k-etwas
Ich habe etwas ___ gesehen.|Lustiges|lustiges#„etwas“ + Wie-Wort → groß.@k-etwas
Sie hat viel ___ erzählt.|Interessantes|interessantes#„viel“ + Wie-Wort → groß.@k-etwas
Das ___ an den Ferien ist das Ausschlafen.|Schönste|schönste#„das“ + Wie-Wort ohne Nomen danach → groß.@k-etwas
Wir treffen uns heute ___.|Abend|abend#heute + Tageszeit → groß: heute Abend.@k-zeit
Gestern ___ hat es geschneit.|Abend|abend#gestern + Tageszeit → groß.@k-zeit
Ich gehe ___ früh ins Bett.|abends|Abends#Mit -s am Ende → klein: abends.@k-zeit
Am ___ haben wir Turnen.|Montag|montag#am + Wochentag → groß.@k-zeit
Wir haben ___ Turnen.|montags|Montags#Mit -s am Ende → klein: montags.@k-zeit
Am ___ war es kalt.|Morgen|morgen#am + Tageszeit → groß.@k-zeit
Kannst du mir ___ helfen?|morgen|Morgen#morgen (= am nächsten Tag) → klein.@k-zeit
Zu ___ gibt es Schnitzel.|Mittag|mittag#„zu Mittag“ → groß.@k-zeit
Wir haben am ___ frei.|Nachmittag|nachmittag#am + Tageszeit → groß.@k-zeit
Die ___ ist sehr hoch.|Brücke|brücke#Artikel „die“ → Nomen → groß.@k-nomen
Meine ___ ist sehr nett.|Lehrerin|lehrerin#„meine“ steht vor einem Nomen → groß.@k-nomen
Die ___ war schwierig.|Prüfung|prüfung#Endung -ung → immer groß.@k-nomen
Die ___ der Kinder war groß.|Freude|freude#„die Freude“ – ein Nomen → groß.@k-nomen
Ich ___ gern Fußball.|spiele|Spiele#Was tust du? Ein Verb → klein.@k-nomen
Der Hund ist sehr ___.|schnell|Schnell#Wie ist er? Ein Wie-Wort → klein.@k-nomen
Ich habe ___ Hunger.|großen|Großen#Wie-Wort vor dem Nomen → klein.@k-nomen
Die ___ war lustig.|Klassenfahrt|klassenfahrt#„die“ davor → Nomen → groß.@k-nomen
Er kommt ___ zu spät.|immer|Immer#„der, die, das“ passt nicht davor → klein.@k-nomen
Mit ___ Grüßen|freundlichen|Freundlichen#Wie-Wort vor dem Nomen → klein.@k-nomen
== 3
Sie ist die ___ in der Klasse.|Schnellste|schnellste#„die“ + Wie-Wort ohne Nomen danach → groß.@k-etwas
Er läuft am ___.|schnellsten|Schnellsten#„am …sten“ (Wie läuft er?) → klein.@k-sonder
Es tut mir ___.|leid|Leid#„leidtun“ → klein: Es tut mir leid.@k-sonder
Ich fahre gern ___.|Rad|rad#„Rad fahren“: Rad ist ein Nomen → groß und getrennt.@k-sonder
Im ___ und Ganzen war es schön.|Großen|großen#Feste Wendung: im Großen und Ganzen → groß.@k-sonder
Jetzt habe ich es schwarz auf ___.|weiß|Weiß#Feste Wendung: schwarz auf weiß → klein.@k-sonder
Wir fahren ans ___ Meer.|Schwarze|schwarze#Name eines Meeres → groß: das Schwarze Meer.@k-sonder
Das ___ fällt mir schwer.|Stillsitzen|stillsitzen#„das“ macht die Wortgruppe zum Nomen → groß und zusammen.@k-nominal
Frau Huber, haben ___ morgen Zeit?|Sie|sie#Höfliche Anrede → groß.@k-anrede
Ich danke ___ für Ihre Hilfe, Herr Gruber.|Ihnen|ihnen#Höfliche Anrede → groß.@k-anrede
Die Kinder sagen, ___ kommen später.|sie|Sie#Gemeint sind die Kinder (mehrere Personen) → klein.@k-anrede
Können ___ mir bitte helfen, Herr Doktor?|Sie|sie#Höfliche Anrede → groß.@k-anrede
`;

  // das oder dass? „Satz mit ___|richtig#Tipp“ (ohne Tipp gilt der allgemeine)
  var DASS_TIPP = 'Kann man „dieses“, „jenes“ oder „welches“ einsetzen, schreibt man „das“. Sonst „dass“ – es verbindet zwei Sätze.';
  var DASS = `
Ich hoffe, ___ du kommst.|dass
___ Buch gehört mir.|Das#„Dieses Buch“ passt → Das.
Ich glaube, ___ es morgen regnet.|dass
Das Buch, ___ ich lese, ist spannend.|das#„welches“ passt → das.
___ ist mein Fahrrad.|Das#„Dieses“ passt → Das.
Mama sagt, ___ wir leise sein sollen.|dass
Das Spiel, ___ wir gespielt haben, war lustig.|das#„welches“ passt → das.
Ich freue mich, ___ du da bist.|dass
Siehst du ___ Haus dort?|das#„dieses Haus“ passt → das.
Es ist schön, ___ die Sonne scheint.|dass
Das Kind, ___ dort spielt, ist mein Bruder.|das#„welches“ passt → das.
Ich finde, ___ Mathe Spaß macht.|dass
___ habe ich nicht gewusst.|Das#„Dieses“ passt → Das.
Er hat gesagt, ___ er später kommt.|dass
___ ist aber nett von dir!|Das#„Dieses“ passt → Das.
Weißt du, ___ morgen keine Schule ist?|dass
Das Lied, ___ wir singen, kenne ich.|das#„welches“ passt → das.
Ich weiß, ___ er schon zu Hause ist.|dass
Kennst du ___ Spiel?|das#„dieses Spiel“ passt → das.
Hoffentlich merkt keiner, ___ ich nervös bin.|dass
== 3
Es ist wichtig, ___ man genug schläft.|dass
___ du so gut gelernt hast, freut mich.|Dass#„Dieses“ passt nicht → Dass.
Ich bin so müde, ___ ich gleich einschlafe.|dass
Er lief so schnell, ___ ihn niemand einholte.|dass
Das Problem, ___ uns beschäftigt, ist schwierig.|das#„welches“ passt → das.
Es war das erste Mal, ___ ich so etwas gesehen habe.|dass
Das Mädchen, ___ neben mir sitzt, heißt Lena.|das#„welches“ passt → das.
Ohne ___ wir es merkten, wurde es dunkel.|dass
Anstatt ___ er hilft, schaut er nur zu.|dass
Er sagte, ___ Buch sei spannend.|das#„dieses Buch“ passt → das.
Es ist ein Spiel, ___ allen gefällt.|das#„welches“ passt → das.
Ich hoffe, ___ das Wetter hält.|dass
`;

  // Ähnliche Wörter: „Satz mit ___|richtig|falsch#Tipp@regel“
  var AEHNLICH = `
Ich warte ___ einer Stunde.|seit|seid#Es geht um Zeit → seit.@k-seit
___ ihr schon fertig?|Seid|Seit#Von „sein“: ihr seid.@k-seit
Ihr ___ meine besten Freunde.|seid|seit#Von „sein“: ihr seid.@k-seit
Kommst du morgen ___?|wieder|wider#wieder = noch einmal.@k-wieder
Das ist wirklich ___!|wahr|war#wahr = es stimmt.@k-wahr
Gestern ___ ich krank.|war|wahr#war = von „sein“ (vorbei).@k-wahr
Ich habe ___ gelernt.|viel|fiel#viel = eine Menge.@k-viel
Das Glas ___ auf den Boden.|fiel|viel#fiel = von „fallen“.@k-viel
Ich rufe dich an, ___ ich zu Hause bin.|wenn|wen#wenn = sobald oder falls.@k-den
___ hast du gesehen?|Wen|Wenn#Wen? – Frage nach einer Person.@k-den
Ich kenne ___ Mann dort.|den|denn#den = Begleiter vor dem Nomen.@k-den
Ich gehe heim, ___ es ist spät.|denn|den#denn = weil.@k-den
Der Käfer ist ___.|tot|tod#Wie ist er? → tot (Wie-Wort mit t).@k-tot
Ich gebe ___ den Ball.|ihm|im#Wem? → ihm.@k-ihm
Wir spielen ___ Garten.|im|ihm#Wo? → im (= in dem).@k-ihm
Ich sehe ___ jeden Tag.|ihn|in#Wen? → ihn.@k-ihm
Wir gehen ___ den Park.|in|ihn#Wohin? → in.@k-ihm
Lies bitte die nächste ___.|Seite|Saite#Seite im Buch.@k-gleich
Die Gitarre hat sechs ___.|Saiten|Seiten#Saiten hat ein Instrument.@k-gleich
Im Sommer fahren wir ans ___.|Meer|mehr#das Meer = viel Wasser.@k-gleich
Ich möchte ___ Eis!|mehr|Meer#mehr = eine größere Menge.@k-gleich
Lisa ___ ein Bild.|malt|mahlt#malen = mit Farben.@k-gleich
Die Mühle ___ das Korn.|mahlt|malt#mahlen = klein machen.@k-gleich
Wir wohnen in der ___.|Stadt|statt#die Stadt = viele Häuser.@k-gleich
Ich trinke Tee ___ Kakao.|statt|Stadt#statt = anstelle von.@k-gleich
Der ___ schwimmt im Meer.|Wal|Wahl#Wal = großes Tier.@k-gleich
Morgen ist die ___ zum Klassensprecher.|Wahl|Wal#Wahl = wählen.@k-gleich
Er ist größer ___ ich.|als|wie#Ungleich → als.@k-als
Sie ist so groß ___ ich.|wie|als#Gleich → wie.@k-als
Ich bin älter ___ du.|als|wie#Ungleich → als.@k-als
Der Hund ist so schnell ___ der Wind.|wie|als#Gleich → wie.@k-als
== 3
Das war ein ___spruch.|Wider|Wieder#Widerspruch = Gegenrede → wider.@k-wieder
Auf ___sehen!|Wieder|Wider#wiedersehen = noch einmal sehen.@k-wieder
Er hat sich ___setzt.|wider|wieder#sich widersetzen = sich dagegen wehren.@k-wieder
Nach seinem ___ waren alle traurig.|Tod|Tot#der Tod = ein Nomen → d.@k-tot
Ich bin ___müde.|tod|tot#todmüde: „Tod“ macht stärker → d.@k-tot
Der Film war ___langweilig.|tod|tot#todlangweilig: „Tod“ macht stärker → d.@k-tot
Er macht eine ___ als Tischler.|Lehre|Leere#Lehre = Ausbildung (lehren).@k-gleich
Im Kühlschrank herrscht gähnende ___.|Leere|Lehre#Leere = leer sein.@k-gleich
Wir singen ein ___.|Lied|Lid#Lied = zum Singen.@k-gleich
Mir ist etwas ins Augen___ gekommen.|lid|lied#Lid = am Auge.@k-gleich
Er macht eine böse ___.|Miene|Mine#Miene = Gesichtsausdruck.@k-gleich
Die Bleistift___ ist abgebrochen.|mine|miene#Mine = im Stift.@k-gleich
Ich ___ es nicht.|weiß|weis#Von „wissen“: ich weiß (langes ei → ß).@k-gleich
Mein Bruder ist größer ___ mein Vater.|als|wie#Ungleich → als.@k-als
`;

  // Beistrich oder nicht? „Satz mit ___|ja/nein#Tipp@regel“ – ___ ist die Stelle
  var KOMMA = `
Ich glaube___ dass es regnet.|ja#Vor „dass“ steht ein Beistrich.@k-komma-neben
Ich komme mit___ weil ich Zeit habe.|ja#Vor „weil“ steht ein Beistrich.@k-komma-neben
Er lacht___ weil der Film lustig ist.|ja#Vor „weil“ steht ein Beistrich.@k-komma-neben
Ich weiß nicht___ ob er kommt.|ja#Vor „ob“ steht ein Beistrich.@k-komma-neben
Wenn es regnet___ bleiben wir zu Hause.|ja#Der Nebensatz mit „wenn“ wird abgetrennt.@k-komma-neben
Das ist der Hund___ der so laut bellt.|ja#Vor „der“ (= welcher) beginnt ein Nebensatz.@k-komma-neben
Ich bin froh___ dass du da bist.|ja#Vor „dass“ steht ein Beistrich.@k-komma-neben
Wir essen Äpfel___ Birnen und Bananen.|ja#Aufzählung: Beistrich statt „und“.@k-komma-auf
Wir essen Äpfel, Birnen___ und Bananen.|nein#Vor „und“ in einer Aufzählung steht kein Beistrich.@k-komma-auf
Ich spiele gern Fußball___ und Tennis.|nein#„und“ verbindet zwei Wörter → kein Beistrich.@k-komma-auf
Wir gehen ins Kino___ oder ins Schwimmbad.|nein#„oder“ verbindet → kein Beistrich.@k-komma-auf
In meiner Tasche sind Hefte___ Bücher und Stifte.|ja#Aufzählung: Beistrich statt „und“.@k-komma-auf
Mama___ kommst du bitte?|ja#Die Anrede wird mit Beistrich abgetrennt.@k-komma-anrede
Komm schnell___ Tim!|ja#Anrede am Ende → Beistrich davor.@k-komma-anrede
Ja___ das stimmt.|ja#Nach „Ja“ oder „Nein“ am Anfang: Beistrich.@k-komma-anrede
Hurra___ wir haben Ferien!|ja#Nach einem Ausruf: Beistrich.@k-komma-anrede
Ich bin müde___ aber ich will noch spielen.|ja#Vor „aber“ steht immer ein Beistrich.@k-komma-gegen
Er ist nicht faul___ sondern müde.|ja#Vor „sondern“ steht immer ein Beistrich.@k-komma-gegen
Lisa ist größer___ als Tom.|nein#Vergleich mit „als“ ohne eigenes Verb → kein Beistrich.@k-komma-kein
Meine Schwester___ spielt Klavier.|nein#Wer? und was tut er? trennt man nie mit Beistrich.@k-komma-kein
Am Montag___ haben wir Turnen.|nein#Kein Nebensatz, keine Aufzählung → kein Beistrich.@k-komma-kein
== 3
Ich gehe in die Schule___ um zu lernen.|ja#„um … zu“ → Beistrich.@k-komma-zu
Er ging weg___ ohne sich zu verabschieden.|ja#„ohne … zu“ → Beistrich.@k-komma-zu
Statt zu lernen___ spielte er Computer.|ja#„statt … zu“ → Beistrich.@k-komma-zu
Obwohl es kalt war___ gingen wir baden.|ja#Der Nebensatz mit „obwohl“ wird abgetrennt.@k-komma-neben
Nachdem wir gegessen hatten___ spielten wir.|ja#Der Nebensatz mit „nachdem“ wird abgetrennt.@k-komma-neben
Das Buch, das du mir geliehen hast___ ist spannend.|ja#Der Nebensatz wird auch hinten mit Beistrich geschlossen.@k-komma-neben
Je mehr ich übe___ desto besser werde ich.|ja#„je … desto“ → Beistrich vor „desto“.@k-komma-neben
Wien, die Hauptstadt Österreichs___ ist sehr groß.|ja#Der Einschub wird auch hinten mit Beistrich geschlossen.@k-komma-einschub
Herr Gruber, unser Mathelehrer___ ist krank.|ja#Ein Einschub steht zwischen zwei Beistrichen.@k-komma-einschub
Er kam___ sah und siegte.|ja#Aufzählung von Verben → Beistrich.@k-komma-auf
Es war kalt___ doch wir gingen spazieren.|ja#Vor „doch“ (= aber) steht ein Beistrich.@k-komma-gegen
Ich mag Hunde___ jedoch keine Katzen.|ja#Vor „jedoch“ steht ein Beistrich.@k-komma-gegen
Er ist so groß___ wie sein Vater.|nein#Vergleich mit „wie“ ohne eigenes Verb → kein Beistrich.@k-komma-kein
Es dauerte länger___ als ich dachte.|ja#„als ich dachte“ hat ein eigenes Verb → Nebensatz → Beistrich.@k-komma-kein
Sowohl Anna___ als auch Ben kommen mit.|nein#„sowohl … als auch“ → kein Beistrich.@k-komma-kein
Weder Tom___ noch Lisa hat Zeit.|nein#„weder … noch“ → kein Beistrich.@k-komma-kein
Entweder du hilfst mit___ oder du gehst.|nein#„entweder … oder“ → kein Beistrich.@k-komma-kein
`;

  var DIKTAT = `
Am Montag haben wir Turnen.
Meine Schwester spielt gern Klavier.
Im Sommer fahren wir ans Meer.
Der Hund läuft schnell über die Wiese.
Ich freue mich auf die Ferien.
In der Pause esse ich meine Jause.
Wir schreiben heute eine Schularbeit.
Mein Bruder fährt mit dem Fahrrad zur Schule.
Vielleicht regnet es morgen.
Das Wasser im See ist ziemlich kalt.
Plötzlich bellte der Hund.
Ich weiß, dass du das kannst.
Beim Lesen vergesse ich die Zeit.
Die Katze schläft auf dem Sofa.
Am Wochenende besuchen wir die Oma.
Wir spielen nach der Schule Fußball.
Im Winter bauen wir einen Schneemann.
Mein Lieblingsfach ist Mathematik.
Hast du deine Hausübung schon gemacht?
Das Spiel war sehr spannend.
== 3
Obwohl es regnete, gingen wir spazieren.
Ich hoffe, dass die Schularbeit gut ausgeht.
Das Buch, das du mir geliehen hast, ist spannend.
Beim Schwimmen habe ich etwas Neues gelernt.
Wir treffen uns heute Abend vor dem Kino.
Der Rhythmus des Liedes ist schwierig.
Die Hypotenuse liegt dem rechten Winkel gegenüber.
Seid ihr morgen auch beim Ausflug dabei?
Ich warte seit einer Stunde auf den Bus.
Er ist größer als sein Vater.
Sie kam, um uns zu helfen.
Das Experiment war wirklich interessant.
Wir diskutieren über den Umweltschutz.
Es tut mir leid, dass ich zu spät bin.
Wahrscheinlich gewinnt unsere Mannschaft.
Er hat nichts Besonderes erzählt.
Die Atmosphäre im Theater war toll.
Am Montagmorgen ist der Bus immer voll.
Ich bin todmüde, denn ich habe viel gelernt.
Morgen schreiben wir eine Mathematikschularbeit.
`;

  // ---------- Zeilen lesen ----------
  // Zeilen mit Klassen-Marke „== 3“ → jedes Element bekommt ab (ab welcher Klasse)
  function zeilen(t) {
    var ab = 1, aus = [];
    t.split('\n').forEach(function (z) {
      z = z.trim(); if (!z) return;
      var m = /^==\s*(\d)/.exec(z); if (m) { ab = +m[1]; return; }
      aus.push({ z: z, ab: ab });
    });
    return aus;
  }
  var teil = function (z) {           // „vorn#Tipp@regel“ → [vorn, Tipp, regel]
    var r = '', i = z.lastIndexOf('@');
    if (i >= 0) { r = z.slice(i + 1).trim(); z = z.slice(0, i); }
    i = z.indexOf('#');
    return i < 0 ? [z, '', r] : [z.slice(0, i), z.slice(i + 1), r];
  };

  var D = {
    woerter: zeilen(WOERTER).map(function (x) { var t = teil(x.z), w = t[0].split('|');
      return { key: 'w:' + w[0], richtig: w[0], falsch: w.slice(1), tipp: t[1], regel: t[2], ab: x.ab }; }),
    luecke: zeilen(LUECKE).map(function (x) { var t = teil(x.z), w = t[0].split('|');
      return { key: 'lk:' + w[0], wort: w[0], richtig: w[1], opts: w.slice(1).sort(), tipp: t[1], regel: t[2], ab: x.ab }; }),
    sz: zeilen(SZ).map(function (x) { var t = teil(x.z), w = t[0].split('|');
      return { key: 'sz:' + w[0], wort: w[0], richtig: w[1], tipp: t[1], regel: 'k-sz', ab: x.ab }; }),
    gross: zeilen(GROSS).map(function (x) { var t = teil(x.z), w = t[0].split('|');
      return { key: 'gk:' + w[0], satz: w[0], richtig: w[1], falsch: w[2], tipp: t[1], regel: t[2], ab: x.ab }; }),
    dass: zeilen(DASS).map(function (x) { var t = teil(x.z), w = t[0].split('|');
      return { key: 'dd:' + w[0], satz: w[0], richtig: w[1], falsch: { das: 'dass', dass: 'das', Das: 'Dass', Dass: 'Das' }[w[1]], tipp: t[1] || DASS_TIPP, regel: 'k-dass', ab: x.ab }; }),
    aehnlich: zeilen(AEHNLICH).map(function (x) { var t = teil(x.z), w = t[0].split('|');
      return { key: 'ae:' + w[0], satz: w[0], richtig: w[1], falsch: w[2], tipp: t[1], regel: t[2], ab: x.ab }; }),
    komma: zeilen(KOMMA).map(function (x) { var t = teil(x.z), w = t[0].split('|');
      return { key: 'km:' + w[0], satz: w[0], komma: w[1] === 'ja', tipp: t[1], regel: t[2], ab: x.ab }; }),
    diktat: zeilen(DIKTAT).map(function (x) { return { key: 'dk:' + x.z, text: x.z, ab: x.ab }; })
  };
  window.TEXTE = D;
  window.KATEGORIEN = {
    woerter: { name: 'Lernwörter', sym: 'Aa', info: 'Welche Schreibweise stimmt?' },
    luecke: { name: 'Buchstaben-Lücke', sym: 'd|t', info: 'Welcher Buchstabe fehlt?' },
    sz: { name: 's, ss oder ß', sym: 'ß', info: 'Lücke im Wort' },
    gross: { name: 'Groß oder klein', sym: 'Gg', info: 'Lückensätze' },
    dass: { name: 'das oder dass', sym: 'dass', info: 'Lückensätze' },
    aehnlich: { name: 'Ähnliche Wörter', sym: 'seit|seid', info: 'seit/seid, wieder/wider …' },
    komma: { name: 'Beistrich', sym: ',', info: 'Beistrich oder nicht?' },
    diktat: { name: 'Diktat', sym: '🔊', info: 'hören und schreiben' }
  };
})();
