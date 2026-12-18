# Bauplan: heess-reisen.de im STRATO-Homepage-Baukasten

Vorlage für den Nachbau der Next.js-Seite im Baukasten. Alle Texte, Farben, Maße
und Meta-Daten stammen direkt aus dem Code (Stand: Commit `570520e`).

**Arbeitsreihenfolge**

1. Globale Einstellungen (Farben, Schriften, Buttons) – Abschnitt 1
2. Kopf- und Fußbereich – Abschnitt 2
3. Seiten anlegen, Reihenfolge und URLs festlegen – Abschnitt 3
4. Seiten einzeln befüllen – Abschnitt 4
5. SEO-Einstellungen und Umzug – Abschnitt 6
6. Abnahme – Abschnitt 7

Tipp: Die alte Seite parallel laufen lassen (`npm run dev`, dann
http://localhost:3000) und jeden Abschnitt danebenhalten, am Desktop und in
Handybreite.

---

## 1. Globale Einstellungen

### Farben

| Name | Hex | Verwendung |
|---|---|---|
| Navy | `#0b2744` | Überschriften, dunkle Kacheln, Kopfleiste |
| Navy tief | `#07192c` | Fußbereich |
| Blau | `#1c5f9a` | Seitenkopf-Band (Hero) auf jeder Seite, Links |
| Himmelblau | `#3d8fd4` | Aktiver Menüpunkt, Aufzählungspunkte, Nummern „01–04“, Footer-Überschriften |
| Orange (Akzent) | `#e36c1a` | Alle Buttons, Telefon-Button |
| Sand | `#f4f0e8` | Fahrzeug-Kacheln auf „Fuhrpark“ |
| Papier | `#fbfaf7` | Seitenhintergrund |
| Tinte | `#16202c` | Fließtext |
| Grau (gedämpft) | `#5b6774` | Nebentexte, Rechtstexte |
| Markierung | `#d6e8f8` | Textauswahl (nur falls einstellbar) |

### Schriften (Google Fonts)

- **Fließtext, Menü, Buttons:** Outfit
- **Überschriften, Zitate, große Zahlen:** Fraunces (Serifenschrift)

Falls der Baukasten eine der beiden nicht anbietet: für Outfit eine runde,
geometrische Sans (z. B. Poppins, Montserrat), für Fraunces eine weiche
Serifenschrift (z. B. Playfair Display, Lora).

### Schriftgrößen (Desktop)

| Element | Größe | Schrift |
|---|---|---|
| H1 im Seitenkopf | 60 px (Tablet 48, Handy 36) | Fraunces, weiß |
| H2 in Kacheln | 36 px (Handy 30) | Fraunces |
| H2 / H3 sonst | 30 px / 24 px | Fraunces |
| Fließtext groß | 18 px, Zeilenhöhe ca. 1,6 | Outfit |
| Fließtext normal | 16 px | Outfit |
| Kleine Labels | 14 px, GROSSBUCHSTABEN, weit gesperrt | Outfit, halbfett |

### Buttons

- Hintergrund Orange `#e36c1a`, Text weiß, halbfett
- Komplett abgerundet (Pillenform), Innenabstand ca. 12 px × 32 px
- Hover: etwas heller

### Layout

- Maximale Inhaltsbreite: 1280 px (Rechtstexte 768 px, Kontakt 896 px)
- Abstand oben/unten pro Seitenabschnitt: 64 px, zwischen Kacheln: 56 px
- Kacheln mit stark gerundeten Ecken: 32 px (Fahrzeug-Kacheln 24 px, Jobs/Bank 28 px)
- Helle Kacheln: weiß, feiner Rand, sehr weicher Schatten

---

## 2. Kopf- und Fußbereich (auf allen Seiten gleich)

### Kopfleiste

- **Fixiert** beim Scrollen (falls der Baukasten das anbietet)
- Hintergrund Navy `#0b2744`, leicht transparent (95 %), feine helle Linie unten
- **Links:** Logo `heess_logo_s-v2.webp`, 129 px breit (Handy 108 px), verlinkt auf Startseite
  - Alt-Text: „Heess Reisen GmbH – zur Startseite“
- **Mitte:** Hauptmenü, Menüpunkte als Pillen
  - Aktiv: Hintergrund Himmelblau `#3d8fd4`, Text weiß
  - Inaktiv: Text weiß (leicht transparent), Hover mit zartem hellem Hintergrund
- **Rechts:** Button „☎ +49 (0)228 97 150“ in Orange, Link `tel:+4922897150`
- **Handy:** Burger-Menü, das nach unten aufklappt; Telefon-Button als letzter Eintrag

### Hauptmenü (Reihenfolge)

1. Home
2. Fuhrpark & Services
3. Buchungsanfrage & Kontakt
4. Jobs
5. Touristik

Impressum, Datenschutz, AGBs und Bankverbindungen **nicht** ins Hauptmenü, nur
in den Fußbereich (im Baukasten meist „Seite im Menü ausblenden“).

### Fußbereich

Hintergrund Navy tief `#07192c`, Text weiß (80 %). Zwei Spalten:

**Spalte 1 – Überschrift „NAVIGATION“** (14 px, Großbuchstaben, gesperrt, Himmelblau)
- Home · Fuhrpark & Services · Buchungsanfrage & Kontakt · Jobs · Touristik (untereinander)

**Spalte 2 – Überschrift „KONTAKT“** (gleicher Stil)
- ☎ +49 (0)228 97 150 (Link `tel:+4922897150`)
- info@heess-reisen.de (Link `mailto:info@heess-reisen.de`)
- Heess Reisen GmbH / Glockenstr. 83 / 53844 Troisdorf (drei Zeilen)
- Öffnungszeiten: Mo. – Fr. 10.00 – 18.00

**Unterste Zeile** (feine Trennlinie darüber, 14 px, Text weiß 55 %):
- Links: „© 2026 Heess Reisen GmbH“
- Rechts: Impressum · Datenschutz · AGBs · Bankverbindungen · Buchungsformular (→ Kontaktseite)

---

## 3. Seitenübersicht und SEO-Daten

Seitentitel immer mit dem Zusatz „| Heess Reisen“ (außer Startseite, dort steht er schon drin).

| Seite | Bisherige URL | Im Menü | Indexieren | Seitentitel (Title-Tag) |
|---|---|---|---|---|
| Home | `/` | ja | ja | Busunternehmen in Troisdorf – Bus mit Fahrer mieten \| Heess Reisen |
| Fuhrpark & Services | `/fuhrpark` | ja | ja | Reisebus & Sprinter mit Fahrer mieten \| Heess Reisen |
| Buchungsanfrage & Kontakt | `/kontakt` | ja | ja | Buchungsanfrage & Kontakt \| Heess Reisen |
| Jobs | `/jobs` | ja | ja | Jobs als Busfahrer & Bürokraft in Troisdorf \| Heess Reisen |
| Touristik | `/touristik` | ja | **nein** | Städtereisen & Pauschalreisen \| Heess Reisen |
| Impressum | `/impressum` | Fuß | ja | Impressum \| Heess Reisen |
| Datenschutz | `/datenschutz` | Fuß | ja | Datenschutz \| Heess Reisen |
| AGBs | `/agbs` | Fuß | ja | AGB & Reisebedingungen \| Heess Reisen |
| Bankverbindungen | `/bankverbindungen` | Fuß | **nein** | Bankverbindungen \| Heess Reisen |

### Meta-Beschreibungen

- **Home:** Busunternehmen in Troisdorf seit über 45 Jahren: Reisebusse, Sprinter und VIP-Fahrzeuge mit Fahrer für Transfers, Ausflüge und Busreisen in NRW und Europa.
- **Fuhrpark:** Bus mit Fahrer mieten in Troisdorf: VIP-8-Sitzer, Sprinter mit 19 Plätzen und Doppelstockbusse bis 91 Plätze für Betriebsausflüge, Schul- und Vereinsfahrten.
- **Kontakt:** Jetzt unverbindlich ein Angebot für Ihre Busfahrt anfragen: Heess Reisen in Troisdorf, Telefon 0228 97150, Mo.–Fr. 10–18 Uhr.
- **Jobs:** Jobs bei Heess Reisen in Troisdorf: Wir suchen Busfahrer und Bürokräfte für unser Busunternehmen. Jetzt unverbindlich bei uns anfragen.
- **Touristik:** Städte-Kurztrips und Pauschalreisen mit dem Reisebus von Heess Reisen aus Troisdorf. Angebote folgen in Kürze – Gruppenreisen schon jetzt anfragen.
- **Impressum:** Impressum der Heess Reisen GmbH, Busunternehmen in der Glockenstr. 83, 53844 Troisdorf.
- **Datenschutz:** Datenschutzhinweise der Heess Reisen GmbH: wie wir personenbezogene Daten auf dieser Website verarbeiten und welche Rechte Sie haben.
- **AGBs:** Allgemeine Geschäftsbedingungen und Reisebedingungen für Pauschalreisen der Heess Reisen GmbH als PDF zum Download.
- **Bankverbindungen:** Bankverbindungen der Heess Reisen GmbH in Troisdorf für Ihre Überweisung.

### Vorschaubild beim Teilen (Open Graph)

Falls einstellbar: `og-image.jpg` (1200 × 630 px), Beschreibung „Reisebus,
Doppeldecker und Kleinbus der Heess Reisen GmbH“.

---

## 4. Seiten im Detail

### Baustein „Seitenkopf“ (oben auf jeder Seite)

Ein durchgehendes Band in Blau `#1c5f9a`, Inhalt zentriert, ca. 40 px Abstand oben und unten:

1. *(optional)* Kicker-Zeile: 14 px, GROSSBUCHSTABEN, stark gesperrt, weiß 70 %
2. **H1** in Fraunces, weiß
3. *(optional)* Unterzeile direkt darunter, kleiner (30 px), weiß 85 %; gehört zur H1

Im Baukasten am besten einmal bauen und als Vorlage/Abschnitt kopieren.

---

### 4.1 Home

**Seitenkopf**
- Kicker: „Herzlich Willkommen bei“
- H1: „Heess Reisen GmbH“
- Unterzeile: „Ihr Busunternehmen in Troisdorf“

**Abschnitt 1 – Fahrzeugbild** *(ersetzt die Scroll-Animation)*
- Bild: `car_tilt/frame_000.webp` (1284 × 716 px) – Reisebus, Sprinter und Doppeldecker auf hellem Grund
- Breite: ca. 70 % der Seite, höchstens 852 px, zentriert; am Handy fast volle Breite
- Abschnittshintergrund in der hellgrauen Randfarbe des Bildes (mit Pipette aus dem Bild abnehmen), damit das Bild nahtlos in die Fläche übergeht
- Alt-Text: „Reisebus, Doppeldecker und Kleinbus der Heess Reisen GmbH“
- Alternative mit Bewegung: aus den 25 Frames ein kurzes, stummes MP4 in Schleife machen (nur wenn der Baukasten Video mit Autoplay/Loop erlaubt)

**Abschnitt 2 – Einleitung** (2 Spalten, je zwei Punkte, Handy einspaltig)
Jeder Punkt mit kleinem himmelblauen Kreis davor, Text 18 px in Navy:
- Seit über 45 Jahren fahren wir im Auftrag unserer Kunden in NRW, Deutschland, nahem und fernem Ausland.
- Gerne beraten wir Sie und beantworten alle Ihre Fragen. Sprechen Sie unser Personal auf Ihre Anliegen an.
- Ob ein kurzer Transfer oder eine mehrtägige Fahrt - es gibt keinen Auftrag, dem wir nicht gewachsen sind. Prüfen Sie unsere Möglichkeiten und unser Können!
- Zufriedene Kundschaft ist unsere oberste Priorität. Ihr Weg ist nämlich unser Ziel!

**Abschnitt 3 – Kachel „Anfrage“** (Navy, weiße Schrift, 32 px Ecken, ca. 416 px hoch)
- Links 40 %: Bild `kundenservice-heess-reisen.webp`, füllt die Fläche (zuschneiden statt einpassen)
  - Alt: „Mitarbeiterin mit Headset im Kundenservice“
- Rechts 60 %, alles zentriert:
  - H2: „Fragen Sie jetzt unverbindlich an!“
  - Text: „Kontaktieren Sie uns und lassen Sie sich ein persönliches Angebot erstellen. Nutzen Sie dafür gerne unser Buchungsformular.“
  - Button: „Zum Buchungsformular“ → Kontaktseite
- Handy: Bild oben (ca. 288 px hoch), Text darunter

**Abschnitt 4 – Kachel „Fahrer & Kontrolle“** (weiß, feiner Rand, weicher Schatten, 32 px Ecken)
- **Gespiegelt:** links 60 % Text, rechts 40 % Bild
- Bild: `werkstatt-bus-kontrolle.webp`, Alt: „Mechaniker prüft den Motor eines Fahrzeugs“
- Text links, linksbündig, zwei Blöcke untereinander (H2 30 px Navy, Text 18 px Grau):
  - H2: „Wir investieren viel Zeit in die Ausbildung unserer Fahrer.“
    Text: „Es ist uns extrem wichtig, dass unsere Fahrzeuge nur Führern mit entsprechender Erfahrung, Ausbildungsniveau und Ortskenntnissen überlassen werden.“
  - H2: „Unsere Busse werden periodisch kontrolliert.“
    Text: „Ständige technische Kontrollen und Überprüfungen, um sicherzustellen, dass unsere Fahrzeuge den Standards entsprechen und sicher sind, sind für uns eine Selbstverständlichkeit.“
- Handy: Bild oben, Text darunter

**Abschnitt 5 – Kachel „Grundfesten“** (Navy, wie Abschnitt 3)
- Links 40 %: Bild `reisebus-heess-reisen.webp`, Alt: „Reisebus der Heess Reisen GmbH“
- Rechts 60 %, linksbündig:
  - H2: „Die 4 Grundfesten unseres Handelns“
  - 2 × 2-Raster, je große Nummer in Fraunces/Himmelblau + Text weiß 90 %:
    - **01** Kompetenz im Fahren
    - **02** Komfortable Beförderungskonditionen
    - **03** Sicherheit unserer Gäste
    - **04** Auf die Wünsche unserer Kunden zugeschnittener Service

**Abschnitt 6 – Zitat** (zentriert, max. 768 px breit)
- Fraunces, 24 px, Navy:
  „Der wohlfeile, schnelle, sichere und regelmäßige Transport von Personen und Gütern ist einer der mächtigsten Hebel des Nationalwohlstandes und der Zivilisation nach allen ihren Verzweigungen.“
- Darunter in Grau: „Friedrich List“

---

### 4.2 Fuhrpark & Services

**Seitenkopf:** Kicker „Unser Leistungsangebot“, H1 „Fuhrpark & Services“

**Abschnitt 1 – Kachel „Leistungen“** (Navy, wie Home-Abschnitt 3)
- Links 40 %: Bild `busfahrer-fahrgast.webp`, Alt: „Busfahrer im Gespräch mit einem Fahrgast“
- Rechts 60 %, linksbündig:
  - H2: „Unsere Leistungen“
  - Liste mit himmelblauen Punkten:
    - Transferfahrten
    - Betriebsausflüge
    - Schulfahrten
    - Mehrtägige/mehrwöchige Auslandsfahrten
    - Vereinsfahrten u.v.m
  - Text (weiß 80 %): „Fragen Sie jetzt nach Ihrem ganz persönlichen Angebot an und wir liefern Ihnen eine auf Ihre Bedürfnisse zugeschnittene Lösung für Ihr Vorhaben.“

**Abschnitt 2 – Fuhrpark**
- H2 (Navy, 30 px): „Unser Fuhrpark reicht von:“
- 4 Kacheln nebeneinander (Tablet 2 × 2, Handy untereinander), Hintergrund Sand `#f4f0e8`, 24 px Ecken:

| Überschrift (H3, Fraunces 24 px, Navy) | Text (Grau) |
|---|---|
| VIP 8-Sitzer | VIP-Fahrzeug mit 8 Sitzplätzen |
| Sprinter | Sprinter mit 19 Sitzplätzen |
| Einstöckig | Einstöckige Reisebusse |
| Doppelstock | Doppelstöckige Reisebusse mit bis zu 91 Sitzplätzen |

- Text (18 px, Navy): „Sprechen Sie mit unseren Mitarbeitern. Wir finden ganz sicher für jeden Anlass das richtige Fahrzeug.“
- Button (linksbündig): „Persönliches Angebot anfragen“ → Kontaktseite

---

### 4.3 Buchungsanfrage & Kontakt

**Seitenkopf:** H1 „Buchungsanfrage & Kontakt“ (ohne Kicker)

**Abschnitt 1 – Öffnungszeiten** (zentriert, max. 896 px)
- Label „ÖFFNUNGSZEITEN“ (14 px, Großbuchstaben, Himmelblau)
- Darunter groß in Fraunces/Navy (30 px): „Mo. – Fr. 10.00 – 18.00“
- Text (Grau): „Gerne erstellen wir Ihnen ein persönliches Angebot. Füllen Sie hierfür bitte das Formular aus.“

**Abschnitt 2 – Formular** (weiße Kachel, feiner Rand, 32 px Ecken)

Mit dem Formular-Element des Baukastens bauen, Empfänger: `info@heess-reisen.de`,
Betreff: „Buchungsanfrage Heess Reisen“. Felder zweispaltig, Handy einspaltig:

| # | Feldname | Typ | Pflicht | Auswahl |
|---|---|---|---|---|
| 1 | Vorname | Text | ✔ | |
| 2 | Nachname | Text | ✔ | |
| 3 | Firma/Organisation | Text | | |
| 4 | Straße und Hausnummer | Text | | |
| 5 | PLZ/Ort | Text | | |
| 6 | E-Mail | E-Mail | ✔ | |
| 7 | Telefon | Text | | |
| 8 | Gruppengröße | Text | | |
| 9 | Gruppenname | Text | | |
| 10 | Gruppenart | Auswahl | | Privat, Verein, Schule, Firma, Sonstiges |
| 11 | Bustyp | Auswahl | | Reisebus, barrierefreier Bus, Sprinter, Kleinfahrzeug bis Personen ⚠ |
| 12 | Abfahrtsort | Text | ✔ | |
| 13 | Zielort | Text | ✔ | |
| 14 | Datum der Abfahrt | Datum | | |
| 15 | Uhrzeit Abfahrt | Uhrzeit (oder Text) | | |
| 16 | Datum der Rückfahrt | Datum | | |
| 17 | Uhrzeit Rückfahrt | Uhrzeit (oder Text) | | |
| 18 | Benötigen Sie den Bus vor Ort? | Auswahl | | Ja, Nein |
| 19 | Hotelangebot erwünscht? | Auswahl | | Ja, Nein |
| 20 | Hotelkategorie/Unterbringung | Auswahl | | Premium, gehobene Mittelklasse, gute Mittelklasse, Pension, Jugendherberge |
| 21 | Verpflegungsart | Auswahl | | keine, Frühstücksbüffet, Halbpension, Vollpension |
| 22 | Programm/Arrangement vor Ort gewünscht? | Auswahl | | Ja, Nein |
| 23 | Anzahl der Einzelzimmer | Zahl | | |
| 24 | Anzahl der Twins | Zahl | | |
| 25 | Anzahl der Doppelzimmer | Zahl | | |
| 26 | Anzahl der Triplezimmer | Zahl | | |
| 27 | Haben Sie ein Budget? | Zahl (volle Breite) | | |
| 28 | Weitere Infos/Anmerkungen | Mehrzeilig (volle Breite) | | |

Bei Auswahlfeldern als ersten Eintrag „– auswählen –“ (bzw. leer lassen).

⚠ **Bustyp „Kleinfahrzeug bis Personen“**: Hier fehlt im aktuellen Code eine
Zahl („bis … Personen“). Beim Nachbau korrigieren, z. B. „Kleinfahrzeug bis 8 Personen“.

Unter den Feldern:
- „* Pflichtfelder“
- „Ihre Angaben verwenden wir nur zur Bearbeitung Ihrer Anfrage. Mehr dazu in unserer Datenschutzerklärung.“ (Link auf Datenschutz)
- Falls der Baukasten ein Einwilligungs-Häkchen anbietet: aktivieren
- Button „Absenden“ (Orange)
- Bestätigungstext nach dem Absenden z. B.: „Vielen Dank! Ihre Anfrage ist bei uns eingegangen. Wir melden uns schnellstmöglich.“

**Wichtig:** Das alte Formular hat nur das E-Mail-Programm des Besuchers
geöffnet. Das Baukasten-Formular verschickt die Daten über STRATO. Das muss in
die Datenschutzerklärung (siehe 4.7).

---

### 4.4 Jobs

**Seitenkopf:** H1 „Wir stellen ein!“

**Inhalt** (max. 1024 px breit)
- Zwei Kacheln nebeneinander (Handy untereinander), Navy, weiße Schrift, 28 px Ecken:
  - H2 „Busfahrer“ – Text „Fragen Sie gerne bei uns an.“
  - H2 „Bürokräfte“ – Text „Fragen Sie gerne bei uns an.“
- Darunter Text (Grau, 18 px): „Fragen Sie gerne bei uns an.“
- Button: „Jetzt anfragen“ → Kontaktseite

---

### 4.5 Touristik *(nicht indexieren)*

**Seitenkopf:** H1 „Touristik“

**Inhalt** (zentriert, max. 896 px)
- Fraunces, 30 px, Navy:
  „Der Webauftritt für Angebot an Städte- Kurztrips und Pauschalreisen ist noch in der Entwicklung. Weitere Informationen werden bald zur Verfügung gestellt.“
- Button: „Buchungsanfrage senden“ → Kontaktseite

---

### 4.6 Impressum

**Seitenkopf:** H1 „Impressum“

**Inhalt** (max. 768 px, Fließtext 16 px):

Anbieter: Heess Reisen GmbH Glockenstr. 83 53844 Troisdorf

Eingetragen in das Handelsregister beim Amtsgericht Siegburg unter HRB 920

USt.-Id.-Nr. gemäß § 27 UStG: DE814185403

Vertretungsberechtigter Geschäftsführer: Oleksiy Kolomatskiy

Kontakt: Telefon: 0228/97150 E-Mail: info@heess-reisen.de Website: www.heess-reisen.de

Bei redaktionellen Inhalten: Verantwortlich nach § 18 Abs. 2 MStV Igor Gorelik Glockenstr. 83 53844 Troisdorf

**H2: Disclaimer – rechtliche Hinweise**

**H3: § 1 Warnhinweis zu Inhalten**
Die kostenlosen und frei zugänglichen Inhalte dieser Webseite wurden mit größtmöglicher Sorgfalt erstellt. Der Anbieter dieser Webseite übernimmt jedoch keine Gewähr für die Richtigkeit und Aktualität der bereitgestellten kostenlosen und frei zugänglichen journalistischen Ratgeber und Nachrichten. Namentlich gekennzeichnete Beiträge geben die Meinung des jeweiligen Autors und nicht immer die Meinung des Anbieters wieder. Allein durch den Aufruf der kostenlosen und frei zugänglichen Inhalte kommt keinerlei Vertragsverhältnis zwischen dem Nutzer und dem Anbieter zustande, insoweit fehlt es am Rechtsbindungswillen des Anbieters.

**H3: § 2 Externe Links**
Diese Website enthält Verknüpfungen zu Websites Dritter ("externe Links"). Diese Websites unterliegen der Haftung der jeweiligen Betreiber. Der Anbieter hat bei der erstmaligen Verknüpfung der externen Links die fremden Inhalte daraufhin überprüft, ob etwaige Rechtsverstöße bestehen. Zu dem Zeitpunkt waren keine Rechtsverstöße ersichtlich. Der Anbieter hat keinerlei Einfluss auf die aktuelle und zukünftige Gestaltung und auf die Inhalte der verknüpften Seiten. Das Setzen von externen Links bedeutet nicht, dass sich der Anbieter die hinter dem Verweis oder Link liegenden Inhalte zu Eigen macht. Eine ständige Kontrolle der externen Links ist für den Anbieter ohne konkrete Hinweise auf Rechtsverstöße nicht zumutbar. Bei Kenntnis von Rechtsverstößen werden jedoch derartige externe Links unverzüglich gelöscht.

**H3: § 3 Urheber- und Leistungsschutzrechte**
Die auf dieser Website veröffentlichten Inhalte unterliegen dem deutschen Urheber- und Leistungsschutzrecht. Jede vom deutschen Urheber- und Leistungsschutzrecht nicht zugelassene Verwertung bedarf der vorherigen schriftlichen Zustimmung des Anbieters oder jeweiligen Rechteinhabers. Dies gilt insbesondere für Vervielfältigung, Bearbeitung, Übersetzung, Einspeicherung, Verarbeitung bzw. Wiedergabe von Inhalten in Datenbanken oder anderen elektronischen Medien und Systemen. Inhalte und Rechte Dritter sind dabei als solche gekennzeichnet. Die unerlaubte Vervielfältigung oder Weitergabe einzelner Inhalte oder kompletter Seiten ist nicht gestattet und strafbar. Lediglich die Herstellung von Kopien und Downloads für den persönlichen, privaten und nicht kommerziellen Gebrauch ist erlaubt. Die Darstellung dieser Website in fremden Frames ist nur mit schriftlicher Erlaubnis zulässig.

**H3: § 4 Besondere Nutzungsbedingungen**
Soweit besondere Bedingungen für einzelne Nutzungen dieser Website von den vorgenannten Paragraphen abweichen, wird an entsprechender Stelle ausdrücklich darauf hingewiesen. In diesem Falle gelten im jeweiligen Einzelfall die besonderen Nutzungsbedingungen.

**H2: Hinweis gemäß Online-Streitbeilegungs-Verordnung**

Nach geltendem Recht sind wir verpflichtet, Verbraucher auf die Existenz der Europäischen Online-Streitbeilegungs-Plattform hinzuweisen, die für die Beilegung von Streitigkeiten genutzt werden kann, ohne dass ein Gericht eingeschaltet werden muss. Für die Einrichtung der Plattform ist die Europäische Kommission zuständig.

Die Europäische Online-Streitbeilegungs-Plattform ist hier zu finden: http://ec.europa.eu/odr (als Link).

Unsere E-Mail lautet: ig@heess-reisen.de

Wir weisen aber darauf hin, dass wir nicht bereit sind, uns am Streitbeilegungsverfahren im Rahmen der Europäischen Online-Streitbeilegungs-Plattform zu beteiligen. Nutzen Sie zur Kontaktaufnahme bitte unsere obige E-Mail und Telefonnummer.

> ⚠ **Prüfen lassen:** Die EU-Plattform zur Online-Streitbeilegung wurde im
> Juli 2025 eingestellt, der Hinweis darauf ist damit überholt. Beim Umzug
> bietet es sich an, diesen Abschnitt rechtlich prüfen zu lassen und ggf. zu
> entfernen.

---

### 4.7 Datenschutz

**Seitenkopf:** H1 „Datenschutzhinweise“

> ⚠ **Vor dem Livegang ergänzen (rechtlich prüfen lassen):** Der jetzige Text
> deckt nur die Server-Protokolldateien ab. Im Baukasten kommen hinzu:
> **Kontaktformular** (Daten werden per E-Mail über STRATO übermittelt),
> **STRATO als Hoster/Auftragsverarbeiter**, ggf. **Cookies/Statistik** und
> **Schriften**, je nachdem, was der Baukasten einbindet. STRATO stellt dafür
> meist Textbausteine bereit; alternativ einen Generator (z. B. e-recht24)
> nutzen.

**Inhalt** (max. 768 px, Fließtext 16 px, Absätze in Grau):

**H2: I. Informationen über die Verarbeitung Ihrer Daten gemäß Art. 13 der Datenschutz-Grundverordnung (DS-GVO)**

**H3: 1. Verantwortlicher und Datenschutzbeauftragter**
Verantwortlich für diese Website ist Igor Gorelik, Glockenstr. 83, 53844 Troisdorf, ig@heess-reisen.de

Den Datenschutzbeauftragten erreichen Sie per E-Mail unter ig@heess-reisen.de oder über die Adresse: Glockenstr. 83, 53844 Troisdorf

**H3: 2. Daten, die für die Bereitstellung der Website und die Erstellung der Protokolldateien verarbeitet werden**

**a. Welche Daten werden für welchen Zweck verarbeitet?**
Bei jedem Zugriff auf Inhalte der Website werden vorübergehend Daten gespeichert, die möglicherweise eine Identifizierung zulassen. Die folgenden Daten werden hierbei erhoben:

- Datum und Uhrzeit des Zugriffs
- IP-Adresse
- Hostname des zugreifenden Rechners
- Website, von der aus die Website aufgerufen wurde
- Websites, die über die Website aufgerufen werden
- Besuchte Seite auf unserer Website
- Meldung, ob der Abruf erfolgreich war
- Übertragene Datenmenge
- Informationen über den Browsertyp und die verwendete Version
- Betriebssystem

Die vorübergehende Speicherung der Daten ist für den Ablauf eines Websitebesuchs erforderlich, um eine Auslieferung der Website zu ermöglichen. Eine weitere Speicherung in Protokolldateien erfolgt, um die Funktionsfähigkeit der Website und die Sicherheit der informationstechnischen Systeme sicherzustellen. In diesen Zwecken liegt auch unser berechtigtes Interesse an der Datenverarbeitung.

**b. Auf welcher Rechtsgrundlage werden diese Daten verarbeitet?**
Die Daten werden auf der Grundlage des Art. 6 Abs. 1 Buchstabe f DS-GVO verarbeitet.

**c. Wie lange werden die Daten gespeichert?**
Die Daten werden gelöscht, sobald sie für die Erreichung des Zwecks ihrer Erhebung nicht mehr erforderlich sind. Bei der Bereitstellung der Website ist dies der Fall, wenn die jeweilige Sitzung beendet ist. Die Protokolldateien werden maximal bis zu 24 Stunden direkt und ausschließlich für Administratoren zugänglich aufbewahrt. Danach sind sie nur noch indirekt über die Rekonstruktion von Sicherungsbändern verfügbar und werden nach maximal vier Wochen endgültig gelöscht.

**H3: 3. Betroffenenrechte**

**a. Recht auf Auskunft**
Sie können Auskunft nach Art. 15 DS-GVO über Ihre personenbezogenen Daten verlangen, die wir verarbeiten.

**b. Recht auf Widerspruch**
Sie haben ein Recht auf Widerspruch aus besonderen Gründen (siehe unter Punkt II).

**c. Recht auf Berichtigung**
Sollten die Sie betreffenden Angaben nicht (mehr) zutreffend sein, können Sie nach Art. 16 DS-GVO eine Berichtigung verlangen. Sollten Ihre Daten unvollständig sein, können Sie eine Vervollständigung verlangen.

**d. Recht auf Löschung**
Sie können nach Art. 17 DS-GVO die Löschung Ihrer personenbezogenen Daten verlangen.

**e. Recht auf Einschränkung der Verarbeitung**
Sie haben nach Art. 18 DS-GVO das Recht, eine Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.

**f. Recht auf Beschwerde**
Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten gegen Datenschutzrecht verstößt, haben Sie nach Ar. 77 Abs. 1 DS-GVO das Recht, sich bei einer Datenschutzaufsichtsbehörde eigener Wahl zu beschweren. Hierzu gehört auch die für den Verantwortlichen zuständige Datenschutzaufsichtsbehörde: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, https://www.ldi.nrw.de/kontakt/ihre-beschwerde (als Link).

**g. Recht auf Datenübertragbarkeit**
Für den Fall, dass die Voraussetzungen des Art. 20 Abs. 1 DS-GVO vorliegen, steht Ihnen das Recht zu, sich Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an Dritte aushändigen zu lassen. Die Erfassung der Daten zur Bereitstellung der Website und die Speicherung der Protokolldateien sind für den Betrieb der Internetseite zwingend erforderlich. Sie beruhen daher nicht auf einer Einwilligung nach Art. 6 Abs. 1 Buchstabe a DS-GVO oder auf einem Vertrag nach Art. 6 Abs. 1 Buchstabe b DS-GVO, sondern sind nach Art. 6 Abs. 1 Buchstabe f DS-GVO gerechtfertigt. Die Voraussetzungen des Art. 20 Abs. 1 DS GVO sind demnach insoweit nicht erfüllt.

**H2: II. Recht auf Widerspruch gemäß Art. 21 Abs. 1 DS-GVO**

Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen die Verarbeitung Ihrer personenbezogenen Daten, die aufgrund von Artikel 6 Abs. 1 Buchstabe f DS-GVO erfolgt, Widerspruch einzulegen. Der Verantwortliche verarbeitet die personenbezogenen Daten dann nicht mehr, es sei denn, er kann zwingende schutzwürdige Gründe für die Verarbeitung nachweisen, die die Interessen, Rechte und Freiheiten der betroffenen Person überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen. Die Erfassung der Daten zur Bereitstellung der Website und die Speicherung der Protokolldateien sind für den Betrieb der Internetseite zwingend erforderlich.

---

### 4.8 AGBs

**Seitenkopf:** H1 „Allgemeine Geschäftsbedingungen“

**Inhalt** (max. 768 px)
- Zentriert, Grau: „(stand Mai 2024)“
- Zwei weiße Download-Kacheln untereinander (24 px Ecken, weicher Schatten):
  1. Titel „AGB_Heess_Reisen_GmbH.pdf“, darunter klein „236 KB · Download“ → Datei `AGB_Heess_Reisen_GmbH.pdf`
  2. Titel „Reisebedingungen für Pauschalreisen der Firma Heess Reisen GmbH.pdf“, darunter „221 KB · Download“ → Datei `Reisebedingungen_Pauschalreisen.pdf`

PDFs im Baukasten als Datei hochladen und verlinken (Download-Element oder Link auf Datei).

---

### 4.9 Bankverbindungen *(nicht indexieren)*

**Seitenkopf:** H1 „Bankverbindungen“

**Inhalt** (max. 896 px)
- Text (Grau, 18 px): „Unten sind unsere Bankverbindungen für den geschäftlichen Verkehr zu finden.“
- Zwei Navy-Kacheln nebeneinander (28 px Ecken, weiße Schrift):
  - H2 „Deutsche Bank“ – IBAN: DE18370700240313040800 / BIC: DEUTDEDBKOE
  - H2 „KSK Köln“ – IBAN: DE34370502990034001114 / BIC: COKSDE33

IBANs nach dem Einfügen noch einmal Zeichen für Zeichen mit dem Code vergleichen.

---

## 5. Dateien zum Hochladen

Alle Dateien liegen im Projektordner `public/`.

| Datei | Wo | Hinweis |
|---|---|---|
| `heess_logo_s-v2.webp` | Kopfleiste (256 × 95 px) | |
| `car_tilt/frame_000.webp` | Home, Fahrzeugbild (1284 × 716 px) | ersetzt die Scroll-Animation |
| `kundenservice-heess-reisen.webp` | Home, Kachel „Anfrage“ | |
| `werkstatt-bus-kontrolle.webp` | Home, Kachel „Fahrer & Kontrolle“ | |
| `reisebus-heess-reisen.webp` | Home, Kachel „Grundfesten“ | |
| `busfahrer-fahrgast.webp` | Fuhrpark, Kachel „Leistungen“ | |
| `og-image.jpg` | Vorschaubild beim Teilen (1200 × 630 px) | |
| `AGB_Heess_Reisen_GmbH.pdf` | AGBs | |
| `Reisebedingungen_Pauschalreisen.pdf` | AGBs | |
| `app/favicon.ico` | Browser-Tab-Symbol | liegt in `app/`, nicht in `public/` |

Falls der Baukasten kein WebP annimmt: vorher in JPG umwandeln (z. B. mit
squoosh.app), Qualität ca. 80 %.

---

## 6. Was wegfällt oder ersetzt wird

| Aktuell im Code | Im Baukasten |
|---|---|
| Scroll-Animation mit 25 Einzelbildern (Home) | Statisches Bild `frame_000.webp`, optional kurzes Loop-Video |
| Bildausschnitt wandert beim Scrollen (alle Bildkacheln) | Normales Bild; falls der Baukasten einen Parallax- oder Einblend-Effekt hat, sparsam nutzen |
| Formular öffnet E-Mail-Programm (mailto) | Formular-Element des Baukastens, versendet direkt |
| Eigenes Burger-Menü mit Animation | Eingebaute Handy-Navigation |
| Strukturierte Daten (LocalBusiness, JSON-LD) | Nur wenn Head-Code erlaubt ist, siehe 6.1 |
| `sitemap.xml`, `robots.txt` | Erzeugt der Baukasten selbst |
| `llms.txt`, `.well-known/ard.json` (Katalog für KI-Agenten) | Entfällt in der Regel (keine eigenen Dateien im Root) |
| Weiterleitungen alte → neue URLs (`next.config.ts`) | Siehe 6.2 |

### 6.1 Strukturierte Daten (nur falls „Code im Head“ möglich)

Auf der Startseite in den Head-Bereich einfügen. Die URLs `/kontakt` und
`/fuhrpark` vorher an die tatsächlichen Baukasten-URLs anpassen.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://heess-reisen.de/#business",
      "name": "Heess Reisen GmbH",
      "legalName": "Heess Reisen GmbH",
      "alternateName": "Heess Reisen",
      "slogan": "Ihr WEG ist unser ZIEL!",
      "vatID": "DE814185403",
      "description": "Busunternehmen in Troisdorf: Reisebusse, Sprinter und VIP-Fahrzeuge mit Fahrer für Transferfahrten, Betriebsausflüge, Schul- und Vereinsfahrten sowie mehrtägige Auslandsfahrten.",
      "url": "https://heess-reisen.de",
      "logo": "https://heess-reisen.de/heess_logo_s-v2.webp",
      "image": "https://heess-reisen.de/og-image.jpg",
      "telephone": "+4922897150",
      "email": "info@heess-reisen.de",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Glockenstr. 83",
        "postalCode": "53844",
        "addressLocality": "Troisdorf",
        "addressRegion": "Nordrhein-Westfalen",
        "addressCountry": "DE"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "10:00",
        "closes": "18:00"
      },
      "areaServed": ["Troisdorf", "Bonn", "Köln", "Rhein-Sieg-Kreis", "Nordrhein-Westfalen"],
      "hasMap": "https://www.google.com/maps/search/?api=1&query=Heess%20Reisen%20GmbH%2C%20Glockenstr.%2083%2C%2053844%20Troisdorf",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "Buchungsanfragen",
        "telephone": "+4922897150",
        "email": "info@heess-reisen.de",
        "url": "https://heess-reisen.de/kontakt",
        "availableLanguage": "de"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Busvermietung mit Fahrer",
        "url": "https://heess-reisen.de/fuhrpark",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Bus mit Fahrer mieten", "provider": { "@id": "https://heess-reisen.de/#business" } } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Transferfahrten", "provider": { "@id": "https://heess-reisen.de/#business" } } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Betriebsausflüge", "provider": { "@id": "https://heess-reisen.de/#business" } } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Schulfahrten", "provider": { "@id": "https://heess-reisen.de/#business" } } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Vereinsfahrten", "provider": { "@id": "https://heess-reisen.de/#business" } } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mehrtägige und mehrwöchige Auslandsfahrten", "provider": { "@id": "https://heess-reisen.de/#business" } } }
        ]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://heess-reisen.de/#website",
      "url": "https://heess-reisen.de",
      "name": "Heess Reisen",
      "inLanguage": "de-DE",
      "publisher": { "@id": "https://heess-reisen.de/#business" }
    }
  ]
}
</script>
```

Die Pfade für `logo` und `image` zeigen auf Dateien, die es im Baukasten so
nicht mehr gibt: nach dem Hochladen durch die tatsächlichen Bild-URLs ersetzen.
Danach mit dem Google Rich Results Test prüfen.

### 6.2 URLs und Weiterleitungen

Die **alte** Baukasten-Seite hatte URLs wie `/de/Fuhrpark-Services/`,
`/de/Impressum/index.php/` usw. Die Next.js-Seite leitet diese auf die neuen
kurzen URLs (`/fuhrpark`, `/impressum` …) weiter.

Beim Zurückwechseln in den Baukasten:

1. **Prüfen, ob der Baukasten eigene Seiten-URLs erlaubt.** Wenn ja, die kurzen URLs aus Abschnitt 3 übernehmen.
2. Wenn nicht, entstehen wieder URLs im Stil `/de/Fuhrpark-Services/`. Das ist in Ordnung, solange die Seitennamen genau wie früher heißen: Fuhrpark-Services, Buchungsanfrage-Kontakt, Jobs, Touristik, AGBs, Bankverbindungen, Datenschutz, Impressum.
3. War die Next.js-Seite schon live, hat Google die kurzen URLs gelernt. Dann nach dem Umzug in der Google Search Console die neue Sitemap einreichen und die Berichte zu 404-Fehlern einige Wochen beobachten.

---

## 7. Abnahme-Checkliste

- [ ] Alle 9 Seiten angelegt, Hauptmenü in richtiger Reihenfolge, Rechtsseiten nur im Fuß
- [ ] Farben und Schriften stimmen mit Abschnitt 1 überein
- [ ] Jede Seite am Handy geprüft (Menü, Kacheln untereinander, Bilder oben)
- [ ] Telefon-Links (`tel:`) und E-Mail-Links funktionieren am Handy
- [ ] Formular: Testanfrage abgeschickt und bei info@heess-reisen.de angekommen
- [ ] Formular: Pflichtfelder greifen, Bestätigungstext erscheint
- [ ] Bustyp-Option „Kleinfahrzeug bis … Personen“ korrigiert
- [ ] Beide PDFs laden herunter
- [ ] IBANs geprüft
- [ ] Seitentitel und Meta-Beschreibungen für alle Seiten eingetragen
- [ ] Touristik und Bankverbindungen auf „nicht indexieren“ (falls möglich)
- [ ] Alt-Texte bei allen Bildern eingetragen
- [ ] Datenschutzerklärung um Formular, Hosting, ggf. Cookies ergänzt
- [ ] Impressum: Hinweis zur OS-Plattform geprüft
- [ ] Cookie-Banner (falls der Baukasten Cookies setzt) eingerichtet
- [ ] Favicon hochgeladen
- [ ] Strukturierte Daten eingefügt und getestet (falls möglich)
- [ ] Domain umgestellt, HTTPS aktiv, `www` und ohne `www` landen auf derselben Seite
- [ ] Sitemap in der Google Search Console eingereicht
