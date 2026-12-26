(function () {
var C = window.etcFragen || {}, H = document.documentElement, feld, taste, S, faden = null, lauf = null, zuletzt = '', wert = '', letzte = null, an = true, E = null, G = null, NAM = null;
function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
function falt(s) { return (s || '').toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/ł/g, 'l').replace(/đ/g, 'd'); }
function istFrage(s) { s = s.trim(); return /\?$/.test(s) || /^(wer|was|wie|wo|wann|warum|wieso|weshalb|womit|wodurch|wozu|wofür|worin|woran|woraus|woher|wohin|welche[rsnm]?|und|gibt es|hat|haben|ist|sind|kann|kannst|nenn|nenne|erklär|erkläre|vergleich|vergleiche|empfiehl|zeig|zeige|such|suche|finde|gib|stell|liste|alle|ich)\s+\S/i.test(s) || s.split(/\s+/).length >= 5; }

var TIT = null; function istTitel(s) { if (!TIT) { if (!S) return false; TIT = {}; eintraege().forEach(function (e) { [e.titel, e.titel.split(',')[0], e.titel.split(' – ')[0]].forEach(function (x) { if (x.length > 7 || x === e.titel) TIT[falt(x).trim()] = 1; }); }); } return !!TIT[falt(s).trim()]; }
function fragt(s) { return an && !istTitel(s) && (istFrage(s) || !!wunsch(s) || !!(letzte && NOCH.test(s))); }
var ZAHL = { drei: 3, vier: 4, 'fünf': 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, 'zwölf': 12, 'fünfzehn': 15, zwanzig: 20, 'fünfundzwanzig': 25, 'dreißig': 30, dreissig: 30 }, HOECHSTENS = 30, ALLE = /(^|\s)(alle|sämtliche)(?=\s)/i;
var SORTEN = [
{ n: 'kunst', w: 'kunst|kunst(?:werke?n?|sachen?|arbeiten?|objekte?n?|projekte?n?|st[uü]cke?n?|aktionen?)|skulpturen?|plastiken|installationen?', b: ['weiteres'], t: ['kunstwerk'], auch: ['fotografie', 'film'] },
{ n: 'fotografie', w: 'fotografien?|fotoserien?|fotoarbeiten|fotob[uü]cher|fotos?', b: ['weiteres'], t: ['fotografie'], auch: ['kunstwerk'] },
{ n: 'filme', w: 'filme?n?|dokumentarfilme?n?|dokus?', b: ['weiteres'], t: ['film'] },
{ n: 'möbel', w: 'm[oö]beln?|m[oö]belst[uü]cke?n?|st[uü]hlen?|stuhl|hockern?|sesseln?|tische?n?', b: ['weiteres'], t: ['möbel'] },
{ n: 'ausstellungen', w: 'ausstellungen?', b: ['weiteres'], t: ['ausstellung'] },
{ n: 'bücher', w: 'b[uü]e?chern?|buch|literatur|lekt[uü]ren?|texten?|aufs[aä]tzen?|leseliste|literaturliste|schriften', b: ['literatur'] },
{ n: 'leute', w: 'k[uü]nstler(?:innen|n)?|fotograf(?:en|innen)|architektinnen', b: ['personen'], bleibt: 1 },
{ n: 'leute', w: 'personen|leuten?|architekt(?:en|innen und architekten|:innen|\\*innen)?', b: ['personen', 'büros'] },
{ n: 'büros', w: 'b[uü]ros?|architekturb[uü]ros?', b: ['büros'] },
{ n: 'details', w: 'details?|baudetails?', b: ['wissen'], t: ['detail'], auch: ['anleitung', 'erfahrung'] },
{ n: 'normen', w: 'normen?|regelwerken?', b: ['wissen'], t: ['norm'] },
{ n: 'wissen', w: 'bauwissen|wissensnotizen|wissenseintr[aä]gen?|anleitungen?|werkzeugen?', b: ['wissen'] },
{ n: 'bewegungen', w: 'bewegungen|str[oö]mungen|institutionen', b: ['bewegungen'] },
{ n: 'bauten', w: '\\p{L}*bauten|bauwerken?|geb[aä]uden?|\\p{L}*h[aä]usern?|kirchen|kapellen|schulen|kitas|kinderg[aä]rten|museen|siedlungen|bibliotheken|t[uü]rmen?|hallen|theatern?|architekturprojekten?|umbauten', b: ['bauwerke'], bleibt: 1 }];
var TEILE = { bauten: ['bauwerke'], kunst: ['weiteres', 'kunstwerk'], fotografie: ['weiteres', 'fotografie'], film: ['weiteres', 'film'], 'bücher': ['literatur'], wissen: ['wissen'], personen: ['personen'] };
var ALLES = 'notizen|eintr[aä]gen?|beispielen?|referenzen|projekten?|sachen|dingen?|arbeiten|werken?|positionen|quellen|orten?|treffern?|tipps';
SORTEN.forEach(function (x) { x.re = new RegExp('(^|[\\s,(])(' + x.w + ')(?![\\p{L}])', 'iu'); });
var ZAHLWORT = '(\\d{1,3}|' + Object.keys(ZAHL).join('|') + ')', ARTEN = '(' + ALLES + '|' + SORTEN.map(function (x) { return x.w; }).join('|') + ')(?![\\p{L}])', OHNE = new RegExp('(?:^|\\s)' + ARTEN, 'iu'), WUNSCH = new RegExp('(?:^|\\s)' + ZAHLWORT + '\\s+(?:[\\p{L}-]+\\s+){0,3}?' + ARTEN, 'iu');
var STUECK = new RegExp('^\\s*(?:(?:bitte|gib|gibt|zeig|zeige|nenn|nenne|such|suche|finde|empfiehl|ich|brauche|suche|möchte|hätte|gern|gerne|mir|uns|kannst|du|mal)\\s+)*' + ZAHLWORT + '\\s+(?!(?:m|cm|mm|km|qm|meter\\p{L}*|quadratmeter\\p{L}*|zentimeter\\p{L}*|jahren?|prozent|euro|dollar|franken|uhr|grad|stock\\p{L}*|geschoss\\p{L}*|etagen?|stunden?|tagen?|minuten?|wochen?|mal)(?![\\p{L}]))(\\p{L}{4,})', 'iu');
var NOCH = new RegExp('^\\s*(?:und\\s+)?(?:bitte\\s+)?(?:(?:zeig|gib)\\s+(?:mir\\s+)?)?(?:(?:noch\\s+)?(?:mal\\s+)?' + ZAHLWORT + '\\s+(?:weitere|andere|mehr)|noch\\s+' + ZAHLWORT + '(?=\\s*(?:$|[?.!]|bitte|davon|' + ALLES + '))|noch\\s+mehr|mehr|weitere|andere|noch\\s+eins|noch\\s+(?:weitere|andere|welche))(?:\\s+(?:davon|bitte|' + ALLES + '))*\\s*[?.!]*$', 'iu');
var ZIFFER = new RegExp('(^|[^\\p{L}])' + ZAHLWORT + '(?![\\p{L}\\d])', 'iu');
function sorte(s) { var g = null, wo = 1e9; SORTEN.forEach(function (x) { var m = x.re.exec(s); if (m && m.index < wo) { wo = m.index; g = x; } }); return g; }
function vonSorte(e, x, auch) { return x.b.indexOf(e.b) >= 0 && (!x.t || x.t.indexOf(e.zeile[2]) >= 0 || !!(auch && x.auch && x.auch.indexOf(e.zeile[2]) >= 0)); }
var FUELL = 'gib|gibt|geb|gebt|zeig|zeige|such|suche|nenn|nenne|stell|stelle|finde|empfiehl|brauche|bräuchte|hätte|gern|gerne|möchte|will|zusammen|raus|heraus|kannst|du|uns|liste|auswahl|zusammenstellung|thema|themen|seminar|semester|entwurf|vortrag|referat|vorlesung|studierende|passende|passenden|gute|guten|schöne|schönen|tolle|tollen|interessante|interessanten|spannende|spannenden|gelungene|gelungenen|beste|besten|wichtige|wichtigen|wichtigsten|die|der|das|den|dem|für|zum|zur|zu|über|von|mit|mir|ich|ein|eine|einen|mein|meinen|bitte|mal';
function ohneWort(t, w) { var re = new RegExp('(^|\\s)(' + w + ')(?=\\s|[?.,!:]|$)', 'giu'); return t.replace(re, '$1').replace(re, '$1'); }
function wunsch(s) {
if (/vergleich|unterschied|unterscheid/i.test(s)) return null; var m = WUNSCH.exec(s), st = null, n = m ? ZAHL[m[1].toLowerCase()] || +m[1] : 0, x = null;
if (m && /(^|\s)(für|mit|aus|von|auf|in|unter)\s*$/i.test(s.slice(0, m.index)) && !/(auswahl|liste|zusammenstellung|mischung|reihe)\s+(mit|aus|von)\s*$/i.test(s.slice(0, m.index))) return null;
if (!m && (st = STUECK.exec(s))) n = ZAHL[st[1].toLowerCase()] || +st[1];
if (!n && /(^|\s)(leseliste|literaturliste|zusammenstellung|(stell|stelle|such|suche)\s.*\s(zusammen|raus|heraus))(?=\s|[?.,!]|$)/i.test(s)) n = 12;
if (!n && /^\s*(bitte\s+)?(zeig|such|finde|gib|nenn|empfiehl|ich (suche|brauche|hätte|möchte))/i.test(s) && !ALLE.test(s) && !UEBER.test(s) && !/(^|\s)ein(e[nrsm]?)?\s/i.test(s)) { m = OHNE.exec(s); if (m) { n = 12; m = [m[0], '', m[1]]; } }
if (n < 3) return null;
if (m && !new RegExp('^(?:' + ALLES + ')$', 'iu').test(m[2])) x = sorte(m[2]); else { x = sorte(s); if (x && x.n === 'bauten' && !st) x = null; }
var thema = s.replace(new RegExp('(^|\\s)' + ZAHLWORT + '(?=\\s)', 'iu'), '$1'); thema = ohneWort(ohneWort(thema, ALLES), FUELL); if (x && !x.bleibt) thema = ohneWort(thema, x.w); thema = ohneWort(ohneWort(thema, 'bauten|bauwerken?|gebäuden?|häusern?'), FUELL).replace(/[?.,!:]+/g, ' ').replace(/\s+/g, ' ').trim();
return { dazu: /(^|\s)(dazu|noch|weitere|darüber|davon|auch)(?=\s|[?.,!]|$)/i.test(s), n: Math.min(n, HOECHSTENS), thema: thema, x: x };
}
function vorrat(w, erw, davor) {
var ganz = Math.min(36, Math.ceil(w.n * 1.5) + 2), x = w.x, E0 = eintraege().filter(function (e) { return !w.nur || w.nur[e.id]; }), ohne = {}; (w.ohne || []).forEach(function (i) { ohne[i] = 1; }); G = G || S.gewicht();
if (!worte(w.thema).length && w.dazu && davor) w.thema = ohneWort(davor.replace(/[?.,!:]+/g, ' '), FUELL).trim();
var frei = E0.filter(function (e) { return !ohne[e.id]; }), b = w.thema && (!x || x.n === 'bauten') && S.frage('welche ' + w.thema), topf = x ? frei.filter(function (e) { return vonSorte(e, x); }) : frei;
if (x && x.auch && topf.length < ganz) topf = topf.concat(frei.filter(function (e) { return vonSorte(e, x, true) && !vonSorte(e, x); }));
if (x && b) { var eng = topf.filter(function (e) { return b.m[e.id]; }); if (eng.length >= w.n) topf = eng; else b = null; }
var e2 = { muss: x && !x.bleibt ? (erw.muss || []).filter(function (t) { return !x.re.test(t); }) : erw.muss, auch: erw.auch };
var l = w.thema || !x ? suche(w.thema, worte(w.thema).length ? '' : davor || '', e2, x || w.ohne || w.nur ? topf.map(function (e) { return e.id; }) : null, 3000) : [], wert = l.wert || {}, drin = {}; l.forEach(function (e) { wert[e.id] *= 1 + .12 * Math.log(1 + (G[e.id] || 0)) / Math.LN2; }); l.sort(function (y, z) { return wert[z.id] - wert[y.id]; });
l.forEach(function (e) { drin[e.id] = 1; });
if (x && (b || !w.thema || l.length < w.n)) topf.filter(function (e) { return !drin[e.id]; }).sort(function (y, z) { return (vonSorte(z, x) ? 1000 : 0) - (vonSorte(y, x) ? 1000 : 0) + (G[z.id] || 0) - (G[y.id] || 0); }).forEach(function (e) { l.push(e); });
var je = {}, titel = {}; l = l.filter(function (e) { var t = falt(e.titel.split(',')[0]), a = e.b !== 'personen' && e.b !== 'büros' && (e.autor || '').split(',')[0]; if (titel[t] || a && je[a] > 1) return false; titel[t] = 1; if (a) je[a] = (je[a] || 0) + 1; return true; });
if (x) return l.slice(0, ganz);
var min = { bauwerke: .3, wissen: .12, literatur: .14, weiteres: .14, personen: .06, 'büros': .03, bewegungen: .03 }, max = { bauwerke: .45, wissen: .32, literatur: .25, weiteres: .25, personen: .15, 'büros': .1, bewegungen: .1 }, top = l.length ? wert[l[0].id] || 1 : 1, zahl = {}, nimm = {}, k = 0;
function rein(e) { if (nimm[e.id] || k >= ganz) return; nimm[e.id] = 1; zahl[e.b] = (zahl[e.b] || 0) + 1; k++; }
(w.b || []).forEach(function (t) { var g = TEILE[t], soll = Math.ceil(ganz * Math.min(.3, .8 / w.b.length)), da = 0; if (g) l.forEach(function (e) { if (da < soll && e.b === g[0] && (!g[1] || e.zeile[2] === g[1])) { da++; rein(e); } }); });
l.forEach(function (e) { if ((zahl[e.b] || 0) < Math.ceil(ganz * (min[e.b] || .05)) && (wert[e.id] || 0) > top * .05) rein(e); }); l.forEach(function (e) { if ((zahl[e.b] || 0) < Math.ceil(ganz * (max[e.b] || .1))) rein(e); }); l.forEach(rein);
return l.filter(function (e) { return nimm[e.id]; });
}

var UEBER = /\b(wichtig\w*|bedeutend\w*|berühmt\w*|bekannt\w*|zentral\w*|prägend\w*|einflussreich\w*|kennen (muss|sollte|müsste)\w*|kanon|einstieg|anfangen|überblick|empfiehl\w*|empfehl\w*|best(e|en|er|es)|must)\b/i;
var REISE = /(?:^|\s)(ansehen|anschauen|anzuschauen|besichtig\S*|besuch\S*|reise\S*|fahre\S*|exkursion\S*|ausflug\S*|sehenswert\S*)/i;
function bereich(f) { var x = sorte(f); return x ? function (e) { return vonSorte(e, x, true); } : REISE.test(f) || /(?:^|\s)(bau|bauten|beispiele?)(?=\s|[?.,!]|$)/i.test(f) ? function (e) { return e.b === 'bauwerke'; } : null; }
function vorn(l) {
var je = {}, titel = {}; G = G || S.gewicht(); return l.sort(function (x, y) { return (G[y.id] || 0) - (G[x.id] || 0); }).filter(function (e) {
var t = falt(e.titel.split(',')[0]), w = (e.autor || '').split(',')[0]; if (titel[t] || (w && je[w] > 1)) return false; titel[t] = 1; je[w] = (je[w] || 0) + 1; return true; }).slice(0, 12).map(function (e) { return e.id; });
}
function ortVon(e) { var m = / ort (.*?)(?: (?:quelle|themen|autor|jahr|nutzung|fotograf) |$)/.exec(e.angaben + ' '); return m ? ' ' + m[1] + ' ' : ''; }
function deute(f) {
var wa = S.auswahl(), drin = function (e) { return !wa || !!wa.m[e.id]; }, ueber = UEBER.test(f), d = { art: 'normal', ids: null }, w = wunsch(f); if (w) { d.art = 'liste'; d.wunsch = w; return d; }
if (REISE.test(f)) {
var w0 = (falt(f).match(/[a-z0-9-]{3,}/g) || []).filter(function (w) { return !STOPP[w] && !REISE.test(' ' + w); }), da = [];
w0.forEach(function (w) { var l = eintraege().filter(function (e) { return e.b === 'bauwerke' && drin(e) && ortVon(e).split(/[^a-z0-9-]+/).indexOf(w) >= 0; }); if (l.length > da.length) da = l; });
if (da.length > 2) { d.art = 'ueberblick'; d.ids = vorn(da); return d; }
}
if (ueber) {
var rest = f.replace(new RegExp(UEBER.source, 'gi'), ' ').replace(/\b(was|wer|sind|ist|so|die|der|das|man|ich|du|wir|unbedingt|muss|sollte|kannst|gesehen|haben|mal|für|den|dich|dir|mir)\b/gi, ' ').replace(/[?.,!]/g, ' ').trim(), a = rest && S.frage('welche ' + rest);
if (!rest || (a && a.n > 2)) {
d.art = 'ueberblick'; d.ids = vorn(eintraege().filter(function (e) { return drin(e) && (a ? a.m[e.id] : e.b === 'bauwerke'); })); return d;
}
}
var b = S.frage(f); if (b && b.n && ALLE.test(f)) d.alle = b.lab; if (b && b.n) d.eng = b.lab; if (b && b.n) d.ids = eintraege().filter(function (e) { return b.m[e.id]; }).map(function (e) { return e.id; });
if (/^(wer|wann|wo)\b/i.test(f.trim()) && f.trim().split(/\s+/).length < 9) d.art = 'kurz';
else if (/\b(warum|wieso|weshalb|wie|vergleich\w*|unterschied\w*|unterscheid\w*|erklär\w*|erzähl\w*|bedeutet|zusammenhang|entwickl\w*|haltung|worauf|achten)\b/i.test(f)) d.art = 'lang';
return d;
}

var STOPP = {}; 'der die das den dem des ein eine einen einem einer eines und oder aber auch als am an auf aus bei bin bis da dass denn dir du er es etwas für gab gibt hat haben ich ihr im in ist ja kann kannst man mich mir mit nach nicht noch nur ob ohne sich sie sind so über um uns von vom vor war was welche welcher welches welchen wem wen wenn wer werden wie wir wird wo wurde wurden zu zum zur mal bitte zeig zeige nenn nenne sag erzähl alle alles mehr viel viele beispiel beispiele gut gute guter gutes guten gutem besser schön schöne schöner schönes schönen toll tolle wichtig wichtige interessant interessante spannend spannende geht gehen macht machen machst bedeutet bedeuten weißt weiss kennst findest hältst hält halten denkst meinst beschäftigt beschäftigen handelt handeln zeigen zeigt sagt sagen heißt heissen braucht brauche brauchen möchte möchten will wollen sollte sollten soll könnte könnten würde warum wieso weshalb eigentlich vielleicht denn doch wohl ganz sehr immer schon dabei dazu davon darunter dort hier jemand etwas sache sachen ding dinge aus umgehen umgeht'.split(' ').forEach(function (w) { STOPP[falt(w)] = 1; });
function stamm(w) { if (w.length > 8 && /innen$/.test(w)) return w.slice(0, -3); for (var i = 0, X = ['ern', 'en', 'er', 'es', 'em', 'e', 's', 'n']; i < X.length; i++) if (w.length - X[i].length >= 4 && w.slice(-X[i].length) === X[i]) return w.slice(0, -X[i].length); return w; }
function worte(t) { return (falt(t).match(/[a-z0-9]+/g) || []).filter(function (w) { return w.length > 1 && !STOPP[w]; }).map(stamm); }
function eintraege() {
if (!E) E = S.eintraege().map(function (e) { var m = / autor (.*?) (?:fotograf|nutzung|jahr|ort|quelle|themen) /.exec(e.angaben); e.titel = e.zeile[1]; e.autor = m ? m[1] : ''; return e; });
return E;
}
var IX = null;
function index() {
if (IX) return IX; IX = { wo: {}, L: [], n: 0 }; var s = 0;
eintraege().forEach(function (e, k) { var c = Object.create(null), l = 0; function z(t, g) { worte(t).forEach(function (w) { c[w] = (c[w] || 0) + g; l += g; }); } z(e.text, 1); z(e.angaben.replace(/ (autor|fotograf|nutzung|jahr|ort|quelle|themen|rolle|volltext) /g, ' '), 3); z(e.titel, 5); for (var w in c) (IX.wo[w] = IX.wo[w] || []).push([k, c[w]]); IX.L.push(l); s += l; });
IX.m = s / IX.L.length; IX.alle = Object.keys(IX.wo); return IX;
}
function abstand(a, b, max) {
if (Math.abs(a.length - b.length) > max) return 9; var p2 = [], p = [], c, i, j; for (j = 0; j <= b.length; j++) p[j] = j;
for (i = 1; i <= a.length; i++) { c = [i]; var lo = i; for (j = 1; j <= b.length; j++) { var v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1); c[j] = v; if (v < lo) lo = v; } if (lo > max) return 9; p2 = p; p = c; }
return p[b.length];
}
var NAH = {}, TW = null;
function naechste(w) {
if (NAH[w]) return NAH[w]; var X = index(); if (!TW) { TW = {}; eintraege().forEach(function (e) { worte(e.titel + ' ' + e.autor).forEach(function (x) { TW[x] = 1; }); }); }
var max = w.length > 8 ? 2 : 1, best = 9, l = []; X.alle.forEach(function (x) { if (x === w || x[0] !== w[0] || /\d/.test(x)) return; var a = abstand(w, x, max); if (a > max) return; a += TW[x] ? 0 : .5; if (a < best) { best = a; l = []; } if (a === best) l.push(x); });
return NAH[w] = l.length < 4 ? l : l.sort(function (x, y) { return X.wo[y].length - X.wo[x].length; }).slice(0, 2);
}
function suche(f, vor, erw, nur, n) {
var X = index(), D = eintraege(), P = {}, muss = {}, gesamt = 0, erl = null; if (nur) { erl = {}; nur.forEach(function (i) { erl[i] = 1; }); }
function rechne(w, g) {
var form = {}, je = {}; form[w] = 1; if (w.length >= 6) X.alle.forEach(function (x) { if (x !== w && x.indexOf(w) >= 0) form[x] = .6; });
if (w.length >= 5 && g > .5 && !/\d/.test(w) && Object.keys(form).reduce(function (s, x) { return s + (X.wo[x] || []).length; }, 0) < 3) naechste(w).forEach(function (x) { form[x] = .9; });
for (var x in form) (X.wo[x] || []).forEach(function (p) { je[p[0]] = Math.max(je[p[0]] || 0, form[x] * p[1] * 2.2 / (p[1] + 1.2 * (.25 + .75 * X.L[p[0]] / X.m))); });
var k = Object.keys(je); return { je: je, idf: k.length ? g * Math.max(g > 1 ? 1.6 : 0, Math.log(1 + (D.length - k.length + .5) / (k.length + .5))) : 0 };
}
var haupt = {}; (erw.muss || []).forEach(function (t) { worte(t).forEach(function (w) { haupt[w] = 1.4; }); }); worte(f).forEach(function (w) { haupt[w] = haupt[w] || .7; }); worte(vor).forEach(function (w) { haupt[w] = haupt[w] || .3; });
if (nur && erw.eng) { var ohne = Object.keys(haupt).filter(function (w) { return worte(erw.eng).indexOf(w) < 0; }); if (ohne.length) { var h2 = {}; ohne.forEach(function (w) { h2[w] = haupt[w]; }); haupt = h2; } }
for (var w in haupt) { var r = rechne(w, haupt[w]); gesamt += r.idf; for (var k in r.je) { P[k] = (P[k] || 0) + r.idf * r.je[k]; muss[k] = (muss[k] || 0) + r.idf; } }
var nah = {}; (erw.auch || []).forEach(function (t) { worte(t).forEach(function (w) { if (haupt[w]) return; var r = rechne(w, .5); for (var k in r.je) nah[k] = Math.max(nah[k] || 0, r.idf * r.je[k]); }); });
for (var a in nah) { P[a] = (P[a] || 0) + nah[a]; muss[a] = (muss[a] || 0) + Math.min(nah[a], gesamt * .3); }
var kern = Object.keys(haupt).filter(function (w) { return haupt[w] > 1 && w.length > 3; }); if (kern.length) for (var kt in P) { var ti = falt(D[kt].titel); if (D[kt].b !== 'bauwerke' && D[kt].b !== 'büros' && kern.some(function (w) { return ti.indexOf(w) >= 0; })) P[kt] *= 1.5; }
var br = bereich(f); if (br) for (var q in P) if (br(D[q])) P[q] *= 2.2;
var wert = {}, aus = Object.keys(P).filter(function (k) { return !erl || erl[D[k].id]; }).map(function (k) { return [k, P[k] * Math.pow(Math.min(1, (muss[k] || 0) / (gesamt || 1)), 1.2)]; }).sort(function (x, y) { return y[1] - x[1]; }).slice(0, n).map(function (x) { wert[D[x[0]].id] = x[1]; return D[x[0]]; }); aus.wert = wert; return aus;
}

