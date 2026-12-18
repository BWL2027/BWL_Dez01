// Neujahresvorsätze 2027
// Startdatum, Heute-Ansicht, Ernährungs-Checkliste, Speichern im Browser,
// Morgenprogramm mit Timer und Ton, 60-Tage-Raster, Lebensmittel-Ampel,
// Snack-Ideen fürs Büro.

"use strict";

const SPEICHER_SCHLUESSEL = "neujahr2027";
const ANZAHL_TAGE = 60;
const ERNAEHRUNG_ZIEL = 5; // mindestens 5 von 6 Punkten = Tag geschafft

const GEWOHNHEITEN = [
  { id: "mahlzeiten", text: "3 feste Mahlzeiten, keine langen Pausen" },
  { id: "wasser", text: "1,5 Liter stilles Wasser oder milder Kräutertee" },
  { id: "zucker", text: "Kein zugesetzter Zucker, Honig, Sirup oder Fruchtsaft" },
  { id: "kaffee", text: "Kein Kaffee auf nüchternen Magen, kein Alkohol" },
  { id: "wuerzen", text: "Mild würzen, nicht scharf und nicht fettig gebraten" },
  { id: "kauen", text: "Langsam essen und gut kauen" },
];

// ---------- Morgenprogramm ----------

const UEBUNGEN = {
  marschieren: { name: "Marschieren auf der Stelle", anleitung: "Knie locker anheben, Arme mitschwingen, ruhig atmen." },
  schultern: { name: "Schulterkreisen", anleitung: "Schultern langsam nach hinten kreisen. Nach der Hälfte nach vorne." },
  arme: { name: "Armkreisen", anleitung: "Arme seitlich ausstrecken und kleine Kreise machen. Nach der Hälfte andersherum." },
  seitbeuge: { name: "Seitbeuge im Stehen", anleitung: "Einen Arm über den Kopf und sanft zur Seite neigen. Nach der Hälfte wechseln." },
  wandkniebeuge: { name: "Kniebeuge an der Wand", anleitung: "Rücken an die Wand, langsam etwas in die Knie gehen und wieder hoch." },
  wandliegestuetz: { name: "Liegestütz an der Wand", anleitung: "Hände schulterbreit an die Wand, Körper gerade, Arme beugen und strecken." },
  waden: { name: "Wadenheben", anleitung: "An Wand oder Stuhl festhalten, langsam auf die Zehen und wieder runter." },
  ausfallschritt: { name: "Ausfallschritt am Stuhl", anleitung: "Am Stuhl festhalten, ein Bein nach hinten, beide Knie leicht beugen. Nach der Hälfte wechseln." },
  katzekuh: { name: "Katze-Kuh", anleitung: "Im Vierfüßlerstand den Rücken abwechselnd rund machen und sanft durchhängen lassen." },
  bruecke: { name: "Brücke", anleitung: "Auf dem Rücken liegen, Füße aufstellen, Po langsam heben und senken." },
  // Nur in der Extra-Runde
  hueftkreisen: { name: "Hüftkreisen", anleitung: "Hände an die Hüften, Becken langsam kreisen. Nach der Hälfte andersherum." },
  rumpfdrehung: { name: "Rumpfdrehung im Stehen", anleitung: "Füße fest am Boden, Oberkörper locker nach links und rechts drehen." },
  kniehub: { name: "Kniehub im Stehen", anleitung: "Abwechselnd ein Knie zur Brust heben. Wer mag, hält sich an der Wand fest." },
  beinpendeln: { name: "Beinpendeln", anleitung: "An der Wand festhalten, ein Bein locker vor und zurück schwingen. Nach der Hälfte wechseln." },
  seittippen: { name: "Seitlich tippen", anleitung: "Abwechselnd einen Fuß zur Seite tippen, Arme dabei seitlich heben." },
};

// Drei Stufen: Tag 1–20, 21–40, 41–60
const PLAENE = [
  ["marschieren", "schultern", "katzekuh", "wandkniebeuge", "waden"],
  ["marschieren", "schultern", "arme", "seitbeuge", "wandkniebeuge",
    "wandliegestuetz", "waden", "ausfallschritt", "katzekuh", "bruecke"],
  ["marschieren", "schultern", "arme", "seitbeuge", "wandkniebeuge",
    "wandliegestuetz", "waden", "ausfallschritt", "marschieren", "wandkniebeuge",
    "wandliegestuetz", "ausfallschritt", "katzekuh", "bruecke", "schultern"],
];

// ---------- Lebensmittel-Ampel ----------
// Allgemeine Orientierung bei Fructoseunverträglichkeit und Gastritis.
// Keine medizinische Quelle – Verträglichkeit ist bei jedem anders.
// art: "getraenk" für Getränke, sonst ist es ein Lebensmittel.

const LEBENSMITTEL = [
  // Grün: meist gut verträglich
  { name: "Reis", farbe: "gruen", grund: "Leicht verdaulich, kein Fruchtzucker" },
  { name: "Kartoffeln (gekocht)", farbe: "gruen", grund: "Mild und gut verträglich" },
  { name: "Haferflocken", farbe: "gruen", grund: "Schonend für den Magen" },
  { name: "Hirse", farbe: "gruen", grund: "Leicht verdaulich, kein Fruchtzucker" },
  { name: "Karotte (gegart)", farbe: "gruen", grund: "Gegart mild und gut verträglich" },
  { name: "Zucchini", farbe: "gruen", grund: "Wenig Fruchtzucker, mild" },
  { name: "Kürbis", farbe: "gruen", grund: "Mild, gegart gut verträglich" },
  { name: "Pastinake", farbe: "gruen", grund: "Gegart mild und sättigend" },
  { name: "Spinat (gegart)", farbe: "gruen", grund: "Wenig Fruchtzucker" },
  { name: "Gurke", farbe: "gruen", grund: "Mild, wenig Fruchtzucker" },
  { name: "Fenchel (gegart)", farbe: "gruen", grund: "Mild, wird oft gut vertragen" },
  { name: "Hähnchen, Pute", farbe: "gruen", grund: "Mageres Fleisch, leicht verdaulich" },
  { name: "Fisch (gedünstet)", farbe: "gruen", grund: "Mager und leicht verdaulich" },
  { name: "Ei (gekocht)", farbe: "gruen", grund: "Kein Fruchtzucker, gut verträglich" },
  { name: "Naturjoghurt", farbe: "gruen", grund: "Mild, ohne Zucker und Frucht wählen" },
  { name: "Kamillentee", art: "getraenk", farbe: "gruen", grund: "Beruhigt den Magen" },
  { name: "Fencheltee", art: "getraenk", farbe: "gruen", grund: "Mild für den Magen" },
  { name: "Stilles Wasser", art: "getraenk", farbe: "gruen", grund: "Ohne Kohlensäure schonend" },

  // Gelb: in kleinen Mengen testen
  { name: "Banane", farbe: "gelb", grund: "Wenig Fruchtzucker, kleine Portion testen" },
  { name: "Heidelbeeren", farbe: "gelb", grund: "Wenig Fruchtzucker, kleine Portion testen" },
  { name: "Erdbeeren", farbe: "gelb", grund: "Eher wenig Fruchtzucker, Säure kann reizen" },
  { name: "Kiwi", farbe: "gelb", grund: "Säure kann den Magen reizen" },
  { name: "Tomate", farbe: "gelb", grund: "Säure kann den Magen reizen" },
  { name: "Paprika (gegart)", farbe: "gelb", grund: "Roh schwer verdaulich, gegart besser" },
  { name: "Brokkoli", farbe: "gelb", grund: "Kann blähen, gegart besser" },
  { name: "Vollkornbrot", farbe: "gelb", grund: "Viele Ballaststoffe, gut kauen und testen" },
  { name: "Nudeln (Weizen)", farbe: "gelb", grund: "Weizen enthält Fructane, die manche nicht vertragen" },
  { name: "Nüsse", farbe: "gelb", grund: "Fettreich, nur kleine Mengen" },
  { name: "Avocado", farbe: "gelb", grund: "Fettreich, enthält etwas Sorbit" },
  { name: "Schwarzer Tee", art: "getraenk", farbe: "gelb", grund: "Kann den Magen reizen, schwach aufbrühen" },
  { name: "Pfefferminztee", art: "getraenk", farbe: "gelb", grund: "Kann bei manchen Sodbrennen verstärken" },
  { name: "Sprudelwasser", art: "getraenk", farbe: "gelb", grund: "Kohlensäure kann den Magen reizen und blähen" },
  { name: "Schokolade", farbe: "gelb", grund: "Fett und Zucker, nur ein kleines Stück" },

  // Rot: besser meiden
  { name: "Apfel", farbe: "rot", grund: "Viel Fruchtzucker" },
  { name: "Birne", farbe: "rot", grund: "Viel Fruchtzucker und Sorbit" },
  { name: "Mango", farbe: "rot", grund: "Viel Fruchtzucker" },
  { name: "Weintrauben", farbe: "rot", grund: "Viel Fruchtzucker" },
  { name: "Wassermelone", farbe: "rot", grund: "Viel Fruchtzucker" },
  { name: "Trockenobst", farbe: "rot", grund: "Sehr viel Fruchtzucker" },
  { name: "Honig", farbe: "rot", grund: "Sehr viel Fruchtzucker" },
  { name: "Agavendicksaft", farbe: "rot", grund: "Sehr viel Fruchtzucker" },
  { name: "Fruchtsaft", art: "getraenk", farbe: "rot", grund: "Viel Fruchtzucker, oft sauer" },
  { name: "Smoothie", art: "getraenk", farbe: "rot", grund: "Viel Obst, also viel Fruchtzucker" },
  { name: "Limonade, Cola", art: "getraenk", farbe: "rot", grund: "Zucker und Kohlensäure" },
  { name: "Orange, Zitrusfrüchte", farbe: "rot", grund: "Säure reizt den Magen" },
  { name: "Zwiebel (roh)", farbe: "rot", grund: "Reizt den Magen, enthält Fructane" },
  { name: "Knoblauch", farbe: "rot", grund: "Reizt den Magen, enthält Fructane" },
  { name: "Scharfe Gewürze (Chili, Pfeffer)", farbe: "rot", grund: "Reizt die Magenschleimhaut" },
  { name: "Kaffee", art: "getraenk", farbe: "rot", grund: "Reizt den Magen" },
  { name: "Alkohol", art: "getraenk", farbe: "rot", grund: "Reizt die Magenschleimhaut" },
  { name: "Sorbit (zuckerfreie Kaugummis, Bonbons)", farbe: "rot", grund: "Verschlechtert die Aufnahme von Fruchtzucker" },
  { name: "Frittiertes (z. B. Pommes)", farbe: "rot", grund: "Fettig, belastet den Magen" },
  { name: "Fette Wurst", farbe: "rot", grund: "Fettig und oft scharf gewürzt" },
  { name: "Ketchup", farbe: "rot", grund: "Zucker und Säure" },
];

