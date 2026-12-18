# SPEC: Neujahresvorsätze 2027

Stand: 18.12.2026

## 1. Zweck

Die App hilft dabei, zwei Neujahresvorsätze 60 Tage lang durchzuhalten:

1. **Ernährung umstellen:** gesünder essen, schonend für den Magen (Gastritis) und mit wenig Fruchtzucker (Fructoseunverträglichkeit).
2. **Morgens fit werden:** jeden Morgen ein kurzes Programm mit leichten Übungen ohne Geräte. Es beginnt mit 5 Minuten und steigert sich auf 15 Minuten.

Die App zeigt jeden Tag, was zu tun ist, und macht den Fortschritt über die 60 Tage sichtbar.

## 2. Nutzer

- **Eine Person**, die App läuft auf ihrem eigenen Handy.
- Sie hat Fructoseunverträglichkeit und Gastritis.
- Sie ist sportliche Anfängerin oder Anfänger und braucht leichte Übungen.
- Sie nutzt die App vor allem **morgens** (Fitness) und **über den Tag verteilt** (Ernährung abhaken).
- Sie braucht keine Anmeldung und kein Konto.

## 3. Funktionen

### Muss

**M1: Startdatum**
- Beim ersten Öffnen wählt man das Startdatum. Vorgeschlagen ist der 1. Januar 2027.
- Die App rechnet daraus den aktuellen Tag aus (Tag 1 bis Tag 60).
- Vor dem Start zeigt sie „Noch X Tage bis zum Start“, nach Tag 60 eine Abschluss-Ansicht.
- Das Startdatum lässt sich in den Einstellungen ändern.

**M2: Ernährungs-Checkliste pro Tag**
- 6 feste Gewohnheiten zum Abhaken. Die App bringt sie mit, man muss sie nicht selbst anlegen.
- Vorschlag für die Liste (wird vor dem Bau noch einmal geprüft):
  1. 3 feste Mahlzeiten, keine langen Pausen
  2. 1,5 Liter stilles Wasser oder milder Kräutertee
  3. Kein zugesetzter Zucker, Honig, Sirup oder Fruchtsaft
  4. Kein Kaffee auf nüchternen Magen, kein Alkohol
  5. Mild würzen, nicht scharf und nicht fettig gebraten
  6. Langsam essen und gut kauen
- **Ernährungs-Tag geschafft** heißt: mindestens 5 von 6 Punkten sind abgehakt.

**M3: Fitness-Programm mit Timer**
- Jeden Tag gibt es ein Morgenprogramm aus festen, leichten Übungen ohne Geräte, zum Beispiel Schulterkreisen, Katze-Kuh, Kniebeuge an der Wand, Liegestütz an der Wand, Brücke, Wadenheben und Marschieren auf der Stelle.
- Die Dauer steigt in drei Stufen:
  - Tag 1–20: **5 Minuten** (5 Übungen)
  - Tag 21–40: **10 Minuten** (10 Übungen)
  - Tag 41–60: **15 Minuten** (15 Übungen, einige davon wiederholt)
- Vor jeder Übung kommen 15 Sekunden Pause zum Bereitmachen. Dabei zeigt die App schon die nächste Übung. Danach dauert die Übung 45 Sekunden. Das ergibt 1 Minute pro Übung.
- Solange der Timer läuft, bleibt der Bildschirm an, wenn der Browser das kann.
- Der Timer zeigt den Namen der Übung, eine kurze Anleitung in einem Satz, einen großen Countdown und die nächste Übung.
- Man kann pausieren, eine Übung überspringen und das Programm abbrechen.
- **Fitness-Tag geschafft** heißt: das Programm ist bis zum Ende durchgelaufen. Übersprungene Übungen zählen trotzdem.
- Alternativ kann man den Tag auch per Hand als „erledigt“ abhaken.

**M4: Heute-Ansicht**
- Die Startseite zeigt: „Tag X von 60“, die Ernährungs-Checkliste und den Knopf „Morgenprogramm starten“ mit der Dauer von heute.

**M5: Speichern im Browser**
- Alle Eingaben bleiben nach dem Schließen und erneuten Öffnen erhalten.
- Es gibt keinen Server und keine Anmeldung.

