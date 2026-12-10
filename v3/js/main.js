(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const CFG = window.NOVITA_CONFIG || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobilni izbornik ---------- */
  const burger = $(".burger");
  const mnav = $("#mnav");
  const closeBtn = $(".mnav__close");
  function setMenu(open) {
    mnav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
    if (open) closeBtn.focus(); else burger.focus({ preventScroll: true });
  }
  burger.addEventListener("click", () => setMenu(true));
  closeBtn.addEventListener("click", () => setMenu(false));
  $$("a", mnav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mnav.classList.contains("is-open")) setMenu(false); });

  /* ---------- aktivna sekcija u navigaciji ---------- */
  const navLinks = $$(".nav a");
  const map = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.removeAttribute("aria-current"));
      const a = map.get(en.target.id);
      if (a) a.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  /* ---------- sticky donja traka (mobitel) ---------- */
  const mbar = $("[data-mbar]");
  const hero = $(".hero");
  const contact = $("#kontakt");
  let pastHero = false, inContact = false;
  const upd = () => mbar.classList.toggle("is-on", pastHero && !inContact);
  new IntersectionObserver(([en]) => { pastHero = !en.isIntersecting; upd(); }).observe(hero);
  new IntersectionObserver(([en]) => { inContact = en.isIntersecting; upd(); }, { threshold: 0.05 }).observe(contact);

  /* ---------- segmentirani prekidači ---------- */
  $$("[data-seg-group]").forEach((group) => {
    const tabs = $$('[role="tab"]', group);
    const select = (t, focus) => {
      tabs.forEach((x) => {
        const on = x === t;
        x.setAttribute("aria-selected", String(on));
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); select(tabs[(i + 1) % tabs.length], true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); select(tabs[(i - 1 + tabs.length) % tabs.length], true); }
      });
    });
  });

  /* ---------- TV: L-Banner se pojavljuje i nestaje ---------- */
  $$("[data-tv-loop]").forEach((tv) => {
    if (reduceMotion) { tv.classList.add("is-l"); return; }
    const delay = Number(tv.dataset.tvDelay || 0);
    let timer = null, on = false;
    const cycle = () => {
      on = !on;
      tv.classList.toggle("is-l", on);
      timer = setTimeout(cycle, on ? 4200 : 2600);
    };
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !timer) timer = setTimeout(cycle, 900 + delay);
      if (!en.isIntersecting && timer) { clearTimeout(timer); timer = null; }
    }, { threshold: 0.3 }).observe(tv);
  });

  /* ---------- CTA-ovi preselektiraju interes u formi ---------- */
  const form = $("[data-form]");
  const venue = $("[data-venue]");
  const msg = $("#f-poruka");
  const companyLabel = $("[data-label-company]");

  function setInteres(val) {
    const r = form.querySelector(`input[name="interes"][value="${val}"]`);
    if (r) r.checked = true;
    syncInteres();
  }
  function syncInteres() {
    const val = form.querySelector('input[name="interes"]:checked').value;
    venue.hidden = val !== "partnerstvo";
    companyLabel.textContent = val === "partnerstvo" ? "Naziv objekta" : "Tvrtka";
  }
  $$('input[name="interes"]', form).forEach((r) => r.addEventListener("change", syncInteres));

  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-interes]");
    if (!a) return;
    e.preventDefault();
    setInteres(a.dataset.interes);
    if (a.dataset.msg && !msg.value.trim()) msg.value = a.dataset.msg;
    contact.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    history.replaceState(null, "", "#kontakt");
    setTimeout(() => $("#f-ime").focus({ preventScroll: true }), reduceMotion ? 0 : 600);
  });

  const qp = new URLSearchParams(location.search).get("interes");
  if (qp) setInteres(qp); else syncInteres();

  /* ---------- forma ---------- */
  const status = $("[data-status]");
  const fields = {
    ime: { el: $("#f-ime"), err: $("#e-ime"), check: (v) => v.trim().length >= 2 || "Upišite ime i prezime." },
    email: { el: $("#f-email"), err: $("#e-email"), check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Upišite ispravnu e-mail adresu, npr. ime@tvrtka.hr." },
    privola: { el: form.querySelector('[name="privola"]'), err: $("#e-privola"), check: (_, el) => el.checked || "Potrebna je privola za obradu podataka da bismo mogli odgovoriti." }
  };
  Object.values(fields).forEach((f) => f.el.setAttribute("aria-describedby", f.err.id));

  function validate() {
    let first = null;
    Object.values(fields).forEach((f) => {
      const res = f.check(f.el.value, f.el);
      const bad = res !== true;
      f.err.textContent = bad ? res : "";
      f.el.setAttribute("aria-invalid", String(bad));
      if (bad && !first) first = f.el;
    });
    return first;
  }
  Object.values(fields).forEach((f) => {
    f.el.addEventListener(f.el.type === "checkbox" ? "change" : "blur", () => {
      if (f.el.getAttribute("aria-invalid") === "true") validate();
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form__status";
    status.textContent = "";
    const bad = validate();
    if (bad) {
      bad.focus();
      status.classList.add("is-err");
      status.textContent = "Provjerite označena polja.";
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    const labels = { oglasavanje: "Oglašavanje", partnerstvo: "Televizori za objekt", ostalo: "Ostalo" };

    if (CFG.FORM_ENDPOINT) {
      try {
        const res = await fetch(CFG.FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
        if (!res.ok) throw new Error();
        form.reset(); syncInteres();
        status.classList.add("is-ok");
        status.textContent = "Upit je poslan. Javit ćemo vam se isti radni dan.";
      } catch {
        status.classList.add("is-err");
        status.textContent = `Upit nije poslan. Pokušajte ponovno ili pišite na ${CFG.emailHR}.`;
      }
      return;
    }

    const lines = [
      `Interes: ${labels[data.interes] || data.interes}`,
      `Ime: ${data.ime}`,
      data.tvrtka && `${data.interes === "partnerstvo" ? "Objekt" : "Tvrtka"}: ${data.tvrtka}`,
      `E-mail: ${data.email}`,
      data.telefon && `Telefon: ${data.telefon}`,
      data.interes === "partnerstvo" && data.vrsta && `Vrsta objekta: ${data.vrsta}`,
      data.interes === "partnerstvo" && data.grad && `Grad: ${data.grad}`,
      data.interes === "partnerstvo" && data.broj && `Broj objekata: ${data.broj}`,
      "",
      data.poruka || ""
    ].filter((l) => l !== false && l !== undefined && l !== null && l !== "" || l === "");
    const subject = `Upit s weba: ${labels[data.interes] || "Općenito"}`;
    window.location.href = `mailto:${CFG.emailHR}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    status.classList.add("is-ok");
    status.textContent = "Otvorili smo vaš e-mail program s pripremljenom porukom. Pošaljite je i javit ćemo vam se.";
  });

  /* ---------- footer stupci: otvoreni na tabletu i desktopu ---------- */
  const mq = window.matchMedia("(min-width: 768px)");
  const syncF = () => $$("[data-fcol]").forEach((d) => { if (mq.matches) d.open = true; });
  syncF();
  mq.addEventListener("change", syncF);
})();