const AMPEL_TEXT = { gruen: "Gut", gelb: "Testen", rot: "Meiden" };

// ---------- Snack-Ideen fürs Büro ----------
// Nur Zutaten aus der grünen Ampel-Liste (Namen genau wie dort),
// dazu höchstens Wasser, eine Prise Salz oder etwas mildes Öl.
// abends: true = braucht Vorbereitung am Vorabend.
// Reihenfolge abwechselnd (morgens / abends), damit jeder Tag eine Mischung bekommt.

const SNACKS = [
  { name: "Overnight-Oats mit Joghurt", minuten: 3, abends: true,
    zutaten: ["Haferflocken", "Naturjoghurt"],
    anleitung: "Abends 4 EL Haferflocken mit 150 g Naturjoghurt und einem Schuss Wasser im Schraubglas verrühren und in den Kühlschrank stellen. Morgens Deckel drauf und mitnehmen." },
  { name: "Eier mit Gurkensticks", minuten: 10, abends: false,
    zutaten: ["Ei (gekocht)", "Gurke"],
    anleitung: "Eier 9 Minuten kochen, während du dich fertig machst. Gurke in Sticks schneiden. Mit einer Prise Salz in eine Dose." },
  { name: "Milder Kartoffelsalat", minuten: 5, abends: true,
    zutaten: ["Kartoffeln (gekocht)", "Gurke", "Naturjoghurt"],
    anleitung: "Kartoffeln am Abend kochen. Morgens würfeln, Gurkenwürfel dazu und mit Naturjoghurt und einer Prise Salz mischen." },
  { name: "Gurken-Joghurt-Dip", minuten: 5, abends: false,
    zutaten: ["Gurke", "Naturjoghurt"],
    anleitung: "Gurke in Sticks schneiden. Naturjoghurt mit einer Prise Salz in ein kleines Glas füllen und zum Dippen mitnehmen." },
  { name: "Reis-Box mit Hähnchen und Zucchini", minuten: 5, abends: true,
    zutaten: ["Reis", "Hähnchen, Pute", "Zucchini"],
    anleitung: "Reis und Hähnchen am Abend garen. Morgens Zucchinischeiben 3 Minuten in wenig Wasser dünsten und alles in eine Dose geben. Kalt oder im Büro warm essen." },
  { name: "Porridge im Thermobecher", minuten: 5, abends: false,
    zutaten: ["Haferflocken"],
    anleitung: "40 g Haferflocken mit 250 ml Wasser und einer Prise Salz 3 Minuten köcheln. Heiß in einen Thermobecher füllen, dann bleibt es bis zum Vormittag warm." },
  { name: "Hirse-Gurken-Salat", minuten: 5, abends: true,
    zutaten: ["Hirse", "Gurke"],
    anleitung: "Hirse am Abend kochen (etwa 10 Minuten). Morgens mit Gurkenwürfeln, einem Teelöffel mildem Öl und einer Prise Salz mischen." },
  { name: "Eiersalat mit Joghurt", minuten: 10, abends: false,
    zutaten: ["Ei (gekocht)", "Naturjoghurt", "Gurke"],
    anleitung: "Eier 9 Minuten kochen, abschrecken und klein schneiden. Mit Naturjoghurt, Gurkenwürfeln und einer Prise Salz mischen." },
  { name: "Kürbis-Kartoffel-Stampf im Glas", minuten: 3, abends: true,
    zutaten: ["Kürbis", "Kartoffeln (gekocht)"],
    anleitung: "Kürbis und Kartoffeln am Abend weich kochen und stampfen. Morgens ins Glas füllen und im Büro warm machen oder kalt essen." },
  { name: "Gedünstete Gemüsesticks mit Dip", minuten: 8, abends: false,
    zutaten: ["Karotte (gegart)", "Zucchini", "Naturjoghurt"],
    anleitung: "Karotte und Zucchini in Sticks schneiden und 5 Minuten in wenig Wasser garen. Kurz abkühlen lassen. Naturjoghurt als Dip dazu." },
  { name: "Fisch mit Reis", minuten: 3, abends: true,
    zutaten: ["Fisch (gedünstet)", "Reis"],
    anleitung: "Fisch und Reis am Abend garen. Morgens in eine gut schließende Dose geben, gekühlt mitnehmen und im Büro warm machen." },
  { name: "Puten-Gurken-Röllchen", minuten: 3, abends: false,
    zutaten: ["Hähnchen, Pute", "Gurke"],
    anleitung: "Dünne Scheiben gegarte Putenbrust ohne scharfe Gewürze um Gurkensticks wickeln und in eine Dose legen." },
  { name: "Pastinaken-Karotten-Suppe", minuten: 3, abends: true,
    zutaten: ["Pastinake", "Karotte (gegart)"],
    anleitung: "Pastinake und Karotte am Abend in Wasser weich kochen und pürieren, mit einer Prise Salz abschmecken. Morgens erhitzen und in den Thermobecher füllen." },
  { name: "Joghurt-Hafer-Becher", minuten: 2, abends: false,
    zutaten: ["Naturjoghurt", "Haferflocken"],
    anleitung: "150 g Naturjoghurt in einen Becher mit Deckel füllen, 3 EL Haferflocken darüberstreuen. Bis zur Pause werden die Flocken schön weich." },
  { name: "Fenchel-Reis-Salat", minuten: 5, abends: true,
    zutaten: ["Reis", "Fenchel (gegart)", "Gurke"],
    anleitung: "Reis und Fenchel am Abend garen. Morgens mit Gurkenwürfeln, einem Teelöffel mildem Öl und einer Prise Salz mischen." },
];

const SNACKS_MORGENS = SNACKS.filter((s) => !s.abends);
const SNACKS_ABENDS = SNACKS.filter((s) => s.abends);
const SNACKS_PRO_TAG = 4; // jeden Tag 2 schnelle für morgens + 2 zum Vorbereiten

// Jeden Tag andere Ideen. Über die Tage kommen alle der Reihe nach dran.
function snacksFuerTag(nr) {
  const schritt = (Math.max(nr, 1) - 1) * 2;
  const auswahl = [];
  for (let i = 0; i < 2; i++) auswahl.push(SNACKS_MORGENS[(schritt + i) % SNACKS_MORGENS.length]);
  for (let i = 0; i < 2; i++) auswahl.push(SNACKS_ABENDS[(schritt + i) % SNACKS_ABENDS.length]);
  return auswahl;
}

