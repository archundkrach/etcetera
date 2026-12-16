/* Service Worker der Seite (aus .website/app.py, nicht von Hand ändern). Fassung: 3795d5e7de */
var LAGER = 'etc-app-1', BILDER = 'etc-bilder-1', GRUND = ["./", "fonts/commissioner-latin-full-normal.woff2", "fonts/jspdf.umd.min.js", "texte-e2f43db162.json", "projekte-apple-touch-icon.png?v=6a88d7f8", "projekte-favicon-192.png?v=6a88d7f8"], TEXTE = "texte-e2f43db162.json", ERSETZT = ["img/fundus-wohnhaus-kanzleistrasse-zurich-lutjens-padmanabhan-1-k.jpg", "img/fundus-wohnhaus-kanzleistrasse-zurich-lutjens-padmanabhan-1.jpg", "img/fundus-wohnhaus-kanzleistrasse-zurich-lutjens-padmanabhan-2-k.jpg", "img/fundus-wohnhaus-kanzleistrasse-zurich-lutjens-padmanabhan-2.jpg"];
var BILDER_MAX = 800, WARTEN = 4000, ALT = 14 * 864e5;
var WURZEL = new URL('./', self.location).href;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(LAGER).then(function (c) {
    /* einzeln, damit eine fehlende Datei nicht alles verhindert; die Seite selbst frisch am HTTP-Speicher vorbei */
    return Promise.all(GRUND.map(function (u) {
      var ziel = new URL(u, WURZEL).href;
      return (u === './' ? Promise.resolve(null) : c.match(ziel)).then(function (da) {
        if (da) return;
        return fetch(ziel, u === './' ? { cache: 'reload' } : {}).then(function (a) { if (a.ok && !a.redirected) return c.put(ziel, a); });
      }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ns) {
    return Promise.all(ns.filter(function (n) { return /^etc-/.test(n) && n !== LAGER && n !== BILDER; }).map(function (n) { return caches.delete(n); }));
  }).then(function () {
    /* Bilder, die unter gleichem Namen ersetzt wurden, aus dem Speicher nehmen: sie kommen beim nächsten Ansehen frisch (16.12.26) */
    return caches.open(BILDER).then(function (c) {
      return Promise.all(ERSETZT.map(function (u) { return c.delete(new URL(u, WURZEL).href); }));
    }).catch(function () {});
  }).then(function () {
    /* alte Textdateien gehen, die aktuelle und die vorige bleiben (eine offene Seite der vorigen Fassung findet ihre noch) */
    return caches.open(LAGER).then(function (c) {
      return c.keys().then(function (ks) {
        var alt = ks.filter(function (k) { return /\/texte-[0-9a-f]+\.json$/.test(new URL(k.url).pathname) && k.url.indexOf(TEXTE) < 0; });
        return Promise.all(alt.slice(0, Math.max(0, alt.length - 1)).map(function (k) { return c.delete(k); }));
      });
    });
  }).then(function () { return self.clients.claim(); }));
});

var gezaehlt = 0;
function stutzen() {
  if (++gezaehlt % 40) return Promise.resolve();
  return caches.open(BILDER).then(function (c) {
    return c.keys().then(function (ks) {
      return Promise.all(ks.slice(0, Math.max(0, ks.length - BILDER_MAX)).map(function (k) { return c.delete(k); }));
    });
  });
}

/* Dateien, die sich unter ihrem Namen nicht ändern (Bilder, Schrift, Texte mit Fassung im Namen, alles mit ?v=): erst der Speicher */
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
/* von Dateien mit ?v= bleibt nur die neueste Fassung (der Wolken-Atlas hat 10 MB) */
function aufraeumenVor(c, schluessel) {
  var u = new URL(schluessel);
  if (!u.search) return Promise.resolve();
  return c.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { var v = new URL(k.url); return v.pathname === u.pathname && v.search !== u.search; }).map(function (k) { return c.delete(k); }));
  });
}

/* alles andere (die Seite, Einzelseiten, Karte, Stylesheet): erst das Netz, sonst der Speicher; mit zeit > 0 wartet es höchstens so lange */
function netzZuerst(e, schluessel, zeit, seite) {
  return caches.open(LAGER).then(function (c) {
    return c.match(schluessel).then(function (da) {
      var netz = fetch(e.request).then(function (a) {
        if (a.ok && a.status === 200 && !a.redirected) { var kopie = a.clone(); e.waitUntil(c.put(schluessel, kopie).catch(function () {})); }
        return a;
      });
      if (!da) return netz.catch(function (f) { if (seite) return ohneNetz(); throw f; });
      e.waitUntil(netz.catch(function () {}));
      var wege = [netz.catch(function () { return da; })];
      if (zeit) wege.push(new Promise(function (ok) { setTimeout(function () { ok(da); }, zeit); }));
      return Promise.race(wege);
    });
  });
}
function ohneNetz() {
  return new Response('<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>et</title>'
    + '<style>body{margin:0;padding:18px 16px;font:14px/1.4 -apple-system,Helvetica,Arial,sans-serif;background:#fff;color:#000}a{color:inherit}'
    + '@media(prefers-color-scheme:dark){body{background:#000;color:#fff}}</style></head><body><p>ohne netz ist diese seite nicht gespeichert.</p>'
    + '<p><a href="' + WURZEL + '">zum fundus</a></p></body></html>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  var u = new URL(r.url);
  if (u.origin !== self.location.origin || u.href.indexOf(WURZEL) !== 0) return;
  var p = u.pathname.slice(new URL(WURZEL).pathname.length), ohne = u.origin + u.pathname;
  if (p === 'sw.js' || /\.pdf$/i.test(p)) return;                       /* Volltexte (PDF) bleiben beim Browser */
  if (r.mode === 'navigate' || p === '' || /\/$/.test(p) || /\.html$/.test(p)) {
    e.respondWith(netzZuerst(e, ohne.replace(/index\.html$/, ''), WARTEN, true)); return;
  }
  if (/^img\//.test(p)) { e.respondWith(speicherZuerst(e, BILDER, ohne)); return; }
  if (/^fonts\//.test(p) || /^texte-[0-9a-f]+\.json$/.test(p) || /^\?v=/.test(u.search)) { e.respondWith(speicherZuerst(e, LAGER, u.href)); return; }
  e.respondWith(netzZuerst(e, u.href, 0, false));
});
