(function () {
var C = window.etcFragen || {}, H = document.documentElement, feld, taste, S, faden = null, lauf = null, zuletzt = '', wert = '', letzte = null, an = !C.probe, E = null, NAM = null;
function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
function falt(s) { return (s || '').toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/ł/g, 'l').replace(/đ/g, 'd').replace(/[’‘]/g, "'").replace(/\u00a0/g, ' '); }
function istFrage(s) { s = s.trim(); return /\?$/.test(s) || /^(wer|was|wie|wo|wann|warum|wieso|weshalb|womit|wodurch|wozu|wofür|worin|woran|woraus|woher|wohin|welche[rsnm]?|und|gibt es|hat|haben|ist|sind|kann|kannst|nenn|nenne|erklär|erkläre|vergleich|vergleiche|empfiehl|zeig|zeige|such|suche|finde|gib|stell|liste|alle|ich)\s+\S/i.test(s) || s.split(/\s+/).length >= 5; }

var TIT = null; function istTitel(s) { if (!TIT) { if (!S) return false; TIT = {}; eintraege().forEach(function (e) { [e.titel, e.titel.split(',')[0], e.titel.split(' – ')[0]].forEach(function (x) { if (x.length > 7 || x === e.titel) TIT[falt(x).trim()] = 1; }); }); } return !!TIT[falt(s).trim()]; }
function fragt(s) { return an && !istTitel(s) && (istFrage(s) || LISTE.test(s) || WUNSCH.test(s) || STUECK.test(s) || !!(letzte && (NOCH.test(s) || ANSCHLUSS.test(s)))); }
var ANSCHLUSS = /^(?:(?:und|aber|nur|auch|oder)\s+)*(?:(?:warum|wieso|weshalb|wo|wann|wer|wie|womit|wozu|seit wann|von wem|wie viel|kosten|quellen?|beispiele?|why|how|where|when|who|how much|more)|(?:in|im|aus|ohne|mit|nach|vor|seit|von|für|bei|am)\s+\S.*|(?:ein|zwei|drei|noch ein|andere|weitere|bessere?s?|neuere?|ältere?|kleinere?|größere?)\s+beispiele?|(?:nur|auch)\s+\S.*|(?:etwas\s+)?(?:günstig|billig|klein|größ|ält|neu|einfach|kürz|läng|genau|ausführlich|modern|näh|leicht|schnell)(?:er|ere|eres)|(?:bilder|pläne|grundrisse|schnitte|fotos|details|zahlen|kosten)\s+(?:davon|dazu|dafür)|(?:erzähl|erklär|sag)e?\s.*|(?:darf|muss|soll|sollte|brauche?|geht|reicht|gilt|stimmt|lohnt|hält)\s+\S.*|(?:more|other|any|can|does|is|are|in|what|which)\s+\S.*)\s*[?.!]*$/iu;
var ZAHL = { drei: 3, vier: 4, 'fünf': 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, 'zwölf': 12, 'fünfzehn': 15, zwanzig: 20, 'fünfundzwanzig': 25, 'dreißig': 30, dreissig: 30 }, ALLE = /(^|\s)(alle|sämtliche)(?=\s)/i;
var DINGE = '(?:notizen|eintr[aä]gen?|beispielen?|referenzen|projekten?|sachen|dingen?|arbeiten|werken?|positionen|quellen|orten?|treffern?|tipps|kunstwerke?n?|skulpturen?|installationen?|fotos?|fotografien?|filme?n?|m[oö]beln?|st[uü]hlen?|ausstellungen?|b[uü]e?chern?|texten?|personen|architekt\\p{L}*|b[uü]ros?|details?|normen?|\\p{L}*bauten|bauwerken?|geb[aä]uden?|\\p{L}*h[aä]usern?|kirchen|kapellen|schulen|museen|siedlungen|t[uü]rmen?|hallen)(?![\\p{L}])';
var ZAHLWORT = '(\\d{1,3}|' + Object.keys(ZAHL).join('|') + ')', WUNSCH = new RegExp('(?:^|\\s)' + ZAHLWORT + '\\s+(?:[\\p{L}-]+\\s+){0,3}?' + DINGE, 'iu'), LISTE = /(^|\s)(leseliste|literaturliste|zusammenstellung)(?=\s|[?.,!]|$)/i;
var STUECK = new RegExp('^\\s*(?:(?:bitte|gib|gibt|zeig|zeige|nenn|nenne|such|suche|finde|empfiehl|ich|brauche|suche|möchte|hätte|gern|gerne|mir|uns|kannst|du|mal)\\s+)*' + ZAHLWORT + '\\s+(?!(?:m|cm|mm|km|qm|meter\\p{L}*|quadratmeter\\p{L}*|zentimeter\\p{L}*|jahren?|prozent|euro|dollar|franken|uhr|grad|stock\\p{L}*|geschoss\\p{L}*|etagen?|stunden?|tagen?|minuten?|wochen?|mal)(?![\\p{L}]))(\\p{L}{4,})', 'iu');
var NOCH = new RegExp('^\\s*(?:und\\s+)?(?:bitte\\s+)?(?:(?:zeig|gib)\\s+(?:mir\\s+)?)?(?:(?:noch\\s+)?(?:mal\\s+)?' + ZAHLWORT + '\\s+(?:weitere|andere|mehr)|noch\\s+' + ZAHLWORT + '(?=\\s*(?:$|[?.!]|bitte|davon|' + DINGE + '))|noch\\s+mehr|mehr|weitere|andere|noch\\s+eins|noch\\s+(?:weitere|andere|welche))(?:\\s+(?:davon|bitte|' + DINGE + '))*\\s*[?.!]*$', 'iu');
function eintraege() {
if (!E) E = S.eintraege().map(function (e) { var m = / autor (.*?) (?:fotograf|nutzung|jahr|ort|quelle|themen) /.exec(e.angaben); e.titel = e.zeile[1]; e.autor = m ? m[1] : ''; return e; });
return E;
}
function namen() {
if (NAM) return NAM; var z = {}; NAM = [];
eintraege().forEach(function (e) { var s = {}; [e.titel, e.titel.split(',')[0]].forEach(function (x) { x = x.trim(); if (x.length > 3) { s[x] = 1; if (e.b !== 'wissen' && x.indexOf(' ') > 0 && !/[sßzx.!?*]$/.test(x)) s[x + 's'] = 1; } });
var u = /^(\p{Lu}\p{Ll}+?e)[rs]? (\p{Lu}.*)$/u.exec(e.titel.split(',')[0]), o = / ort (.*?) (?:quelle|themen|autor|jahr|nutzung) /.exec(e.angaben), k = e.titel.split(',')[0].trim().split(' ');
if (u) { s[u[1] + 'n ' + u[2]] = 1; s[u[1] + 'r ' + u[2]] = 1; s[u[1] + ' ' + u[2]] = 1; }
if (k.length > 1 && o && o[1].indexOf(falt(k[k.length - 1])) >= 0) { var ko = k.slice(0, -1).join(' '); if (ko.length > 4 && /[ .\d]/.test(ko) && !KLEIN.test(k[k.length - 2]) && !/^(of|at|do|dos|das|du|des|sur|y|e|et|og|och)$/i.test(k[k.length - 2])) s[ko] = 1; }
for (var x in s) (z[x] = z[x] || []).push(e); });
for (var x in z) NAM.push([x, z[x][0], z[x]]); NAM.sort(function (a, b) { return b[0].length - a[0].length; }); return NAM;
}
var UNVERKENNBAR = { test: function (x) { return /^\p{L}+.*[\d\p{Lu}-]/u.test(x) || BEKANNT.test(x); } }, BEKANNT = /^(?:antivilla|kolumba|einsteinturm|mäusebunker|schaulager|weißenhofsiedlung|castelvecchio|koldinghus|looshaus|margarethenhöhe|bonnefantenmuseum|mossehaus|davidwache|bauhausgebäude|summacumfemmer|bauhaus|boekentoren)s?$/i;
function stelle(t, w) { var i = -1; while ((i = t.indexOf(w, i + 1)) >= 0) if (!/[\p{L}\d]/u.test(t.charAt(i - 1)) && !/[\p{L}\d]/u.test(t.charAt(i + w.length))) return i; return -1; }
function namenIn(t, N) {
var da = {}, W = [], zu = {}; N.forEach(function (n, i) { da[n.id] = i + 1; });
namen().forEach(function (x) { var e = x[1]; if (t.indexOf(x[0]) < 0) return; if (x[2].length > 1) { var hier = x[2].filter(function (y) { return da[y.id]; }); if (!hier.length) return; e = hier.length > 1 ? naechste(t, x[0], hier, da) : hier[0]; }
if (zu[e.id] || stelle(t, x[0]) < 0) return;
if (/^(der|die|das|ein|eine|the) \S+$/i.test(x[0]) && !/[„“"»‚]/.test(t.charAt(t.indexOf(x[0]) - 1))) return;
if (x[0].indexOf(' ') < 0 && e.b !== 'wissen' && (!da[e.id] && !UNVERKENNBAR.test(x[0]) || e.angaben.indexOf(' ort ' + falt(x[0])) >= 0)) return; zu[e.id] = 1; W.push([x[0], e.adresse]); });
folge(t, N).forEach(function (z) { var n = N[z - 1], w; if (zu[n.id] || !(w = teilName(t, n))) return; zu[n.id] = 1; W.push([w, n.adresse]); });
return W;
}
function naechste(t, w, hier, da) { var m = /\[([\d, ]+)\]/.exec(t.slice(stelle(t, w))), l = m ? m[1].split(',').map(Number) : [], e = hier.filter(function (y) { return l.indexOf(da[y.id]) >= 0; })[0]; return e || hier.slice().sort(function (a, b) { return a.titel.length - b.titel.length; })[0]; }
var KLEIN = /^(der|die|das|des|dem|den|in|im|am|an|auf|bei|zu|zum|zur|von|vom|und|für|mit|aus|über|the|of|and|a|in|de|la|le|van|du|di|el|del)$/i;
var ALLG = /^(neue[rsn]?|alte[rsn]?|große[rsn]?|kleine[rsn]?|eigenes|umbau|sanierung|erweiterung|anbau|aufstockung|wiederaufbau|(schul|wohn|reihen|hoch|kunst|gemeinde|gast|land|bauern|fachwerk|holz|miets?|einfamilien|mehrfamilien|doppel|pfarr|rat|kranken|kauf|waren|lager|gew[aä]chs|turn|markt|fabrik|maschinen|reit|sport|stahl|beton|dorf|grund|haupt|industrie|b[uü]ro|glas|stein|lehm|ziegel|backstein|sommer|ferien|wochenend|studenten|stadt|volks|jugend|alters|tor|hinter|vorder|neben|dach|erd|keller|kirchen?|einzel)?(h[aä]us(er|ern|es)?|schulen?|kirchen?|kapellen?|museums?|museen|hallen?|t[uü]rme?n?|bau(ten|s|es)?|siedlung(en)?|bibliothek(en)?|wohnung(en)?|villa|pavillons?|g[aä]rten|parks?|theaters?|zentrums?|hotels?|kl[oö]sters?|br[uü]cken?|studios?|ateliers?|werkst[aä]tt(en)?|gallery|house|houses|school|church|stadt|stra(ss|ß)e|platz|h[oö]fe?s?|tr[aä]gern?|decken?|w[aä]nd(en?)?|eingriffe?n?|parteien|d[aä]cher|dach|fenstern?|treppen?|architektur|architecture|building|center|centre|scheunen?|fabrik(en)?|ensemble|schloss(es)?|bahnhofs?|rathaus(es)?|bestand(s|es)?|beton|holz|stahl|stein|lehm|ziegel|glas))$/iu;
function wortform(a, b) { if (a === b) return true; var x = falt(a), y = falt(b), i = 0; while (i < x.length && x.charAt(i) === y.charAt(i)) i++; var u = x.slice(i), v = y.slice(i), R = x.charAt(i - 1) === 'e' ? /^[snrm]?$/ : /^(e|s|es|n|en)?$/; return i > 3 && R.test(u) && R.test(v); }
function teilName(t, e) {
var X = e.titel.split(' – ')[0].match(/[\p{L}\d.]+/gu) || [], ort = (/ ort (.*?) (?:quelle|themen|autor|jahr|nutzung) /.exec(e.angaben) || [])[1] || '', best = null, m, T = [], re = /[\p{L}\d.]*[\p{L}\d]/gu; while ((m = re.exec(t))) T.push([m[0], m.index]);
X = X.map(function (x) { return x.replace(/\.$/, ''); }).filter(Boolean); if (e.b === 'personen') X = X.slice(-1);
for (var i = 0; i < T.length; i++) for (var j = 0; j < X.length; j++) {
if (KLEIN.test(X[j]) || !wortform(T[i][0], X[j])) continue; var a = i + 1, b = j + 1, ende = i, n = 1, eigen = eigenname(X[j], ort) ? 1 : 0;
while (a < T.length && b < X.length && /^[^.!?;:,\[\]()„“\n]*$/.test(t.slice(T[ende][1] + T[ende][0].length, T[a][1]))) { if (wortform(T[a][0], X[b])) { ende = a; if (!KLEIN.test(X[b])) { n++; if (eigenname(X[b], ort)) eigen++; } a++; b++; } else if (KLEIN.test(T[a][0]) && a - ende < 2) a++; else if (KLEIN.test(X[b])) b++; else break; }
if (!(eigen || n > 1) || n === 1 && (T[i][0].length < 5 || !/^\p{Lu}/u.test(T[i][0]))) continue; if (n > 1 && !eigen && n < X.filter(function (x) { return !KLEIN.test(x); }).length - 1) continue;
var p = n * 2 + eigen; var vorn = i; for (var c = j; c > 0 && vorn > 0 && KLEIN.test(X[c - 1]) && T[vorn - 1][0] === X[c - 1]; c--) vorn--;
if (!best || p > best[0]) best = [p, T[vorn][1], T[ende][1] + T[ende][0].length];
}
if (!best) return ''; var v = best[1], h = best[2]; while (v > 1 && t.charAt(v - 1) === '-' && /\p{L}/u.test(t.charAt(v - 2))) { v--; while (v > 0 && /\p{L}/u.test(t.charAt(v - 1))) v--; } while (t.charAt(h) === '-' && /\p{L}/u.test(t.charAt(h + 1))) { h++; while (/\p{L}/u.test(t.charAt(h))) h++; }
return t.slice(v, h).replace(/[.\s]+$/, '');
}
var ORTE = null; function istOrt(k) { if (!ORTE) { ORTE = {}; eintraege().forEach(function (e) { ((/ ort (.*?) (?:quelle|themen|autor|jahr|nutzung) /.exec(e.angaben) || [])[1] || '').split(/[^a-z0-9]+/).forEach(function (x) { ORTE[x] = 1; }); }); } return ORTE[k] === 1; }
var ZT = {}; function eigenname(w, ort) { var k = falt(w); if (istOrt(k)) return false; if (w.length < 5 || !/^\p{Lu}/u.test(w) || ALLG.test(w)) return false; if (ZT[k] === undefined) ZT[k] = eintraege().filter(function (e) { return stelle(e.titel, w) >= 0; }).length; return ZT[k] <= 2 && (' ' + ort + ' ').indexOf(' ' + k + ' ') < 0; }
function folge(s, N) { var l = []; (s.match(/\[[\d, ]+\]/g) || []).forEach(function (t) { t.match(/\d+/g).forEach(function (z) { if (N[z - 1] && l.indexOf(+z) < 0) l.push(+z); }); }); return l; }
function mitNamen(a, t, W, schon) {
var i = -1, w = null; W.forEach(function (x) { if (schon[x[1]]) return; var j = stelle(t, x[0]); if (j >= 0 && (i < 0 || j < i || (j === i && x[0].length > w[0].length))) { i = j; w = x; } });
if (!w) { a.append(t); return; }
schon[w[1]] = 1; var l = el('a', 'ki-w', w[0]); l.href = '#' + w[1]; l.onclick = function () { geoeffnet(faden && faden.L[faden.L.length - 1], adressen()[w[1]]); }; a.append(t.slice(0, i), l); mitNamen(a, t.slice(i + w[0].length), W, schon);
}
function zeichne(a, s, N, W) {
var schon = {}; a.textContent = ''; a.lang = (s.match(/ (the|of|and|is|with) /g) || []).length > (s.match(/ (der|die|das|und|ist|mit) /g) || []).length ? 'en' : 'de'; s = s.replace(/\s*§\s*|[{}]/g, '').replace(/^\s*[*-]\s+/gm, '– ').replace(/^#+\s*/gm, '').replace(/\n{3,}/g, '\n\n');
s.split('\n\n').forEach(function (ab) { if (!ab.trim()) return; var p = el('div', 'ki-p'); a.append(p);
ab.split(/(\s*\[[\d, ]+\]|\*\*[^*]+\*\*)/).forEach(function (t) {
if (!/^\s*\[[\d, ]+\]$/.test(t)) mitNamen(p, t.replace(/\*/g, ''), W, schon); }); });
}
function schwarz(ix) { var da = window.etcSeite.liegt(); Array.prototype.forEach.call(ix.children, function (l) { l.classList.toggle('ki-drin', da.indexOf(l.etcId) >= 0); }); }
function zeile(n, b) { var l = el('a'), t = el('span', 'etc-ti', n.zeile[1]); l.href = '#' + n.adresse; l.etcId = n.id; l.etcAuf = function () { geoeffnet(b, n); };
l.onclick = function (ev) { geoeffnet(b, n); if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
if (matchMedia('(max-width: 800px)').matches && window.etcSeite.liegt().indexOf(n.id) < 0) { ev.preventDefault(); window.etcSeite.lege(n.id); setTimeout(function () { if (l.parentNode) schwarz(l.parentNode); }, 60); return; }
if (window.etcSeite.liegt().indexOf(n.id) >= 0) { ev.preventDefault(); window.etcSeite.nimm(n.id); } else if (location.hash === l.hash) { ev.preventDefault(); window.dispatchEvent(new Event('hashchange')); } };
l.append(el('span', 'etc-nr', n.zeile[0]), t, el('span', 'etc-typ', n.zeile[2])); return l; }

function zeigeBilder(b) {
if (b.bk || !b.bild || !b.bild.length) return; var D = adressen(), k = b.bk = el('div', 'ki-bilder'), vor = null, R = [];
b.bild.forEach(function (x) { var e = D[x[0]], w = x[3], h = x[4], art = x[6]; if (!e || !/^[\w.-]+$/.test(x[2]) || !(w > 0 && h > 0)) return; var a = el('a', 'ki-bild'), i = el('img'), r = w / h; a.href = '#' + e.adresse; R.push(r); a.style.setProperty('--r', r.toFixed(3));
a.onclick = function (ev) { geoeffnet(b, e); if (ev.metaKey || ev.ctrlKey || ev.shiftKey || location.hash !== a.hash) return; ev.preventDefault(); window.dispatchEvent(new Event('hashchange')); };
i.alt = e.titel + (art ? ', ' + art : ''); i.width = w; i.height = h; i.style.aspectRatio = w + ' / ' + h; i.decoding = 'async'; if (x[5]) { i.sizes = '(max-width: 800px) 60vw, 420px'; i.srcset = 'img/' + x[2] + '-k.webp 800w, img/' + x[2] + '.webp ' + w + 'w'; } i.src = 'img/' + x[2] + (x[5] ? '-k' : '') + '.webp';
a.append(i, el('span', '', vor === e.id && art ? art : e.titel.split(',')[0] + (art ? ', ' + art : ''))); vor = e.id; k.append(a); });
var su = R.reduce(function (x, y) { return x + y; }, 0); if (R.length > 1 && su > 3.4) k.classList.add('ki-unter');
else { k.style.gridTemplateColumns = R.map(function (x) { return 'minmax(0, ' + x.toFixed(3) + 'fr)'; }).join(' '); k.style.maxWidth = 'min(var(--satz), calc(var(--ki-hoch) * ' + su.toFixed(3) + ' + ' + 12 * (R.length - 1) + 'px))'; }
if (k.firstChild) b.k.insertBefore(k, b.a);
}
function bilderWeg(b) { b.bild = null; if (b.bk) { b.bk.remove(); b.bk = null; } }

function flaeche() { var a = S.ansicht(); return a === 'karte' || a === 'graph' || a === 'tafel'; }
function oben() { if (!faden) return; var o = S.ort(); if (o.firstChild !== faden) o.insertBefore(faden, o.firstChild); H.classList.toggle('ki-flaeche', flaeche()); griffe(o); }
var teil = 0, griff = null; try { teil = +sessionStorage.getItem('etc-ki-teil') || 0; } catch (e) {}
function teile(x) { teil = x; if (faden) faden.style.maxHeight = teil && griff && griff.parentNode ? (teil * 100).toFixed(2) + '%' : ''; }
function griffe(o) {
var a = S.ansicht(), an = a === 'karte' || a === 'graph'; if (!an) { if (griff) griff.remove(); faden.style.maxHeight = ''; return; }
if (!griff) {
griff = el('div', 'ki-griff'); griff.tabIndex = 0; griff.setAttribute('role', 'separator'); griff.setAttribute('aria-orientation', 'horizontal'); griff.setAttribute('aria-label', 'Antwort größer oder kleiner ziehen'); var von = null;
var lege = function (px) { var h = griff.parentNode.clientHeight; teile(Math.max(54, Math.min(px, faden.scrollHeight + 1, h - 90)) / h); }, fest = function () { try { sessionStorage.setItem('etc-ki-teil', teil); } catch (e) {} filtere(); };
griff.addEventListener('pointerdown', function (ev) { if (ev.button) return; ev.preventDefault(); ev.stopPropagation(); griff.setPointerCapture(ev.pointerId); von = [ev.clientY, faden.offsetHeight, 0]; griff.classList.add('ki-zieht'); });
griff.addEventListener('pointermove', function (ev) { if (!von) return; ev.stopPropagation(); if (Math.abs(ev.clientY - von[0]) > 2) von[2] = 1; if (von[2]) lege(von[1] + ev.clientY - von[0]); });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { griff.addEventListener(n, function (ev) { ev.stopPropagation(); if (!von) return; var z = von[2]; von = null; griff.classList.remove('ki-zieht'); if (z) fest(); }); });
['touchstart', 'touchmove', 'touchend', 'mousedown', 'click'].forEach(function (n) { griff.addEventListener(n, function (ev) { ev.stopPropagation(); }, { passive: true }); });
griff.addEventListener('dblclick', function (ev) { ev.stopPropagation(); teile(0); fest(); });
griff.addEventListener('keydown', function (ev) { if (ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown') return; ev.preventDefault(); ev.stopPropagation(); lege(faden.offsetHeight + (ev.key === 'ArrowDown' ? 40 : -40)); fest(); });
}
if (faden.nextSibling !== griff) faden.after(griff); teile(teil); if (faden.etcMisst) return; faden.etcMisst = true; var f = faden, ro = new ResizeObserver(function () { if (f !== faden) { ro.disconnect(); return; } griff.style.top = f.offsetHeight + 'px'; griff.hidden = !f.offsetHeight; }); ro.observe(f);
}
function zeilen() { return faden && H.classList.contains('ki-an') && !H.classList.contains('ki-ruht') && !flaeche() ? Array.prototype.slice.call(faden.querySelectorAll('.ki-ix a')) : []; }
function markiert() { return zeilen().filter(function (l) { return l.classList.contains('ki-wahl'); })[0]; }
function steht(e) { var l = faden && faden.L[faden.L.length - 1]; return !!(e.target === feld && !e.isComposing && !e.metaKey && !e.ctrlKey && !e.altKey && l && !lauf && !l.fehler && !zu() && feld.value.trim() === l.f && l.aus === wahl() && !NOCH.test(feld.value)); }
function tasten(e) {
if (e.isComposing || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || !/^(Enter|ArrowUp|ArrowDown)$/.test(e.key) || !faden || zu() || S.reihe()) return false;
var z = e.target; if (z !== feld && z && z.closest && z.closest('input, textarea, select, [contenteditable], .ki-griff' + (e.key === 'Enter' ? ', button, a, summary' : ''))) return false;
var l = zeilen(), m = markiert(); if (!l.length || z === feld && feld.value.trim() !== jetzige().f) return false;
if (e.key === 'Enter') { if (!m) return false; var i = m.etcId; if (window.etcSeite.liegt().indexOf(i) >= 0) window.etcSeite.nimm(i); else window.etcSeite.legeAlle([i], m); setTimeout(function () { if (m.parentNode) schwarz(m.parentNode); }, 60); return true; }
var n = l.indexOf(m) + (e.key === 'ArrowDown' ? 1 : -1); if (n >= l.length) n = l.length - 1; if (m) m.classList.remove('ki-wahl'); if (n >= 0) { l[n].classList.add('ki-wahl'); l[n].scrollIntoView({ block: 'nearest' }); } else if (m) S.ort().scrollTop = 0; return true;
}
var AD = null; function adressen() { if (!AD) { AD = {}; eintraege().forEach(function (e) { AD[e.adresse] = e; }); } return AD; }
function neuerFaden() { if (!faden) { faden = el('div', 'ki'); faden.L = []; } oben(); return faden; }
function erstHinweis() { try { if (localStorage.getItem('etc-frag-hinweis')) return ''; } catch (e) {} return el('p', 'ki-hinweis', 'Hier antwortet kein Mensch. Die Antworten schreibt das Sprachmodell Claude automatisch aus den Einträgen im Fundus. Sie können Fehler enthalten.'); }
function angebotWeg() { var b = faden && faden.querySelector('.ki-los'), eh = faden && faden.querySelector('.ki-hinweis'); if (eh) eh.remove(); if (b) b.remove(); if (faden && !faden.firstChild) { if (griff) griff.remove(); faden.remove(); faden = null; H.classList.remove('ki-an', 'ki-frage', 'ki-flaeche'); S.menge(undefined); } }
function zu() { return !S.offen(); }
function weg() { if (lauf) { lauf.abort(); lauf = null; } if (!faden) return; if (griff) griff.remove(); faden.remove(); faden = null; letzte = null; H.classList.remove('ki-an', 'ki-frage', 'ki-flaeche', 'ki-ruht'); S.menge(undefined); }
function filtere() {
if (!faden || H.classList.contains('ki-ruht')) return; var b = faden.L[faden.L.length - 1], T = b && b.treffer, n = S.menge(T && T.length ? T : null);
if (b) b.h.textContent = S.ansicht() === 'karte' && T && T.length && n < T.length ? (n ? n + ' von ' + T.length : 'keiner der einträge') + ' auf der karte' : '';
}
function sucht() { var w = S.auswahl(); return !w ? 'sucht im ganzen fundus …' : 'sucht in ' + (w.lab === 'sammlung' ? 'der sammlung' : 'der auswahl') + ' …'; }
function wahl() { var a = S.auswahl(); return a ? a.lab + (/sammlung/.test(a.lab) ? ' ' + Object.keys(a.m).filter(function (k) { return k !== '__n'; }).join(' ') : '') : ''; }
function angebot() {
var s = feld.value.trim(), b0 = faden && faden.L[faden.L.length - 1]; if (b0 && s === b0.f && b0.aus === wahl()) { angebotWeg(); H.classList.remove('ki-ruht'); H.classList.add('ki-an', 'ki-frage'); filtere(); return; }
if (!fragt(s)) { angebotWeg(); if (faden) { H.classList.toggle('ki-ruht', !!s); H.classList.toggle('ki-an', !s); H.classList.toggle('ki-frage', !s); if (s) S.menge(undefined); else filtere(); } return; }
neuerFaden(); H.classList.remove('ki-ruht'); H.classList.add('ki-frage'); if (faden.L.length) H.classList.add('ki-an');
if (!faden.querySelector('.ki-los')) { var b = el('button', 'ki-los', 'antworten'); b.type = 'button'; b.append(el('small', '', 'enter')); b.onclick = function (ev) { ev.stopPropagation(); frage(); }; var eh = erstHinweis(); faden.insertBefore(b, faden.firstChild); if (eh) b.after(eh); }
if (!faden.L.length) filtere(); else b0.k.parentNode && zeigeLetzte(faden.querySelector('.ki-los'));
}
function nix() { return an && (!faden || H.classList.contains('ki-ruht')) && feld.value.trim().length > 2 && document.querySelector('.etc-ihalt > .etc-nichts'); }
function nixAngebot() { var i = document.querySelector('.etc-ihalt'), n = nix(), v = !n && an && !faden && !flaeche() && feld.value.trim().length > 2 && S.verbessert(), da = document.querySelector('.ki-nix'); if (!n && !v) { if (da) da.remove(); return; } if (da) return; var k = el('div', 'ki ki-nix'), b = el('button', 'ki-los', 'antworten'); b.type = 'button'; if (n) b.append(el('small', '', 'enter')); b.onclick = function (ev) { ev.stopPropagation(); k.remove(); frage(); }; k.append(b, erstHinweis()); if (n) n.after(k); else i.insertBefore(k, i.firstChild); }
function zeigeLetzte(x) { if (flaeche()) return; var o = S.ort(), r = x.getBoundingClientRect(), q = o.getBoundingClientRect(); if (r.bottom > q.bottom - 20 || r.top < q.top) o.scrollTop += r.top - q.top - 12; }
async function schick(b, signal) {
var los = function (c) { var k = { 'Content-Type': 'application/json' }; if (c) k[/^Bearer /.test(c) ? 'Authorization' : 'X-Schalter'] = c; return fetch(C.dienst, { method: 'POST', headers: k, body: JSON.stringify(b), signal: signal }); };
var c = C.code ? await C.code() : '', r = await los(c); if (r.status !== 401 && (r.status !== 429 || c) || !C.eigen) return r;
c = await C.code(12000, r.status === 401 && !!c); if (!c) throw Object.assign(new Error('dienst'), { text: 'Deine Anmeldung ließ sich gerade nicht prüfen. Bitte frag noch einmal; hilft das nicht, melde dich ab und wieder an.' });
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
var b = { f: f, k: el('section', 'ki-b'), a: el('div', 'ki-a ki-warte', sucht()), h: el('div', 'ki-h'), treffer: null, aus: wahl(), sucht: sucht() };
b.a.setAttribute('aria-live', 'polite'); b.k.append(el('p', 'ki-q', f), el('p', 'ki-von', 'automatisch geschrieben vom Sprachmodell Claude'), b.a, b.h); try { localStorage.setItem('etc-frag-hinweis', '1'); } catch (e) {}
faden.L.forEach(function (x) { x.k.remove(); }); faden.L = [b]; faden.append(b.k); filtere(); if (!flaeche()) S.ort().scrollTop = 0; zeigeLetzte(b.k); return b;
}
function geoeffnet(b, e) {
if (!b || !e || !b.themen || !b.themen.length || !C.dienst || C.eigen && C.eigen()) return; b.auf = b.auf || {}; if (b.auf[e.id]) return; b.auf[e.id] = 1;
Promise.resolve(C.code ? C.code() : '').then(function (c) { if (!/^Bearer /.test(c)) return; return fetch(C.dienst, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: c }, body: JSON.stringify({ schritt: 'klick', themen: b.themen, adresse: e.adresse }) }); }).catch(function () {});
}
var ZULETZT = 'etc-angesehen', ZUG = ['typ', 'umgang', 'material', 'thema', 'land'];
function angesehen() { try { var l = JSON.parse(localStorage.getItem(ZULETZT) || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
function merkAnsehen() { if (!H.classList.contains('etc-angemeldet')) return; var a = decodeURIComponent(location.hash.slice(1)), l; if (!adressen()[a]) return; l = angesehen().filter(function (x) { return x !== a; }); l.push(a); try { localStorage.setItem(ZULETZT, JSON.stringify(l.slice(-60))); } catch (e) {} }
function ohneVorlieben() { try { return localStorage.getItem('etc-vorlieben') === 'aus'; } catch (e) { return false; } }
function interesse() {
if (ohneVorlieben()) return undefined; var D = adressen(), je = {}, l = []; eintraege().forEach(function (e) { je[e.id] = e.adresse; });
function dazu(a) { if (a && D[a] && l.indexOf(a) < 0 && l.length < 12) l.push(a); } window.etcSeite.liegt().slice(-6).reverse().forEach(function (i) { dazu(je[i]); }); angesehen().slice(-12).reverse().forEach(dazu); return l.length > 2 ? l : undefined;
}
function frueher(f) { if (ohneVorlieben()) return undefined; var l = [], ab = Date.now() - 30 * 864e5; lang().slice().reverse().forEach(function (x) { if (x.f && x.f !== f && x.t > ab && l.indexOf(x.f) < 0 && l.length < 4) l.push(x.f.slice(0, 160)); }); return l.length ? l.reverse() : undefined; }
function vorlieben(l) {
var W = window.etcAuswahl, Z = {}, n = 0; if (!W || l.length < 3 || ohneVorlieben()) return l; function dazu(id, g) { n += g; ZUG.forEach(function (d) { W.werte(id, d).forEach(function (v) { Z[d + v] = (Z[d + v] || 0) + g; }); }); }
window.etcSeite.liegt().forEach(function (i) { dazu(i, 2); }); (window.etcSeite.ordner() || []).forEach(function (o) { if (o.i === 'herz') ((o.s && o.s[0] || o).e || []).forEach(function (a) { var e = adressen()[a]; if (e) dazu(e.id, 3); }); }); angesehen().forEach(function (a) { var e = adressen()[a]; if (e) dazu(e.id, 1); }); if (n < 6) return l;
var P = l.map(function (e) { var s = 0, k = 0; ZUG.forEach(function (d) { W.werte(e.id, d).forEach(function (v) { s += (Z[d + v] || 0) / n; k++; }); }); return k ? s / Math.sqrt(k) : 0; }), mitte = P.reduce(function (a, b) { return a + b; }, 0) / P.length || 1;
return l.map(function (e, i) { return [i - Math.min(3, Math.max(0, (P[i] / mitte - 1) * 3)), i, e]; }).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; }).map(function (x) { return x[2]; });
}
var ZEILEN = { zeig: 12, liste: 30, buch: 8 };
var ganzer = '', nochmal = '';
function jetzige() { return faden && faden.L[faden.L.length - 1]; }
function eins(a, c) { return (a || []).concat(c || []).filter(function (x, i, l) { return l.indexOf(x) === i; }); }
function eintrag(b) { return gemerkt().filter(function (x) { return x.f === b.f && (x.aus || '') === b.aus; })[0]; }
window.etcFragen.neuGeht = function () { var b = jetzige(); return !!(an && b && !lauf && !b.demo && feld.value.trim() === b.f && b.aus === wahl()); };
window.etcFragen.neu = function () { var b = jetzige(); if (window.etcFragen.neuGeht()) frage(b.fehler || !b.zeigt || !eintrag(b) ? undefined : b); };
function ohneListen(j) { var o = Object.assign({}, j); delete o.andere; delete o.neuere; return o; }
function gehe(b, vor) {
var j = eintrag(b), A = b.andere || [], N = b.neuere || [], v = vor ? N[0] : A[0]; if (!j || !v) return; var o = [ohneListen(j)];
schreib(gemerkt().filter(function (x) { return x.f !== b.f || (x.aus || '') !== b.aus; }).concat([Object.assign({}, v, { gesehen: eins(b.gesehen, b.zeigt()), andere: vor ? o.concat(A) : A.slice(1), neuere: vor ? N.slice(1) : o.concat(N) })])); ausMerk(b.f);
}
var SCHREIBT = 8000;
async function frage(neu) {
var f = neu ? neu.f : feld.value.trim(); if (!f) return; if (!neu && !(letzte && letzte.frage === f && NOCH.test(f)) && ausMerk(f, true)) { if (matchMedia('(hover: none)').matches) feld.blur(); return; } if (lauf) lauf.abort();
var davor = neu ? null : letzte, b = block(f), N = [], W = [], voll = '', ab = lauf = new AbortController(), fehler = '', uhr = 0, spaet = false, bild = 0, wz = 0, zuEnde = false, d = { art: 'zeig', gut: 0 }, D = adressen(), wo = null; b.nach = davor ? davor.frage : '';
b.verlauf = davor ? { frage: [].concat(davor.kette || davor.frage).join(' / '), kette: [].concat(davor.kette || davor.frage), antwort: davor.antwort, adressen: davor.gezeigt } : null;
if (neu) { var vm = eintrag(neu); b.nach = neu.nach; b.kette = neu.kette; b.verlauf = neu.verlauf; b.offen = neu.offen; b.gesehen = eins(neu.gesehen, neu.zeigt()); b.andere = (neu.neuere || []).slice().reverse().concat([ohneListen(vm)], neu.andere || []).slice(0, 5); b.sucht = b.a.textContent = 'sucht noch einmal …'; }
if (matchMedia('(hover: none)').matches) feld.blur(); else if (!neu) feld.select();
function text() { var voll2 = voll.replace(/ ?\((\d{1,2}(?:, ?\d{1,2})*)\)(?=[ .,;:]|$)/g, ' [$1]').replace(/[{}]/g, ''); return wo ? voll2.replace(/ ?\[[\d, ]+\]/g, function (t) { var l = t.match(/\d+/g).map(function (z) { return wo[z]; }).filter(Boolean); return l.length ? ' [' + l.join(', ') + ']' : ''; }) : voll2; }
function male() { bild = 0; if (!voll.trim()) return; b.a.classList.remove('ki-warte'); zeichne(b.a, text(), N, W); }
function warte() { clearTimeout(uhr); uhr = setTimeout(function () { spaet = true; ab.abort(); }, 100000); }
var reihe = [], rest = [], schon = {}, takt = 0, zeile0 = null, seit = 0, waehlt = false;
function kurz(n) { return n.titel.split(',')[0]; }
function lies(l, w) {
if (voll || takt < 0 || !l.length && !w) return;
rest = eins(reihe, rest); reihe = l.filter(function (n) { return !schon[kurz(n)]; }); waehlt = !!w; seit = Date.now();
if (!w && reihe.length > 30) reihe = reihe.slice(20).concat(reihe.slice(0, 20));
if (!takt) naechster();
}
function naechster() {
if (lauf !== ab || voll || !b.a.classList.contains('ki-warte')) return;
var n = reihe.shift(), alt = false; while (n && schon[kurz(n)]) n = reihe.shift();
if (!n) { while (rest.length && (!n || schon[kurz(n)])) n = rest.shift(); if (n && schon[kurz(n)]) n = null; alt = !!n && waehlt; }
if (!n && waehlt) { takt = -1; b.a.classList.remove('ki-liest'); b.a.textContent = 'schreibt die antwort …'; return; }
var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, p = alt ? (ruhig ? 1600 : 850) : waehlt ? Math.max(ruhig ? 1200 : 700, Math.min(1600, (SCHREIBT - (Date.now() - seit)) / (reihe.length + 1))) : ruhig ? 1200 : 450;
if (n) { schon[kurz(n)] = 1; rolle(kurz(n) + ' …', Math.min(320, p * .6)); var vor = alt ? 'durchgesehen: ' : 'liest gerade '; if (b.a.firstChild.data !== vor) b.a.firstChild.data = vor; }
takt = setTimeout(naechster, p);
}
function rolle(s, ms) {
if (!zeile0) { zeile0 = el('span', 'ki-gerade'); zeile0.setAttribute('aria-hidden', 'true'); b.a.textContent = 'liest gerade '; b.a.classList.add('ki-liest'); b.a.append(zeile0); }
var alt = zeile0.lastChild, neu = el('span', alt ? 'ki-unten' : '', s); zeile0.style.setProperty('--ms', Math.round(ms) + 'ms'); while (zeile0.childNodes.length > 1) zeile0.firstChild.remove();
zeile0.append(neu); if (!alt) return; void neu.offsetWidth; neu.classList.remove('ki-unten'); alt.classList.add('ki-oben');
}
function melde(o) { warte();
if (o.w) {
var l = (o.n || []).concat(o.v || []); d.art = o.w.art; d.anzahl = o.w.anzahl; b.themen = o.w.themen || []; if (o.w.bezug && davor) { var ke = [].concat(davor.kette || davor.frage, f); b.kette = ke.length > 4 ? ke.slice(0, 1).concat(ke.slice(-3)) : ke; }    if (l.some(function (a) { return !D[a]; })) { wo = {}; var k = 0; l.forEach(function (a, i) { if (D[a]) wo[i + 1] = ++k; }); }
N = l.map(function (a) { return D[a]; }).filter(Boolean); d.gut = (o.n || []).filter(function (a) { return D[a]; }).length;
lies(N, true);
}
if (o.l) lies(o.l.map(function (a) { return D[a]; }).filter(Boolean));
if (o.b) { b.bild = o.b; zeigeBilder(b); }
if (o.t) { if (!voll && waehlt) SCHREIBT = Math.max(3000, Math.min(16000, (SCHREIBT + Date.now() - seit) / 2)); voll += o.t; if (Date.now() - wz > 300) { wz = Date.now(); W = namenIn(text(), N); } if (!bild) bild = requestAnimationFrame(male); } if (o.raus) d.raus = o.raus; if (o.fehler) fehler = o.fehler; if (o.ende) zuEnde = true;
}
warte(); try {
var wa = S.auswahl(), al = ALLE.test(f) && S.frage(f), nur = wa && eintraege().filter(function (e) { return wa.m[e.id]; }).map(function (e) { return e.adresse; });
if (al && al.n) { d.alle = al.lab; d.ids = eintraege().filter(function (e) { return al.m[e.id] && (!wa || wa.m[e.id]); }).map(function (e) { return e.id; }); if (!nur && d.ids.length) nur = eintraege().filter(function (e) { return al.m[e.id]; }).map(function (e) { return e.adresse; }); }
await rufe({ schritt: 'suche', frage: f, verlauf: b.verlauf || null, gesehen: b.gesehen, vorher: neu ? vm.v : undefined, nur: nur || undefined, interesse: interesse(), frueher: frueher(f), bilder: true }, ab.signal, melde); if (!fehler && !(zuEnde && voll.trim())) fehler = zuEnde ? 'Es kam keine Antwort.' : 'Die Antwort ist abgebrochen.';
} catch (e) { if (spaet && lauf === ab) fehler = voll ? 'Die Antwort ist abgebrochen.' : 'Das Fragen dauert gerade zu lange.'; else if (e.name === 'AbortError') { clearTimeout(uhr); if (!voll) { b.k.remove(); if (faden) faden.L = faden.L.filter(function (x) { return x !== b; }); } return; } else if (lauf !== ab) { clearTimeout(uhr); return; } else fehler = voll ? 'Die Antwort ist abgebrochen.' : e.text && !/unlesbar/.test(e.text) ? e.text : 'Das Fragen ist gerade nicht erreichbar.'; }
clearTimeout(uhr); if (bild) { cancelAnimationFrame(bild); bild = 0; }
if (lauf === ab) lauf = null; else return;
if (fehler && !voll && !spaet && nochmal !== f && /gerade nicht geklappt|gerade nicht erreichbar|antwortet gerade nicht|abgebrochen|keine Antwort/.test(fehler)) { nochmal = f; b.k.remove(); if (faden) faden.L = faden.L.filter(function (x) { return x !== b; }); await new Promise(function (ok) { setTimeout(ok, 1500); }); if (lauf) return; if (!feld.value.trim()) feld.value = getippt = wert = f; return feld.value.trim() === f ? frage(neu) : undefined; }
nochmal = '';
if (neu && (fehler || !N.length || /^(Dazu (steht nichts|hat sich)|Das gehört nicht)/.test(voll)) && ausMerk(f)) { var jb = jetzige(); jb.gesehen = b.gesehen; jb.k.insertBefore(el('p', 'ki-neu', fehler || 'mehr findet sich dazu gerade nicht'), jb.a); return; }
if (!neu && !fehler && wa && !/sammlung/.test(wa.lab) && /^Dazu (steht nichts|hat sich) in dieser Auswahl/.test(voll) && window.etcAuswahl && window.etcAuswahl.leer) { b.k.remove(); if (faden) faden.L = faden.L.filter(function (x) { return x !== b; }); window.etcAuswahl.leer(); feld.value = getippt = wert = f; ganzer = f; return frage(); }
if (ganzer === f) b.k.insertBefore(el('p', 'ki-s', 'in der auswahl fand sich nichts, das kommt aus dem ganzen fundus'), b.a); ganzer = '';
voll = text(); fertig(b, d, N, voll, fehler); if (!fehler && voll.length > 1 && N.length) merke(b, d, N, voll);
}
var FUELL = /^(wer|was|wie|wo|wann|warum|wieso|welche[rsnm]?|womit|wofür|woraus|und|oder|aber|auch|ist|sind|war|waren|wird|werden|wurde|hat|haben|gibt|gab|es|ein|eine[rsnm]?|der|die|das|des|dem|den|in|im|am|an|auf|aus|von|vom|mit|zu|zum|zur|für|bei|über|nach|ich|du|mir|mich|uns|man|sich|sie|er|kann|kannst|könnte|soll|sollte|muss|möchte|brauche|suche|such|zeig|zeige|nenn|nenne|gib|finde|bitte|mal|gern|gerne|gute[rsn]?|schöne[rsn]?|lohnen|macht|machen|altes?|alten?|beispiele?|referenzen|einträge|notizen|sachen|dinge|unterschied|zwischen|\d+|the|what|which|who|how|is|are|of|a|an|and|do|does|for|with|me|show)$/;
function ohneDienst(b) {
var r = null, w = b.f.toLowerCase().replace(/[?!.,„“"]/g, ' ').split(/\s+/).filter(function (x) { return x && !FUELL.test(x); }); [w, w.filter(function (x) { return x.length > 5; }), w.slice().sort(function (x, y) { return y.length - x.length; }).slice(0, 1)].some(function (l) { try { r = l.length ? window.etcSeite.frage(l.join(' ')) : null; } catch (e) {} return r && r.n && r.n <= 400; }); if (!r || !r.n || r.n > 400) return; var l = eintraege().filter(function (e) { return r.m[e.id]; }); if (!l.length) return;
var ix = el('div', 'ki-ix'); l.slice(0, 12).forEach(function (n) { ix.append(zeile(n, b)); }); b.k.append(el('p', 'ki-s', r.n > 12 ? 'die suche findet ' + l.length + ' einträge, zum beispiel' : 'die suche findet'), ix); schwarz(ix);
}
function fertig(b, d, N, voll, fehler) {
var W = [], thema = !/^(Das gehört nicht zum Thema|Dazu (?:steht nichts i(?:m Fundus|n (?:der Sammlung|dieser Auswahl))|hat sich i(?:m Fundus|n dieser Auswahl) nichts gefunden)|Hier antwortet (?:eine KI|Claude))/.test(voll);
if (!thema) bilderWeg(b); else zeigeBilder(b);
W = namenIn(voll, N); if (voll) { b.a.classList.remove('ki-warte'); zeichne(b.a, voll, N, W); } if (fehler) { b.a.classList.remove('ki-warte'); if (!voll) b.a.textContent = ''; b.a.append(el('span', 'ki-fehler', (voll ? '\n' : '') + fehler));
b.fehler = true; var nm = el('button', 'ki-m', 'noch einmal fragen'); nm.type = 'button'; nm.onclick = function (ev) { ev.stopPropagation(); feld.value = getippt = wert = b.f; frage(); }; b.k.append(nm); if (!voll) { ohneDienst(b); return; } }
if (/^Dazu (steht nichts|hat sich) in dieser Auswahl/.test(voll) && S.auswahl() && window.etcAuswahl && window.etcAuswahl.leer) { var gz = el('button', 'ki-m', 'im ganzen fundus fragen'); gz.type = 'button'; gz.onclick = function (ev) { ev.stopPropagation(); var f = b.f; window.etcAuswahl.leer(); feld.value = getippt = wert = f; frage(); }; b.k.append(gz); }
if (!N.length || !voll || !thema) return; var fo = folge(voll, N); W.forEach(function (w) { N.forEach(function (n, i) { if (n.adresse === w[1] && fo.indexOf(i + 1) < 0) fo.push(i + 1); }); });
(b.bild || []).forEach(function (x) { var i = N.map(function (n) { return n.adresse; }).indexOf(x[0]); if (i >= 0 && fo.indexOf(i + 1) < 0) fo.push(i + 1); });
var imText = fo.map(function (z) { return N[z - 1].adresse; });
var raus = d.raus || [], passt = function (n) { return raus.indexOf(n.adresse) < 0; };
var genug = d.art === 'liste' ? d.anzahl || 12 : ZEILEN[d.art] || 0; for (var gi = 1; gi <= d.gut && fo.length < genug; gi++) if (fo.indexOf(gi) < 0 && passt(N[gi - 1])) fo.push(gi);
if (d.art === 'zeig' && (b.gesehen || []).length) N.forEach(function (n, i) { if (fo.length < genug && fo.indexOf(i + 1) < 0 && passt(n) && b.gesehen.indexOf(n.adresse) >= 0) fo.push(i + 1); });
letzte = { b: b, frage: b.f, kette: b.kette, antwort: voll };
var ix = el('div', 'ki-ix'), mehr = vorlieben(N.filter(function (n, i) { return fo.indexOf(i + 1) < 0 && passt(n); })), da = {}; N.forEach(function (n) { da[n.id] = 1; });
var genannt = fo.map(function (z) { return N[z - 1].adresse; }); b.zeigt = function () { return imText.length ? imText : d.alle ? genannt : gezeigt(); };
if (d.ids) eintraege().forEach(function (e) { if (!da[e.id] && d.ids.indexOf(e.id) >= 0) mehr.push(e); });
fo.forEach(function (z) { ix.append(zeile(N[z - 1], b)); }); b.k.append(ix);
var ganz = fo.map(function (z) { return N[z - 1]; }); if (d.alle) { ganz = ganz.filter(function (n) { return d.ids.indexOf(n.id) >= 0; }).concat(mehr.filter(function (n) { return d.ids.indexOf(n.id) >= 0; })); b.k.insertBefore(el('p', 'ki-s', 'alle ' + ganz.length + ' einträge zu ' + d.alle), ix); if (ganz.length <= 60) { ix.textContent = ''; ganz.forEach(function (n) { ix.append(zeile(n, b)); }); mehr = []; } }
var al = el('button', 'ki-m ki-alle'); al.type = 'button'; al.etcZeig = function () { schwarz(ix); var l = sicht(), n = l.filter(function (i) { return window.etcSeite.liegt().indexOf(i) < 0; }).length; al.hidden = l.length < 3; al.textContent = n ? '+ ' + n + ' in die sammlung' : '− ' + l.length + ' aus der sammlung'; };
function sicht() { return ganz.map(function (n) { return n.id; }); }
al.onclick = function (ev) { ev.stopPropagation(); var l = sicht(), da = window.etcSeite.liegt(), fehlt = l.filter(function (i) { return da.indexOf(i) < 0; }); if (fehlt.length) window.etcSeite.legeAlle(fehlt, al); else l.forEach(function (i) { window.etcSeite.nimm(i); }); setTimeout(al.etcZeig, 60); };
function gezeigt() { return ganz.map(function (n) { return n.adresse; }); } letzte.gezeigt = gezeigt(); al.etcZeig(); b.k.append(al);
if (mehr.length) { var m = el('button', 'ki-m ki-mehr', 'weitere fundstellen +' + mehr.length); m.type = 'button'; m.onclick = function (ev) { ev.stopPropagation(); m.remove(); mehr.forEach(function (n) { ix.append(zeile(n, b)); }); ganz = ganz.concat(mehr.filter(function (n) { return ganz.indexOf(n) < 0; })); b.offen = true; al.etcZeig(); if (letzte && letzte.b === b) letzte.gezeigt = gezeigt(); b.treffer = sicht(); filtere(); merkOffen(b); }; b.k.append(m); if (b.offen) m.click(); }
var gz2 = el('div', 'ki-gehe'); [[b.andere, 'vorherige antwort', 'ki-vor', false], [b.neuere, 'nächste antwort', 'ki-nach', true]].forEach(function (x) { if (!x[0] || !x[0].length) return;
var g = el('button', 'ki-m ' + x[2], x[1]); g.type = 'button'; g.onclick = function (ev) { ev.stopPropagation(); gehe(b, x[3]); }; gz2.append(g); });
if (an || b.demo) { var ne = el('button', 'ki-m ki-noch', 'antwort neu erstellen'); ne.type = 'button'; ne.onclick = function (ev) { ev.stopPropagation(); if (lauf) return; if (feld.value.trim() !== b.f) feld.value = getippt = wert = b.f; window.etcFragen.neu(); };
var inf = el('button', 'ki-m ki-info', 'info zur antwort'), it = el('p', 'ki-infotext', 'Ein Sprachmodell schreibt die Antwort aus den Einträgen im Fundus, die zu deiner Frage passen. Einzelne Sätze können Allgemeinwissen sein, und Fehler kommen vor. Genauer und mit Quellen steht es in den Einträgen selbst.'); inf.type = 'button'; it.hidden = true; inf.setAttribute('aria-expanded', 'false'); inf.onclick = function (ev) { ev.stopPropagation(); it.hidden = !it.hidden; inf.setAttribute('aria-expanded', String(!it.hidden));
var ro = it.closest('.etc-ihalt'), pu = document.querySelector('.etc .etc-seiten'), pr = pu && pu.offsetHeight ? pu.getBoundingClientRect().top : innerHeight; if (it.hidden || !ro) return;
var zu = it.getBoundingClientRect().bottom + 16 - Math.min(pr, innerHeight); if (zu > 0) ro.scrollBy({ top: zu, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }; gz2.append(ne, inf); }
if (gz2.firstChild) { var um = el('div', 'ki-um'); um.append(gz2); b.k.append(um); }    if (it) b.k.append(it);
b.treffer = ganz.map(function (n) { return n.id; }); filtere();
}
var MERK = 'etc-ki-antworten-2';
function gemerkt() { try { return JSON.parse(sessionStorage.getItem(MERK) || '[]'); } catch (e) { return []; } }
function schreib(l) { try { sessionStorage.setItem(MERK, JSON.stringify(l.slice(-10))); } catch (e) {} }
function worte(t) { return (falt(t).match(/[a-z0-9]+/g) || []).filter(function (w) { return w.length > 2 && !/^(der|die|das|und|in|im|von|mit|aus|fur|zum|zur|den|dem|ein|eine)$/.test(w); }); }
function haengt(f) { return NOCH.test(f) || /^\s*und\s/i.test(f) || /(^|\s)(davon|darunter|diese[rnms]?|dieselben|deren|ihnen|dort|dazu|auch|dafür|darin|dabei|solche[rnms]?|stattdessen|hier|er|sie|es|ihm|ihn|beiden?|das)(?=\s|[?.,!]|$)/i.test(f) || worte(f).length <= 2; }
function merke(b, d, N, voll) { schreib(gemerkt().filter(function (x) { return x.f !== b.f || (x.aus || '') !== b.aus; }).concat([{ f: b.f, aus: b.aus, bild: b.bild || undefined, themen: b.themen, gesehen: b.gesehen, andere: b.andere, neuere: b.neuere, verlauf: b.verlauf || undefined, nach: b.nach || '', kette: b.kette, v: voll, n: N.map(function (e) { return e.id; }), art: d.art, gut: d.gut, raus: d.raus, anzahl: d.anzahl, ids: d.ids && d.ids.length < 400 ? d.ids : undefined, alle: d.ids && d.ids.length < 400 ? d.alle : undefined }])); merkLang(b, d, N, voll); }
var LANG = 'etc-fragen-alt';
function lang() { try { var l = JSON.parse(localStorage.getItem(LANG) || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
function merkLang(b, d, N, voll) {
var l = lang().filter(function (x) { return x.f !== b.f || (x.nach || '') !== (b.nach || ''); }); l.push({ t: Date.now(), f: b.f, nach: b.nach || '', kette: b.kette, bild: b.bild || undefined, themen: b.themen, v: voll, n: N.map(function (e) { return e.adresse; }), art: d.art, gut: d.gut, raus: d.raus, anzahl: d.anzahl });
for (l = l.slice(-80); l.length; l = l.slice(Math.ceil(l.length / 2))) try { localStorage.setItem(LANG, JSON.stringify(l)); return; } catch (e) {}
}
window.etcFragen.oeffne = function (t) {
var x = lang().filter(function (y) { return y.t === t; })[0], D = adressen(), neu = {}, k = 0, gut = 0; if (!x || !S) return; x.n.forEach(function (a, i) { if (D[a]) { neu[i + 1] = ++k; if (i < x.gut) gut++; } });
var v = x.v.replace(/ ?\[[\d, ]+\]/g, function (m) { var l = m.match(/\d+/g).map(function (z) { return neu[z]; }).filter(Boolean); return l.length ? ' [' + l.join(', ') + ']' : ''; });
if (S.auswahl() && window.etcAuswahl && window.etcAuswahl.leer) window.etcAuswahl.leer(); letzte = null;
schreib(gemerkt().filter(function (y) { return y.f !== x.f || y.aus; }).concat([{ f: x.f, aus: '', nach: x.nach, kette: x.kette, bild: (x.bild || []).filter(function (y) { return D[y[0]]; }), themen: x.themen, v: v, n: x.n.filter(function (a) { return D[a]; }).map(function (a) { return D[a].id; }), art: x.art, gut: gut, raus: x.raus, anzahl: x.anzahl }]));
window.etcSeite.wort(x.f); feld.value = getippt = wert = x.f; ausMerk(x.f);
};
window.etcFragen.stelle = function (f) {
if (!S || !an) return false; f = f.trim(); var x = lang().filter(function (y) { return y.f.toLowerCase() === f.toLowerCase(); }).pop(); if (x) { window.etcFragen.oeffne(x.t); return true; }
if (S.auswahl() && window.etcAuswahl && window.etcAuswahl.leer) window.etcAuswahl.leer(); letzte = null; window.etcFrage(f); return true;
};
function merkOffen(b) { schreib(gemerkt().map(function (x) { if (x.f === b.f && (x.aus || '') === b.aus) x.offen = true; return x; })); }
function ausMerk(f, gefragt) {
var m = gemerkt().filter(function (x) { return x.f === f && (x.aus || '') === wahl(); })[0]; if (!m || !an || gefragt && haengt(f) && m.nach !== (letzte ? letzte.frage : '')) return false; var D = {}; eintraege().forEach(function (e) { D[e.id] = e; });
var N = m.n.map(function (i) { return D[i]; }); if (N.some(function (e) { return !e; })) return false;
if (lauf) { lauf.abort(); lauf = null; } var b = block(f); b.offen = m.offen; b.nach = m.nach; b.kette = m.kette; b.bild = m.bild; b.themen = m.themen; b.gesehen = m.gesehen; b.andere = m.andere; b.neuere = m.neuere; b.verlauf = m.verlauf;
fertig(b, { art: m.art, gut: m.gut || 0, raus: m.raus, anzahl: m.anzahl, ids: m.ids, alle: m.alle }, N, m.v, ''); return true;
}
function hinweis() { var h = an ? (window.matchMedia('(max-width: 800px)').matches ? 'suchen / fragen' : 'suchen und fragen') : 'suchen'; feld.placeholder = h; window.etcSuchWort(h === 'suchen' ? [h] : [h, 'suchen / fragen', 'suchen']);    if (window.etcWolke && etcWolke.sucheName) etcWolke.sucheName(h); }

window.etcFragen.geht = function () { return !!(an && S && !S.auswahl()); };
window.etcFragen.vorfuehren = function (f, voll, adr, bild) { if (!f) { weg(); return; } var N = adr.map(function (a) { return adressen()[a]; }); if (N.some(function (e) { return !e; })) return; feld.value = getippt = wert = f; var b = block(f); b.demo = true; b.bild = bild; fertig(b, { art: 'was', gut: N.length }, N, voll, ''); };
window.etcFragen.nix = function (s) { return !!(an && S && s.trim().length > 2); };
window.etcFragt = function (s) { if (!S) return 0; s = s.trim(); var l = faden && faden.L[faden.L.length - 1]; return l && l.f === s && l.aus === wahl() && l.treffer && l.treffer.length ? 2 : fragt(s) ? 1 : 0; };
window.etcFrage = function (s) { window.etcSeite.wort(s); var l = faden && faden.L[faden.L.length - 1]; if (l && l.f === s && l.aus === wahl() && !l.fehler) angebot(); else frage(); };
window.etcFragenAn = function (x) { an = x; if (!feld) return; hinweis(); if (!an) weg(); else angebot(); };
var getippt = null;
function start() {
feld = document.querySelector('.etc-suche-kopf'); taste = document.querySelector('.etc-such-taste'); S = window.etcSeite && window.etcSeite.ki; if (!feld || !S || !taste) return setTimeout(start, 200); window.etcSeite.nachSuche = function () { if (an) nixAngebot(); };
hinweis(); merkAnsehen(); window.addEventListener('hashchange', merkAnsehen);
new MutationObserver(oben).observe(document.querySelector('.etc-ihalt'), { childList: true });
feld.addEventListener('input', function () { getippt = feld.value; angebot(); });
feld.addEventListener('focus', function () { var l = faden && faden.L[faden.L.length - 1]; if (l && feld.value.trim() === l.f) setTimeout(function () { feld.select(); }, 0); });
document.addEventListener('keydown', function (e) { if (tasten(e)) { e.preventDefault(); e.stopImmediatePropagation(); return; } if (e.key === 'Enter' && S.markiert()) return; if (e.key === 'Enter' && steht(e)) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) S.reihe(true); return; } if (e.target !== feld || e.key !== 'Enter' || e.isComposing || !(fragt(feld.value) || nix())) return; e.preventDefault(); e.stopImmediatePropagation(); var l = faden && faden.L[faden.L.length - 1]; if (!l || feld.value.trim() !== l.f || l.aus !== wahl() || !lauf && (l.fehler || letzte && NOCH.test(feld.value))) frage(); }, true);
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