// Zweite Runde mit anderen Übungen: immer 5 Minuten
const EXTRA_PLAN = ["hueftkreisen", "rumpfdrehung", "kniehub", "beinpendeln", "seittippen"];

// Zum Testen: index.html?schnell läuft 15-mal schneller (3 s Übung, 1 s Pause).
const TEMPO = new URLSearchParams(location.search).has("schnell") ? 15 : 1;
const UEBUNG_SEKUNDEN = 45 / TEMPO;
const PAUSE_SEKUNDEN = 15 / TEMPO;

function stufe(nr) {
  if (nr <= 20) return 0;
  if (nr <= 40) return 1;
  return 2;
}

function planFuerTag(nr) {
  return PLAENE[stufe(nr)];
}

function minutenFuerPlan(plan) {
  return plan.length; // 45 s Übung + 15 s Pause = 1 Minute pro Übung
}

// ---------- Datum ----------

function istGueltigesDatum(text) {
  if (typeof text !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [j, m, t] = text.split("-").map(Number);
  const d = new Date(j, m - 1, t);
  return d.getFullYear() === j && d.getMonth() === m - 1 && d.getDate() === t;
}

function datumAlsText(d) {
  const j = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const t = String(d.getDate()).padStart(2, "0");
  return `${j}-${m}-${t}`;
}

// Heute nach der Uhr des Geräts.
// Zum Testen: index.html?datum=2027-01-05 tut so, als wäre heute der 5.1.2027.
function heute() {
  const test = new URLSearchParams(location.search).get("datum");
  if (istGueltigesDatum(test)) return test;
  return datumAlsText(new Date());
}

// Tage seit 1970 – ohne Probleme mit Sommer- und Winterzeit.
function tagesZahl(text) {
  const [j, m, t] = text.split("-").map(Number);
  return Math.round(Date.UTC(j, m - 1, t) / 86400000);
}

function datumPlusTage(text, tage) {
  const [j, m, t] = text.split("-").map(Number);
  return datumAlsText(new Date(j, m - 1, t + tage));
}

function datumSchoen(text) {
  const [j, m, t] = text.split("-").map(Number);
  return new Date(j, m - 1, t).toLocaleDateString("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// 1 = erster Tag, 60 = letzter Tag, < 1 = vor dem Start, > 60 = vorbei
function tagNummer(startDatum, datum) {
  return tagesZahl(datum) - tagesZahl(startDatum) + 1;
}

// ---------- Speichern: IndexedDB ----------
// Datenbank "neujahr2027" mit drei Tabellen (Object Stores):
//   tage:          ein Eintrag pro Tag
//                  { datum: "2027-01-05", ernaehrung: [...], zeiten: { wasser: "2027-01-05T08:14:03" },
//                    fitness: true, fitnessZeit: "2027-01-05T07:12:40", fitnessArt: "timer" | "hand" }
//   einheiten:     ein Eintrag pro abgeschlossenem Morgenprogramm (auch 2. Runde)
//                  { id, datum, start, ende, sekunden, runde, art: "heute" | "extra", uebungen, uebersprungen }
//   einstellungen: ein Eintrag pro Wert  { schluessel: "startDatum" | "tonAn", wert: ... }
// Kann der Browser kein IndexedDB, speichert die App wie früher in localStorage.

const DB_NAME = "neujahr2027";
const DB_VERSION = 1; // bei neuen Tabellen erhöhen – onupgradeneeded legt sie dann an

let db = null; // offene Datenbank
let speicherArt = "indexeddb"; // oder "localstorage" als Notfall-Weg

function leereDaten() {
  return { version: 1, startDatum: null, tonAn: true, tage: {}, einheiten: [] };
}

// Uhrzeit des Geräts als Text, z. B. "2027-01-05T07:12:40"
function jetztText() {
  const d = new Date();
  const zwei = (z) => String(z).padStart(2, "0");
  return `${datumAlsText(d)}T${zwei(d.getHours())}:${zwei(d.getMinutes())}:${zwei(d.getSeconds())}`;
}

function istZeitText(text) {
  return typeof text === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(text) && istGueltigesDatum(text.slice(0, 10));
}

// Prüft einen gespeicherten Tag. Unbekanntes wird weggelassen.
function tagPruefen(tag) {
  if (!tag || typeof tag !== "object") return null;
  // Nur bekannte Gewohnheiten, in der Reihenfolge der Liste
  const ernaehrung = Array.isArray(tag.ernaehrung)
    ? GEWOHNHEITEN.map((g) => g.id).filter((id) => tag.ernaehrung.includes(id))
    : [];
  const zeiten = {};
  if (tag.zeiten && typeof tag.zeiten === "object") {
    for (const id of ernaehrung) if (istZeitText(tag.zeiten[id])) zeiten[id] = tag.zeiten[id];
  }
  const fitness = tag.fitness === true;
  return {
    ernaehrung,
    zeiten,
    fitness,
    fitnessZeit: fitness && istZeitText(tag.fitnessZeit) ? tag.fitnessZeit : null,
    fitnessArt: fitness && (tag.fitnessArt === "timer" || tag.fitnessArt === "hand") ? tag.fitnessArt : null,
  };
}

// Prüft ein gespeichertes Morgenprogramm. Gibt null zurück, wenn es unbrauchbar ist.
function einheitPruefen(e) {
  if (!e || typeof e !== "object") return null;
  const ganz = (z, min) => Number.isInteger(z) && z >= min;
  if (!istGueltigesDatum(e.datum) || !istZeitText(e.start) || !istZeitText(e.ende)) return null;
  if (!ganz(e.sekunden, 0) || !ganz(e.runde, 1) || !ganz(e.uebungen, 1) || !ganz(e.uebersprungen, 0)) return null;
  if (e.art !== "heute" && e.art !== "extra") return null;
  const sauber = {
    datum: e.datum, start: e.start, ende: e.ende, sekunden: e.sekunden,
    runde: e.runde, art: e.art, uebungen: e.uebungen, uebersprungen: e.uebersprungen,
  };
  if (Number.isInteger(e.id)) sauber.id = e.id;
  return sauber;
}

function nachZeitSortieren(einheiten) {
  return einheiten.sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0));
}

// --- Alter Speicher (localStorage): für den Umzug und als Notfall-Weg ---

// Gibt null zurück, wenn dort nichts Brauchbares liegt.
function lsLaden() {
  try {
    const roh = localStorage.getItem(SPEICHER_SCHLUESSEL);
    if (!roh) return null;
    const d = JSON.parse(roh);
    if (!d || typeof d !== "object" || d.version !== 1) return null;
    const daten = leereDaten();
    if (istGueltigesDatum(d.startDatum)) daten.startDatum = d.startDatum;
    if (typeof d.tonAn === "boolean") daten.tonAn = d.tonAn;
    if (d.tage && typeof d.tage === "object" && !Array.isArray(d.tage)) {
      for (const [datum, roherTag] of Object.entries(d.tage)) {
        const tag = tagPruefen(roherTag);
        if (istGueltigesDatum(datum) && tag && (tag.ernaehrung.length || tag.fitness)) daten.tage[datum] = tag;
      }
    }
    if (Array.isArray(d.einheiten)) {
      daten.einheiten = nachZeitSortieren(d.einheiten.map(einheitPruefen).filter(Boolean));
    }
    return daten;
  } catch (fehler) {
    return null;
  }
}

function lsEntfernen() {
  try {
    localStorage.removeItem(SPEICHER_SCHLUESSEL);
  } catch (fehler) {
    // nicht schlimm
  }
}

// --- IndexedDB ---

function dbOeffnen() {
  return new Promise((fertig, fehler) => {
    if (!window.indexedDB) {
      fehler(new Error("Dieser Browser kann kein IndexedDB"));
      return;
    }
    // Sicherung: Antwortet die Datenbank nicht, nicht ewig mit leerer Seite warten
    const wecker = setTimeout(() => fehler(new Error("Datenbank antwortet nicht")), 3000);
    const anfrage = indexedDB.open(DB_NAME, DB_VERSION);
    // Läuft nur beim allerersten Öffnen oder bei einer neuen DB_VERSION.
    // Fehlende Tabellen werden angelegt, vorhandene Daten bleiben erhalten.
    anfrage.onupgradeneeded = () => {
      const neu = anfrage.result;
      if (!neu.objectStoreNames.contains("tage")) neu.createObjectStore("tage", { keyPath: "datum" });
      if (!neu.objectStoreNames.contains("einstellungen")) neu.createObjectStore("einstellungen", { keyPath: "schluessel" });
      if (!neu.objectStoreNames.contains("einheiten")) {
        const einheiten = neu.createObjectStore("einheiten", { keyPath: "id", autoIncrement: true });
        einheiten.createIndex("datum", "datum");
      }
    };
    anfrage.onsuccess = () => {
      clearTimeout(wecker);
      fertig(anfrage.result);
    };
    anfrage.onerror = () => {
      clearTimeout(wecker);
      fehler(anfrage.error);
    };
    anfrage.onblocked = () => {
      clearTimeout(wecker);
      fehler(new Error("Datenbank ist blockiert"));
    };
  });
}

function alsPromise(anfrage) {
  return new Promise((fertig, fehler) => {
    anfrage.onsuccess = () => fertig(anfrage.result);
    anfrage.onerror = () => fehler(anfrage.error);
  });
}

// Führt Änderungen in einer Transaktion aus. Fertig, wenn alles sicher geschrieben ist.
function dbSchreiben(tabellen, arbeit) {
  return new Promise((fertig, fehler) => {
    const tx = db.transaction(tabellen, "readwrite");
    arbeit(tx);
    tx.oncomplete = () => fertig();
    tx.onerror = () => fehler(tx.error);
    tx.onabort = () => fehler(tx.error);
  });
}

async function dbLaden() {
  const tx = db.transaction(["tage", "einstellungen", "einheiten"], "readonly");
  const [tage, einstellungen, einheiten] = await Promise.all([
    alsPromise(tx.objectStore("tage").getAll()),
    alsPromise(tx.objectStore("einstellungen").getAll()),
    alsPromise(tx.objectStore("einheiten").getAll()),
  ]);
  const d = leereDaten();
  for (const e of einstellungen) {
    if (e.schluessel === "startDatum" && istGueltigesDatum(e.wert)) d.startDatum = e.wert;
    if (e.schluessel === "tonAn" && typeof e.wert === "boolean") d.tonAn = e.wert;
  }
  for (const eintrag of tage) {
    const tag = tagPruefen(eintrag);
    if (istGueltigesDatum(eintrag.datum) && tag && (tag.ernaehrung.length || tag.fitness)) d.tage[eintrag.datum] = tag;
  }
  d.einheiten = nachZeitSortieren(einheiten.map(einheitPruefen).filter(Boolean));
  return { daten: d, leer: tage.length === 0 && einstellungen.length === 0 && einheiten.length === 0 };
}

function tagEintrag(datum, tag) {
  return {
    datum,
    ernaehrung: [...tag.ernaehrung],
    zeiten: { ...tag.zeiten },
    fitness: tag.fitness,
    fitnessZeit: tag.fitnessZeit,
    fitnessArt: tag.fitnessArt,
  };
}

function dbAllesSchreiben(d) {
  return dbSchreiben(["tage", "einstellungen", "einheiten"], (tx) => {
    const tageTabelle = tx.objectStore("tage");
    const einstTabelle = tx.objectStore("einstellungen");
    const einheitenTabelle = tx.objectStore("einheiten");
    tageTabelle.clear();
    einstTabelle.clear();
    einheitenTabelle.clear();
    if (d.startDatum) einstTabelle.put({ schluessel: "startDatum", wert: d.startDatum });
    einstTabelle.put({ schluessel: "tonAn", wert: d.tonAn });
    for (const [datum, tag] of Object.entries(d.tage)) tageTabelle.put(tagEintrag(datum, tag));
    for (const e of d.einheiten) {
      const ohneId = { ...e };
      delete ohneId.id;
      einheitenTabelle.add(ohneId).onsuccess = (ev) => { e.id = ev.target.result; };
    }
  });
}

// Lädt beim Start. Zieht alte Daten aus localStorage einmalig in die Datenbank um.
async function laden() {
  try {
    db = await dbOeffnen();
    db.onversionchange = () => db.close();
    const { daten: ausDb, leer } = await dbLaden();
    if (!leer) return ausDb;
    const alt = lsLaden();
    if (alt) {
      await dbAllesSchreiben(alt);
      lsEntfernen(); // erst nach erfolgreichem Umzug
      return alt;
    }
    return ausDb;
  } catch (fehler) {
    db = null;
    speicherArt = "localstorage";
    return lsLaden() || leereDaten();
  }
}

// --- Schreiben ---

function sichern(dbArbeit) {
  if (speicherArt === "localstorage") {
    try {
      localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify(daten));
      el("speicher-warnung").hidden = true;
    } catch (fehler) {
      el("speicher-warnung").hidden = false;
    }
    return Promise.resolve();
  }
  return dbArbeit().then(
    () => { el("speicher-warnung").hidden = true; },
    () => { el("speicher-warnung").hidden = false; }
  );
}