**M6: Gesundheits-Hinweis**
- Gut sichtbar steht: „Diese App ersetzt keine ärztliche oder ernährungsmedizinische Beratung. Verträglichkeit ist bei jedem anders.“
- Zusätzlich gilt für die Übungen: „Bei Schmerzen aufhören.“

**M7: In jeder Runde baubar**
- Nach jeder Bau-Runde (siehe Abschnitt 6) lässt sich die App öffnen und benutzen.

### Soll

**S1: Highlight 1, das 60-Tage-Raster**
- 60 Kästchen in einem Raster, zum Beispiel 6 Reihen mit je 10 Kästchen.
- Farben:
  - **voll** (kräftige Farbe): Ernährung und Fitness geschafft
  - **halb** (halb gefüllt): eins von beiden geschafft
  - **leer**: vergangener Tag ohne Erfolg
  - **grau**: Tag liegt in der Zukunft
  - **Rahmen**: heute
- Unter dem Raster steht: „X von 60 Tagen voll geschafft“.
- Tippt man auf einen vergangenen Tag, öffnet sich dieser Tag. Dort kann man etwas nachtragen.

**S2: Highlight 2, die Ampel-Lebensmittelliste**
- Etwa 40 Lebensmittel mit Ampelfarbe für Fructoseunverträglichkeit und Gastritis:
  - **Grün:** meist gut verträglich (z. B. Reis, Kartoffeln, Haferflocken, gegarte Karotte, Zucchini, Hähnchen, Fisch, Ei, Kamillentee)
  - **Gelb:** in kleinen Mengen testen (z. B. Banane, Heidelbeeren, Tomate, Vollkornbrot)
  - **Rot:** besser meiden (z. B. Apfel, Birne, Mango, Trockenobst, Honig, Fruchtsaft, Sorbit, scharfe Gewürze, Kaffee, Alkohol)
- Zu jedem Lebensmittel gibt es einen kurzen Grund, zum Beispiel „viel Fruchtzucker“ oder „reizt den Magen“.
- Ein Suchfeld filtert beim Tippen, Knöpfe filtern nach Farbe.
- Die Liste ist nur eine Orientierung. Der Hinweis aus M6 steht auch hier.

**S3: Ton beim Timer**
- Ein kurzer Piepton beim Wechsel der Übung. Man kann ihn abschalten.

**S5: Zweite Runde**
- Nach dem Morgenprogramm fragt die App: „Lust auf eine zweite Runde?“ Dazu steht der Hinweis „Nur wenn es sich gut anfühlt. Bei Schmerzen aufhören.“
- Auswahl:
  - **Heutige Übungen wiederholen** (gleiche Dauer wie heute)
  - **Andere Übungen machen**: 5 Minuten mit 5 Extra-Übungen, die nicht im normalen Plan vorkommen
  - **Nein, fertig für heute**
- Nach jeder weiteren Runde fragt die App: „Noch eine Runde?“
- Weitere Runden werden nicht extra gespeichert. Der Fitness-Tag ist schon mit der ersten Runde geschafft.

**S4: Daten zurücksetzen**
- In den Einstellungen gibt es „Alles löschen und neu starten“. Vorher fragt die App nach.

**S6: Snack-Ideen fürs Büro**
- 15 Snack-Ideen, die schnell zubereitet sind und sich gut ins Büro mitnehmen lassen.
- Sie verwenden **nur Lebensmittel aus der grünen Ampel-Liste** (S2), dazu höchstens Wasser, eine Prise Salz oder etwas mildes Öl.
- Jeden Tag gibt es **4 Vorschläge**:
  - **2 schnell am Morgen**, höchstens 10 Minuten
  - **2 zum Vorbereiten am Vorabend**, am Morgen höchstens 5 Minuten
- Die Vorschläge wechseln täglich. In den 60 Tagen kommen alle Ideen dran.
- Jede Idee zeigt Name, Zeit, Zutaten und eine kurze Anleitung in 1–2 Sätzen. Zutaten und Anleitung klappen erst beim Antippen auf.
- Zu sehen sind die Ideen **nach den Übungen** auf dem „Geschafft!“-Bildschirm und in der Heute-Ansicht.
- In der Heute-Ansicht steht zusätzlich: „Heute Abend für morgen vorbereiten: …“

