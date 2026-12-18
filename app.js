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
  { name: "Kamillentee", farbe: "gruen", grund: "Beruhigt den Magen" },
  { name: "Fencheltee", farbe: "gruen", grund: "Mild für den Magen" },
  { name: "Stilles Wasser", farbe: "gruen", grund: "Ohne Kohlensäure schonend" },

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
  { name: "Schwarzer Tee", farbe: "gelb", grund: "Kann den Magen reizen, schwach aufbrühen" },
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
  { name: "Fruchtsaft", farbe: "rot", grund: "Viel Fruchtzucker, oft sauer" },
  { name: "Limonade, Cola", farbe: "rot", grund: "Zucker und Kohlensäure" },
  { name: "Orange, Zitrusfrüchte", farbe: "rot", grund: "Säure reizt den Magen" },
  { name: "Zwiebel (roh)", farbe: "rot", grund: "Reizt den Magen, enthält Fructane" },
  { name: "Knoblauch", farbe: "rot", grund: "Reizt den Magen, enthält Fructane" },
  { name: "Scharfe Gewürze (Chili, Pfeffer)", farbe: "rot", grund: "Reizt die Magenschleimhaut" },
  { name: "Kaffee", farbe: "rot", grund: "Reizt den Magen" },
  { name: "Alkohol", farbe: "rot", grund: "Reizt die Magenschleimhaut" },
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

// ---------- Speichern ----------

function leereDaten() {
  return { version: 1, startDatum: null, tonAn: true, tage: {} };
}

function laden() {
  try {
    const roh = localStorage.getItem(SPEICHER_SCHLUESSEL);
    if (!roh) return leereDaten();
    const d = JSON.parse(roh);
    if (!d || typeof d !== "object" || d.version !== 1) return leereDaten();
    const daten = leereDaten();
    if (istGueltigesDatum(d.startDatum)) daten.startDatum = d.startDatum;
    if (typeof d.tonAn === "boolean") daten.tonAn = d.tonAn;
    if (d.tage && typeof d.tage === "object" && !Array.isArray(d.tage)) {
      for (const [datum, tag] of Object.entries(d.tage)) {
        if (!istGueltigesDatum(datum) || !tag || typeof tag !== "object") continue;
        const erlaubt = GEWOHNHEITEN.map((g) => g.id);
        const ernaehrung = Array.isArray(tag.ernaehrung)
          ? tag.ernaehrung.filter((id) => erlaubt.includes(id))
          : [];
        daten.tage[datum] = { ernaehrung, fitness: tag.fitness === true };
      }
    }
    return daten;
  } catch (fehler) {
    return leereDaten();
  }
}

function speichern() {
  try {
    localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify(daten));
    el("speicher-warnung").hidden = true;
  } catch (fehler) {
    el("speicher-warnung").hidden = false;
  }
}

// ---------- Zustand ----------

let daten = laden();
let aktiveAnsicht = "heute";

function el(id) {
  return document.getElementById(id);
}

function tagDaten(datum) {
  return daten.tage[datum] || { ernaehrung: [], fitness: false };
}

function setzeGewohnheit(datum, id, erledigt) {
  const tag = tagDaten(datum);
  const liste = tag.ernaehrung.filter((x) => x !== id);
  if (erledigt) liste.push(id);
  // Reihenfolge wie in der Liste, damit die Daten ordentlich bleiben
  tag.ernaehrung = GEWOHNHEITEN.map((g) => g.id).filter((x) => liste.includes(x));
  tagAblegen(datum, tag);
}

function setzeFitness(datum, erledigt) {
  const tag = tagDaten(datum);
  tag.fitness = erledigt;
  tagAblegen(datum, tag);
}

// Leere Tage werden nicht gespeichert
function tagAblegen(datum, tag) {
  if (tag.ernaehrung.length === 0 && !tag.fitness) {
    delete daten.tage[datum];
  } else {
    daten.tage[datum] = tag;
  }
  speichern();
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
  stand.textContent = erledigt ? "Heute erledigt – super!" : "";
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
    box.addEventListener("change", () => {
      setzeGewohnheit(datum, g.id, box.checked);
      zeichneStand(datum, true, standId);
    });
    const span = document.createElement("span");
    span.textContent = g.text;
    label.append(box, span);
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
  el("nachtrag-fitness").checked = tagDaten(datum).fitness;
}

// ---------- Lebensmittel-Ampel ----------

let lmFilter = "alle";

function zeichneLebensmittel() {
  const suche = el("lm-suche").value.trim().toLowerCase();
  const liste = el("lm-liste");
  liste.textContent = "";

  const treffer = LEBENSMITTEL.filter(
    (lm) => (lmFilter === "alle" || lm.farbe === lmFilter) && lm.name.toLowerCase().includes(suche)
  );

  for (const lm of treffer) {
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

  el("lm-anzahl").textContent =
    treffer.length === 0
      ? "Nichts gefunden. Versuche ein anderes Wort."
      : treffer.length === 1 ? "1 Lebensmittel" : `${treffer.length} Lebensmittel`;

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
  if (zaehlt) setzeFitness(datum, true);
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
  speichern();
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
  speichern();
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
  speichern();
});

el("tag-zurueck").addEventListener("click", () => {
  nachtragDatum = null;
  aktiveAnsicht = "fortschritt";
  zeichnen();
});

el("nachtrag-fitness").addEventListener("change", (e) => {
  if (nachtragDatum) setzeFitness(nachtragDatum, e.target.checked);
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
  try {
    localStorage.removeItem(SPEICHER_SCHLUESSEL);
  } catch (fehler) {
    // Wenn Löschen nicht klappt, wird unten trotzdem neu gestartet
  }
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

zeichnen();