function tagSpeichern(datum) {
  const tag = daten.tage[datum];
  return sichern(() =>
    dbSchreiben(["tage"], (tx) => {
      if (tag) tx.objectStore("tage").put(tagEintrag(datum, tag));
      else tx.objectStore("tage").delete(datum);
    })
  );
}

// Ein abgeschlossenes Morgenprogramm festhalten
function einheitSpeichern(einheit) {
  daten.einheiten.push(einheit);
  return sichern(() =>
    dbSchreiben(["einheiten"], (tx) => {
      tx.objectStore("einheiten").add({ ...einheit }).onsuccess = (ev) => { einheit.id = ev.target.result; };
    })
  );
}

function einstellungenSpeichern() {
  return sichern(() =>
    dbSchreiben(["einstellungen"], (tx) => {
      const tabelle = tx.objectStore("einstellungen");
      if (daten.startDatum) tabelle.put({ schluessel: "startDatum", wert: daten.startDatum });
      else tabelle.delete("startDatum");
      tabelle.put({ schluessel: "tonAn", wert: daten.tonAn });
    })
  );
}

function allesLoeschen() {
  lsEntfernen();
  if (speicherArt === "localstorage") return Promise.resolve();
  return sichern(() =>
    dbSchreiben(["tage", "einstellungen", "einheiten"], (tx) => {
      tx.objectStore("tage").clear();
      tx.objectStore("einstellungen").clear();
      tx.objectStore("einheiten").clear();
    })
  );
}

// ---------- Zustand ----------

let daten = leereDaten();
let geladen = false; // erst nach dem Laden aus der Datenbank wird gezeichnet
let aktiveAnsicht = "heute";

function el(id) {
  return document.getElementById(id);
}

function tagDaten(datum) {
  return daten.tage[datum] || { ernaehrung: [], zeiten: {}, fitness: false, fitnessZeit: null, fitnessArt: null };
}

function setzeGewohnheit(datum, id, erledigt) {
  const tag = tagDaten(datum);
  const liste = tag.ernaehrung.filter((x) => x !== id);
  if (erledigt) liste.push(id);
  // Reihenfolge wie in der Liste, damit die Daten ordentlich bleiben
  tag.ernaehrung = GEWOHNHEITEN.map((g) => g.id).filter((x) => liste.includes(x));
  // Uhrzeit festhalten, wann der Punkt abgehakt wurde
  if (erledigt) tag.zeiten[id] = jetztText();
  else delete tag.zeiten[id];
  tagAblegen(datum, tag);
}

// art: "timer" (Programm bis zum Ende gemacht) oder "hand" (per Hand abgehakt)
function setzeFitness(datum, erledigt, art = "hand") {
  const tag = tagDaten(datum);
  if (erledigt && !tag.fitness) {
    // Die erste Erledigung des Tages zählt
    tag.fitnessZeit = jetztText();
    tag.fitnessArt = art;
  }
  if (!erledigt) {
    tag.fitnessZeit = null;
    tag.fitnessArt = null;
  }
  tag.fitness = erledigt;
  tagAblegen(datum, tag);
}

function einheitenAm(datum) {
  return daten.einheiten.filter((e) => e.datum === datum);
}

// "2027-01-05T07:12:40" -> "07:12"
function uhrzeit(zeitText) {
  return zeitText ? zeitText.slice(11, 16) : "";
}

// Zeit eines Häkchens: Uhrzeit, und bei Nachträgen auch das Datum
function zeitHinweis(zeitText, datum) {
  if (!zeitText) return "";
  if (zeitText.slice(0, 10) === datum) return `um ${uhrzeit(zeitText)}`;
  const [, m, t] = zeitText.slice(0, 10).split("-").map(Number);
  return `nachgetragen am ${t}.${m}. um ${uhrzeit(zeitText)}`;
}

function dauerText(sekunden) {
  if (sekunden < 60) return `${sekunden}\u00a0s`;
  return `${Math.round(sekunden / 60)}\u00a0Min.`;
}