### Bewusst nicht

- Kein Konto, keine Anmeldung, kein Server, keine Synchronisation zwischen Geräten
- Kein Kalorienzählen, kein Gewicht, keine Nährwerte
- Kein Essens-Tagebuch, man trägt keine Mahlzeiten ein
- Keine eigenen Gewohnheiten oder Übungen anlegen, die Listen sind fest
- Keine ausführlichen Rezepte (nur kurze Snack-Ideen, siehe S6), keine Videos, keine Bilder von Übungen
- Keine Erinnerungen oder Push-Nachrichten
- Keine mehreren Nutzer oder Profile
- Keine medizinische Diagnose oder Beratung
- Keine externen Bibliotheken, Schriften oder Dienste aus dem Internet

## 4. Daten

Gespeichert wird alles im Browser unter **einem** Schlüssel in `localStorage`, Name `neujahr2027`.

```json
{
  "version": 1,
  "startDatum": "2027-01-01",
  "tonAn": true,
  "tage": {
    "2027-01-01": {
      "ernaehrung": ["mahlzeiten", "wasser", "zucker", "kaffee", "wuerzen"],
      "fitness": true
    }
  }
}
```

- `tage` enthält nur Tage, an denen etwas eingetragen wurde.
- Die Ernährungs-Gewohnheiten, die Übungen und die Ampel-Liste sind **fest im Code** und werden nicht gespeichert.
- Es werden keine persönlichen Daten wie Name, Gesundheitsdaten oder Gewicht gespeichert, nur Häkchen und das Startdatum.
- Fehlen die gespeicherten Daten oder sind sie kaputt, startet die App neu mit der Startdatum-Frage und stürzt nicht ab.

## 5. Oberfläche

- **Für das Handy gebaut** (ab 360 px Breite). Auf dem Computer ist der Inhalt in der Mitte und schmal.
- Unten ist eine Leiste mit 4 Bereichen:
  1. **Heute**: Tag X von 60, Ernährungs-Checkliste, Knopf „Morgenprogramm starten“
  2. **Fortschritt**: das 60-Tage-Raster (S1)
  3. **Lebensmittel**: die Ampel-Liste (S2)
  4. **Einstellungen**: Startdatum, Ton an/aus, Daten löschen, Gesundheits-Hinweis
- **Timer-Ansicht** füllt den ganzen Bildschirm: Übungsname, Countdown in großer Schrift, Anleitung, nächste Übung, Knöpfe für Pause, Überspringen und Abbrechen.
- Große Knöpfe und Häkchen, die man gut mit dem Daumen treffen kann (mindestens 44 × 44 px).
- Freundliche, ruhige Farben. Die Ampel-Farben sind nur in der Lebensmittelliste kräftig.
- Die Sprache ist Deutsch, kurz und einfach.

## 6. Technik und Grenzen

**Technik**
- Nur **HTML, CSS und JavaScript**, ohne externe Bibliotheken und ohne Build-Schritt.
- Dateien: `index.html`, `style.css`, `app.js`. Die jetzige Test-Seite „Hallo“ wird ersetzt.
- Speichern mit `localStorage`, Ton mit der Web Audio API, Bildschirm anlassen mit der Wake Lock API. Beides ist im Browser eingebaut.
- Die App läuft durch Öffnen der `index.html` im Browser, auch ohne Internet.
- Es stehen keine Passwörter oder Schlüssel in den Dateien.

**Bau-Runden**, nach jeder Runde ist die App benutzbar:

| Runde | Inhalt | Danach kann man … |
|---|---|---|
| 1 | Grundgerüst, untere Leiste, Startdatum (M1), Heute-Ansicht (M4), Ernährungs-Checkliste (M2), Speichern (M5), Hinweis (M6) | den Start wählen und jeden Tag die Ernährung abhaken |
| 2 | Fitness-Programm mit Timer (M3), Ton (S3), zweite Runde (S5) | morgens das Programm mit Timer machen |
| 3 | 60-Tage-Raster (S1), Ampel-Liste (S2), Daten löschen (S4), Feinschliff | den Fortschritt sehen und Lebensmittel nachschlagen |
| 4 | Snack-Ideen fürs Büro (S6) | jeden Morgen Snack-Ideen fürs Büro bekommen |

