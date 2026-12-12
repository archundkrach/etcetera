// ETC-Widget für Scriptable (iPhone). Zeigt einen Eintrag aus dem Fundus mit einem seiner Bilder (Foto oder Plan) und Titel; er wechselt etwa alle 15 Minuten.
// Einrichten: Scriptable öffnen, „+“, diesen Text einfügen, als „etc“ sichern. Dann auf dem Home-Bildschirm ein
// Scriptable-Widget in der großen Fassung (vier Apps breit, vier hoch) anlegen, lange drücken, „Widget bearbeiten“,
// bei „Script“ „etc“ wählen. Die kleineren Größen gehen auch.
// Tippen öffnet den Eintrag in Safari. Soll es stattdessen die Home-Bildschirm-App öffnen: in der App „Kurzbefehle“ einen
// Kurzbefehl anlegen, der die App öffnet (Aktion „App öffnen“), und seinen Namen bei „Widget bearbeiten“ unter „Parameter“
// eintragen. Dann startet das Tippen diesen Kurzbefehl (die App öffnet sich an ihrer letzten Stelle, nicht am Eintrag).
const BASIS = "https://archundkrach.github.io/etcetera/";
const KURZ = (args.widgetParameter || "").trim();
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
  const TAKT = 900000, stunde = Math.floor(Date.now() / TAKT);   // alle 15 Minuten ein anderer Eintrag (wann das iPhone neu lädt, bestimmt iOS)
  const e = alle[(stunde * 2654435761) % alle.length];                    // [Titel, Zeile darunter, Adresse, Bilder]
  const bilder = [].concat(e[3]), bild = bilder[(stunde * 40503) % bilder.length];        // irgendeines seiner Bilder: Foto oder Plan
  try { w.backgroundImage = await new Request(BASIS + bild).loadImage(); } catch (err) {}
  const g = new LinearGradient();                                         // unten dunkel, damit die Schrift lesbar bleibt
  g.locations = [gross ? 0.6 : 0.45, 1]; g.colors = [new Color("#000000", 0), new Color("#000000", 0.75)];
  w.backgroundGradient = g;
  // Parameter mit „://“ (z. B. webapp://): das Widget öffnet diese Adresse direkt; sonst ist er der Name eines Kurzbefehls
  w.url = KURZ.indexOf("://") > 0 ? KURZ : KURZ ? "shortcuts://run-shortcut?name=" + encodeURIComponent(KURZ) : BASIS + "#" + e[2];
  w.addSpacer();
  const t = w.addText(e[0]); t.font = Font.mediumSystemFont(config.widgetFamily === "small" ? 13 : gross ? 20 : 15); t.textColor = Color.white(); t.lineLimit = 2;
  const u = w.addText(e[1]); u.font = Font.systemFont(gross ? 13 : 11); u.textColor = new Color("#ffffff", 0.75); u.lineLimit = 1;
  w.refreshAfterDate = new Date((stunde + 1) * TAKT);
} else {
  const t = w.addText("et"); t.textColor = Color.white(); t.font = Font.mediumSystemFont(20); w.url = BASIS;
}
if (config.runsInWidget) Script.setWidget(w); else await w.presentLarge();
Script.complete();
