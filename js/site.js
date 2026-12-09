/* Liam White Music — site behaviour. Content lives in content.js. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const SITE = window.SITE || {}, GIGS = window.GIGS || [], VIDEOS = window.VIDEOS || [], REVIEWS = window.TESTIMONIALS || [];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Header + nav ---------- */
  const header = $(".site-header");
  const onScroll = () => header && header.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const toggle = $(".nav-toggle");
  toggle?.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open);
  });
  const closeNav = () => { document.body.classList.remove("nav-open"); toggle?.setAttribute("aria-expanded", false); };
  $$(".nav a").forEach(a => a.addEventListener("click", closeNav));
  addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("nav-open")) { closeNav(); toggle?.focus(); } });

  /* ---------- Gigs ---------- */
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const parse = d => { const [y, m, day] = d.split("-").map(Number); return new Date(y, m - 1, day); };
  const upcoming = GIGS.map(g => ({ ...g, d: parse(g.date) }))
    .filter(g => g.d >= today)
    .sort((a, b) => a.d - b.d);
  const MONTH = d => d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const DOW = d => d.toLocaleDateString("en-GB", { weekday: "short" });
  const MON = d => d.toLocaleDateString("en-GB", { month: "short" });
  const isToday = d => d.getTime() === today.getTime();
  const TYPE = { band: "Band", buble: "Bublé", diamond: "Bublé & Diamond", piano: "Piano", quiz: "Quiz", private: "Event" };

  const icsText = s => String(s).replace(/\\/g, "\\\\").replace(/[,;]/g, m => "\\" + m).replace(/\n/g, "\\n");
  const ics = g => {
    const ymd = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    const end = new Date(g.d); end.setDate(end.getDate() + 1);
    const body = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Liam White Music//Gigs//EN", "BEGIN:VEVENT",
      `UID:${g.date}-${g.venue.replace(/\W+/g, "")}@liamwhitemusic`, `DTSTAMP:${ymd(new Date())}T000000Z`,
      `DTSTART;VALUE=DATE:${ymd(g.d)}`, `DTEND;VALUE=DATE:${ymd(end)}`,
      `SUMMARY:${icsText("Liam White — " + head(g))}`, `LOCATION:${icsText(g.venue + ", " + g.town)}`,
      `DESCRIPTION:${icsText((g.time ? "Starts " + g.time + ". " : "") + (g.tickets ? "Tickets: " + g.tickets : "Liam White Music"))}`,
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar;charset=utf-8" }));
    a.download = `liam-white-${g.date}.ics`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const head = g => g.title || g.venue;
  const sub = g => {
    const place = g.title ? g.venue + (g.town && !g.venue.includes(g.town) ? ", " + g.town : "") : (g.town && !g.venue.includes(g.town) ? g.town : "");
    return [place, g.time].filter(Boolean).join(" · ");
  };
  const gigRow = (g, i) => `
    <div class="gig reveal">
      <div class="gig__date"><b>${g.d.getDate()}</b><span>${DOW(g.d)}<br>${MON(g.d)}</span></div>
      <div class="gig__what">
        <strong>${esc(head(g))}${isToday(g.d) ? ' <span class="pill pill--today">Tonight</span>' : ""}</strong>
        <span>${esc(sub(g))}</span>
      </div>
      <div class="gig__actions">
        ${g.tickets ? `<a class="buy" href="${esc(g.tickets)}" target="_blank" rel="noopener">Tickets${g.price ? " " + esc(g.price) : ""}</a>` : ""}
        <button type="button" data-ics="${i}" aria-label="Add ${esc(head(g))} on ${g.d.toDateString()} to your calendar">+ Calendar</button>
      </div>
    </div>`;

  $$("[data-gigs]").forEach(el => {
    const limit = +el.dataset.gigs || Infinity;
    const list = upcoming.slice(0, limit);
    if (!list.length) {
      el.innerHTML = `<p class="gigs-empty">New dates are being booked right now. <a href="#enquire">Get in touch</a> to book Liam for your own event.</p>`;
      return;
    }
    let html = "", month = "";
    list.forEach((g, i) => {
      if (el.dataset.group !== undefined && MONTH(g.d) !== month) { month = MONTH(g.d); html += `<h3 class="gig-month">${month}</h3>`; }
      html += gigRow(g, i);
    });
    el.innerHTML = html;
    el.addEventListener("click", e => { const b = e.target.closest("[data-ics]"); if (b) ics(list[+b.dataset.ics]); });
  });
  $$("[data-gig-count]").forEach(el => el.textContent = upcoming.length);
  if (!upcoming.length) $$("[data-gig-line]").forEach(el => { el.textContent = el.dataset.empty; });

  // Hero "next show" chip
  const next = upcoming.find(g => g.featured) || upcoming[0];
  $$("[data-next-gig]").forEach(el => {
    if (!next) { el.remove(); return; }
    el.href = next.tickets || el.getAttribute("href");
    if (next.tickets) { el.target = "_blank"; el.rel = "noopener"; }
    el.innerHTML = `
      <span class="cal"><b>${next.d.getDate()}</b><i>${MON(next.d)}</i></span>
      <span class="label">${isToday(next.d) ? "Tonight" : next.featured ? "Spotlight show" : "Next show"}</span>
      <strong>${esc(head(next))}</strong>
      <small>${esc(sub(next) || next.venue)}${next.tickets ? " · Tickets on sale" : ""}</small>`;
  });

  // Featured (ticketed) show banner — only while it's upcoming
  const feat = upcoming.find(g => g.featured);
  $$("[data-featured]").forEach(el => {
    if (!feat) { el.remove(); return; }
    $("[data-f-when]", el).textContent = `${feat.d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}${feat.time ? " · " + feat.time : ""}`;
    $("[data-f-title]", el).textContent = head(feat);
    $("[data-f-where]", el).textContent = `${feat.venue}, ${feat.town}`;
    $("[data-f-price]", el).textContent = feat.price ? `Tickets ${feat.price}` : "";
    const a = $("[data-f-link]", el); if (feat.tickets) a.href = feat.tickets; else a.remove();
  });

  // Structured data so Google can show gigs in search results
  if (upcoming.length) {
    const s = document.createElement("script"); s.type = "application/ld+json";
    s.textContent = JSON.stringify(upcoming.slice(0, 30).map(g => ({
      "@context": "https://schema.org", "@type": "MusicEvent", name: `Liam White — ${head(g)}`, startDate: g.date,
      eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: { "@type": "Place", name: g.venue, address: { "@type": "PostalAddress", addressLocality: g.town, addressCountry: "GB" } },
      performer: { "@type": "MusicGroup", name: "Liam White & His Little Big Band" },
      ...(g.tickets ? { offers: { "@type": "Offer", url: g.tickets, ...(g.price ? { price: g.price.replace(/[^\d.]/g, ""), priceCurrency: "GBP" } : {}) } } : {})
    })));
    document.head.appendChild(s);
  }

  /* ---------- Videos (load YouTube only when clicked) ---------- */
  $$("[data-videos]").forEach(el => {
    const max = +el.dataset.videos || VIDEOS.length;
    el.innerHTML = VIDEOS.slice(0, max).map((v, i) => `
      <button type="button" class="video reveal" data-delay="${i % 3}" data-yt="${esc(v.id)}" aria-label="Play video: ${esc(v.title)}">
        <img src="https://i.ytimg.com/vi/${esc(v.id)}/${i === 0 ? "maxresdefault" : "hqdefault"}.jpg" alt="" loading="lazy"
             onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg'">
        <span class="play"><svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg></span>
        <span class="cap"><strong>${esc(v.title)}</strong><span>${esc(v.tag || "")}</span></span>
      </button>`).join("");
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-yt]"); if (!b || b.querySelector("iframe")) return;
      b.insertAdjacentHTML("beforeend", `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0" title="${b.getAttribute("aria-label")}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`);
    });
  });

  /* ---------- Reviews ---------- */
  $$("[data-reviews]").forEach(el => {
    const section = el.closest("section");
    if (!REVIEWS.length) { section?.remove(); $$('a[href="#reviews"]').forEach(a => a.remove()); return; }
    el.innerHTML = REVIEWS.map((r, i) => `
      <figure class="review reveal" data-delay="${i % 3}">
        <blockquote>${esc(r.quote)}</blockquote>
        <figcaption><b>${esc(r.name || "")}</b>${esc(r.event || "")}</figcaption>
      </figure>`).join("");
  });

  /* ---------- Build-your-band ---------- */
  const builder = $("[data-builder]");
  if (builder) {
    const ICON = {
      mic: '<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8 21h8"/>',
      bass: '<path d="M20.5 3.5l-8.2 8.2"/><path d="M18.5 2.5l3 3"/><path d="M12.3 11.7c-1.3-1-3.3-.8-4.3.5-.6.7-.6 1.6-1.6 2-1.4.5-3 1-3.2 2.7-.2 1.6 1.2 3.3 2.8 3.5 1.6.2 2.6-1.1 3-2.4.4-1.1 1.4-1.2 2.2-1.7 1.4-1 1.9-3.3 1.1-4.6z"/><path d="M8.5 15.5l1 1"/>',
      drums: '<ellipse cx="12" cy="10" rx="9" ry="3"/><path d="M3 10v6c0 1.7 4 3 9 3s9-1.3 9-3v-6M7 12.7v6M17 12.7v6M8 2l3.5 6.5M16 2l-3.5 6.5"/>',
      trumpet: '<path d="M2 12h12"/><path d="M14 8.5l7-3.5v14l-7-3.5z"/><path d="M5 12V8.5M8 12V8.5M11 12V8.5"/><path d="M3 12v3.5h9V12"/>',
      sax: '<path d="M13 2.5h4M15 2.5V14a5 5 0 0 1-10 0v-2.5"/><path d="M5 11.5h4v2.5a1 1 0 0 0 2 0"/><circle cx="15" cy="6.5" r=".6"/><circle cx="15" cy="9.5" r=".6"/>',
      trombone: '<path d="M2 9.5h14.5a2.5 2.5 0 0 1 0 5H6"/><path d="M2 14.5h4"/><path d="M19.5 7l2.5-2.5v15L19.5 17"/><path d="M5 9.5v5"/>'
    };
    const SEATS = {
      liam: { x: 50, y: 70, icon: "mic", name: "Liam", role: "Keys & vocals" },
      bass: { x: 22, y: 58, icon: "bass", name: "Bass", role: "Rhythm section" },
      drums: { x: 78, y: 58, icon: "drums", name: "Drums", role: "Rhythm section" },
      tpt: { x: 17, y: 25, icon: "trumpet", name: "Trumpet", role: "Horns" },
      sax: { x: 39, y: 22, icon: "sax", name: "Sax", role: "Horns" },
      tbn: { x: 61, y: 22, icon: "trombone", name: "Trombone", role: "Horns" },
      horn4: { x: 83, y: 25, icon: "sax", name: "Horn IV", role: "Full section" }
    };
    const LINEUPS = {
      1: { seats: ["liam"], name: "Solo piano set", desc: "Just Liam at the keys: jazz, swing, boogie woogie and soul. Made for drinks receptions, restaurants and wedding breakfasts. An acoustic and jazz guitar set is also available." },
      3: { seats: ["liam", "bass", "drums"], name: "The Liam White Trio", desc: "Keys and vocals with bass and drums. Easy listening by day and swing by night, at a volume that still lets everyone talk." },
      4: { seats: ["liam", "bass", "drums", "tpt"], name: "Four-piece", desc: "The trio plus a trumpet or saxophone: the first taste of that big-band brass." },
      5: { seats: ["liam", "bass", "drums", "tpt", "sax"], name: "Five-piece", desc: "Trumpet and sax together over the trio. Ideal for parties and jive nights." },
      6: { seats: ["liam", "bass", "drums", "tpt", "sax", "tbn"], name: "Six-piece", desc: "Trumpet, sax and trombone over the trio: a real horn section." },
      7: { seats: Object.keys(SEATS), name: "The Little Big Band", desc: "The full seven-piece with a live four-piece horn section. Rhythm & blues, swing and boogie woogie that keeps the dance floor full until the last song." }
    };
    const stage = $(".stage__seats", builder);
    stage.innerHTML = Object.entries(SEATS).map(([k, s]) => `
      <div class="seat" data-seat="${k}" style="left:${s.x}%;top:${s.y}%">
        <div class="spot"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[s.icon]}</svg></div>
        <b>${s.name}</b><small>${s.role}</small>
      </div>`).join("");
    const steps = $(".builder__steps", builder);
    steps.innerHTML = Object.keys(LINEUPS).map(n => `<button type="button" aria-pressed="false" data-n="${n}" aria-label="${n === "1" ? "Solo" : n + "-piece"}">${n}</button>`).join("");
    const set = n => {
      const L = LINEUPS[n];
      $$("button", steps).forEach(b => b.setAttribute("aria-pressed", b.dataset.n === String(n)));
      $$(".seat", stage).forEach(s => s.classList.toggle("on", L.seats.includes(s.dataset.seat)));
      $(".builder__name", builder).textContent = L.name;
      $(".builder__desc", builder).textContent = L.desc;
      $(".stage__count", builder).textContent = n === "1" || n === 1 ? "Solo" : `${n} musicians`;
      const pick = $("[data-lineup-link]", builder); if (pick) pick.dataset.lineup = L.name;
    };
    steps.addEventListener("click", e => { const b = e.target.closest("button"); if (b) set(b.dataset.n); });
    $("[data-lineup-link]", builder)?.addEventListener("click", e => {
      const f = $("#enquiry-form select[name=act]"); if (f) f.value = e.currentTarget.dataset.lineup;
    });
    set(7);
  }

  /* ---------- Gallery lightbox ---------- */
  const gal = $$("[data-gallery] button");
  if (gal.length) {
    const lb = document.createElement("div");
    lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo viewer");
    lb.innerHTML = `<img alt=""><button class="lb-close" aria-label="Close">✕</button><button class="lb-prev" aria-label="Previous photo">←</button><button class="lb-next" aria-label="Next photo">→</button>`;
    document.body.appendChild(lb);
    let idx = 0, last;
    const show = i => { idx = (i + gal.length) % gal.length; const b = gal[idx]; $("img", lb).src = b.dataset.full; $("img", lb).alt = $("img", b).alt; };
    const close = () => { lb.classList.remove("open"); last?.focus(); };
    gal.forEach((b, i) => b.addEventListener("click", () => { last = b; show(i); lb.classList.add("open"); $(".lb-close", lb).focus(); }));
    lb.addEventListener("click", e => {
      if (e.target.matches(".lb-next")) show(idx + 1);
      else if (e.target.matches(".lb-prev")) show(idx - 1);
      else if (e.target.matches(".lb-close") || e.target === lb) close();
    });
    addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(idx + 1); if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "Tab") {
        const f = $$("button", lb), i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
  }

  /* ---------- Enquiry form ---------- */
  const form = $("#enquiry-form");
  form?.addEventListener("submit", async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const status = $(".form-status", form);
    const lines = [
      `Name: ${data.name}`, `Email: ${data.email}`, `Phone: ${data.phone || "-"}`,
      `Occasion: ${data.occasion || "-"}`, `Date: ${data.date || "-"}`, `Venue / area: ${data.venue || "-"}`,
      `Interested in: ${data.act || "-"}`, "", data.message || ""
    ];
    if (SITE.formEndpoint) {
      status.textContent = "Sending…";
      try {
        const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
        if (!r.ok) throw 0;
        form.reset(); status.textContent = "Thank you. Liam will be in touch within 24 hours.";
      } catch { status.textContent = `Something went wrong. Please email ${SITE.email} directly.`; }
    } else {
      const subject = `Enquiry: ${data.occasion || "Booking"}${data.date ? " on " + data.date : ""}`;
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      status.textContent = "Your email app should open with everything filled in. Just press send.";
    }
  });
  // Pre-pick the occasion from links like weddings.html#enquire
  if (document.body.dataset.occasion && form) {
    const r = $(`input[name=occasion][value="${document.body.dataset.occasion}"]`, form); if (r) r.checked = true;
  }


  /* ---------- Phones: swipe-row dots + sticky call/book bar ---------- */
  $$("[data-swipe]").forEach(row => {
    const hint = row.nextElementSibling && row.nextElementSibling.classList.contains("swipe-hint") ? row.nextElementSibling : null;
    const dots = hint && $("i", hint);
    if (!dots) return;
    const update = () => {
      const kids = [...row.children]; if (!kids.length) return;
      const step = kids.length > 1 ? kids[1].offsetLeft - kids[0].offsetLeft : 1;
      const i = Math.min(kids.length - 1, Math.round(row.scrollLeft / step));
      [...dots.children].forEach((b, n) => b.classList.toggle("on", n === i));
    };
    dots.innerHTML = [...row.children].map(() => "<b></b>").join("");
    row.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  });

  if (SITE.phoneIntl) {
    const bar = document.createElement("nav");
    bar.className = "mbar"; bar.setAttribute("aria-label", "Quick contact");
    bar.innerHTML = '<a class="call" href="tel:' + SITE.phoneIntl + '" aria-label="Call Liam"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>Call</a><a class="book" href="#enquire">Check your date</a>';
    document.body.appendChild(bar);
    const enq = $("#enquire");
    let enqVisible = false;
    const tick = () => bar.classList.toggle("is-on", scrollY > innerHeight * .7 && !enqVisible && !document.body.classList.contains("nav-open"));
    if ("IntersectionObserver" in window && enq) new IntersectionObserver(([e]) => { enqVisible = e.isIntersecting; tick(); }, { threshold: .15 }).observe(enq);
    addEventListener("scroll", tick, { passive: true }); tick();
  }

  /* ---------- Reveal on scroll ---------- */
  const io = "IntersectionObserver" in window && new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  $$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
})();