**Grenzen**
- Die Daten liegen nur in **diesem** Browser auf **diesem** Handy. Löscht man die Browserdaten oder wechselt das Handy, sind sie weg.
- Der Timer läuft nur, solange die Seite offen ist. Nicht jeder Browser kann den Bildschirm anlassen. Wird der Bildschirm doch gesperrt, kann der Timer stehen bleiben. Beim Entsperren springt er auf die richtige Stelle.
- Die Ampel-Liste ist eine allgemeine Orientierung und keine geprüfte medizinische Quelle. Jeder Mensch verträgt Lebensmittel anders.
- Die App entscheidet den „heutigen Tag“ nach der Uhrzeit des Handys.

## 7. Abnahmekriterien

**Nach Runde 1**
- [ ] Beim ersten Öffnen erscheint die Frage nach dem Startdatum, vorausgewählt ist der 1.1.2027.
- [ ] Vor dem Start steht „Noch X Tage bis zum Start“, ab dem Start „Tag X von 60“.
- [ ] Die 6 Ernährungs-Punkte lassen sich abhaken und wieder abwählen.
- [ ] Nach dem Neuladen der Seite sind alle Häkchen und das Startdatum noch da.
- [ ] Der Gesundheits-Hinweis ist sichtbar.
- [ ] Die Seite ist auf 360 px Breite gut lesbar und hat keinen seitlichen Scrollbalken.

**Nach Runde 2**
- [ ] Der Knopf zeigt die richtige Dauer: Tag 1–20 sind 5 Min., Tag 21–40 sind 10 Min., Tag 41–60 sind 15 Min.
- [ ] Der Timer zählt 15 Sekunden Pause und 45 Sekunden Übung und wechselt von selbst zur nächsten Übung.
- [ ] Pause, Überspringen und Abbrechen funktionieren.
- [ ] Nach der letzten Übung ist der Fitness-Tag als geschafft gespeichert.
- [ ] Der Ton lässt sich ein- und ausschalten.
- [ ] Nach dem Programm erscheint die Frage nach einer zweiten Runde. Wiederholen, andere Übungen und „Nein“ funktionieren.

**Nach Runde 3**
- [ ] Das Raster zeigt 60 Kästchen mit den Zuständen voll, halb, leer, grau und heute, so wie in S1 beschrieben.
- [ ] Unter dem Raster stimmt die Zahl „X von 60 Tagen voll geschafft“.
- [ ] Ein vergangener Tag lässt sich antippen und nachtragen.
- [ ] Die Ampel-Liste zeigt etwa 40 Lebensmittel mit Farbe und Grund.
- [ ] Die Suche filtert beim Tippen, die Farb-Knöpfe filtern richtig.
- [ ] „Alles löschen“ fragt nach und startet danach neu.

**Nach Runde 4**
- [ ] Alle Zutaten der Snack-Ideen stehen in der grünen Ampel-Liste.
- [ ] Jeden Tag erscheinen 4 verschiedene Ideen, davon 2 schnell am Morgen und 2 zum Vorbereiten am Vorabend.
- [ ] Die Ideen wechseln täglich, und in 60 Tagen kommt jede Idee mindestens einmal dran.
- [ ] Die Ideen stehen nach den Übungen auf dem „Geschafft!“-Bildschirm und in der Heute-Ansicht.
- [ ] Antippen klappt Zutaten und Anleitung auf.
- [ ] In der Heute-Ansicht steht, was heute Abend für morgen vorzubereiten ist.

**Immer**
- [ ] Es werden keine Dateien oder Schriften aus dem Internet geladen.
- [ ] In der Browser-Konsole gibt es keine Fehlermeldungen.
- [ ] Es stehen keine Passwörter oder Schlüssel in den Dateien.