var VN = null;
function verweise() { if (!VN) { VN = {}; var da = {}; eintraege().forEach(function (e) { da[e.id] = e; }); S.kanten().forEach(function (k) { if (!da[k[0]] || !da[k[1]] || k[0] === k[1]) return; (VN[k[0]] = VN[k[0]] || {})[k[1]] = da[k[1]]; (VN[k[1]] = VN[k[1]] || {})[k[0]] = da[k[0]]; }); } return VN; }
function nachbarn(l, ab) {
var V = verweise(), je = {}, da = {}; l.forEach(function (n) { da[n.id] = 1; }); l.forEach(function (n) { for (var i in V[n.id] || {}) if (!da[i]) (je[i] = je[i] || { e: V[n.id][i], mit: [] }).mit.push(n); });
return Object.keys(je).map(function (i) { je[i].wert = je[i].mit.length / Math.pow(Object.keys(V[i]).length, .35); return je[i]; }).filter(function (x) { return x.mit.length >= ab; }).sort(function (x, y) { return y.wert - x.wert; });
}
function tief(l, d, f) {
var N = l.slice(0, 9), rang = {}, wert = l.wert || {}, top = l.length ? wert[l[0].id] || 1 : 1; l.forEach(function (e, i) { rang[e.id] = i; }); if (d.art === 'kurz' || N.length < 3) return N;
var erlaubt = function (e) { return !d.ids || d.ids.indexOf(e.id) >= 0; }, da = {}, dazu = [], nb = nachbarn(N, 2); N.forEach(function (e) { da[e.b] = (da[e.b] || 0) + 1; });
function rein(e) { if (e && N.indexOf(e) < 0 && dazu.indexOf(e) < 0 && dazu.length < 7) dazu.push(e); }
if ((!d.ids || d.still) && !sorte(f)) [['literatur'], ['weiteres'], ['wissen'], ['personen', 'büros', 'bewegungen'], ['bauwerke']].forEach(function (g) {
if (g.some(function (b) { return da[b]; })) return; var pass = function (e) { return g.indexOf(e.b) >= 0 && erlaubt(e); };
var a = l.filter(function (e) { return pass(e) && wert[e.id] > top * .16; })[0], v = nb.filter(function (x) { return pass(x.e); })[0]; rein(a || v && v.e); });
nb.filter(function (x) { return x.e.id in rang && erlaubt(x.e); }).slice(0, 5).forEach(function (x) { if (dazu.length < 5) rein(x.e); });
l.slice(9, 15).forEach(function (e) { if (N.length + dazu.length < 14) rein(e); }); return N.concat(dazu);
}
function paare(N) { var V = verweise(), p = []; N.forEach(function (a, i) { N.forEach(function (b, j) { if (j > i && V[a.id] && V[a.id][b.id]) p.push([i + 1, j + 1]); }); }); return p.slice(0, 60); }

