# Canon AE-1 – Website über meine erste Analogkamera

Eine responsive Website über mein Lieblingsobjekt: meine Canon AE-1, eine analoge Spiegelreflexkamera aus dem Jahr 1976. Einzelprojekt im Modul Interaktive Medien 1, Multimedia Production, FHGR, Herbstsemester 2026.

**Website:** https://canon.bidaruci.myhostpoint.ch
**Repository:** https://github.com/sinakolleggerfhgr/im1

---

## Seiten

* **Startseite** (`index.html`): Hintergrundvideo, neun Bedienelemente der Kamera zum Aufklappen, meine Geschichte mit der Kamera und eine Vorschau auf die Galerie
* **Galerie** (`galerie.html`): 16 eigene analoge Fotos, die sich per Klick wie in der Dunkelkammer «entwickeln», mit Zähler und Fortschrittsbalken
* **Über mich & Impressum** (`ueber-mich.html`)
* **Kontakt** (`kontakt.html`): Kontaktformular im Stil eines Auftragszettels fürs Filmlabor (verschickt keine Daten)

---

## Umsetzung

* HTML und CSS, wenig JavaScript, ohne Frameworks
* Responsive mit einer Media Query (800 px), Grid für zweispaltige Abschnitte, Galerie und Impressum, Flexbox für Header, Footer und Hero; auf dem Handy ein Burger-Menü
* Hell- und Dunkelmodus über CSS-Variablen: Dunkel ist Standard (`:root`), die Klasse `.hell` auf `<html>` überschreibt die Farben. JavaScript schaltet die Klasse um, die Wahl wird im Browser gespeichert (`localStorage`)
* Bedienelemente auf dem Desktop als Akkordeon mit `<details name="kamera">` und `<summary>` (immer nur eines offen, ganz ohne JavaScript), auf dem Handy als Wischkarten mit `scroll-snap`
* Galerie: CSS-Filter (`invert`, `sepia`) für den Negativ-Look, `transition: filter 5s` für das Entwickeln, JavaScript setzt die Klasse `entwickelt`
* Bildschirmfüllendes Hintergrundvideo (`autoplay muted loop playsinline`) mit `poster` und Fallback-Text, der Header liegt mit Glas-Effekt (`backdrop-filter`) darüber
* Bilder auf max. 1200 px und unter 300 KB optimiert (Bilderordner von 20 MB auf 3.8 MB), alle mit alt-Text
* Validiert mit dem Nu HTML Checker (HTML und CSS) auf validator.nu. Der offizielle W3C-Validator war wegen eines Sicherheitsvorfalls ab dem 20.12.2026 offline, validator.nu verwendet dieselbe Software.
* Gestaltet in Figma, entwickelt mit PhpStorm, versioniert mit Git und GitHub, veröffentlicht bei Hostpoint per FTP

---

## Quellen

* Schrift: Albert Sans (Google Fonts, SIL Open Font License)
* Analoge Fotos in der Galerie und der Vorschau: eigene Aufnahmen
* Abbildungen der Kamera: mit ChatGPT (OpenAI) KI-generiert
* Video auf der Startseite: mit Gemini (Google) KI-generiert

---

## Reflexion

### Idee und Gestaltung

Die Canon AE-1 habe ich auf Ricardo von einem älteren Herrn ersteigert. Sie war meine allererste Analogkamera und hat meine Liebe zur analogen Fotografie geweckt. Durch sie habe ich viel neue Inspiration und ein neues Hobby gefunden, deshalb wollte ich ihr diese Website widmen.

Mit dem Layout wollte ich das Gefühl der analogen Fotografie auf den Bildschirm bringen. Der dunkle Standardmodus erinnert an die Dunkelkammer, und die Gestaltung ist bewusst ruhig und minimal gehalten, damit meine Fotos im Mittelpunkt stehen. Das Herzstück ist die Galerie: Die Fotos erscheinen zuerst als Negativ und entwickeln sich per Klick in fünf Sekunden. So erlebt man ein bisschen das Gefühl von früher, wenn man nicht sofort weiss, was auf dem Bild ist. Die Bedienelemente zum Aufklappen funktionieren wie eine kleine Bedienungsanleitung, und das Kontaktformular sieht aus wie ein Auftragszettel fürs Filmlabor.

### Was habe ich gelernt?

Durch meine Ausbildung als Mediamatikerin hatte ich bereits einige Berührungspunkte mit HTML und CSS. Das half mir vor allem bei der Struktur und dem Aufbau des Codes. Da ich die Thematik bis jetzt aber eher oberflächlich angeschaut hatte, war dieses Projekt für mich eine Auffrischung, bei der ich vieles vertiefen und neu dazulernen konnte, insbesondere beim responsiven Layout. Neu war für mich auch der ganze Arbeitsablauf rundherum: Ich habe gelernt, mit PhpStorm zu arbeiten, wie Git und GitHub funktionieren und vor allem, wie man eine Website per FTP auf einen Webserver bringt.

