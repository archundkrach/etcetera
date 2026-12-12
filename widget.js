// ETC-Widget für Scriptable (iPhone). Zeigt einen Eintrag aus dem Fundus mit Bild und Titel; er wechselt jede Stunde.
// Einrichten: Scriptable öffnen, „+“, diesen Text einfügen, als „etc“ sichern. Dann auf dem Home-Bildschirm ein
// Scriptable-Widget in der großen Fassung (vier Apps breit, vier hoch) anlegen, lange drücken, „Widget bearbeiten“,
// bei „Script“ „etc“ wählen. Die kleineren Größen gehen auch.
const BASIS = "https://archundkrach.github.io/etcetera/";
const fm = FileManager.local(), lager = fm.joinPath(fm.cacheDirectory(), "etc-widget.json");

async function liste() {
  try {
    const r = new Request(BASIS + "widget.json"); r.timeoutInterval = 10;
    const t = await r.loadString(); const j = JSON.parse(t);
    if (j.length) { fm.writeString(lager, t); return j; }
  } catch (e) {}
  return fm.fileExists(lager) ? JSON.parse(fm.readString(lager)) : [];   // ohne Netz: die zuletzt geladene Liste
}

const alle = await liste(), w = new ListWidget(), gross = config.widgetFamily === "large" || !config.runsInWidget;
w.backgroundColor = Color.black();
if (alle.length) {
  const stunde = Math.floor(Date.now() / 3600000);
  const e = alle[(stunde * 2654435761) % alle.length];                    // [Titel, Zeile darunter, Adresse, Bild]
  try { w.backgroundImage = await new Request(BASIS + e[3]).loadImage(); } catch (err) {}
  const g = new LinearGradient();                                         // unten dunkel, damit die Schrift lesbar bleibt
  g.locations = [gross ? 0.6 : 0.45, 1]; g.colors = [new Color("#000000", 0), new Color("#000000", 0.75)];
  w.backgroundGradient = g;
  w.url = BASIS + "#" + e[2];
  w.addSpacer();
  const t = w.addText(e[0]); t.font = Font.mediumSystemFont(config.widgetFamily === "small" ? 13 : gross ? 20 : 15); t.textColor = Color.white(); t.lineLimit = 2;
  const u = w.addText(e[1]); u.font = Font.systemFont(gross ? 13 : 11); u.textColor = new Color("#ffffff", 0.75); u.lineLimit = 1;
  w.refreshAfterDate = new Date((stunde + 1) * 3600000);
} else {
  const t = w.addText("et"); t.textColor = Color.white(); t.font = Font.mediumSystemFont(20); w.url = BASIS;
}
if (config.runsInWidget) Script.setWidget(w); else await w.presentLarge();
Script.complete();