function namen() {
if (NAM) return NAM; var z = {}; NAM = [];
eintraege().forEach(function (e) { var s = {}; [e.titel, e.titel.split(',')[0]].forEach(function (x) { x = x.trim(); if (x.length > 3) s[x] = 1; });
var u = /^(\p{Lu}\p{Ll}+?e)[rs]? (\p{Lu}.*)$/u.exec(e.titel.split(',')[0]), o = / ort (.*?) (?:quelle|themen|autor|jahr|nutzung) /.exec(e.angaben), k = e.titel.split(',')[0].trim().split(' ');
if (u) { s[u[1] + 'n ' + u[2]] = 1; s[u[1] + 'r ' + u[2]] = 1; s[u[1] + ' ' + u[2]] = 1; }
if (k.length > 1 && o && o[1].indexOf(falt(k[k.length - 1])) >= 0) { var ko = k.slice(0, -1).join(' '); if (ko.length > 4 && /[ .\d]/.test(ko)) s[ko] = 1; }
for (var x in s) (z[x] = z[x] || []).push(e); });
for (var x in z) NAM.push([x, z[x][0], z[x]]); NAM.sort(function (a, b) { return b[0].length - a[0].length; }); return NAM;
}
function stelle(t, w) { var i = -1; while ((i = t.indexOf(w, i + 1)) >= 0) if (!/[\p{L}\d]/u.test(t.charAt(i - 1)) && !/[\p{L}\d]/u.test(t.charAt(i + w.length))) return i; return -1; }
function namenIn(t, N) {
var da = {}, W = [], zu = {}; N.forEach(function (n) { da[n.id] = 1; });
namen().forEach(function (x) { var e = x[1]; if (x[2].length > 1) { var hier = x[2].filter(function (y) { return da[y.id]; }); if (hier.length !== 1) return; e = hier[0]; }
if (zu[e.id] || t.indexOf(x[0]) < 0 || stelle(t, x[0]) < 0) return;
if (/^(der|die|das|ein|eine|the) \S+$/i.test(x[0]) && !/[„“"»‚]/.test(t.charAt(t.indexOf(x[0]) - 1))) return;
if (x[0].indexOf(' ') < 0 && e.b !== 'wissen' && (!da[e.id] || e.angaben.indexOf(' ort ' + falt(x[0])) >= 0)) return; zu[e.id] = 1; W.push([x[0], e.adresse]); });
folge(t, N).forEach(function (z) { var n = N[z - 1]; if (zu[n.id]) return;
(n.zeile[1].match(/[A-ZÄÖÜ][\p{L}\d-]{4,}/gu) || []).some(function (w) { if (stelle(t, w) < 0 || eintraege().filter(function (e) { return stelle(e.titel, w) >= 0; }).length > 2) return false; zu[n.id] = 1; W.push([w, n.adresse]); return true; }); });
return W;
}
function folge(s, N) { var l = []; (s.match(/\[[\d, ]+\]/g) || []).forEach(function (t) { t.match(/\d+/g).forEach(function (z) { if (N[z - 1] && l.indexOf(+z) < 0) l.push(+z); }); }); return l; }
function mitNamen(a, t, W, schon) {
var i = -1, w = null; W.forEach(function (x) { if (schon[x[1]]) return; var j = stelle(t, x[0]); if (j >= 0 && (i < 0 || j < i || (j === i && x[0].length > w[0].length))) { i = j; w = x; } });
if (!w) { a.append(t); return; }
schon[w[1]] = 1; var l = el('a', 'ki-w', w[0]); l.href = '#' + w[1]; a.append(t.slice(0, i), l); mitNamen(a, t.slice(i + w[0].length), W, schon);
}
function zeichne(a, s, N, W) {
var schon = {}; a.textContent = ''; s = s.replace(/\s*§\s*|[{}]/g, '').replace(/^\s*[*-]\s+/gm, '– ').replace(/^#+\s*/gm, '').replace(/\n{3,}/g, '\n\n');
s.split('\n\n').forEach(function (ab) { if (!ab.trim()) return; var p = el('div', 'ki-p'); a.append(p);
ab.split(/(\s*\[[\d, ]+\]|\*\*[^*]+\*\*)/).forEach(function (t) {
if (!/^\s*\[[\d, ]+\]$/.test(t)) mitNamen(p, t.replace(/\*/g, ''), W, schon); }); });
}
function schwarz(ix) { var da = window.etcSeite.liegt(); Array.prototype.forEach.call(ix.children, function (l) { l.classList.toggle('ki-drin', da.indexOf(l.etcId) >= 0); }); }
function zeile(n) { var l = el('a'), t = el('span', 'etc-ti', n.zeile[1]); l.href = '#' + n.adresse; l.etcId = n.id;
l.onclick = function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; if (window.etcSeite.liegt().indexOf(n.id) >= 0) { ev.preventDefault(); window.etcSeite.nimm(n.id); } else if (location.hash === l.hash) { ev.preventDefault(); window.dispatchEvent(new Event('hashchange')); } };
l.append(el('span', 'etc-nr', n.zeile[0]), t, el('span', 'etc-typ', n.zeile[2])); return l; }

var BW = null, BWL = null;
function bildworte() { return BWL || (BWL = fetch(document.querySelector('[data-bildworte]').getAttribute('data-bildworte')).then(function (r) { return r.json(); }).then(function (j) { BW = j; eintraege().forEach(function (e) { e.bilder = (j[e.adresse] || []).map(function (b) { return { n: b[0], w: b[1], h: b[2], k: b[3], art: b[4], worte: b[5] }; }); }); }).catch(function () { BWL = null; })); }
function planArt(b) { return b.art; }
function istFoto(b) { return !b.art && /-\d+(-v\d+)?$/.test(b.n); }
var BLASS = /^(haus|hauser|bau|baue|bauen|land|baut|bauten|gebaud|gebaude|bauwerk|architektur|architekt|raum|aussen|innen|wohnhaus|bild|foto|kunstwerk|modern|moderne|schwarzweiss|schweiz|gut|neu|alt|altbau|bestand|klein|gross|schon|beispiel)$/;
function sieht(b) { return falt(b.worte + ', ' + b.art).split(/\s*,\s*/).filter(Boolean).map(function (x) { return x.split(/[^a-z0-9]+/).map(stamm); }); }
var STOFF = /^(holz|stein|naturstein|beton|backstein|ziegel|klinker|stahl|metall|blech|glas|lehm|stroh|putz|kork|kupfer)$/;
function passt(w, K) { var g = 0; K.forEach(function (k) { k.forEach(function (x) { if (x === w) g = Math.max(g, k.length > 1 ? 2.5 : 3); else if (w.length > 2 && x.slice(-w.length) === w || STOFF.test(w) && x.indexOf(w) === 0) g = Math.max(g, 2); else if (w.length > 3 && x.indexOf(w) === 0) g = Math.max(g, 1); }); }); return g; }
function nahWort(a, b) { var n = 0; while (n < a.length && a[n] === b[n]) n++; return n >= 5 && n >= Math.min(a.length, b.length) - 3; }
function genannt(f, N) {
var q = falt(f), G = {}, l = []; eintraege().forEach(function (e) { [e.titel, e.titel.split(',')[0], e.titel.split(' – ')[0]].forEach(function (t) { t = falt(t).trim(); if (t.length < 4 || (t.indexOf(' ') < 0 && ['wissen', 'personen', 'büros', 'bewegungen'].indexOf(e.b) < 0)) return; var s = stelle(q, t); if (s >= 0 && (!G[t] || G[t].l.indexOf(e) < 0)) (G[t] = G[t] || { s: s, n: t.length, l: [] }).l.push(e); }); });
Object.keys(G).map(function (t) { return G[t]; }).sort(function (a, b) { return b.n - a.n; }).forEach(function (g) { var L = g.l.length > 1 ? g.l.filter(function (e) { return N.indexOf(e) >= 0; }) : g.l; if (L.length !== 1 || l.some(function (x) { return x.e === L[0] || g.s < x.s + x.n && x.s < g.s + g.n; })) return; l.push({ e: L[0], s: g.s, n: g.n }); });
return l.sort(function (a, b) { return a.s - b.s; }).map(function (x) { return x.e; });
}
function werkVon(e, N) { var n = falt(e.titel), w = function (x) { return x.b === 'bauwerke' && x.bilder.length && x.autor.indexOf(n) >= 0; }; return N.filter(w)[0] || eintraege().filter(w)[0] || eintraege().filter(function (x) { return x.b === 'literatur' && x.bilder.length && x.autor.indexOf(n) >= 0; })[0]; }
function bildwahl(f, N, muss, auch, d, nur) {
if (!BW) return [];
var l = [], drin = function (e) { return !nur || !!nur[e.id]; }, dazu = function (e, i) { if (l.length < 2 && i >= 0 && e.bilder[i] && !l.some(function (x) { return x[0] === e.id && x[1] === i; })) l.push([e.id, i]); };
var foto = function (e) { var B = e.bilder; for (var i = 0; i < B.length; i++) if (istFoto(B[i])) return i; for (i = 0; i < B.length; i++) if (!planArt(B[i])) return i; return B.length ? 0 : -1; }, plan = function (e) { var r = -1; e.bilder.forEach(function (b, i) { if (r < 0 && planArt(b)) r = i; }); return r; };
var M = []; muss.forEach(function (t) { worte(t).forEach(function (w) { if (w.length > 2 && M.indexOf(w) < 0) M.push(w); }); });
var g0 = genannt(f, N), g = g0.map(function (e) { return e.bilder.length || e.b !== 'personen' && e.b !== 'büros' ? e : werkVon(e, N); }).filter(function (e) { return e && drin(e) && e.bilder.length; });
var x = sorte(f), E1 = M.filter(function (w) { return !BLASS.test(w) && !(x && passt(w, [worte(x.w.replace(/[^\p{L}]+/gu, ' '))])); });
if (!g.length && M.length) g = N.filter(function (e) { var T = worte(e.titel); return e.b === 'wissen' && e.bilder.length && E1.length && E1.every(function (w) { return T.some(function (t) { return t === w || nahWort(t, w); }); }); }).slice(0, 1);
if (g.length > 1) { dazu(g[0], foto(g[0])); dazu(g[1], foto(g[1])); return l; }
if (g.length) { var e0 = g[0]; dazu(e0, foto(e0)); if (g0.length > 1) return l; dazu(e0, plan(e0)); if (e0.b === 'personen' || e0.b === 'büros') { var we = werkVon(e0, N); if (we && drin(we)) dazu(we, foto(we)); } if (e0.b !== 'wissen' || l.length > 1) return l; }
if (d.art === 'ueberblick') { N.filter(function (e) { return e.b === 'bauwerke' && e.bilder.length; }).slice(0, 2).forEach(function (e) { dazu(e, foto(e)); }); return l; }
if (x && x.b[0] === 'literatur') { N.filter(function (e) { return e.b === 'literatur' && e.bilder.length; }).slice(0, 2).forEach(function (e) { dazu(e, foto(e)); }); return l; }
var A = []; auch.forEach(function (t) { var w = worte(t); if (w.length === 1) A.push(w[0]); });
var P = []; eintraege().forEach(function (e) {
if (!E1.length || !drin(e) || e.b === 'personen' || e.b === 'literatur' || x && !vonSorte(e, x, true)) return; var o = N.indexOf(e), kopf = null, text = null;
e.bilder.forEach(function (b, i) {
var K = sieht(b), s = 0, zeigt = 0, fehlt = 0;
E1.forEach(function (w) { var v = passt(w, K); if (v) { s += v; zeigt = Math.max(zeigt, v); return; }
if (!kopf) kopf = falt(e.titel + ' ' + e.angaben); if (kopf.indexOf(w) >= 0) { s += .5; return; } if (o < 0) { fehlt = 9; return; }
if (!text) text = falt(e.text); if (text.indexOf(w) < 0) { fehlt++; s -= 1.5; } });
if (E1.length > 1 && K.some(function (k) { return k.some(function (y) { return E1.filter(function (w) { return y !== w && (y.indexOf(w) === 0 || y.slice(-w.length) === w); }).length > 1; }); })) s += 2;
if (zeigt < 2 && o >= 0 && o < 10 && fehlt <= E1.length / 2 && A.some(function (w) { return !BLASS.test(w) && passt(w, K) === 3; })) { zeigt = 2; s += 1; }
if (fehlt && (o < 0 || o > 9 || fehlt > E1.length / 2) || zeigt < 2 || o < 0 && zeigt < 2.5) return; P.push([s + (o < 0 ? 0 : 2 * (1 - o / N.length)) - i * .05 - (istFoto(b) ? 0 : planArt(b) ? .4 : 1), e, i]); }); });
P.sort(function (a, b) { return b[0] - a[0]; }).forEach(function (p) { if (!l.some(function (x) { return x[0] === p[1].id; })) dazu(p[1], p[2]); });
if (!l.length && (!x || x.b[0] === 'bauwerke')) N.filter(function (e) { return e.b === 'bauwerke' && e.bilder.length && drin(e) && M.some(function (w) { return ortVon(e).indexOf(' ' + w) >= 0; }); }).slice(0, 2).forEach(function (e) { dazu(e, foto(e)); });
return l;
}
function zeigeBilder(b) {
if (b.bk || !BW || !b.bild || !b.bild.length) return; var D = {}, k = b.bk = el('div', 'ki-bilder'), vor = null; eintraege().forEach(function (e) { D[e.id] = e; });
b.bild.forEach(function (x) { var e = D[x[0]], v = e && e.bilder[x[1]]; if (!v) return; var a = el('a', 'ki-bild'), i = el('img'), art = planArt(v), r = v.w / v.h; a.href = '#' + e.adresse; a.style.flex = r.toFixed(3) + ' 1 0'; a.style.maxWidth = 'calc(var(--ki-hoch) * ' + r.toFixed(3) + ')';
a.onclick = function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey || location.hash !== a.hash) return; ev.preventDefault(); window.dispatchEvent(new Event('hashchange')); };
i.alt = e.titel + (art ? ', ' + art : ''); i.width = v.w; i.height = v.h; i.style.aspectRatio = v.w + ' / ' + v.h; i.decoding = 'async'; i.src = 'img/' + v.n + (v.k ? '-k' : '') + '.webp'; if (v.k) { i.sizes = '(max-width: 800px) 60vw, 420px'; i.srcset = 'img/' + v.n + '-k.webp 800w, img/' + v.n + '.webp ' + v.w + 'w'; }
a.append(i, el('span', '', vor === e.id && art ? art : e.titel.split(',')[0] + (art ? ', ' + art : ''))); vor = e.id; k.append(a); });
if (k.firstChild) b.k.insertBefore(k, b.a);
}
function bilderWeg(b) { b.bild = null; if (b.bk) { b.bk.remove(); b.bk = null; } }

