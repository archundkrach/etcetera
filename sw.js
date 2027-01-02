var LAGER = 'etc-app-1', BILDER = 'etc-bilder-1', GRUND = ["./", "fonts/commissioner-latin-full-normal.woff2", "fonts/jspdf.umd.min.js", "texte-5e8be5bc30.json", "projekte-apple-touch-icon.png?v=a8a44f15", "projekte-favicon-192.png?v=a8a44f15"], TEXTE = "texte-5e8be5bc30.json";
var BILDER_MAX = 800, WARTEN = 4000, ALT = 14 * 864e5;
var WURZEL = new URL('./', self.location).href;
self.addEventListener('install', function (e) {
e.waitUntil(caches.open(LAGER).then(function (c) {
return Promise.all(GRUND.map(function (u) {
var ziel = new URL(u, WURZEL).href;
return (u === './' ? Promise.resolve(null) : c.match(ziel)).then(function (da) {
if (da) return;
return fetch(ziel, u === './' ? { cache: 'no-cache' } : {}).then(function (a) { if (a.ok && !a.redirected) return c.put(ziel, a); });
}).catch(function () {});
}));
}).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
e.waitUntil(caches.keys().then(function (ns) {
return Promise.all(ns.filter(function (n) { return /^etc-/.test(n) && n !== LAGER && n !== BILDER; }).map(function (n) { return caches.delete(n); }));
}).then(function () {
return caches.open(LAGER).then(function (c) {
return c.keys().then(function (ks) {
var alt = ks.filter(function (k) { return /\/texte-[0-9a-f]+\.json$/.test(new URL(k.url).pathname) && k.url.indexOf(TEXTE) < 0; });
return Promise.all(alt.slice(0, Math.max(0, alt.length - 1)).map(function (k) { return c.delete(k); }));
});
});
}).then(function () { return self.clients.claim(); }));
});
function stutzen() {
if (Math.random() > 1 / 40) return Promise.resolve();
return caches.open(BILDER).then(function (c) {
return c.keys().then(function (ks) {
return Promise.all(ks.slice(0, Math.max(0, ks.length - BILDER_MAX)).map(function (k) { return c.delete(k); }));
});
});
}

function speicherZuerst(e, lager, schluessel) {
return caches.open(lager).then(function (c) {
return c.match(schluessel).then(function (da) {
function holen() {
return fetch(e.request).then(function (a) {
if (a.ok && a.status === 200 && !a.redirected) {
var kopie = a.clone();
e.waitUntil(aufraeumenVor(c, schluessel).then(function () { return c.put(schluessel, kopie); }).then(function () { return lager === BILDER ? stutzen() : null; }).catch(function () {}));
}
return a;
});
}
if (!da) return holen();
if (lager === BILDER) {
var d = Date.parse(da.headers.get('date') || '');
if (d && Date.now() - d > ALT) e.waitUntil(holen().catch(function () {}));
}
return da;
});
});
}
function aufraeumenVor(c, schluessel) {
var u = new URL(schluessel), atlas = /\/wolke-atlas-[0-9a-f]{6,}\.webp$/;
if (atlas.test(u.pathname)) return c.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { var v = new URL(k.url); return (atlas.test(v.pathname) || /\/wolke-atlas\.webp$/.test(v.pathname)) && v.pathname !== u.pathname; }).map(function (k) { return c.delete(k); })); });
var bogen = /^(.*\/wolke-plaene\dk?)-[0-9a-f]{6,}\.webp$/.exec(u.pathname);
if (bogen) return c.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { var v = new URL(k.url).pathname; return v.indexOf(bogen[1] + '-') === 0 && v !== u.pathname; }).map(function (k) { return c.delete(k); })); });
if (!u.search) return Promise.resolve();
return c.keys().then(function (ks) {
return Promise.all(ks.filter(function (k) { var v = new URL(k.url); return v.pathname === u.pathname && v.search !== u.search; }).map(function (k) { return c.delete(k); }));
});
}

function netzZuerst(e, schluessel, zeit, seite) {
return caches.open(LAGER).then(function (c) {
return c.match(schluessel).then(function (da) {
var netz = fetch(e.request).then(function (a) {
if (a.ok && a.status === 200 && !a.redirected) { var kopie = a.clone(); e.waitUntil(c.put(schluessel, kopie).catch(function () {})); }
return a;
});
if (!da) return netz.catch(function (f) { if (seite) return ohneNetz(); throw f; });
var netzDa = false, altGezeigt = false;
e.waitUntil(netz.then(function (a) {
netzDa = true;
if (altGezeigt && seite && a.ok && (a.headers.get('etag') || 1) !== (da.headers.get('etag') || 2)) return self.clients.matchAll({ type: 'window' }).then(function (cs) { cs.forEach(function (c) { c.postMessage({ etc: 'neu' }); }); });
}).catch(function () {}));
var wege = [netz.then(function (a) { return a.status === 429 || a.status >= 500 ? da : a; }, function () { return da; })];
if (zeit) wege.push(new Promise(function (ok) { setTimeout(function () { if (!netzDa) altGezeigt = true; ok(da); }, zeit); }));
return Promise.race(wege);
});
});
}
function ohneNetz() {
return new Response('<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>et cetera</title>'
+ '<style>@font-face{font-family:"Commissioner Flare";font-weight:100 900;src:url("' + WURZEL + 'fonts/commissioner-latin-full-normal.woff2") format("woff2-variations")}body{margin:0;padding:18px;font:14px/1.4 "Commissioner Flare",sans-serif;background:#fff;color:#000}a{color:inherit}'
+ '@media(prefers-color-scheme:dark){body{background:#000;color:#fff}}</style></head><body><p>Du bist gerade ohne Internet, und diese Seite ist nicht auf dem Gerät gespeichert. Mit Verbindung bitte neu laden.</p>'
+ '<p><a href="' + WURZEL + '">zum fundus</a></p></body></html>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
self.addEventListener('fetch', function (e) {
var r = e.request;
if (r.method !== 'GET' || r.headers.has('range')) return;
var u = new URL(r.url);
if (u.origin !== self.location.origin || u.href.indexOf(WURZEL) !== 0) return;
var p = u.pathname.slice(new URL(WURZEL).pathname.length), ohne = u.origin + u.pathname;
if (p === 'sw.js' || /\.pdf$/i.test(p)) return;
if (r.mode === 'navigate' || p === '' || /\/$/.test(p) || /\.html$/.test(p)) {
e.respondWith(netzZuerst(e, ohne.replace(/index\.html$/, ''), WARTEN, true)); return;
}
if (/^img\//.test(p)) { e.respondWith(speicherZuerst(e, BILDER, ohne)); return; }
if (/^fonts\//.test(p) || /^texte-[0-9a-f]+\.json$/.test(p) || /^wolke-(atlas|plaene\dk?)-[0-9a-f]{6,}\.webp$/.test(p) || /^\?v=/.test(u.search)) { e.respondWith(speicherZuerst(e, LAGER, u.href)); return; }
e.respondWith(netzZuerst(e, u.href, 0, false));
});