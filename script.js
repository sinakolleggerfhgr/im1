// ==========================================
// Hell/Dunkel-Schalter
// ==========================================

// beim Laden der Seite: gespeicherte Wahl übernehmen
if (localStorage.getItem('hell') === 'true') {
    document.documentElement.classList.add('hell');
}

// Klick auf den Schalter: umschalten und merken
document.querySelector('#theme').addEventListener('click', function () {
    const istHell = document.documentElement.classList.toggle('hell');
    localStorage.setItem('hell', istHell);
});

// ==========================================
// Handy-Menü öffnen und schliessen
// ==========================================
document.querySelector('#menu').addEventListener('click', function () {
    document.querySelector('header').classList.toggle('offen');
});

// ==========================================
// Handy: Bedienelemente als Karten (alle offen)
// ==========================================
if (window.innerWidth <= 800) {
    document.querySelectorAll('details').forEach(function (karte) {
        karte.removeAttribute('name'); // sonst darf nur eines offen sein
        karte.open = true;             // aufklappen
    });
}
// ==========================================
// Galerie: Bilder entwickeln
// ==========================================

// den Zähler suchen (gibt es nur auf galerie.html)
const zaehler = document.querySelector('#zaehler');

// nur ausführen, wenn wir auf der Galerie-Seite sind
if (zaehler) {
    const fotos = document.querySelectorAll('.foto');
    const fortschritt = document.querySelector('#fortschritt');

    // zählt die entwickelten Bilder und zeigt die Zahl an
    function zaehlen() {
        const anzahl = document.querySelectorAll('.entwickelt').length;
        zaehler.textContent = anzahl;
        fortschritt.value = anzahl;
    }

    // Klick auf ein Foto: entwickeln
    fotos.forEach(function (foto) {
        foto.addEventListener('click', function () {
            foto.classList.add('entwickelt');
            zaehlen();
        });
    });

    // "Alle entwickeln": allen Fotos die Klasse geben
    document.querySelector('#alle-entwickeln').addEventListener('click', function () {
        fotos.forEach(function (foto) {
            foto.classList.add('entwickelt');
        });
        zaehlen();
    });

    // "Alle zurück": allen Fotos die Klasse wegnehmen
    document.querySelector('#alle-zurueck').addEventListener('click', function () {
        fotos.forEach(function (foto) {
            foto.classList.remove('entwickelt');
        });
        zaehlen();
    });
}