// Leere Tage werden nicht gespeichert
function tagAblegen(datum, tag) {
  if (tag.ernaehrung.length === 0 && !tag.fitness) {
    delete daten.tage[datum];
  } else {
    daten.tage[datum] = tag;
  }
  tagSpeichern(datum);
}

// ---------- Anzeige ----------

function zeigeAnsicht(name) {
  for (const s of document.querySelectorAll(".ansicht")) {
    s.hidden = s.id !== `ansicht-${name}`;
  }
  // Die Tag-Ansicht gehört zum Bereich „Fortschritt“
  const leistenName = name === "tag" ? "fortschritt" : name;
  for (const b of document.querySelectorAll(".leiste button")) {
    const aktiv = b.dataset.ansicht === leistenName;
    b.classList.toggle("aktiv", aktiv);
    if (aktiv) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  }
}

function zeichnen() {
  if (!geladen) return;
  if (!daten.startDatum) {
    el("leiste").hidden = true;
    zeigeAnsicht("start");
    return;
  }
  el("leiste").hidden = false;
  if (aktiveAnsicht === "tag" && !nachtragDatum) aktiveAnsicht = "fortschritt";
  if (aktiveAnsicht === "heute") zeichneHeute();
  if (aktiveAnsicht === "fortschritt") zeichneRaster();
  if (aktiveAnsicht === "tag") zeichneNachtrag();
  if (aktiveAnsicht === "lebensmittel") zeichneLebensmittel();
  if (aktiveAnsicht === "einstellungen") zeichneEinstellungen();
  zeigeAnsicht(aktiveAnsicht);
}

function zeichneHeute() {
  const datum = heute();
  const nr = tagNummer(daten.startDatum, datum);
  const ende = datumPlusTage(daten.startDatum, ANZAHL_TAGE - 1);

  let darfAbhaken = false;

  if (nr < 1) {
    const rest = 1 - nr;
    el("tag-titel").textContent = rest === 1 ? "Noch 1 Tag bis zum Start" : `Noch ${rest} Tage bis zum Start`;
    el("tag-untertitel").textContent = `Start am ${datumSchoen(daten.startDatum)}`;
    el("ernaehrung-info").textContent = "So sieht deine tägliche Checkliste aus. Ab dem Start kannst du abhaken.";
  } else if (nr <= ANZAHL_TAGE) {
    darfAbhaken = true;
    el("tag-titel").textContent = `Tag ${nr} von ${ANZAHL_TAGE}`;
    el("tag-untertitel").textContent = `Heute ist ${datumSchoen(datum)}`;
    el("ernaehrung-info").textContent = `Hake ab, was du heute geschafft hast. Ab ${ERNAEHRUNG_ZIEL} von ${GEWOHNHEITEN.length} ist der Tag geschafft.`;
  } else {
    const geschafft = zaehleErnaehrungsTage();
    el("tag-titel").textContent = "Geschafft – die 60 Tage sind vorbei!";
    el("tag-untertitel").textContent = `Vom ${datumSchoen(daten.startDatum)} bis ${datumSchoen(ende)}. Ernährung geschafft an ${geschafft} von ${ANZAHL_TAGE} Tagen.`;
    el("ernaehrung-info").textContent = "Deine Checkliste. Du kannst die guten Gewohnheiten einfach weiterführen.";
  }

  zeichneCheckliste(datum, darfAbhaken);
  zeichneFitness(datum, nr);
  zeichneSnacksHeute(nr);
}

// ---------- Snack-Ideen anzeigen ----------

function zeichneSnackListe(listeId, nr) {
  const liste = el(listeId);
  liste.textContent = "";
  for (const s of snacksFuerTag(nr)) {
    const li = document.createElement("li");
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const kopf = document.createElement("span");
    const name = document.createElement("span");
    name.className = "snack-name";
    name.textContent = s.name;
    const zeit = document.createElement("span");
    zeit.className = s.abends ? "snack-zeit snack-abends" : "snack-zeit";
    zeit.textContent = s.abends
      ? `${s.minuten}\u00a0Min. am Morgen · am Vorabend vorbereiten`
      : `${s.minuten}\u00a0Min. · schnell am Morgen`;
    kopf.append(name, zeit);
    summary.append(kopf);

    const zutaten = document.createElement("p");
    zutaten.className = "snack-zutaten";
    zutaten.textContent = `Zutaten: ${s.zutaten.join(" · ")}`;
    const text = document.createElement("p");
    text.className = "snack-text";
    text.textContent = s.anleitung;

    details.append(summary, zutaten, text);
    li.append(details);
    liste.append(li);
  }
}

function zeichneSnacksHeute(nr) {
  el("snack-info").textContent =
    nr < 1
      ? `Ab dem Start bekommst du jeden Tag ${SNACKS_PRO_TAG} neue Ideen aus den grünen Lebensmitteln. Hier schon die vom ersten Tag.`
      : `Heute ${SNACKS_PRO_TAG} Ideen aus den grünen Lebensmitteln. Tippe auf eine Idee für Zutaten und Anleitung.`;
  zeichneSnackListe("snack-liste-heute", nr);

  // Was muss heute Abend für morgen vorbereitet werden?
  const morgen = el("snack-morgen");
  const vorbereiten = nr + 1 >= 1 ? snacksFuerTag(nr + 1).filter((s) => s.abends) : [];
  morgen.hidden = vorbereiten.length === 0;
  morgen.textContent = vorbereiten.length
    ? `Heute Abend für morgen vorbereiten: ${vorbereiten.map((s) => s.name).join(", ")}.`
    : "";
}

function zeichneFitness(datum, nr) {
  const plan = planFuerTag(Math.max(nr, 1));
  const minuten = minutenFuerPlan(plan);
  const knopf = el("fitness-start");
  const stand = el("fitness-stand");
  const handZeile = el("fitness-hand-zeile");
  const laeuft = nr >= 1 && nr <= ANZAHL_TAGE;
  const erledigt = laeuft && tagDaten(datum).fitness;

  if (nr < 1) {
    el("fitness-info").textContent = `Leichte Übungen mit Timer, ohne Geräte. Du startest mit ${minuten} Minuten am Tag.`;
    knopf.textContent = "Ab dem Start verfügbar";
    knopf.disabled = true;
  } else {
    el("fitness-info").textContent = laeuft
      ? `Heute: ${minuten} Minuten, ${plan.length} Übungen. Je 45 Sekunden Übung und 15 Sekunden Pause.`
      : `Mach einfach weiter: ${minuten} Minuten, ${plan.length} Übungen.`;
    knopf.textContent = erledigt ? "Nochmal machen" : `Morgenprogramm starten (${minuten}\u00a0Min.)`;
    knopf.disabled = false;
  }

  knopf.classList.toggle("knopf-haupt", !erledigt);
  const tag = tagDaten(datum);
  const heuteRunden = einheitenAm(datum);
  let standText = "";
  if (erledigt) {
    standText = tag.fitnessZeit ? `Heute erledigt um ${uhrzeit(tag.fitnessZeit)} – super!` : "Heute erledigt – super!";
    if (heuteRunden.length > 1) standText += ` (${heuteRunden.length} Runden)`;
  }
  stand.textContent = standText;
  stand.classList.toggle("geschafft", erledigt);

  handZeile.hidden = !laeuft;
  el("fitness-hand").checked = erledigt;
}

function zeichneCheckliste(datum, darfAbhaken, listeId = "checkliste", standId = "ernaehrung-stand") {
  const liste = el(listeId);
  liste.textContent = "";
  const erledigt = darfAbhaken ? tagDaten(datum).ernaehrung : [];

  for (const g of GEWOHNHEITEN) {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = erledigt.includes(g.id);
    box.disabled = !darfAbhaken;
    const span = document.createElement("span");
    span.className = "punkt-text";
    span.textContent = g.text;
    const zeit = document.createElement("span");
    zeit.className = "punkt-zeit";
    const zeitZeigen = () => {
      zeit.textContent = darfAbhaken && box.checked ? zeitHinweis(tagDaten(datum).zeiten[g.id], datum) : "";
    };
    zeitZeigen();
    box.addEventListener("change", () => {
      setzeGewohnheit(datum, g.id, box.checked);
      zeitZeigen();
      zeichneStand(datum, true, standId);
    });
    const textBox = document.createElement("span");
    textBox.append(span, zeit);
    label.append(box, textBox);
    li.append(label);
    liste.append(li);
  }

  zeichneStand(datum, darfAbhaken, standId);
}

