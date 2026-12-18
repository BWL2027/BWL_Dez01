// Neujahresvorsätze 2027 – Runde 1
// Startdatum, Heute-Ansicht, Ernährungs-Checkliste, Speichern im Browser.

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
  for (const b of document.querySelectorAll(".leiste button")) {
    const aktiv = b.dataset.ansicht === name;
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
  if (aktiveAnsicht === "heute") zeichneHeute();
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
}

function zeichneCheckliste(datum, darfAbhaken) {
  const liste = el("checkliste");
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
      zeichneStand(datum, true);
    });
    const span = document.createElement("span");
    span.textContent = g.text;
    label.append(box, span);
    li.append(label);
    liste.append(li);
  }

  zeichneStand(datum, darfAbhaken);
}

function zeichneStand(datum, darfAbhaken) {
  const stand = el("ernaehrung-stand");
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

function zeichneEinstellungen() {
  el("einst-datum").value = daten.startDatum;
  el("einst-meldung").hidden = true;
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

// Wenn die App über Mitternacht offen bleibt oder wieder nach vorne kommt
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && aktiveAnsicht === "heute") zeichnen();
});

zeichnen();