Beim Programmieren und bei der Vorbereitung auf die mündliche Prüfung habe ich ausserdem gelernt:

* **Kaskade und Spezifität:** Wenn eine CSS-Regel nicht greift, liegt es meistens daran, dass eine andere spezifischer ist oder weiter unten steht. Darum muss die Media Query ganz am Schluss stehen.
* **Media Queries und Burger-Menü:** Mit einer Media Query passe ich das Layout für das Handy an. Das Burger-Menü funktioniert, indem JavaScript dem Header die Klasse `offen` gibt und CSS die Navigation dann anzeigt (`position: absolute`, `top: 100%`). Das Symbol wechselt per Pseudoelement `::before` von ☰ zu ✕.
* **Semantisches HTML:** `<header>`, `<main>`, `<section>` und `<footer>` geben der Seite eine Struktur, die auch Screenreader und Suchmaschinen verstehen. Ein Bild mit Bildunterschrift gehört in ein `<figure>` mit `<figcaption>`.
* **Formulare:** Ein `<label>` ist mit `for` und `id` fest mit seinem Feld verbunden. Klickt man auf das Label, landet man im Feld, und Screenreader lesen es vor. Ein `placeholder` ist nur ein Beispiel im Feld und verschwindet beim Tippen, er ersetzt das Label nicht.
* **JavaScript:** Ich habe das Grundmuster verstanden, das meine ganze Seite trägt: JavaScript setzt eine Klasse, CSS reagiert darauf. So funktionieren Hell/Dunkel, das Menü und das Entwickeln in der Galerie. Dafür brauche ich `querySelector` (Element suchen), `addEventListener` (auf einen Klick reagieren) und `classList.add` / `toggle` (Klasse setzen oder umschalten).
* **localStorage:** Er speichert die Hell/Dunkel-Wahl im Browser, auch nach dem Schliessen. Er speichert aber nur Text, darum vergleiche ich mit `'true'` in Anführungszeichen. localStorage ist nicht dasselbe wie der Cache.
* Weil `script.js` auf allen Seiten läuft, prüfe ich mit `if (zaehler)`, ob ich auf der Galerie-Seite bin, bevor der Galerie-Code startet.

### Was ist mir schwergefallen?

Am schwersten fiel mir das UX-Konzept in Figma, weil ich das zum ersten Mal gemacht habe. Während dem Programmieren habe ich das Design dann nochmals überarbeitet. Beim Code lag mir CSS deutlich besser als JavaScript. Beim JavaScript musste ich den Code Zeile für Zeile durchgehen, bis ich wirklich verstanden habe, was passiert.

Viel Zeit gekostet haben auch Fehler ausserhalb des Codes. Beim Hochladen per FTP brach einmal eine Übertragung ab. Auf dem Server lag dann nur eine halbe `style.css`, und plötzlich funktionierte die Handy-Ansicht nicht mehr, obwohl mein Code stimmte. Das hat mich ziemlich verzweifeln lassen, bis ich die Ursache gefunden habe. Seither prüfe ich nach jedem Upload, ob die Datei online vollständig ist. Ausserdem habe ich aus Versehen meinen Bilderordner gelöscht. Weil die Bilder nie in Git waren, musste ich sie vom Server zurückholen. Gelernt: alles committen, auch Bilder. Und Kleinigkeiten mit grosser Wirkung: Auf dem Server zählt Gross- und Kleinschreibung (`bild_05.JPG` ist nicht `bild_05.jpg`), und ungleiche Abstände unter den Titeln haben die Seite unruhig wirken lassen.

### Einsatz von KI

Die Abbildungen der Kamera habe ich mit ChatGPT, das Video auf der Startseite mit Google Gemini generiert. Alle analogen Fotos habe ich selbst fotografiert. Beim Code hat mich Claude vor allem beim Erstellen des JavaScripts unterstützt und mir geholfen, Fehler zu finden. Die Gestaltung und die Entscheidungen, was auf die Website kommt, habe ich selbst getroffen. Die KI-Bilder sehen auf den ersten Blick echt aus, enthalten aber Fehler: Auf dem Objektiv steht «Canon Lenon» und «Made in Jade Japan», und das Kamerabild zeigt eine AE-1 Program statt meiner AE-1. Für mich zeigt das, dass KI gut für Stimmungsbilder ist, aber meine eigenen Fotos das eigentlich Wertvolle an dieser Seite sind.

### Was würde ich nächstes Mal anders machen?

Beim nächsten Projekt würde ich alle Bilder und Videos selbst erstellen, statt sie mit KI zu generieren, und ein Kontaktformular bauen, das die Nachricht wirklich verschickt. Ich würde von Anfang an regelmässig committen, auch die Bilder, und nach dem Mobile-First-Prinzip arbeiten, also zuerst das Handy gestalten und dann den Desktop. Bei dieser Website würde ich noch einen Pause-Button für das Video einbauen und die Schrift lokal hosten statt über Google Fonts.

---

## Urheberrecht

Alle analogen Fotografien © Sina Kollegger. Eine Weiterverwendung ist nicht gestattet.