function zeichneStand(datum, darfAbhaken, standId = "ernaehrung-stand") {
  const stand = el(standId);
  if (!darfAbhaken) {
    stand.textContent = "";
    stand.classList.remove("geschafft");
    return;
  }
  const anzahl = tagDaten(datum).ernaehrung.length;
  const geschafft = anzahl >= ERNAEHRUNG_ZIEL;
  stand.textContent = geschafft
    ? `${anzahl} von ${GEWOHNHEITEN.length} – Ernährungs-Tag geschafft!`
    : `${anzahl} von ${GEWOHNHEITEN.length} erledigt`;
  stand.classList.toggle("geschafft", geschafft);
}

function zaehleErnaehrungsTage() {
  let zahl = 0;
  for (const [datum, tag] of Object.entries(daten.tage)) {
    const nr = tagNummer(daten.startDatum, datum);
    if (nr >= 1 && nr <= ANZAHL_TAGE && tag.ernaehrung.length >= ERNAEHRUNG_ZIEL) zahl++;
  }
  return zahl;
}

// ---------- 60-Tage-Raster ----------

let nachtragDatum = null; // Tag, der gerade nachgetragen wird

function ernaehrungGeschafft(tag) {
  return tag.ernaehrung.length >= ERNAEHRUNG_ZIEL;
}

// "voll", "halb", "leer" oder "zukunft"
function tagZustand(datum, heuteDatum) {
  if (tagesZahl(datum) > tagesZahl(heuteDatum)) return "zukunft";
  const tag = tagDaten(datum);
  const zahl = (ernaehrungGeschafft(tag) ? 1 : 0) + (tag.fitness ? 1 : 0);
  if (zahl === 2) return "voll";
  if (zahl === 1) return "halb";
  return "leer";
}

const ZUSTAND_TEXT = {
  voll: "beides geschafft",
  halb: "eins geschafft",
  leer: "nicht geschafft",
  zukunft: "kommt noch",
};

function zeichneRaster() {
  const heuteDatum = heute();
  const raster = el("raster");
  raster.textContent = "";
  let voll = 0;
  let ernaehrung = 0;
  let fitness = 0;

  for (let i = 0; i < ANZAHL_TAGE; i++) {
    const datum = datumPlusTage(daten.startDatum, i);
    const zustand = tagZustand(datum, heuteDatum);
    const istHeute = datum === heuteDatum;
    const tag = tagDaten(datum);
    if (zustand !== "zukunft") {
      if (zustand === "voll") voll++;
      if (ernaehrungGeschafft(tag)) ernaehrung++;
      if (tag.fitness) fitness++;
    }

    const feld = document.createElement("button");
    feld.type = "button";
    feld.className = `tag-feld ${zustand}${istHeute ? " heute" : ""}`;
    feld.textContent = i + 1;
    feld.setAttribute(
      "aria-label",
      `Tag ${i + 1}, ${datumSchoen(datum)}: ${istHeute ? "heute, " : ""}${ZUSTAND_TEXT[zustand]}`
    );
    if (zustand === "zukunft") {
      feld.disabled = true;
    } else {
      feld.addEventListener("click", () => tagOeffnen(datum));
    }
    raster.append(feld);
  }

  el("raster-summe").textContent = `${voll} von ${ANZAHL_TAGE} Tagen voll geschafft`;
  el("raster-details").textContent = `Ernährung: ${ernaehrung} Tage · Morgenprogramm: ${fitness} Tage`;
  zeichneStatistik();
  zeichneVerlauf();
}

// ---------- Zahlen und Verlauf ----------

// Alle Tage von Tag 1 bis heute (höchstens bis Tag 60)
function bisherigeTage() {
  const bis = Math.min(tagNummer(daten.startDatum, heute()), ANZAHL_TAGE);
  const liste = [];
  for (let nr = 1; nr <= bis; nr++) liste.push({ nr, datum: datumPlusTage(daten.startDatum, nr - 1) });
  return liste;
}

function istVoll(datum) {
  const tag = tagDaten(datum);
  return ernaehrungGeschafft(tag) && tag.fitness;
}

function minutenSeitMitternacht(zeitText) {
  return Number(zeitText.slice(11, 13)) * 60 + Number(zeitText.slice(14, 16));
}

function alsUhrzeit(minuten) {
  const m = Math.round(minuten);
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

function tagKurz(datum) {
  const [j, m, t] = datum.split("-").map(Number);
  return new Date(j, m - 1, t).toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" });
}

function zeichneStatistik() {
  const liste = el("statistik");
  liste.textContent = "";
  const tage = bisherigeTage();
  const zeile = (begriff, wert) => {
    const dt = document.createElement("dt");
    dt.textContent = begriff;
    const dd = document.createElement("dd");
    dd.textContent = wert;
    liste.append(dt, dd);
  };

  if (tage.length === 0) {
    zeile("Start", `am ${datumSchoen(daten.startDatum)}`);
    return;
  }

  const anzahl = tage.length;
  const voll = tage.filter((t) => istVoll(t.datum)).length;
  const ernaehrung = tage.filter((t) => ernaehrungGeschafft(tagDaten(t.datum))).length;
  const fitness = tage.filter((t) => tagDaten(t.datum).fitness).length;
  const datumsListe = tage.map((t) => t.datum);
  const runden = daten.einheiten.filter((e) => datumsListe.includes(e.datum));
  const sekunden = runden.reduce((s, e) => s + e.sekunden, 0);

  // Durchschnittliche Startzeit: erstes Morgenprogramm jedes Tages
  const ersteStarts = datumsListe
    .map((d) => runden.filter((e) => e.datum === d).map((e) => e.start).sort()[0])
    .filter(Boolean);
  const schnitt = ersteStarts.length
    ? alsUhrzeit(ersteStarts.reduce((s, z) => s + minutenSeitMitternacht(z), 0) / ersteStarts.length)
    : "–";

  // Serien: Tage in Folge mit beidem geschafft
  let laengste = 0;
  let lauf = 0;
  for (const t of tage) {
    lauf = istVoll(t.datum) ? lauf + 1 : 0;
    laengste = Math.max(laengste, lauf);
  }
  // Aktuelle Serie: heute zählt mit, wenn schon geschafft – sonst ab gestern
  let aktuell = 0;
  let i = tage.length - 1;
  if (tage[i].datum === heute() && !istVoll(tage[i].datum)) i--;
  for (; i >= 0 && istVoll(tage[i].datum); i--) aktuell++;

  const tageText = (n) => (n === 1 ? "1 Tag" : `${n} Tage`);
  zeile("Bisher", `${anzahl} von ${ANZAHL_TAGE} Tagen`);
  zeile("Beides geschafft", tageText(voll));
  zeile("Ernährung geschafft", `${ernaehrung} von ${anzahl} · ${Math.round((ernaehrung / anzahl) * 100)}\u00a0%`);
  zeile("Morgenprogramm", `${fitness} von ${anzahl} Tagen`);
  zeile("Trainiert mit Timer", `${runden.length} ${runden.length === 1 ? "Runde" : "Runden"} · ${dauerText(sekunden)}`);
  zeile("Ø Startzeit morgens", schnitt === "–" ? schnitt : `${schnitt} Uhr`);
  zeile("Aktuelle Serie", tageText(aktuell));
  zeile("Längste Serie", tageText(laengste));
}

function zeichneVerlauf() {
  const zeilen = el("verlauf-zeilen");
  zeilen.textContent = "";
  const tage = bisherigeTage().reverse(); // neuester Tag oben
  el("verlauf-leer").hidden = tage.length > 0;
  el("verlauf").hidden = tage.length === 0;

  const zelle = (haupt, klein) => {
    const td = document.createElement("td");
    td.append(document.createTextNode(haupt));
    if (klein) {
      const s = document.createElement("small");
      s.textContent = klein;
      td.append(document.createElement("br"), s);
    }
    return td;
  };

  for (const { nr, datum } of tage) {
    const tag = tagDaten(datum);
    const tr = document.createElement("tr");

    const ernaehrungText = `${tag.ernaehrung.length}/${GEWOHNHEITEN.length}${ernaehrungGeschafft(tag) ? " ✓" : ""}`;
    const letzte = Object.values(tag.zeiten).sort().pop();
    const ernaehrungKlein = letzte ? `zuletzt ${uhrzeit(letzte)}` : "";

    const runden = einheitenAm(datum);
    let fitText = "–";
    let fitKlein = "";
    if (runden.length) {
      const sek = runden.reduce((s, e) => s + e.sekunden, 0);
      fitText = `${uhrzeit(runden[0].start)} Uhr ✓`;
      fitKlein = `${dauerText(sek)}${runden.length > 1 ? ` · ${runden.length} Runden` : ""}`;
    } else if (tag.fitness) {
      fitText = "per Hand ✓";
      fitKlein = tag.fitnessZeit ? zeitHinweis(tag.fitnessZeit, datum) : "";
    }

    tr.append(zelle(`Tag ${nr}`, tagKurz(datum)), zelle(ernaehrungText, ernaehrungKlein), zelle(fitText, fitKlein));
    if (istVoll(datum)) tr.className = "voll-zeile";
    zeilen.append(tr);
  }
}

function tagOeffnen(datum) {
  if (datum === heute()) {
    aktiveAnsicht = "heute";
  } else {
    nachtragDatum = datum;
    aktiveAnsicht = "tag";
  }
  zeichnen();
  window.scrollTo(0, 0);
}

function zeichneNachtrag() {
  const datum = nachtragDatum;
  const nr = tagNummer(daten.startDatum, datum);
  el("nachtrag-titel").textContent = `Tag ${nr} nachtragen`;
  el("nachtrag-datum").textContent = datumSchoen(datum);
  zeichneCheckliste(datum, true, "nachtrag-checkliste", "nachtrag-stand");
  zeichneNachtragFitness();
}

function zeichneNachtragFitness() {
  const datum = nachtragDatum;
  const tag = tagDaten(datum);
  el("nachtrag-fitness").checked = tag.fitness;

  let text = "";
  if (tag.fitness && tag.fitnessZeit) {
    text = tag.fitnessArt === "timer"
      ? `Mit Timer erledigt ${zeitHinweis(tag.fitnessZeit, datum)}`
      : `Per Hand abgehakt ${zeitHinweis(tag.fitnessZeit, datum)}`;
  }
  el("nachtrag-fitness-zeit").textContent = text;

  const liste = el("nachtrag-einheiten");
  liste.textContent = "";
  for (const e of einheitenAm(datum)) {
    const li = document.createElement("li");
    let t = `${e.runde}. Runde: ${uhrzeit(e.start)}–${uhrzeit(e.ende)} Uhr, ${dauerText(e.sekunden)}`;
    if (e.art === "extra") t += ", andere Übungen";
    if (e.uebersprungen) t += `, ${e.uebersprungen} ${e.uebersprungen === 1 ? "Übung" : "Übungen"} übersprungen`;
    li.textContent = t;
    liste.append(li);
  }
}

// ---------- Lebensmittel-Ampel ----------

let lmFilter = "alle";

function zeichneLebensmittel() {
  const suche = el("lm-suche").value.trim().toLowerCase();
  const treffer = LEBENSMITTEL.filter(
    (lm) => (lmFilter === "alle" || lm.farbe === lmFilter) && lm.name.toLowerCase().includes(suche)
  );

  // Zwei Gruppen: Lebensmittel und Getränke
  const gruppen = {
    essen: treffer.filter((lm) => lm.art !== "getraenk"),
    getraenk: treffer.filter((lm) => lm.art === "getraenk"),
  };

  for (const [art, eintraege] of Object.entries(gruppen)) {
    const liste = el(`lm-liste-${art}`);
    liste.textContent = "";
    el(`lm-gruppe-${art}`).hidden = eintraege.length === 0;
    el(`lm-zahl-${art}`).textContent = `(${eintraege.length})`;

    for (const lm of eintraege) {
      const li = document.createElement("li");
      const ampel = document.createElement("span");
      ampel.className = `ampel ${lm.farbe}`;
      ampel.textContent = AMPEL_TEXT[lm.farbe];
      const text = document.createElement("span");
      const name = document.createElement("span");
      name.className = "lm-name";
      name.textContent = lm.name;
      const grund = document.createElement("span");
      grund.className = "lm-grund";
      grund.textContent = lm.grund;
      text.append(name, grund);
      li.append(ampel, text);
      liste.append(li);
    }
  }

  el("lm-anzahl").textContent =
    treffer.length === 0
      ? "Nichts gefunden. Versuche ein anderes Wort."
      : `${gruppen.essen.length} Lebensmittel, ${gruppen.getraenk.length} Getränke`;

  for (const b of document.querySelectorAll(".filter button")) {
    b.setAttribute("aria-pressed", String(b.dataset.filter === lmFilter));
  }
}

function zeichneEinstellungen() {
  el("einst-datum").value = daten.startDatum;
  el("einst-meldung").hidden = true;
  el("einst-ton").checked = daten.tonAn;
}

// ---------- Ton ----------

let audio = null;

// Muss nach einem Tipp des Nutzers aufgerufen werden, sonst blockiert der Browser den Ton.
function tonVorbereiten() {
  if (!daten.tonAn) return;
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
  } catch (fehler) {
    audio = null;
  }
}