function flaeche() { var a = S.ansicht(); return a === 'karte' || a === 'graph' || a === 'tafel'; }
function oben() { if (!faden) return; var o = S.ort(); if (o.firstChild !== faden) o.insertBefore(faden, o.firstChild); H.classList.toggle('ki-flaeche', flaeche()); }
function neuerFaden() { if (!faden) { faden = el('div', 'ki'); faden.L = []; } oben(); return faden; }
function angebotWeg() { var b = faden && faden.querySelector('.ki-los'); if (b) b.remove(); if (faden && !faden.firstChild) { faden.remove(); faden = null; H.classList.remove('ki-an', 'ki-frage', 'ki-flaeche'); S.menge(undefined); } }
function zu() { return !S.offen(); }
function weg() { if (lauf) { lauf.abort(); lauf = null; } if (!faden) return; faden.remove(); faden = null; letzte = null; H.classList.remove('ki-an', 'ki-frage', 'ki-flaeche', 'ki-ruht'); S.menge(undefined); }
function filtere() {
if (!faden || H.classList.contains('ki-ruht')) return; var b = faden.L[faden.L.length - 1], T = b && b.treffer, n = S.menge(T && T.length ? T : null);
if (b) b.h.textContent = S.ansicht() === 'karte' && T && T.length && n < T.length ? (n ? n + ' von ' + T.length : 'keiner der einträge') + ' auf der karte' : '';
}
function wahl() { var a = S.auswahl(); return a ? a.lab + (/sammlung/.test(a.lab) ? ' ' + Object.keys(a.m).filter(function (k) { return k !== '__n'; }).join(' ') : '') : ''; }
function angebot() {
var s = feld.value.trim(), b0 = faden && faden.L[faden.L.length - 1]; if (b0 && s === b0.f && b0.aus === wahl()) { angebotWeg(); H.classList.remove('ki-ruht'); H.classList.add('ki-an', 'ki-frage'); filtere(); return; }
if (!fragt(s)) { angebotWeg(); if (faden) { H.classList.toggle('ki-ruht', !!s); H.classList.toggle('ki-an', !s); H.classList.toggle('ki-frage', !s); if (s) S.menge(undefined); else filtere(); } return; }
neuerFaden(); H.classList.remove('ki-ruht'); H.classList.add('ki-frage'); if (faden.L.length) H.classList.add('ki-an');
if (!faden.querySelector('.ki-los')) { var b = el('button', 'ki-los', 'antworten'); b.type = 'button'; b.append(el('small', '', 'enter')); b.onclick = function (ev) { ev.stopPropagation(); frage(); }; faden.insertBefore(b, faden.firstChild); }
if (!faden.L.length) filtere(); else b0.k.parentNode && zeigeLetzte(faden.querySelector('.ki-los'));
}
function nix() { return an && !faden && feld.value.trim().length > 2 && document.querySelector('.etc-ihalt > .etc-nichts'); }
function nixAngebot() { var i = document.querySelector('.etc-ihalt'), n = nix(), v = !n && an && !faden && !flaeche() && feld.value.trim().length > 2 && S.verbessert(), da = document.querySelector('.ki-nix'); if (!n && !v) { if (da) da.remove(); return; } if (da) return; var k = el('div', 'ki ki-nix'), b = el('button', 'ki-los', 'antworten'); b.type = 'button'; if (n) b.append(el('small', '', 'enter')); b.onclick = function (ev) { ev.stopPropagation(); k.remove(); frage(); }; k.append(b); if (n) n.after(k); else i.insertBefore(k, i.firstChild); }
function zeigeLetzte(x) { if (flaeche()) return; var o = S.ort(), r = x.getBoundingClientRect(), q = o.getBoundingClientRect(); if (r.bottom > q.bottom - 20 || r.top < q.top) o.scrollTop += r.top - q.top - 12; }
async function schick(b, signal) {
var los = function (c) { var k = { 'Content-Type': 'application/json' }; if (c) k['X-Schalter'] = c; return fetch(C.lokal ? '/frage' : C.dienst, { method: 'POST', headers: k, body: JSON.stringify(b), signal: signal }); };
var c = C.code ? await C.code() : '', r = await los(c); if (r.status !== 429 || c || !C.eigen || !C.eigen()) return r;
c = await C.code(12000); if (!c) throw Object.assign(new Error('dienst'), { text: 'Deine Anmeldung ließ sich bei GitHub gerade nicht prüfen, deshalb gilt die Grenze für Besucher. Bitte noch einmal fragen oder neu anmelden.' });
return los(c);
}
async function rufe(b, signal, melde) {
var r = await schick(b, signal);
if (!r.ok) throw Object.assign(new Error('dienst'), { text: ((await r.json().catch(function () { return {}; })).fehler) || '' });
var l = r.body.getReader(), dec = new TextDecoder(), rest = '';
for (;;) { var x = await l.read(); if (x.done) break; rest += dec.decode(x.value, { stream: true }); var z = rest.split('\n'); rest = z.pop(); z.forEach(function (j) { if (j) melde(JSON.parse(j)); }); }
}
function block(f) {
neuerFaden(); angebotWeg(); neuerFaden(); H.classList.remove('ki-ruht'); H.classList.add('ki-an', 'ki-frage');
var b = { f: f, k: el('section', 'ki-b'), a: el('div', 'ki-a ki-warte', 'sucht im fundus …'), h: el('div', 'ki-h'), treffer: null, aus: wahl() };
b.a.setAttribute('aria-live', 'polite'); b.k.append(el('p', 'ki-q', f), b.a, b.h);
faden.L.forEach(function (x) { x.k.remove(); }); faden.L = [b]; faden.append(b.k); filtere(); if (!flaeche()) S.ort().scrollTop = 0; zeigeLetzte(b.k); return b;
}
function themenAus(f) { return (f.replace(new RegExp(UEBER.source, 'gi'), ' ').toLowerCase().match(/[\p{L}-]{4,}/gu) || []).filter(function (w) { return !STOPP[falt(w)]; }).slice(0, 3); }
async function frage() {
var f = feld.value.trim(); if (!f) return; if (!(letzte && letzte.frage === f && NOCH.test(f)) && ausMerk(f, true)) { if (matchMedia('(hover: none)').matches) feld.blur(); return; } if (lauf) lauf.abort();
var davor = letzte, b = block(f), N = [], W = [], voll = '', ab = lauf = new AbortController(), fehler = '', bild = 0, wz = 0, zuEnde = false, wahlB = null; bildworte(); b.nach = davor ? davor.frage : '';
if (matchMedia('(hover: none)').matches) feld.blur(); else feld.select();
function male() { bild = 0; if (!voll) return; if (!b.bild && wahlB && BW && voll.replace(/[§\s]/g, '')) { b.bild = wahlB(); zeigeBilder(b); } b.a.classList.remove('ki-warte'); zeichne(b.a, voll, N, W); }
function melde(o) { if (o.notizen) { var D = {}; eintraege().forEach(function (e) { D[e.id] = e; }); N = o.notizen.map(function (i) { return D[i]; }).filter(Boolean); } if (o.t) { voll += o.t; if (Date.now() - wz > 300) { wz = Date.now(); W = namenIn(voll, N); } if (!bild) bild = requestAnimationFrame(male); } if (o.fehler) fehler = o.fehler; if (o.ende) zuEnde = true; }
try {
await new Promise(function (r) { S.texte(r); }); var d = deute(f), no = davor && NOCH.exec(f); if (no) { var wd = davor.wunsch, nn = ZAHL[(no[1] || no[2] || '').toLowerCase()] || +(no[1] || no[2] || 0); d = { art: 'liste', ids: null, wunsch: { n: Math.min(HOECHSTENS, Math.max(3, nn || (wd ? wd.n : 6))), thema: wd ? wd.thema : davor.frage, x: wd ? wd.x : null, ohne: davor.gezeigt } }; }
if (davor && !d.ids && !d.wunsch && /\b(davon|darunter|diese[rnms]?|dieselben|deren|ihnen|beiden?)\b/i.test(f)) d.ids = davor.ids;
if (d.wunsch && d.wunsch.dazu && davor && davor.gezeigt && /(^|\s)(noch|weitere)(?=\s)/i.test(f)) d.wunsch.ohne = davor.gezeigt;
var wa = S.auswahl();
if (wa) {
if (d.wunsch) d.wunsch.nur = wa.m;
else { var in2 = d.ids && d.ids.filter(function (i) { return wa.m[i]; }); if (in2 && in2.length > (d.art === 'ueberblick' ? 2 : 0)) { d.ids = in2; } else { d.ids = eintraege().filter(function (e) { return wa.m[e.id]; }).map(function (e) { return e.id; }); d.still = d.ids.length > 16; d.alle = undefined; d.eng = undefined; if (d.art === 'ueberblick') d.art = 'normal'; } }
}
var kurz = worte(f).length <= 2 && davor, neu = d.art === 'ueberblick', v = davor ? { frage: davor.frage, antwort: davor.antwort } : null;
if (C.lokal) await rufe({ frage: f, verlauf: v, art: d.art, nur: d.ids }, ab.signal, melde);
else {
var erw = { muss: [], auch: [] }; var vorab = d.art === 'kurz' && !d.ids && suche(f, '', erw, null, 1)[0]; if (vorab && stelle(falt(f), falt(vorab.titel)) >= 0) neu = true;
if (!neu) { var wp = fetchWorte(f, v, ab.signal); wp.catch(function () {}); await new Promise(function (r) { setTimeout(r, 30); }); index(); erw = await wp; }
var D = {}; eintraege().forEach(function (e) { D[e.id] = e; });
if (!d.wunsch && erw.zahl >= 3 && d.art !== 'ueberblick' && ZIFFER.test(f)) d = { art: 'liste', ids: null, still: d.still, wunsch: { n: Math.min(HOECHSTENS, erw.zahl), thema: erw.muss.join(' '), x: null, nur: wa ? wa.m : undefined } };
if (d.wunsch && erw.bereiche.length) { d.wunsch.b = erw.bereiche; if (erw.bereiche.length > 1) d.wunsch.x = null; }
if (d.wunsch && !no && erw.muss.length && worte(d.wunsch.thema).length > 3) d.wunsch.thema = erw.muss.join(' ');
erw.eng = d.eng; N = d.wunsch ? vorrat(d.wunsch, erw, davor && davor.frage) : d.art === 'ueberblick' ? d.ids.map(function (i) { return D[i]; }) : tief(suche(f, kurz ? davor.frage : '', erw, d.ids, 60), d, f); if (d.ids && !d.still && N.length < 9 && d.art !== 'ueberblick') d.ids.forEach(function (i) { if (N.length < 9 && N.indexOf(D[i]) < 0) N.push(D[i]); });
var vor3 = N.slice(0, 3).map(function (n) { return n.titel.split(',')[0]; }), nenn = vor3.join(', ') + ' …';
if (N.length && !voll) b.a.textContent = (d.wunsch ? 'wählt aus ' + N.length + ' einträgen' : 'liest ' + N.length + (N.length > 1 ? ' einträge' : ' eintrag')) + ': ' + nenn;
wahlB = function () { return bildwahl(f, N, erw.muss.length ? erw.muss : themenAus(f), erw.auch, d, wa && wa.m); };
if (!N.length) voll = '§';
else await rufe({ schritt: 'antwort', frage: f, verlauf: v, art: d.art, zahl: d.wunsch ? Math.min(d.wunsch.n, N.length) : undefined, adressen: N.map(function (n) { return n.adresse; }), paare: paare(N), themen: no ? undefined : erw.muss.length ? erw.muss : d.wunsch && d.wunsch.thema ? [d.wunsch.thema] : vorab && neu ? [vorab.titel.split(',')[0]] : themenAus(f), auswahl: wa || no || d.ids ? true : undefined, worte: worte(f).concat(erw.muss.map(falt), erw.auch.map(falt)).slice(0, 20), neu: neu }, ab.signal, melde).then(function () { if (!zuEnde && !fehler) fehler = 'Die Antwort ist abgebrochen.'; });
}
} catch (e) { if (e.name === 'AbortError') { if (!voll) { b.k.remove(); if (faden) faden.L = faden.L.filter(function (x) { return x !== b; }); } return; } if (lauf !== ab) return; fehler = e.text || (C.lokal ? 'Das Modell läuft nicht.' : 'Das Fragen ist gerade nicht erreichbar.'); }
if (lauf === ab) lauf = null; else return;
if (!b.bild && wahlB && BW) b.bild = wahlB();
fertig(b, d, N, voll, fehler); if (!fehler && N.length && voll.length > 1) merke(b, d, N, voll);
}
function fertig(b, d, N, voll, fehler) {
var W = [], leer = !voll.replace(/§/g, '').trim(), thema = !/^(Das gehört nicht zum Thema|Dazu steht nichts i(?:m Fundus|n der Sammlung)|Hier antwortet (?:eine KI|Claude))/.test(voll);
if (leer && voll && !fehler) { bilderWeg(b); b.a.classList.remove('ki-warte'); b.a.textContent = b.aus ? 'Dazu steht nichts in dieser Auswahl.' : 'Dazu steht nichts im Fundus.'; return; }
if (!thema) bilderWeg(b); else zeigeBilder(b);
W = namenIn(voll, N); if (voll) { b.a.classList.remove('ki-warte'); zeichne(b.a, voll, N, W); } if (fehler) { b.a.classList.remove('ki-warte'); b.a.append(el('span', 'ki-fehler', (voll ? '\n' : '') + fehler)); if (!voll) b.a.firstChild.nodeType === 3 && b.a.firstChild.remove();
b.fehler = true; var nm = el('button', 'ki-m', 'noch einmal fragen'); nm.type = 'button'; nm.onclick = function (ev) { ev.stopPropagation(); feld.value = getippt = wert = b.f; frage(); }; b.k.append(nm); if (!voll) return; }
if (!N.length || !voll || !thema) return; var fo = folge(voll, N); W.forEach(function (w) { N.forEach(function (n, i) { if (n.adresse === w[1] && fo.indexOf(i + 1) < 0) fo.push(i + 1); }); });
(b.bild || []).forEach(function (x) { var i = N.map(function (n) { return n.id; }).indexOf(x[0]); if (i < 0) { var e = eintraege().filter(function (e) { return e.id === x[0]; })[0]; if (!e) return; N = N.concat([e]); i = N.length - 1; } if (fo.indexOf(i + 1) < 0) fo.push(i + 1); });
letzte = { b: b, frage: b.f, antwort: voll, wunsch: d.wunsch, ids: (fo.length ? fo.map(function (z) { return N[z - 1]; }) : N).map(function (n) { return n.id; }) };
var ix = el('div', 'ki-ix'), mehr = N.filter(function (n, i) { return fo.indexOf(i + 1) < 0; }), da = {}; N.forEach(function (n) { da[n.id] = 1; });
if (d.ids && !d.still && d.art !== 'ueberblick') eintraege().forEach(function (e) { if (!da[e.id] && d.ids.indexOf(e.id) >= 0) mehr.push(e); });
if (d.art === 'ueberblick') b.k.insertBefore(el('p', 'ki-s', 'ausgewählt: worauf im fundus am meisten verwiesen wird'), b.h);
fo.forEach(function (z) { ix.append(zeile(N[z - 1])); }); b.k.append(ix);
var ganz = fo.map(function (z) { return N[z - 1]; }); if (d.alle) { ganz = ganz.concat(mehr.filter(function (n) { return d.ids.indexOf(n.id) >= 0; })); b.k.insertBefore(el('p', 'ki-s', 'alle ' + ganz.length + ' einträge zu ' + d.alle), ix); if (ganz.length <= 60) { mehr.forEach(function (n) { ix.append(zeile(n)); }); mehr = []; } }
var al = el('button', 'ki-m ki-alle'); al.type = 'button'; al.etcZeig = function () { schwarz(ix); var l = sicht(), n = l.filter(function (i) { return window.etcSeite.liegt().indexOf(i) < 0; }).length; al.hidden = l.length < 3; al.textContent = n ? '+ ' + n + ' in die sammlung' : '− ' + l.length + ' aus der sammlung'; };
function sicht() { return ganz.map(function (n) { return n.id; }); }
al.onclick = function (ev) { ev.stopPropagation(); var l = sicht(), da = window.etcSeite.liegt(), fehlt = l.filter(function (i) { return da.indexOf(i) < 0; }); if (fehlt.length) window.etcSeite.legeAlle(fehlt, al); else l.forEach(function (i) { window.etcSeite.nimm(i); }); setTimeout(al.etcZeig, 60); };
var vorher = d.wunsch && d.wunsch.ohne || []; letzte.gezeigt = sicht().concat(vorher); al.etcZeig(); b.k.append(al);
if (mehr.length) { var m = el('button', 'ki-m ki-mehr', 'weitere fundstellen +' + mehr.length); m.type = 'button'; m.onclick = function (ev) { ev.stopPropagation(); m.remove(); mehr.forEach(function (n) { ix.append(zeile(n)); }); ganz = ganz.concat(mehr.filter(function (n) { return ganz.indexOf(n) < 0; })); b.offen = true; al.etcZeig(); if (letzte && letzte.b === b) letzte.gezeigt = sicht().concat(vorher); b.treffer = sicht(); filtere(); merkOffen(b); }; b.k.append(m); if (b.offen) m.click(); }
b.treffer = ganz.map(function (n) { return n.id; }); filtere();
}
var MERK = 'etc-ki-antworten';
function gemerkt() { try { return JSON.parse(sessionStorage.getItem(MERK) || '[]'); } catch (e) { return []; } }
function schreib(l) { try { sessionStorage.setItem(MERK, JSON.stringify(l.slice(-10))); } catch (e) {} }
function haengt(f) { return NOCH.test(f) || /^\s*und\s/i.test(f) || /(^|\s)(davon|darunter|diese[rnms]?|dieselben|deren|ihnen|dort|dazu|auch|dafür|darin|dabei|solche[rnms]?|stattdessen|hier|er|sie|es|ihm|ihn|beiden?|das)(?=\s|[?.,!]|$)/i.test(f) || worte(f).length <= 2; }
function merke(b, d, N, voll) { var w = d.wunsch; schreib(gemerkt().filter(function (x) { return x.f !== b.f || (x.aus || '') !== b.aus; }).concat([{ f: b.f, aus: b.aus, bild: b.bild || undefined, still: d.still, nach: b.nach || '', v: voll, n: N.map(function (e) { return e.id; }), art: d.art, ids: d.ids && d.ids.length < 400 ? d.ids : null, alle: d.ids && d.ids.length < 400 ? d.alle : undefined, w: w ? { n: w.n, thema: w.thema, x: w.x ? SORTEN.indexOf(w.x) : -1, ohne: w.ohne } : null }])); }
function merkOffen(b) { schreib(gemerkt().map(function (x) { if (x.f === b.f && (x.aus || '') === b.aus) x.offen = true; return x; })); }
function ausMerk(f, gefragt) {
var m = gemerkt().filter(function (x) { return x.f === f && (x.aus || '') === wahl(); })[0]; if (!m || !an || gefragt && haengt(f) && m.nach !== (letzte ? letzte.frage : '')) return false; var D = {}; eintraege().forEach(function (e) { D[e.id] = e; });
var N = m.n.map(function (i) { return D[i]; }); if (N.some(function (e) { return !e; })) return false;
if (lauf) { lauf.abort(); lauf = null; } var b = block(f); b.offen = m.offen; b.nach = m.nach; b.bild = m.bild; if (b.bild && b.bild.length && !BW) bildworte().then(function () { zeigeBilder(b); });
fertig(b, { art: m.art, still: m.still, ids: m.ids, alle: m.alle, wunsch: m.w ? { n: m.w.n, thema: m.w.thema, x: SORTEN[m.w.x] || null, ohne: m.w.ohne } : undefined }, N, m.v, ''); return true;
}
async function fetchWorte(f, v, signal) {
var r = await schick({ schritt: 'worte', frage: f, verlauf: v }, signal), o = await r.json().catch(function () { return {}; });
if (!r.ok) throw Object.assign(new Error('dienst'), { text: o.fehler }); return { muss: o.muss || [], auch: o.auch || [], zahl: o.zahl || 0, bereiche: o.bereiche || [] };
}
function hinweis() { var h = an ? 'suchen und fragen' : 'suchen'; feld.placeholder = h; taste.textContent = h; if (window.etcWolke && etcWolke.sucheName) etcWolke.sucheName(h); }

