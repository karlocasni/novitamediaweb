# NOVITA MEDIA Hrvatska, web (mock)

Jednostranični web za Novita Media d.o.o. (Zagreb). Statični HTML, CSS i vanilla JS, bez build koraka.

- `index.html`: cijela stranica
- `css/styles.css`: dizajn (tokeni na vrhu datoteke)
- `js/config.js`: kontakt podaci i `FORM_ENDPOINT` za kontakt formu
- `js/gallery.js`: 25 primjera ekrana po djelatnostima
- `js/main.js`: izbornik, prekidači, L-Banner animacija, forma

Lokalno: `python3 -m http.server` pa otvori http://localhost:8000.

Prije produkcije: makni `<meta name="robots" content="noindex">`, upiši `FORM_ENDPOINT` i pravno provjeri politiku privatnosti i uvjete korištenja.