function piep(hoehe, dauer, verzoegerung = 0) {
  if (!daten.tonAn || !audio) return;
  try {
    const start = audio.currentTime + verzoegerung;
    const osz = audio.createOscillator();
    const laut = audio.createGain();
    osz.frequency.value = hoehe;
    laut.gain.setValueAtTime(0.0001, start);
    laut.gain.exponentialRampToValueAtTime(0.3, start + 0.02);
    laut.gain.exponentialRampToValueAtTime(0.0001, start + dauer);
    osz.connect(laut).connect(audio.destination);
    osz.start(start);
    osz.stop(start + dauer + 0.05);
  } catch (fehler) {
    // Ton ist nur ein Extra – ohne Ton geht es auch
  }
}

// ---------- Timer ----------

let timer = null;
let wachHalten = null;

// Aus dem Plan wird eine Folge: Pause, Übung, Pause, Übung, …
// Die Pause vor jeder Übung gibt Zeit, sich bereit zu machen.
function phasenAusPlan(plan) {
  const phasen = [];
  plan.forEach((id, i) => {
    phasen.push({ art: "pause", index: i, dauer: PAUSE_SEKUNDEN });
    phasen.push({ art: "uebung", index: i, dauer: UEBUNG_SEKUNDEN });
  });
  return phasen;
}

// runde 1 = normales Morgenprogramm, ab 2 = freiwillige weitere Runde
// art "heute" = Übungen von heute, "extra" = andere Übungen
function timerStarten(runde = 1, art = "heute") {
  const datum = heute();
  const nr = tagNummer(daten.startDatum, datum);
  if (nr < 1) return;
  const plan = art === "extra" ? EXTRA_PLAN : planFuerTag(nr);

  tonVorbereiten();
  timer = {
    datum,
    nr,
    runde,
    art,
    startZeit: jetztText(), // für den Verlauf
    startMs: Date.now(),
    uebersprungen: 0,
    plan,
    phasen: phasenAusPlan(plan),
    phase: 0,
    phaseEnde: Date.now() + PAUSE_SEKUNDEN * 1000,
    restBeiPause: null,
    takt: setInterval(timerTakt, 200),
  };

  document.body.classList.add("vollbild");
  el("timer").hidden = false;
  el("fertig").hidden = true;
  bildschirmWachHalten();
  piep(660, 0.15);
  timerZeichnen();
  window.scrollTo(0, 0);
}

function timerTakt() {
  if (!timer || timer.restBeiPause !== null) return;
  const jetzt = Date.now();
  let gewechselt = false;
  // Auch wenn das Handy kurz gebremst hat: so viele Phasen weiter, wie Zeit vergangen ist.
  while (timer && jetzt >= timer.phaseEnde) {
    gewechselt = true;
    naechstePhase(timer.phaseEnde);
  }
  if (!timer) return;
  if (gewechselt) phasenTon();
  timerZeichnen();
}

// Wechselt zur nächsten Phase. Gibt es keine mehr, ist das Programm fertig.
function naechstePhase(startZeit) {
  timer.phase++;
  if (timer.phase >= timer.phasen.length) {
    timerFertig();
    return;
  }
  timer.phaseEnde = startZeit + timer.phasen[timer.phase].dauer * 1000;
}

function phasenTon() {
  const p = timer.phasen[timer.phase];
  if (p.art === "uebung") piep(880, 0.25);
  else piep(520, 0.2);
}