window.etcFragen.geht = function () { bildworte(); return !!(an && S && !S.auswahl()); };
window.etcFragen.vorfuehren = function (f, voll, adr) { if (!f) { weg(); return; } var D = {}; eintraege().forEach(function (e) { D[e.adresse] = e; }); var N = adr.map(function (a) { return D[a]; }); if (N.some(function (e) { return !e; })) return; feld.value = getippt = wert = f; var b = block(f), z = function () { b.bild = bildwahl(f, N, themenAus(f), [], {}, null); }; if (BW) z(); else bildworte().then(function () { if (!b.k.isConnected || !BW) return; z(); zeigeBilder(b); }); fertig(b, { art: 'normal', ids: null }, N, voll, ''); };
window.etcFragt = function (s) { if (!S) return 0; s = s.trim(); var l = faden && faden.L[faden.L.length - 1]; return l && l.f === s && l.aus === wahl() && l.treffer && l.treffer.length ? 2 : fragt(s) ? 1 : 0; };
window.etcFrage = function (s) { window.etcSeite.wort(s); var l = faden && faden.L[faden.L.length - 1]; if (l && l.f === s && l.aus === wahl() && !l.fehler) angebot(); else frage(); };
window.etcFragenAn = function (x) { an = x; if (!feld) return; hinweis(); if (!an) weg(); else angebot(); };
var getippt = null;
function start() {
feld = document.querySelector('.etc-suche-kopf'); taste = document.querySelector('.etc-such-taste'); S = window.etcSeite && window.etcSeite.ki; if (!feld || !S || !taste) return setTimeout(start, 200);
hinweis();
new MutationObserver(oben).observe(document.querySelector('.etc-ihalt'), { childList: true });
feld.addEventListener('input', function () { getippt = feld.value; angebot(); });
feld.addEventListener('focus', function () { var l = faden && faden.L[faden.L.length - 1]; if (l && feld.value.trim() === l.f) setTimeout(function () { feld.select(); }, 0); });
document.addEventListener('keydown', function (e) { if (e.target !== feld || e.key !== 'Enter' || e.isComposing || !(fragt(feld.value) || nix())) return; e.preventDefault(); e.stopImmediatePropagation(); var l = faden && faden.L[faden.L.length - 1]; if (!l || feld.value.trim() !== l.f || l.aus !== wahl() || !lauf && (l.fehler || letzte && NOCH.test(feld.value))) frage(); }, true);
var gewaehlt = wahl();
setInterval(function () { if (document.hidden || !faden && zu()) return;
if (feld.value !== wert) { wert = feld.value; var l0 = faden && faden.L[faden.L.length - 1]; if (!wert && zu()) weg(); else if (!(wert && wert !== getippt && !(l0 && l0.f === wert.trim()) && ausMerk(wert.trim()))) angebot(); }
else if (faden && zu()) weg();
else if (faden && wahl() !== gewaehlt) angebot(); gewaehlt = wahl();
nixAngebot(); var a = S.ansicht(); if (a !== zuletzt) { zuletzt = a; if (faden) { oben(); setTimeout(filtere, 60); } }
}, 150);
}
start();
})();