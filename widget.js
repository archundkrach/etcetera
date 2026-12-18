// ETC-Widget für Scriptable (iPhone): ein Eintrag aus dem Fundus mit einem seiner Fotos, darunter Titel und Nummer.
//
// Einrichten
//   1. Scriptable öffnen, „+“, diesen Text einfügen, als „etc“ sichern.
//   2. Home-Bildschirm: Scriptable-Widget anlegen (am besten das große, vier Apps breit und vier hoch),
//      lange drücken, „Widget bearbeiten“: Script „etc“, When Interacting „Open App“.
//   3. Parameter (frei lassen oder):
//        etc        Tippen startet den Kurzbefehl „etc“ (Aktion „URLs öffnen“ mit webapp://), der die Home-Bildschirm-App öffnet
//        leer       Tippen öffnet den gezeigten Eintrag in Safari
//
// Bei jedem Neuladen (etwa alle 15 Minuten, den Zeitpunkt bestimmt iOS) kommt ein anderer Eintrag; keiner der letzten 40 wiederholt sich.
// Ohne Netz zeigt das Widget den zuletzt geladenen Eintrag mit seinem Bild.

const BASIS = "https://archundkrach.github.io/etcetera/";
const TAKT = 15;                                          // Minuten bis zum nächsten Eintrag
const KURZ = (args.widgetParameter || "").trim();
const fm = FileManager.local(), ordner = fm.joinPath(fm.cacheDirectory(), "etc-widget");
if (!fm.fileExists(ordner)) fm.createDirectory(ordner);
const pfad = n => fm.joinPath(ordner, n);
const lies = (n, sonst) => { try { return fm.fileExists(pfad(n)) ? JSON.parse(fm.readString(pfad(n))) : sonst; } catch (e) { return sonst; } };
const schreib = (n, v) => fm.writeString(pfad(n), JSON.stringify(v));

async function liste() {                                  // [[Titel, Zeile darunter, Adresse, [Bilder]], …]
  try {
    const r = new Request(BASIS + "widget.json"); r.timeoutInterval = 10;
    const j = await r.loadJSON();
    if (j && j.length) { schreib("liste.json", j); return j; }
  } catch (e) {}
  return lies("liste.json", []);
}

async function waehle(alle) {                             // neuer Eintrag samt Bild; scheitert das Laden, der zuletzt gezeigte
  const zuletzt = lies("zuletzt.json", []);               // Adressen der letzten Einträge, damit sich nichts bald wiederholt
  const frei = alle.filter(e => zuletzt.indexOf(e[2]) < 0);
  const aus = frei.length ? frei : alle;
  for (let versuch = 0; versuch < 3 && aus.length; versuch++) {
    const e = aus[Math.floor(Math.random() * aus.length)];
    const bilder = [].concat(e[3]), b = bilder[Math.floor(Math.random() * bilder.length)];
    try {
      const r = new Request(BASIS + b); r.timeoutInterval = 15;
      const bild = await r.loadImage();
      fm.writeImage(pfad("bild.jpg"), bild);
      schreib("eintrag.json", e);
      schreib("zuletzt.json", zuletzt.concat([e[2]]).slice(-40));
      return { e: e, bild: bild };
    } catch (err) {}
  }
  const e = lies("eintrag.json", null);
  return e ? { e: e, bild: fm.fileExists(pfad("bild.jpg")) ? fm.readImage(pfad("bild.jpg")) : null } : null;
}

function ziel(e) {
  if (KURZ.indexOf("://") > 0) return KURZ;               // eine Adresse als Parameter wird direkt geöffnet
  if (KURZ) return "shortcuts://run-shortcut?name=" + encodeURIComponent(KURZ);
  return BASIS + "#" + e[2];
}

const art = config.widgetFamily || "large", klein = art === "small", gross = art === "large" || art === "extraLarge";
const w = new ListWidget();
w.backgroundColor = Color.black();
const wahl = await waehle(await liste());
if (wahl) {
  if (wahl.bild) w.backgroundImage = wahl.bild;           // füllt das Feld, die Mitte bleibt
  const g = new LinearGradient();                         // unten dunkel, damit die Schrift lesbar bleibt
  g.locations = [gross ? 0.58 : 0.4, 1];
  g.colors = [new Color("#000000", 0), new Color("#000000", 0.8)];
  w.backgroundGradient = g;
  w.setPadding(14, 16, 14, 16);
  w.url = ziel(wahl.e);
  w.addSpacer();
  const t = w.addText(wahl.e[0]);
  t.font = Font.mediumSystemFont(klein ? 13 : gross ? 20 : 15); t.textColor = Color.white(); t.lineLimit = klein ? 3 : 2; t.minimumScaleFactor = 0.8;
  w.addSpacer(2);
  const u = w.addText(wahl.e[1]);
  u.font = Font.systemFont(gross ? 13 : 11); u.textColor = new Color("#ffffff", 0.75); u.lineLimit = 1;
} else {
  w.url = BASIS;
  w.addSpacer();
  const t = w.addText("et cetera"); t.font = Font.mediumSystemFont(22); t.textColor = Color.white();
  const u = w.addText("ohne Netz noch nichts geladen"); u.font = Font.systemFont(11); u.textColor = new Color("#ffffff", 0.7);
}
w.refreshAfterDate = new Date(Date.now() + TAKT * 60000);
if (config.runsInWidget) Script.setWidget(w); else await w.presentLarge();
Script.complete();
