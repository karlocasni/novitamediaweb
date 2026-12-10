/* Galerija primjera: jedan ekran, izbornik kategorija (s ikonama) i djelatnosti. */
(function () {
  const CATS = [
    { id: "ugo", name: "Ugostiteljstvo", ic: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/> <path d="M7 2v20"/> <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>' },
    { id: "zdr", name: "Zdravlje i ljepota", ic: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/> <path d="M20 3v4"/> <path d="M22 5h-4"/> <path d="M4 17v2"/> <path d="M5 18H3"/></svg>' },
    { id: "spo", name: "Sport i edukacija", ic: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>' },
    { id: "usl", name: "Usluge i financije", ic: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m11 17 2 2a1 1 0 1 0 3-3"/> <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/> <path d="m21 3 1 11h-2"/> <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/> <path d="M3 4h8"/></svg>' },
    { id: "mal", name: "Maloprodaja", ic: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/> <path d="M3 6h18"/> <path d="M16 10a4 4 0 0 1-8 0"/></svg>' }
  ];

  // bg = pozadina ekrana, ac = naglasna boja
  const ITEMS = [
    { c: "ugo", chip: "Hotel", venue: "Hotel Aurora", head: "Dobro došli", rows: [["Doručak", "07–10:30 h"], ["Restoran i terasa", "12–23 h"], ["Spa i wellness", "09–21 h"], ["Recepcija", "0–24 h"]], art: "Ugodan boravak", sub: "Informacije na recepciji", bg: "#F1F3F5", ac: "#1F3B57", desc: "Dobrodošlica, raspored usluga i informacije za goste." },
    { c: "ugo", chip: "Restoran", venue: "Bistro Verde", head: "Dnevni meni", rows: [["Pasta s tartufima", "14,50 €"], ["Piletina sa žara", "12,90 €"], ["Salata Verde", "8,90 €"], ["Desert dana", "4,90 €"]], art: "Marenda 9,90 €", sub: "Pon–pet, 11–15 h", bg: "#F2F0E6", ac: "#3E5A35", desc: "Dnevni meni s jelima i cijenama, promjena u par sekundi." },
    { c: "ugo", chip: "Kafić", venue: "Caffe Amaro", head: "Kava i predah", rows: [["Espresso", "1,80 €"], ["Cappuccino", "2,50 €"], ["Latte", "2,90 €"], ["Domaći kolač", "3,90 €"]], art: "Happy hour 17–19 h", sub: "Druga kava gratis", bg: "#F3EFE6", ac: "#6B3A26", desc: "Ponuda kave, kolača i dnevnih akcija." },
    { c: "ugo", chip: "Pivnica", venue: "Craft Pub", head: "Pivo i druženje", rows: [["Točeno pivo 0,5 l", "3,50 €"], ["Craft IPA", "4,50 €"], ["Pivska plata", "11,90 €"], ["Prijenos utakmice", "20:45 h"]], art: "Večeras utakmica", sub: "Rezervirajte stol", bg: "#F4EEDF", ac: "#8A5A12", desc: "Pića, hrana i raspored prijenosa utakmica." },
    { c: "ugo", chip: "Fast food", venue: "Burger Lab", head: "Burger meniji", rows: [["Classic burger", "7,90 €"], ["Cheeseburger", "8,50 €"], ["Pomfrit", "2,90 €"], ["Combo meni", "10,90 €"]], art: "Combo 10,90 €", sub: "Burger, pomfrit, piće", bg: "#FFF4E8", ac: "#C2410C", desc: "Meniji, kombinacije i aktualne ponude." },
    { c: "ugo", chip: "Pizzeria", venue: "Pizzeria Roma", head: "Pizza iz peći", rows: [["Margherita", "9,00 €"], ["Capricciosa", "11,00 €"], ["Quattro formaggi", "12,00 €"], ["Obiteljska pizza", "18,00 €"]], art: "Utorkom 2 + 1", sub: "Na sve pizze", bg: "#F7F1EA", ac: "#9F1D20", desc: "Pizze, cijene i obiteljske ponude." },
    { c: "ugo", chip: "Pekara", venue: "Pekara Zrno", head: "Svježe iz pećnice", rows: [["Kroasan", "1,40 €"], ["Burek sa sirom", "2,60 €"], ["Sendvič", "3,20 €"], ["Integralni kruh", "2,20 €"]], art: "Topli kruh od 6 h", sub: "Svaki dan", bg: "#F6EFE3", ac: "#7C5A2E", desc: "Dnevna ponuda peciva i svježeg kruha." },
    { c: "ugo", chip: "Slastičarnica", venue: "Sweet Atelier", head: "Slatki trenuci", rows: [["Čokoladna torta", "4,50 €"], ["Cheesecake", "4,20 €"], ["Macarons", "1,60 €"], ["Sladoled, kuglica", "1,80 €"]], art: "Torte po narudžbi", sub: "Javite se 2 dana ranije", bg: "#FBF0F0", ac: "#8E3B54", desc: "Kolači, torte i slatke ponude." },
    { c: "zdr", chip: "Stomatološka ordinacija", venue: "Dental Studio", head: "Zdrav osmijeh", rows: [["Prvi pregled", "Naručivanje"], ["Higijena zubi", "45 min"], ["Izbjeljivanje", "Akcija"], ["Estetska stomatologija", ""]], art: "Pregled za djecu", sub: "Subotom 9–13 h", bg: "#EFF6F7", ac: "#155E75", desc: "Informacije o pregledima i naručivanju." },
    { c: "zdr", chip: "Salon ljepote", venue: "Studio Bella", head: "Nokti i ljepota", rows: [["Manikura", "25 €"], ["Gel lak", "30 €"], ["Oblikovanje obrva", "12 €"], ["Njega trepavica", "45 €"]], art: "Novi termini", sub: "Rezervacija online", bg: "#FAF1F2", ac: "#9D4B5E", desc: "Cjenik tretmana i aktualne ponude." },
    { c: "zdr", chip: "Spa i wellness", venue: "Aura Wellness", head: "Vrijeme za sebe", rows: [["Relax masaža", "45 min"], ["Spa ritual", "60 min"], ["Sauna i wellness", "Dnevna karta"], ["Paket za dvoje", "Akcija"]], art: "Opustite se", sub: "Rezervirajte termin", bg: "#F0F4F1", ac: "#3F6650", desc: "Tretmani, wellness paketi i termini." },
    { c: "zdr", chip: "Frizerski salon", venue: "Studio Form", head: "Novi stil", rows: [["Žensko šišanje", "25 €"], ["Muško šišanje", "14 €"], ["Feniranje", "15 €"], ["Bojanje", "od 40 €"]], art: "Slobodno danas", sub: "14 h i 16:30 h", bg: "#F3F2F0", ac: "#2F2E2B", desc: "Cjenik šišanja, njege i tretmana." },
    { c: "zdr", chip: "Ljekarna", venue: "Ljekarna Vita", head: "Briga o vama", rows: [["Vitamini i minerali", "-20 %"], ["Njega kože", "Novo"], ["Sezonska ponuda", ""], ["Pitajte farmaceuta", ""]], art: "Imunitet za zimu", sub: "Savjet u ljekarni", bg: "#EEF6F0", ac: "#1E7A47", desc: "Ponuda proizvoda i informacije za kupce." },
    { c: "zdr", chip: "Poliklinika", venue: "Medica Plus", head: "Vaše zdravlje", rows: [["Specijalistički pregledi", ""], ["Laboratorij", "07–11 h"], ["Dijagnostika", ""], ["Naručivanje na recepciji", ""]], art: "Sistematski pregled", sub: "Paketi za tvrtke", bg: "#EFF3F8", ac: "#284B7A", desc: "Pregledi, usluge i informacije za pacijente." },
    { c: "zdr", chip: "Optika", venue: "Optika Fokus", head: "Jasan pogled", rows: [["Dioptrijski okviri", ""], ["Sunčane naočale", "-30 %"], ["Kontaktne leće", ""], ["Pregled vida", "Naručivanje"]], art: "Novi okviri", sub: "Jesenska kolekcija", bg: "#F2F2F4", ac: "#3A3A52", desc: "Okviri, naočale i usluge optike." },
    { c: "spo", chip: "Teretana", venue: "Fit Zone", head: "Pokreni se", rows: [["Grupni treninzi", "18 h"], ["Osobni trening", ""], ["Mjesečna članarina", "45 €"], ["Prvi trening", "Besplatno"]], art: "Pridruži se danas", sub: "Bez upisnine do petka", bg: "#F1F1EF", ac: "#1F1F1D", desc: "Treninzi, članarine i raspored aktivnosti." },
    { c: "spo", chip: "Igraonica", venue: "Play Planet", head: "Zabava za sve", rows: [["Rođendani", "Paketi"], ["Kreativne radionice", "Subotom"], ["Igraonica", "10–20 h"], ["Kafić za roditelje", ""]], art: "Rođendan iz snova", sub: "Rezervirajte termin", bg: "#FFF7E6", ac: "#C2621B", desc: "Rođendani, radionice i zabava." },
    { c: "spo", chip: "Škola stranih jezika", venue: "Lingua Studio", head: "Učenje jezika", rows: [["Engleski i njemački", ""], ["Individualna nastava", ""], ["Grupni tečajevi", ""], ["Upisi u tijeku", ""]], art: "Upisi do 15. 1.", sub: "Svi uzrasti", bg: "#EEF2F8", ac: "#2B4C8C", desc: "Tečajevi, upisi i termini nastave." },
    { c: "usl", chip: "Salon za ljubimce", venue: "Happy Paws", head: "Njega ljubimaca", rows: [["Kupanje i sušenje", "20 €"], ["Šišanje", "od 30 €"], ["Njega šapa", "8 €"], ["Termini", "Pon–sub"]], art: "Sretan ljubimac", sub: "Rezervirajte termin", bg: "#F5F2EC", ac: "#7A5A2B", desc: "Usluge njege i termini za ljubimce." },
    { c: "usl", chip: "Banka", venue: "Nova banka", head: "Financije za vas", rows: [["Tekući računi", ""], ["Štednja", ""], ["Kartice", ""], ["Razgovor sa savjetnikom", ""]], art: "Stambeni kredit", sub: "Pitajte savjetnika", bg: "#EEF3F3", ac: "#0F4C5C", desc: "Bankovne usluge i informacije za klijente." },
    { c: "usl", chip: "Auto salon", venue: "Auto Selection", head: "Pronađite svoj auto", rows: [["Nova vozila", ""], ["Testna vožnja", ""], ["Ponuda modela", ""], ["Prodajni savjetnici", ""]], art: "Zimska akcija", sub: "Gume na poklon", bg: "#F1F1F1", ac: "#202326", desc: "Modeli vozila, ponude i testne vožnje." },
    { c: "usl", chip: "Autoservis", venue: "Autoservis Pro", head: "Sigurna vožnja", rows: [["Mali servis", ""], ["Dijagnostika", ""], ["Zamjena guma", ""], ["Naručivanje termina", ""]], art: "Zimske gume", sub: "Zamjena i skladištenje", bg: "#F2F2EF", ac: "#33475B", desc: "Servisne usluge i informacije o terminima." },
    { c: "usl", chip: "Nekretnine", venue: "Dom Plus", head: "Dom iz snova", rows: [["Stanovi i kuće", ""], ["Aktualne nekretnine", ""], ["Razgledavanje po dogovoru", ""], ["Kontaktirajte agenta", ""]], art: "Novo u ponudi", sub: "Stan, Trešnjevka, 62 m²", bg: "#F3F1EC", ac: "#5B4A36", desc: "Aktualne nekretnine i razgledavanja." },
    { c: "usl", chip: "Recepcija", venue: "Office Centar", head: "Dobro došli", rows: [["Sastanci danas", "4"], ["Prijava posjetitelja", ""], ["Informacije o katovima", ""], ["Obratite se recepciji", ""]], art: "Dvorana B, 10 h", sub: "Kvartalni sastanak", bg: "#F1F3F4", ac: "#2E3A44", desc: "Dobrodošlica, sastanci i upute za posjetitelje." },
    { c: "mal", chip: "Trgovina i izlog", venue: "Maison Mode", head: "Nova kolekcija", rows: [["Jesenski stil", ""], ["Elegantni komadi", ""], ["Posebne ponude", "-25 %"], ["Posjetite nas", ""]], art: "Black Friday", sub: "Do -40 % na odabrano", bg: "#F4F1EE", ac: "#4A2F2A", desc: "Nova kolekcija, stilovi i sezonske ponude." }
  ];

  const tabsEl = document.querySelector("[data-gal-tabs]");
  const chipsEl = document.querySelector("[data-gal-chips]");
  const screenEl = document.querySelector("[data-gal-screen]");
  const capEl = document.querySelector("[data-gal-caption]");
  if (!tabsEl) return;

  let cat = CATS[0].id;
  let current = ITEMS[0];

  const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));

  function screenHTML(it) {
    const rows = it.rows.map(([a, b]) => `<div class="gscreen__row"><span>${esc(a)}</span>${b ? `<b>${esc(b)}</b>` : ""}</div>`).join("");
    return `<div class="gscreen" style="--g-bg:${it.bg};--g-accent:${it.ac}">
      <div class="gscreen__top"><span>${esc(it.venue)}</span><span>20:15</span></div>
      <div class="gscreen__main">
        <div class="gscreen__list"><div class="gscreen__head">${esc(it.head)}</div>${rows}</div>
        <div class="gscreen__art"><strong>${esc(it.art)}</strong><span>${esc(it.sub)}</span></div>
      </div>
      <div class="gscreen__foot"><span>${esc(it.chip)}</span><span>NOVITA MEDIA</span></div>
    </div>`;
  }

  function renderTabs() {
    tabsEl.innerHTML = CATS.map((c) =>
      `<button role="tab" id="gt-${c.id}" aria-selected="${c.id === cat}" tabindex="${c.id === cat ? 0 : -1}" data-cat="${c.id}">${c.ic}<span>${esc(c.name)}</span></button>`
    ).join("");
  }

  function renderChips() {
    chipsEl.innerHTML = ITEMS.filter((i) => i.c === cat).map((i) =>
      `<button type="button" aria-pressed="${i === current}" data-chip="${esc(i.chip)}">${esc(i.chip)}</button>`
    ).join("");
  }

  function show(it, animate) {
    current = it;
    const apply = () => {
      screenEl.innerHTML = screenHTML(it);
      screenEl.setAttribute("aria-label", `Primjer ekrana: ${it.chip}`);
      capEl.innerHTML = `<h3 class="h3">${esc(it.chip)}</h3><p>${esc(it.desc)}</p>
        <a class="btn btn--primary" href="?interes=partnerstvo#kontakt" data-interes="partnerstvo" data-msg="Zanima me ekran za djelatnost: ${esc(it.chip)}.">Želim ovo za svoj objekt</a>`;
    };
    const old = screenEl.querySelector(".gscreen");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate && old && !reduce) {
      old.classList.add("is-fading");
      setTimeout(apply, 180);
    } else apply();
    chipsEl.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.chip === it.chip));
  }

  function selectCat(id, focus) {
    cat = id;
    current = ITEMS.find((i) => i.c === id);
    renderTabs();
    renderChips();
    show(current, true);
    chipsEl.scrollLeft = 0;
    if (focus) tabsEl.querySelector(`[data-cat="${id}"]`).focus();
  }

  tabsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (b && b.dataset.cat !== cat) selectCat(b.dataset.cat);
  });
  tabsEl.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const idx = CATS.findIndex((c) => c.id === cat);
    let n = idx;
    if (e.key === "ArrowRight") n = (idx + 1) % CATS.length;
    if (e.key === "ArrowLeft") n = (idx - 1 + CATS.length) % CATS.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = CATS.length - 1;
    selectCat(CATS[n].id, true);
  });
  chipsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-chip]");
    if (!b) return;
    const it = ITEMS.find((i) => i.chip === b.dataset.chip);
    if (it && it !== current) show(it, true);
  });

  renderTabs();
  renderChips();
  show(current, false);
})();