function timerZeichnen() {
  const p = timer.phasen[timer.phase];
  const uebung = UEBUNGEN[timer.plan[p.index]];
  const pausiert = timer.restBeiPause !== null;
  const restMs = pausiert ? timer.restBeiPause : Math.max(0, timer.phaseEnde - Date.now());
  const rest = Math.ceil(restMs / 1000);
  const anteil = 1 - restMs / (p.dauer * 1000);

  const box = el("timer");
  box.classList.toggle("ist-pause", p.art === "pause");
  box.classList.toggle("ist-pausiert", pausiert);

  el("timer-schritt").textContent = `Übung ${p.index + 1} von ${timer.plan.length}`;
  const tagText = timer.nr <= ANZAHL_TAGE ? `Tag ${timer.nr}` : "Nach den 60 Tagen";
  el("timer-gesamt").textContent = timer.runde > 1 ? `${tagText} · ${timer.runde}. Runde` : tagText;

  if (pausiert) {
    el("timer-art").textContent = "Angehalten";
  } else if (p.art === "pause") {
    el("timer-art").textContent = p.index === 0 ? "Gleich geht's los" : "Pause – gleich kommt";
  } else {
    el("timer-art").textContent = "Jetzt";
  }

  el("timer-name").textContent = uebung.name;
  el("timer-anleitung").textContent = uebung.anleitung;
  el("timer-zahl").textContent = rest;
  el("timer-balken-fuellung").style.width = `${Math.min(100, Math.max(0, anteil * 100))}%`;

  const naechsteId = timer.plan[p.index + 1];
  el("timer-naechste").textContent =
    p.art === "uebung"
      ? naechsteId ? `Danach: ${UEBUNGEN[naechsteId].name}` : "Danach: fertig!"
      : "";

  el("timer-pause").textContent = pausiert ? "Weiter" : "Pause";
  el("timer-weiter").textContent = p.art === "pause" ? "Pause überspringen" : "Übung überspringen";
}

function timerPauseUmschalten() {
  if (!timer) return;
  if (timer.restBeiPause === null) {
    timer.restBeiPause = Math.max(0, timer.phaseEnde - Date.now());
  } else {
    tonVorbereiten();
    timer.phaseEnde = Date.now() + timer.restBeiPause;
    timer.restBeiPause = null;
  }
  timerZeichnen();
}

function timerUeberspringen() {
  if (!timer) return;
  tonVorbereiten();
  const warPausiert = timer.restBeiPause !== null;
  if (timer.phasen[timer.phase].art === "uebung") timer.uebersprungen++;
  naechstePhase(Date.now());
  if (!timer) return;
  if (warPausiert) timer.restBeiPause = timer.phasen[timer.phase].dauer * 1000;
  phasenTon();
  timerZeichnen();
}

// Die Frage passt sich an: Ist der Tag schon geschafft, bleibt er es auch nach dem Abbrechen.
function abbrechenFrage() {
  const zaehlt = timer.nr >= 1 && timer.nr <= ANZAHL_TAGE;
  if (!zaehlt) return "Morgenprogramm abbrechen?";
  if (tagDaten(timer.datum).fitness) return "Morgenprogramm abbrechen? Dein Tag bleibt trotzdem abgehakt.";
  return "Morgenprogramm abbrechen? Der Tag wird dann nicht abgehakt.";
}

function timerAbbrechen() {
  if (!timer) return;
  if (!confirm(abbrechenFrage())) return;
  timerBeenden();
  zeigeHauptansicht();
}

function timerFertig() {
  const { datum, nr, runde } = timer;
  const zaehlt = nr >= 1 && nr <= ANZAHL_TAGE;
  // Für den Verlauf: wann, wie lange, welche Runde
  einheitSpeichern({
    datum,
    start: timer.startZeit,
    ende: jetztText(),
    sekunden: Math.max(0, Math.round((Date.now() - timer.startMs) / 1000)),
    runde,
    art: timer.art,
    uebungen: timer.plan.length,
    uebersprungen: timer.uebersprungen,
  });
  if (zaehlt) setzeFitness(datum, true, "timer");
  timerBeenden();

  piep(660, 0.15);
  piep(880, 0.15, 0.18);
  piep(1100, 0.3, 0.36);

  if (runde > 1) {
    el("fertig-text").textContent = `Auch die ${runde}. Runde ist geschafft – stark!`;
  } else {
    el("fertig-text").textContent = zaehlt
      ? `Morgenprogramm für Tag ${nr} ist erledigt und abgehakt.`
      : "Morgenprogramm erledigt. Weiter so!";
  }

  // Angebot für eine weitere Runde
  const minutenHeute = minutenFuerPlan(planFuerTag(nr));
  el("noch-titel").textContent = runde > 1 ? "Noch eine Runde?" : "Lust auf eine zweite Runde?";
  el("noch-wiederholen").textContent = `Heutige Übungen wiederholen (${minutenHeute}\u00a0Min.)`;
  el("noch-extra").textContent = `Andere Übungen machen (${minutenFuerPlan(EXTRA_PLAN)}\u00a0Min.)`;
  naechsteRunde = runde + 1;
  zeichneSnackListe("snack-liste-fertig", nr);

  document.body.classList.add("vollbild");
  el("fertig").hidden = false;
  window.scrollTo(0, 0);
}

let naechsteRunde = 2;

function timerBeenden() {
  if (timer) clearInterval(timer.takt);
  timer = null;
  el("timer").hidden = true;
  bildschirmLoslassen();
}

function zeigeHauptansicht() {
  document.body.classList.remove("vollbild");
  el("timer").hidden = true;
  el("fertig").hidden = true;
  aktiveAnsicht = "heute";
  zeichnen();
  window.scrollTo(0, 0);
}

// Hält den Bildschirm an, solange der Timer läuft (wenn der Browser das kann).
async function bildschirmWachHalten() {
  try {
    if ("wakeLock" in navigator) wachHalten = await navigator.wakeLock.request("screen");
  } catch (fehler) {
    wachHalten = null;
  }
}

function bildschirmLoslassen() {
  if (wachHalten) wachHalten.release().catch(() => {});
  wachHalten = null;
}

// ---------- Bedienung ----------

el("start-knopf").addEventListener("click", () => {
  const wert = el("start-datum").value;
  if (!istGueltigesDatum(wert)) {
    el("start-fehler").hidden = false;
    return;
  }
  el("start-fehler").hidden = true;
  daten.startDatum = wert;
  einstellungenSpeichern();
  aktiveAnsicht = "heute";
  zeichnen();
});

el("einst-speichern").addEventListener("click", () => {
  const wert = el("einst-datum").value;
  const meldung = el("einst-meldung");
  meldung.hidden = false;
  if (!istGueltigesDatum(wert)) {
    meldung.textContent = "Bitte wähle ein gültiges Datum.";
    meldung.classList.add("fehler");
    return;
  }
  meldung.classList.remove("fehler");
  daten.startDatum = wert;
  einstellungenSpeichern();
  meldung.textContent = `Gespeichert. Start am ${datumSchoen(wert)}.`;
});

for (const b of document.querySelectorAll(".leiste button")) {
  b.addEventListener("click", () => {
    aktiveAnsicht = b.dataset.ansicht;
    zeichnen();
    window.scrollTo(0, 0);
  });
}

el("fitness-start").addEventListener("click", () => timerStarten(1, "heute"));
el("noch-wiederholen").addEventListener("click", () => timerStarten(naechsteRunde, "heute"));
el("noch-extra").addEventListener("click", () => timerStarten(naechsteRunde, "extra"));

el("fitness-hand").addEventListener("change", (e) => {
  setzeFitness(heute(), e.target.checked);
  zeichneHeute();
});

el("einst-ton").addEventListener("change", (e) => {
  daten.tonAn = e.target.checked;
  einstellungenSpeichern();
});

el("tag-zurueck").addEventListener("click", () => {
  nachtragDatum = null;
  aktiveAnsicht = "fortschritt";
  zeichnen();
});

el("nachtrag-fitness").addEventListener("change", (e) => {
  if (!nachtragDatum) return;
  setzeFitness(nachtragDatum, e.target.checked);
  zeichneNachtragFitness();
});

el("lm-suche").addEventListener("input", zeichneLebensmittel);

for (const b of document.querySelectorAll(".filter button")) {
  b.addEventListener("click", () => {
    lmFilter = b.dataset.filter;
    zeichneLebensmittel();
  });
}

el("alles-loeschen").addEventListener("click", () => {
  if (!confirm("Wirklich alles löschen? Alle Häkchen und das Startdatum gehen verloren.")) return;
  allesLoeschen();
  daten = leereDaten();
  nachtragDatum = null;
  aktiveAnsicht = "heute";
  el("start-datum").value = "2027-01-01";
  zeichnen();
  window.scrollTo(0, 0);
});

el("timer-pause").addEventListener("click", timerPauseUmschalten);
el("timer-weiter").addEventListener("click", timerUeberspringen);
el("timer-abbrechen").addEventListener("click", timerAbbrechen);
el("fertig-zurueck").addEventListener("click", zeigeHauptansicht);

// Wenn die App wieder nach vorne kommt (z. B. nach Mitternacht oder nach dem Entsperren)
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return;
  if (timer) {
    timerTakt();
    if (timer) bildschirmWachHalten(); // die Sperre geht beim Wegschalten verloren
    return;
  }
  if (aktiveAnsicht === "heute" && !document.body.classList.contains("vollbild")) zeichnen();
});

// ---------- Start ----------

async function starten() {
  daten = await laden();
  geladen = true;
  zeichnen();
}

starten();
