(() => {
  "use strict";

  const STORAGE_KEY = "dextro_platform_v1";

  const GREETINGS = {
    en: "Akwaaba · Ghana (GHS)",
    tw: "Akwaaba · Yɛbɛboa wo",
    ga: "Ojekoo · Miishɛɛ",
    ee: "Woezɔ · Akpe na wò",
    ha: "Sannu · Maraba da zuwa",
  };

  const CATEGORY_GROUPS = [
    { id: "ALL", label: "All Categories" },
    { id: "Education", label: "A · Education & Counselling" },
    { id: "Services", label: "B · Household & Personal Services" },
    { id: "Repairs", label: "C · Device & Auto Repairs" },
  ];

  const SEED_PROVIDERS = [
    {
      id: "P-01", name: "Ama Mensah", initials: "AM", category: "A1 Private Tuition", group: "Education",
      archetype: "Session", uc: "UC-023", city: "Accra", modes: ["Virtual", "In-Person"],
      languages: ["English", "Twi"], tiers: ["V1", "V2", "V3"], rating: 4.9, reviews: 42,
      price: 120, unit: "hr", bandMin: 30, bandMax: 350, response: "12 min",
      match: "WASSCE Maths & Physics specialist · GES/NaCCA aligned · Free 15-min intro",
      sensitive: false, minorSafe: true, available: true,
    },
    {
      id: "P-02", name: "Kwame Boateng", initials: "KB", category: "A2 Home Schooling", group: "Education",
      archetype: "Programme", uc: "UC-024", city: "Tema", modes: ["Virtual", "In-Person", "Hybrid"],
      languages: ["English", "Twi"], tiers: ["V1", "V2", "V3"], rating: 4.8, reviews: 19,
      price: 150, unit: "hr", bandMin: 40, bandMax: 300, response: "25 min",
      match: "Lead tutor · Cambridge & NaCCA term plans · Monthly escrow instalments",
      sensitive: false, minorSafe: true, available: true,
    },
    {
      id: "P-03", name: "Esi Quartey", initials: "EQ", category: "A3 ESL", group: "Education",
      archetype: "Session", uc: "UC-025", city: "Cape Coast", modes: ["Virtual", "In-Person"],
      languages: ["English", "Ga"], tiers: ["V1", "V2", "V3"], rating: 4.9, reviews: 31,
      price: 95, unit: "hr", bandMin: 30, bandMax: 300, response: "10 min",
      match: "CEFR A1–C2 & IELTS prep · Speaking-first lessons · Low-data virtual room",
      sensitive: false, minorSafe: true, available: true,
    },
    {
      id: "P-04", name: "Yaw Osei", initials: "YO", category: "A4 Adult Education", group: "Education",
      archetype: "Programme", uc: "UC-026", city: "Kumasi", modes: ["Virtual", "In-Person"],
      languages: ["English", "Twi", "Hausa"], tiers: ["V1", "V2"], rating: 4.7, reviews: 24,
      price: 85, unit: "hr", bandMin: 30, bandMax: 300, response: "20 min",
      match: "Digital skills & second-chance WASSCE · Evening & weekend cohorts",
      sensitive: false, minorSafe: false, available: true,
    },
    {
      id: "P-05", name: "Dr. Akua Sarpong", initials: "AS", category: "A5 Counselling", group: "Education",
      archetype: "Session", uc: "UC-027", city: "Accra", modes: ["Virtual", "In-Person"],
      languages: ["English", "Twi"], tiers: ["V1", "V2", "V3"], rating: 5.0, reviews: 36,
      price: 260, unit: "50-min session", bandMin: 100, bandMax: 500, response: "18 min",
      match: "MSc Clinical Psychology · Supervised practice · Discreet billing & encrypted notes",
      sensitive: true, minorSafe: true, available: true,
    },
    {
      id: "P-06", name: "Kofi Addo Greens", initials: "KA", category: "B1 Landscape & Horticulture", group: "Services",
      archetype: "Quoted Job", uc: "UC-028", city: "Accra", modes: ["In-Person"],
      languages: ["English", "Twi"], tiers: ["V1", "V2", "V3"], rating: 4.8, reviews: 28,
      price: 240, unit: "day", bandMin: 100, bandMax: 500, response: "35 min",
      match: "Lawn design, irrigation & recurring care · EPA-compliant products only",
      sensitive: false, minorSafe: false, available: true,
    },
    {
      id: "P-07", name: "Nana Ama Beauty", initials: "NA", category: "B2 Salon & Barbering", group: "Services",
      archetype: "Appointment", uc: "UC-029", city: "Accra", modes: ["In-Person", "Home Visit"],
      languages: ["English", "Twi", "Ga"], tiers: ["V1", "V2", "V3"], rating: 4.9, reviews: 64,
      price: 160, unit: "service", bandMin: 30, bandMax: 800, response: "15 min",
      match: "Braids, natural hair & grooming · Allergy patch-test protocol included",
      sensitive: false, minorSafe: true, available: true,
    },
    {
      id: "P-08", name: "FreshFold Laundromat", initials: "FF", category: "B3 Laundry & Cleaning", group: "Services",
      archetype: "Custody Order", uc: "UC-030", city: "Accra", modes: ["Pickup & Return"],
      languages: ["English", "Twi", "Ga"], tiers: ["V1", "V3"], rating: 4.9, reviews: 112,
      price: 45, unit: "kg", bandMin: 15, bandMax: 100, response: "8 min",
      match: "Laundex heritage · Sealed bag tags · Separate pickup & return Rider legs",
      sensitive: false, minorSafe: false, available: true,
    },
    {
      id: "P-09", name: "Kojo Electrical & Plumbing", initials: "KE", category: "B4 Artisans", group: "Services",
      archetype: "Quoted Job", uc: "UC-031", city: "Tema", modes: ["In-Person"],
      languages: ["English", "Twi", "Ewe"], tiers: ["V1", "V2", "V3"], rating: 4.8, reviews: 47,
      price: 280, unit: "day", bandMin: 120, bandMax: 700, response: "14 min",
      match: "Energy Commission licensed · 6-mo electrical & 90-day plumbing warranty",
      sensitive: false, minorSafe: false, available: true,
    },
    {
      id: "P-10", name: "Abena Couture", initials: "AC", category: "B5 Fashion Designing", group: "Services",
      archetype: "Custody Order", uc: "UC-032", city: "Accra", modes: ["Studio", "Pickup & Return"],
      languages: ["English", "Twi"], tiers: ["V1", "V2"], rating: 4.9, reviews: 39,
      price: 450, unit: "garment", bandMin: 80, bandMax: 2500, response: "22 min",
      match: "Kente, bridal & custom tailoring · Fabric custody photos & deadline guarantee",
      sensitive: false, minorSafe: false, available: true,
    },
    {
      id: "P-11", name: "GlowCraft Cosmetics", initials: "GC", category: "B6 Beauticians & Products", group: "Services",
      archetype: "Appointment", uc: "UC-033", city: "Kumasi", modes: ["In-Person", "Delivery"],
      languages: ["English", "Twi"], tiers: ["V1", "V2"], rating: 4.7, reviews: 29,
      price: 180, unit: "service", bandMin: 30, bandMax: 800, response: "19 min",
      match: "FDA-registered skincare · Full ingredient disclosure · Makeup & nails",
      sensitive: false, minorSafe: false, available: true,
    },
    {
      id: "P-12", name: "Nurse Efua Mensah (EMT)", initials: "EM", category: "B7 Medical Services", group: "Services",
      archetype: "Appointment", uc: "UC-034", city: "Accra", modes: ["Home Visit", "Virtual"],
      languages: ["English", "Twi", "Ga"], tiers: ["V1", "V2", "V3"], rating: 5.0, reviews: 51,
      price: 220, unit: "visit", bandMin: 100, bandMax: 600, response: "9 min",
      match: "Licensed paramedic · Vitals, wound care & post-discharge · Non-emergency only",
      sensitive: true, minorSafe: true, available: true,
    },
    {
      id: "P-13", name: "ByteFix GH", initials: "BF", category: "C1 Device Repairs", group: "Repairs",
      archetype: "Custody Order", uc: "UC-035", city: "Accra", modes: ["Pickup & Return", "Drop-off"],
      languages: ["English", "Twi"], tiers: ["V1", "V2"], rating: 4.8, reviews: 73,
      price: 180, unit: "job", bandMin: 30, bandMax: 800, response: "11 min",
      match: "Phones & laptops · Sealed IMEI custody · No-personal-data-access pledge",
      sensitive: false, minorSafe: false, available: true,
    },
    {
      id: "P-14", name: "Tetteh Auto Fitters", initials: "TA", category: "C2 Auto Repairs", group: "Repairs",
      archetype: "Quoted Job", uc: "UC-036", city: "Accra", modes: ["Mobile Mechanic", "Garage", "Tow"],
      languages: ["English", "Ga", "Twi"], tiers: ["V1", "V2"], rating: 4.7, reviews: 44,
      price: 140, unit: "hr", bandMin: 50, bandMax: 400, response: "16 min",
      match: "Diagnostics, roadside jump-start & towing · OEM/aftermarket part receipts",
      sensitive: false, minorSafe: false, available: true,
    },
  ];

  function createSeedState() {
    return {
      role: "seeker",
      tab: "discover",
      lang: "en",
      lowData: false,
      largeText: false,
      search: "",
      catGroup: "ALL",
      modeFilter: "ALL",
      config: {
        commissionPct: 15,
        riderMin: 10,
        riderMax: 30,
      },
      dependants: [
        { id: "DEP-1", name: "Kofi Jr.", ageBand: "10–14 (Minor)", needs: "WASSCE prep, prefers Twi examples", guardianConsent: true },
      ],
      rewards: { points: 420, tier: "Silver", referralCode: "DEXTRO-AKW42" },
      providerProfile: {
        activeId: "P-08", // FreshFold default active provider
        rate: 45,
        available: true,
        checks: {
          ghanaCard: "Verified",
          location: "Verified",
          guarantor: "Verified (K. Owusu)",
          credential: "Verified (NIA/DVLA/Registry)",
          safeguarding: "Verified (V3)",
        },
      },
      riderProfile: {
        name: "Suleiman Ibrahim",
        vehicle: "Motorbike (GR-4482-25)",
        ratePerKm: 18,
        bandMin: 10,
        bandMax: 30,
        wallet: 142.80,
      },
      providers: SEED_PROVIDERS.map(p => ({ ...p })),
      bookings: [
        {
          id: "BK-1041",
          providerId: "P-08",
          providerName: "FreshFold Laundromat",
          category: "B3 Laundry & Cleaning",
          archetype: "Custody Order",
          mode: "Pickup & Return",
          seekerName: "Abena Serwaa",
          dependant: null,
          units: 5,
          unitLabel: "kg",
          unitPrice: 45,
          materials: 0,
          tip: 10,
          pickupKm: 4,
          returnKm: 4,
          riderRate: 18,
          status: "Confirmed", // Funding | Confirmed | In Progress | Ready | Completed | Disputed | Cancelled
          startCode: "4821",
          sealCode: "SL-9041",
          riderPickupStatus: "Assigned",
          riderReturnStatus: "Pending",
          createdAt: "Today, 09:40",
          notes: "White shirts separated, mild detergent please.",
          quoteAmount: null,
          reviewed: false,
        },
        {
          id: "BK-1042",
          providerId: "P-01",
          providerName: "Ama Mensah",
          category: "A1 Private Tuition",
          archetype: "Session",
          mode: "Virtual",
          seekerName: "Abena Serwaa",
          dependant: "Kofi Jr. (Minor · Guardian Consent ✓)",
          units: 2,
          unitLabel: "hr",
          unitPrice: 120,
          materials: 0,
          tip: 0,
          pickupKm: 0,
          returnKm: 0,
          riderRate: 0,
          status: "Completed",
          startCode: "7319",
          sealCode: null,
          riderPickupStatus: "N/A",
          riderReturnStatus: "N/A",
          createdAt: "Yesterday",
          notes: "Quadratic equations & past questions.",
          quoteAmount: null,
          reviewed: false,
        },
      ],
      ledger: [
        { id: "LDG-901", ref: "BK-1042", role: "Provider", label: "Ama Mensah · Session completed", gross: 240, commission: 36, passThrough: 0, net: 204, time: "Yesterday" },
      ],
      safetyAlerts: [],
      disputes: [],
      jobOffers: [
        { id: "JOB-01", title: "Private Tuition Teachers (All Subjects)", city: "Accra / Virtual", tiers: "V1 V2 V3", band: "GHS 30–350/hr", applicants: 14, status: "Open" },
        { id: "JOB-02", title: "Counsellors (Psychology Degree)", city: "Accra / Virtual", tiers: "V1 V2 V3", band: "GHS 100–500/session", applicants: 6, status: "Open" },
        { id: "JOB-03", title: "Electricians, Plumbers & Carpenters", city: "Tema / Kumasi", tiers: "V1 V2 V3", band: "GHS 120–700/day", applicants: 9, status: "Open" },
        { id: "JOB-04", title: "Phone & Laptop Repairers / IT", city: "Accra", tiers: "V1 V2", band: "GHS 30–800/job", applicants: 11, status: "Open" },
        { id: "JOB-05", title: "Qualified Auto-Mechanics (Fitters)", city: "Accra / Takoradi", tiers: "V1 V2", band: "GHS 50–400/hr", applicants: 5, status: "Open" },
        { id: "JOB-06", title: "Licensed Paramedics (Home Visits)", city: "Accra", tiers: "V1 V2 V3", band: "GHS 100–600/visit", applicants: 3, status: "Pending Compliance" },
      ],
      applicants: [
        { id: "APP-1", name: "Daniel Adjei", role: "Electrician", stage: "Assessment" },
        { id: "APP-2", name: "Miriam Ofori", role: "Counsellor (BSc Psych)", stage: "V1–V3 Onboarding" },
        { id: "APP-3", name: "Ibrahim Tanko", role: "Auto-Mechanic", stage: "Applied" },
      ],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return createSeedState();
  }

  let state = loadState();
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function ghs(n) { return `GHS ${Number(n || 0).toFixed(2)}`; }

  const toastEl = document.getElementById("toast");
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  const mainRoot = document.getElementById("main-root");
  const navEl = document.getElementById("sidebar-nav");
  const modalRoot = document.getElementById("modal-root");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  function openModal(title, html, onBind) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalRoot.hidden = false;
    if (onBind) onBind(modalBody);
  }
  function closeModal() { modalRoot.hidden = true; }

  document.getElementById("modal-close").addEventListener("click", closeModal);
  modalRoot.addEventListener("click", (e) => { if (e.target === modalRoot) closeModal(); });

  const ROLE_TABS = {
    seeker: [
      { id: "discover", label: "Discover & Book" },
      { id: "bookings", label: "My Bookings", count: () => state.bookings.filter(b => b.status !== "Cancelled").length },
      { id: "household", label: "Household & Guardians" },
      { id: "rewards", label: "Rewards & Referrals" },
      { id: "careers", label: "Job Offers" },
    ],
    provider: [
      { id: "orders", label: "Funded Orders", count: () => state.bookings.filter(b => ["Confirmed", "In Progress", "Ready"].includes(b.status)).length },
      { id: "listing", label: "Listing & Pricing Band" },
      { id: "verification", label: "V1–V3 Verification" },
      { id: "wallet", label: "Earnings & Ledger" },
    ],
    rider: [
      { id: "dispatch", label: "Dispatch Legs", count: () => state.bookings.filter(b => b.archetype === "Custody Order" && b.status !== "Cancelled").length },
      { id: "rider-profile", label: "Rate & V1 Checks" },
    ],
    admin: [
      { id: "safety", label: "Safety Desk (SOS)", count: () => state.safetyAlerts.filter(a => a.status === "Open").length, alert: true },
      { id: "disputes", label: "Disputes & Assurance", count: () => state.disputes.filter(d => d.status === "Open").length, alert: true },
      { id: "talent", label: "Job Offers & Pipeline" },
      { id: "config", label: "Platform Config" },
    ],
  };

  function setRole(role) {
    state.role = role;
    state.tab = ROLE_TABS[role][0].id;
    save();
    closeMobile();
    render();
  }

  function closeMobile() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("backdrop").classList.remove("open");
  }

  function calcTotals(b) {
    const labour = (b.quoteAmount != null ? b.quoteAmount : b.units * b.unitPrice);
    const riderLegs = b.archetype === "Custody Order" ? (b.pickupKm + b.returnKm) * b.riderRate : 0;
    const total = labour + riderLegs + (b.materials || 0) + (b.tip || 0);
    const pComm = labour * (state.config.commissionPct / 100);
    const rComm = riderLegs * (state.config.commissionPct / 100);
    return {
      labour,
      riderLegs,
      total,
      pComm,
      rComm,
      providerNet: labour - pComm + (b.materials || 0) + (b.tip || 0),
      riderNet: riderLegs - rComm,
    };
  }

  function statusChip(st) {
    const m = {
      "Funding": "chip-info",
      "Confirmed": "chip-accent",
      "In Progress": "chip-gold",
      "Ready": "chip-info",
      "Completed": "chip-ok",
      "Disputed": "chip-danger",
      "Cancelled": "chip",
    };
    return `<span class="chip ${m[st] || ""}">${esc(st)}</span>`;
  }

  // ---------- SEEKER VIEWS ----------
  function renderDiscover() {
    const q = state.search.trim().toLowerCase();
    const list = state.providers.filter(p => {
      if (!p.available) return false;
      if (state.catGroup !== "ALL" && p.group !== state.catGroup) return false;
      if (state.modeFilter !== "ALL" && !p.modes.some(m => m.toLowerCase().includes(state.modeFilter.toLowerCase()))) return false;
      if (q) {
        const hay = `${p.name} ${p.category} ${p.city} ${p.match} ${p.languages.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return `
      <div class="hero">
        <div>
          <h1>Trusted help, protected by escrow.</h1>
          <p>Book verified tutors, counsellors, artisans, stylists, paramedics, repairers &amp; laundry — funds move only on verified check-ins, handoffs, and milestones.</p>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><strong>V1–V3</strong><span>Guarantor-backed</span></div>
          <div class="hero-stat"><strong>14</strong><span>Categories</span></div>
          <div class="hero-stat"><strong>${state.config.commissionPct}%</strong><span>Earner commission</span></div>
        </div>
      </div>

      <div class="toolbar">
        <input id="search-input" class="input grow" type="search" placeholder="Search tutor, electrician, Twi, Accra, phone repair…" value="${esc(state.search)}" />
        <select id="cat-group" class="select" aria-label="Filter category group">
          ${CATEGORY_GROUPS.map(g => `<option value="${g.id}" ${state.catGroup === g.id ? "selected" : ""}>${esc(g.label)}</option>`).join("")}
        </select>
        <select id="mode-filter" class="select" aria-label="Filter delivery mode">
          <option value="ALL" ${state.modeFilter === "ALL" ? "selected" : ""}>All Modes</option>
          <option value="Virtual" ${state.modeFilter === "Virtual" ? "selected" : ""}>Virtual</option>
          <option value="In-Person" ${state.modeFilter === "In-Person" ? "selected" : ""}>In-Person / Home</option>
          <option value="Pickup" ${state.modeFilter === "Pickup" ? "selected" : ""}>Pickup &amp; Return</option>
        </select>
      </div>

      <div class="grid-3">
        ${list.map(p => `
          <article class="card provider-card">
            <div class="provider-banner">
              <span>${esc(p.category)}</span>
              <span class="chip chip-accent">${esc(p.archetype)}</span>
            </div>
            <div class="provider-top">
              <span class="avatar">${esc(p.initials)}</span>
              <div>
                <div class="provider-name">${esc(p.name)}</div>
                <div class="provider-sub">★ ${p.rating} (${p.reviews}) · ${esc(p.city)} · ${esc(p.response)}</div>
              </div>
            </div>
            <div class="chips">
              ${p.tiers.map(t => `<span class="chip chip-ok">${esc(t)}</span>`).join("")}
              ${p.languages.map(l => `<span class="chip">${esc(l)}</span>`).join("")}
              ${p.sensitive ? `<span class="chip chip-info">Discreet</span>` : ""}
            </div>
            <div class="match-note">${esc(p.match)}</div>
            <div class="provider-price">
              <div>
                <span class="price-val">GHS ${p.price}</span>
                <span class="price-unit">/ ${esc(p.unit)}</span>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-book="${esc(p.id)}">
                ${p.archetype === "Quoted Job" ? "Request Quote" : "Book"}
              </button>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderBookings() {
    if (!state.bookings.length) {
      return `<div class="card empty">No bookings yet. Go to Discover &amp; Book to create an escrow-protected booking.</div>`;
    }
    const steps = ["Confirmed", "In Progress", "Ready", "Completed"];
    return `
      <div class="page-head">
        <div>
          <h1>My Bookings</h1>
          <p>Track escrow status, reveal your 4-digit start code, book return legs, review, or raise Assurance claims.</p>
        </div>
        <button type="button" class="btn btn-primary" data-goto-tab="discover">+ New Booking</button>
      </div>
      <div class="grid-2">
        ${state.bookings.map(b => {
          const t = calcTotals(b);
          const curIdx = steps.indexOf(b.status);
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                <span style="font-size:12px;font-weight:700;color:var(--accent);">${esc(b.id)} · ${esc(b.archetype)}</span>
                ${statusChip(b.status)}
              </div>
              <h3 style="margin:0 0 2px;font-size:16px;">${esc(b.providerName)}</h3>
              <div style="font-size:12.5px;color:var(--muted);margin-bottom:8px;">
                ${esc(b.category)} · ${esc(b.mode)} · ${esc(b.createdAt)}
                ${b.dependant ? `<br/><strong>Dependant:</strong> ${esc(b.dependant)}` : ""}
              </div>

              <div class="timeline">
                ${steps.map((s, i) => `
                  <span class="tl-step ${b.status === "Completed" || i < curIdx ? "done" : (i === curIdx ? "current" : "")}">${esc(s)}</span>
                `).join("")}
              </div>

              <div class="summary-box">
                <div class="sum-row"><span>Escrow Total</span><strong>${ghs(t.total)}</strong></div>
                <div class="sum-row"><span>Start Code (give Provider at arrival)</span><strong>${esc(b.startCode)}</strong></div>
                ${b.sealCode ? `<div class="sum-row"><span>Tamper-Seal Code</span><strong>${esc(b.sealCode)}</strong></div>` : ""}
                ${b.archetype === "Custody Order" ? `<div class="sum-row"><span>Rider Legs</span><span>Pickup: ${esc(b.riderPickupStatus)} · Return: ${esc(b.riderReturnStatus)}</span></div>` : ""}
              </div>

              <div class="chips" style="margin-top:8px;">
                ${b.status === "Ready" && b.archetype === "Custody Order" && b.riderReturnStatus === "Pending"
                  ? `<button type="button" class="btn btn-primary btn-sm" data-book-return="${esc(b.id)}">Book Return Rider</button>` : ""}
                ${(b.status === "In Progress" || b.status === "Ready")
                  ? `<button type="button" class="btn btn-primary btn-sm" data-complete-booking="${esc(b.id)}">Confirm Completion (Release Escrow)</button>` : ""}
                ${b.status === "Completed" && !b.reviewed
                  ? `<button type="button" class="btn btn-sm" data-review-booking="${esc(b.id)}">Rate &amp; Review</button>` : ""}
                ${["Confirmed", "In Progress", "Ready"].includes(b.status)
                  ? `<button type="button" class="btn btn-sm" data-dispute-booking="${esc(b.id)}">Dispute / Assurance</button>` : ""}
                ${b.status === "Confirmed"
                  ? `<button type="button" class="btn btn-sm" data-cancel-booking="${esc(b.id)}">Cancel</button>` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderHousehold() {
    return `
      <div class="page-head">
        <div>
          <h1>Household, Dependants &amp; Guardian Consent</h1>
          <p>Minors (&lt;18) cannot hold independent accounts or book alone (Rule R-06). Every minor service requires recorded guardian consent.</p>
        </div>
        <button type="button" class="btn btn-primary" id="add-dep-btn">+ Add Dependant</button>
      </div>
      <div class="grid-2">
        ${state.dependants.map(d => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong>${esc(d.name)}</strong>
              <span class="chip ${d.guardianConsent ? "chip-ok" : "chip-danger"}">${d.guardianConsent ? "Guardian Consent ✓" : "Consent Needed"}</span>
            </div>
            <div style="font-size:13px;color:var(--muted);">${esc(d.ageBand)}</div>
            <p style="font-size:13px;margin:8px 0 0;">${esc(d.needs)}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderRewards() {
    const shareUrl = `https://johnkup1.github.io/dextro-spec/?ref=${state.rewards.referralCode}`;
    return `
      <div class="page-head">
        <div>
          <h1>Rewards, Packages &amp; Referrals</h1>
          <p>Dextro-funded loyalty points never reduce Provider earnings. Share your link to earn credits after a friend's first completed booking.</p>
        </div>
      </div>
      <div class="grid-3" style="margin-bottom:16px;">
        <div class="card kpi"><div class="label">Loyalty Balance</div><div class="val">${state.rewards.points} pts</div><div class="sub">Worth GHS ${(state.rewards.points * 0.1).toFixed(2)}</div></div>
        <div class="card kpi"><div class="label">Member Tier</div><div class="val">${esc(state.rewards.tier)}</div><div class="sub">Priority support &amp; free reschedule</div></div>
        <div class="card kpi"><div class="label">Referral Code</div><div class="val" style="font-size:18px;">${esc(state.rewards.referralCode)}</div><div class="sub"><button type="button" class="btn btn-sm" id="copy-ref-btn">Copy Invite Link</button></div></div>
      </div>
      <div class="card">
        <h3>Share Your Invite Link</h3>
        <input class="input" style="width:100%;margin-top:6px;" readonly value="${esc(shareUrl)}" />
      </div>
    `;
  }

  function renderCareersPublic() {
    return `
      <div class="page-head">
        <div>
          <h1>Dextro Job Offers</h1>
          <p>Recruiting skilled professionals across every category. Accepted applicants move straight into V1–V3 verification (UC-005).</p>
        </div>
      </div>
      <div class="grid-2">
        ${state.jobOffers.map(j => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="chip chip-ok">${esc(j.status)}</span>
              <span class="chip chip-accent">${esc(j.tiers)}</span>
            </div>
            <h3>${esc(j.title)}</h3>
            <p style="font-size:13px;color:var(--muted);margin:4px 0 10px;">${esc(j.city)} · Typical band: ${esc(j.band)} (not guaranteed) · ${j.applicants} applicants</p>
            <button type="button" class="btn btn-primary btn-sm" data-apply-job="${esc(j.id)}">Apply Now</button>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ---------- PROVIDER VIEWS ----------
  function renderProviderOrders() {
    const active = state.bookings.filter(b => b.status !== "Cancelled");
    return `
      <div class="page-head">
        <div>
          <h1>Incoming Escrow-Funded Orders</h1>
          <p>Rule R-03: Bookings appear here only after Seeker payment has cleared into Escrow.</p>
        </div>
        <button type="button" class="btn" id="lone-worker-btn">Lone-Worker Check-In ✓</button>
      </div>
      <div class="grid-2">
        ${active.map(b => {
          const t = calcTotals(b);
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="color:var(--accent);">${esc(b.id)} · ${esc(b.providerName)}</strong>
                ${statusChip(b.status)}
              </div>
              <div style="font-size:13px;color:var(--muted);margin-bottom:8px;">Seeker: ${esc(b.seekerName)} · ${esc(b.mode)} · Net Payout: <strong>${ghs(t.providerNet)}</strong></div>
              <p style="font-size:13px;margin:0 0 10px;">${esc(b.notes)}</p>
              <div class="chips">
                ${b.status === "Confirmed" ? `<button type="button" class="btn btn-primary btn-sm" data-checkin="${esc(b.id)}">Enter Start Code &amp; Start</button>` : ""}
                ${b.status === "In Progress" && b.archetype === "Custody Order" ? `<button type="button" class="btn btn-primary btn-sm" data-mark-ready="${esc(b.id)}">Mark Ready for Return</button>` : ""}
                ${b.status === "In Progress" && b.archetype !== "Custody Order" ? `<button type="button" class="btn btn-primary btn-sm" data-complete-booking="${esc(b.id)}">Finish &amp; Notify Seeker</button>` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderProviderListing() {
    const p = state.providers.find(x => x.id === state.providerProfile.activeId) || state.providers[0];
    return `
      <div class="page-head">
        <div>
          <h1>Listing &amp; Band-Enforced Pricing (UC-006)</h1>
          <p>Server-side rules reject prices outside your category band. Existing funded bookings are never affected.</p>
        </div>
      </div>
      <div class="card" style="max-width:560px;">
        <div class="field">
          <label for="prov-select">Active Provider Profile</label>
          <select id="prov-select" class="select">
            ${state.providers.map(x => `<option value="${x.id}" ${x.id === p.id ? "selected" : ""}>${esc(x.name)} — ${esc(x.category)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="prov-rate">Your Rate (GHS / ${esc(p.unit)})</label>
          <input id="prov-rate" type="number" class="input" value="${p.price}" />
          <div class="hint ok">Valid band: GHS ${p.bandMin} – ${p.bandMax} / ${esc(p.unit)}</div>
        </div>
        <label class="toggle-row" style="margin-bottom:14px;">
          <input type="checkbox" id="prov-avail" ${p.available ? "checked" : ""} />
          <span>Visible in Discovery (uncheck for vacation pause)</span>
        </label>
        <button type="button" class="btn btn-primary" id="save-listing-btn">Save Listing</button>
      </div>
    `;
  }

  function renderProviderVerification() {
    const c = state.providerProfile.checks;
    const rows = [
      ["V1", "Ghana Card + Live Selfie", c.ghanaCard, "Mandatory for all Providers & Riders"],
      ["V1", "Location-Identity Proof", c.location, "Fixed operating address verification"],
      ["V1", "Mandatory Guarantor", c.guarantor, "Never waived; permanent immutable record"],
      ["V2", "Category Credentials / Bench Test", c.credential, "Verified at source registry where available"],
      ["V3", "Safeguarding & Clearance", c.safeguarding, "Required for minors, homes, clinical & counselling"],
    ];
    return `
      <div class="page-head"><div><h1>Tiered Verification Checklist (UC-001)</h1><p>Tiers compound and never substitute for one another.</p></div></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Tier</th><th>Check</th><th>Status</th><th>Rule</th></tr></thead>
          <tbody>
            ${rows.map(r => `<tr><td><span class="chip chip-ok">${r[0]}</span></td><td><strong>${r[1]}</strong></td><td>${r[2]}</td><td style="color:var(--muted);">${r[3]}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderWallet() {
    const netTotal = state.ledger.reduce((s, r) => s + r.net, 0);
    const commTotal = state.ledger.reduce((s, r) => s + r.commission, 0);
    return `
      <div class="page-head"><div><h1>Earnings &amp; Append-Only Ledger (UC-018)</h1><p>${state.config.commissionPct}% commission is deducted at release from earner share only — never on pass-through materials or tips.</p></div></div>
      <div class="grid-3" style="margin-bottom:16px;">
        <div class="card kpi"><div class="label">Total Net Paid</div><div class="val">${ghs(netTotal)}</div><div class="sub">Mobile money target &lt; 15 min</div></div>
        <div class="card kpi"><div class="label">Total Commission</div><div class="val">${ghs(commTotal)}</div><div class="sub">${state.config.commissionPct}% earner fee</div></div>
        <div class="card kpi"><div class="label">Entries</div><div class="val">${state.ledger.length}</div><div class="sub">Immutable ledger</div></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Ref</th><th>Role</th><th>Description</th><th>Gross</th><th>Commission</th><th>Net Payout</th></tr></thead>
          <tbody>
            ${state.ledger.map(l => `
              <tr>
                <td><code>${esc(l.ref)}</code></td>
                <td><span class="chip chip-accent">${esc(l.role)}</span></td>
                <td>${esc(l.label)}</td>
                <td>${ghs(l.gross)}</td>
                <td>−${ghs(l.commission)}</td>
                <td><strong>${ghs(l.net)}</strong></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  // ---------- RIDER VIEWS ----------
  function renderRiderDispatch() {
    const legs = state.bookings.filter(b => b.archetype === "Custody Order" && b.status !== "Cancelled");
    return `
      <div class="page-head">
        <div>
          <h1>Courier Dispatch Legs (UC-016)</h1>
          <p>Rule R-09: Each pickup &amp; return leg pays immediately on verified handoff — independent of later Provider quality disputes.</p>
        </div>
        <div class="chip chip-ok" style="padding:7px 12px;font-size:13px;">Wallet: ${ghs(state.riderProfile.wallet)}</div>
      </div>
      <div class="grid-2">
        ${legs.length ? legs.map(b => {
          const pFee = b.pickupKm * b.riderRate;
          const rFee = b.returnKm * b.riderRate;
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                <strong style="color:var(--accent);">${esc(b.id)} · ${esc(b.providerName)}</strong>
                <span class="chip chip-info">Seal: ${esc(b.sealCode || "N/A")}</span>
              </div>
              <div style="font-size:13px;color:var(--muted);margin-bottom:10px;">
                Pickup leg: ${b.pickupKm} km (${ghs(pFee)}) — <strong>${esc(b.riderPickupStatus)}</strong><br/>
                Return leg: ${b.returnKm} km (${ghs(rFee)}) — <strong>${esc(b.riderReturnStatus)}</strong>
              </div>
              <div class="chips">
                ${b.riderPickupStatus !== "Completed"
                  ? `<button type="button" class="btn btn-primary btn-sm" data-rider-pickup="${esc(b.id)}">Confirm Pickup Handoff (+${ghs(pFee * (1 - state.config.commissionPct / 100))})</button>` : ""}
                ${b.riderReturnStatus === "Booked"
                  ? `<button type="button" class="btn btn-primary btn-sm" data-rider-return="${esc(b.id)}">Confirm Return Delivery (+${ghs(rFee * (1 - state.config.commissionPct / 100))})</button>` : ""}
              </div>
            </div>
          `;
        }).join("") : `<div class="card empty">No custody orders waiting for courier legs.</div>`}
      </div>
    `;
  }

  function renderRiderProfile() {
    const r = state.riderProfile;
    return `
      <div class="page-head"><div><h1>Rider Rate &amp; V1 Checks (UC-002)</h1><p>Per-km rate is strictly enforced inside the GHS ${state.config.riderMin}–${state.config.riderMax}/km band.</p></div></div>
      <div class="card" style="max-width:520px;">
        <p style="margin-top:0;"><strong>${esc(r.name)}</strong> · ${esc(r.vehicle)}</p>
        <div class="field">
          <label for="rider-rate-input">Per-km Rate (GHS)</label>
          <input id="rider-rate-input" type="number" class="input" value="${r.ratePerKm}" />
          <div class="hint ok">Valid band: GHS ${state.config.riderMin}–${state.config.riderMax}/km</div>
        </div>
        <button type="button" class="btn btn-primary" id="save-rider-rate-btn">Save Rate</button>
      </div>
    `;
  }

  // ---------- ADMIN / SAFETY VIEWS ----------
  function renderSafetyDesk() {
    return `
      <div class="page-head"><div><h1>Safety Desk &amp; SOS Queue (UC-015)</h1><p>All SOS alerts, silent alarms, and lone-worker flags appear here for immediate triage.</p></div></div>
      ${state.safetyAlerts.length ? `
        <div class="grid-2">
          ${state.safetyAlerts.map(a => `
            <div class="card" style="border-color:var(--danger);">
              <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                <span class="chip chip-danger">${esc(a.type)}</span>
                <span class="chip ${a.status === "Open" ? "chip-danger" : "chip-ok"}">${esc(a.status)}</span>
              </div>
              <p style="margin:6px 0;font-size:13.5px;"><strong>${esc(a.user)}</strong> — ${esc(a.detail)}</p>
              <div style="font-size:12px;color:var(--muted);margin-bottom:8px;">${esc(a.time)}</div>
              ${a.status === "Open" ? `<button type="button" class="btn btn-sm" data-resolve-sos="${esc(a.id)}">Mark Resolved</button>` : ""}
            </div>
          `).join("")}
        </div>
      ` : `<div class="card empty">All clear — zero active SOS alerts. Click the red <strong>SOS</strong> button in the header to test the live escalation queue.</div>`}
    `;
  }

  function renderDisputes() {
    return `
      <div class="page-head"><div><h1>Disputes &amp; Dextro Assurance (UC-017 / UC-019)</h1><p>Refund-first Assurance compensates Seekers immediately from the reserve; fault investigation follows separately.</p></div></div>
      ${state.disputes.length ? `
        <div class="grid-2">
          ${state.disputes.map(d => `
            <div class="card">
              <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                <strong>${esc(d.id)} · ${esc(d.bookingId)}</strong>
                <span class="chip ${d.status === "Open" ? "chip-danger" : "chip-ok"}">${esc(d.status)}</span>
              </div>
              <p style="font-size:13.5px;margin:4px 0 8px;"><strong>${esc(d.kind)}:</strong> ${esc(d.reason)}</p>
              ${d.status === "Open" ? `<button type="button" class="btn btn-primary btn-sm" data-resolve-dispute="${esc(d.id)}">Approve Refund-First &amp; Close</button>` : ""}
            </div>
          `).join("")}
        </div>
      ` : `<div class="card empty">No open disputes or Assurance claims.</div>`}
    `;
  }

  function renderAdminTalent() {
    const stages = ["Applied", "Assessment", "Offer", "V1–V3 Onboarding"];
    return `
      <div class="page-head">
        <div><h1>Job Offers &amp; Talent Pipeline (UC-004 / UC-005)</h1><p>Move applicants across stages. No shortcut ever bypasses V1–V3 verification.</p></div>
        <button type="button" class="btn btn-primary" id="new-job-btn">+ Publish Job Offer</button>
      </div>
      <div class="table-wrap" style="margin-bottom:18px;">
        <table>
          <thead><tr><th>Applicant</th><th>Role</th><th>Stage</th><th>Action</th></tr></thead>
          <tbody>
            ${state.applicants.map(a => {
              const i = stages.indexOf(a.stage);
              const next = stages[i + 1];
              return `
                <tr>
                  <td><strong>${esc(a.name)}</strong></td>
                  <td>${esc(a.role)}</td>
                  <td><span class="chip chip-accent">${esc(a.stage)}</span></td>
                  <td>${next ? `<button type="button" class="btn btn-sm" data-advance-app="${esc(a.id)}">Move to ${esc(next)} →</button>` : `<span class="chip chip-ok">Ready</span>`}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderAdminConfig() {
    return `
      <div class="page-head"><div><h1>Platform Configuration (UC-037)</h1><p>Changes apply to new calculations and engagements only — never retroactively to funded bookings.</p></div></div>
      <div class="card" style="max-width:480px;">
        <div class="field">
          <label for="cfg-comm">Platform Commission (%)</label>
          <input id="cfg-comm" type="number" min="0" max="40" class="input" value="${state.config.commissionPct}" />
        </div>
        <div class="grid-2">
          <div class="field"><label for="cfg-rmin">Rider Min (GHS/km)</label><input id="cfg-rmin" type="number" class="input" value="${state.config.riderMin}" /></div>
          <div class="field"><label for="cfg-rmax">Rider Max (GHS/km)</label><input id="cfg-rmax" type="number" class="input" value="${state.config.riderMax}" /></div>
        </div>
        <button type="button" class="btn btn-primary" id="save-cfg-btn">Save Config</button>
      </div>
    `;
  }

  // ---------- BOOKING MODAL ----------
  function openBookingModal(providerId) {
    const p = state.providers.find(x => x.id === providerId);
    if (!p) return;
    const isMedical = p.uc === "UC-034";
    const isCounselling = p.uc === "UC-027";
    const isCustody = p.archetype === "Custody Order";
    const isQuoted = p.archetype === "Quoted Job";

    const html = `
      ${isMedical ? `<div class="callout callout-danger"><strong>Emergency Triage Check (UC-034):</strong> Chest pain, severe bleeding, breathing difficulty, stroke signs, or seizures? <strong>Call 112 immediately.</strong> Dextro is non-emergency care only.</div>` : ""}
      ${isCounselling ? `<div class="callout callout-info"><strong>Confidential Care (UC-027):</strong> Sessions are never recorded. Statements appear neutrally as <em>"Dextro Services"</em>. In acute crisis, call 112 or tap SOS.</div>` : ""}

      <div style="margin-bottom:12px;">
        <strong>${esc(p.name)}</strong> · ${esc(p.category)}<br/>
        <span style="font-size:12.5px;color:var(--muted);">Band: GHS ${p.bandMin}–${p.bandMax} / ${esc(p.unit)} · ${esc(p.tiers.join(" "))} Verified</span>
      </div>

      <div class="grid-2">
        <div class="field">
          <label for="bk-mode">Delivery Mode</label>
          <select id="bk-mode" class="select">${p.modes.map(m => `<option value="${esc(m)}">${esc(m)}</option>`).join("")}</select>
        </div>
        <div class="field">
          <label for="bk-units">${isQuoted ? "Estimated Units" : `Units (${esc(p.unit)})`}</label>
          <input id="bk-units" type="number" min="1" value="${isCustody ? 5 : 2}" class="input" />
        </div>
      </div>

      ${p.minorSafe ? `
        <div class="field">
          <label for="bk-dep">Who is this service for?</label>
          <select id="bk-dep" class="select">
            <option value="">Myself (Adult)</option>
            ${state.dependants.map(d => `<option value="${esc(d.name)} (${esc(d.ageBand)})">${esc(d.name)} — ${esc(d.ageBand)}</option>`).join("")}
          </select>
        </div>
        <label class="toggle-row" id="guardian-wrap" style="display:none;margin-bottom:12px;color:var(--text);">
          <input type="checkbox" id="bk-guardian" />
          <span>I confirm I am the parent/legal guardian consenting to this service (Rule R-06).</span>
        </label>
      ` : ""}

      ${isCustody ? `
        <div class="grid-2">
          <div class="field"><label for="bk-pkm">Pickup Rider Distance (km)</label><input id="bk-pkm" type="number" min="0" value="4" class="input" /></div>
          <div class="field"><label for="bk-rkm">Return Rider Distance (km)</label><input id="bk-rkm" type="number" min="0" value="4" class="input" /></div>
        </div>
      ` : ""}

      <div class="grid-2">
        <div class="field"><label for="bk-mat">Materials Pass-Through (GHS, 0% fee)</label><input id="bk-mat" type="number" min="0" value="0" class="input" /></div>
        <div class="field"><label for="bk-tip">Optional Tip (GHS, 100% to earner)</label><input id="bk-tip" type="number" min="0" value="0" class="input" /></div>
      </div>

      <div class="field">
        <label for="bk-notes">Instructions / Problem Description</label>
        <textarea id="bk-notes" class="textarea" placeholder="Add goals, landmark directions, allergies, or fault symptoms…"></textarea>
      </div>

      <div class="summary-box" id="bk-summary"></div>

      <button type="button" class="btn btn-primary" style="width:100%;justify-content:center;padding:11px;" id="bk-confirm">
        ${isQuoted ? "Submit Quote Request" : "Fund Escrow & Notify Provider"}
      </button>
    `;

    openModal(isQuoted ? "Request a Quote" : "Book with Escrow Protection", html, (root) => {
      const unitsEl = root.querySelector("#bk-units");
      const pkmEl = root.querySelector("#bk-pkm");
      const rkmEl = root.querySelector("#bk-rkm");
      const matEl = root.querySelector("#bk-mat");
      const tipEl = root.querySelector("#bk-tip");
      const depEl = root.querySelector("#bk-dep");
      const gWrap = root.querySelector("#guardian-wrap");
      const sumEl = root.querySelector("#bk-summary");

      function updateSum() {
        const u = Math.max(1, parseFloat(unitsEl.value) || 1);
        const pkm = pkmEl ? Math.max(0, parseFloat(pkmEl.value) || 0) : 0;
        const rkm = rkmEl ? Math.max(0, parseFloat(rkmEl.value) || 0) : 0;
        const mat = Math.max(0, parseFloat(matEl.value) || 0);
        const tip = Math.max(0, parseFloat(tipEl.value) || 0);
        const labour = u * p.price;
        const riderFee = (pkm + rkm) * state.riderProfile.ratePerKm;
        const total = labour + riderFee + mat + tip;
        sumEl.innerHTML = `
          <div class="sum-row"><span>Provider Labour (${u} × GHS ${p.price})</span><span>${ghs(labour)}</span></div>
          ${isCustody ? `<div class="sum-row"><span>Rider Legs (${pkm + rkm} km × GHS ${state.riderProfile.ratePerKm}/km)</span><span>${ghs(riderFee)}</span></div>` : ""}
          ${mat ? `<div class="sum-row"><span>Materials (0% commission)</span><span>${ghs(mat)}</span></div>` : ""}
          ${tip ? `<div class="sum-row"><span>Tip (100% to Provider)</span><span>${ghs(tip)}</span></div>` : ""}
          <div class="sum-row total"><span>Escrow Total</span><span>${ghs(total)}</span></div>
          <div style="font-size:11.5px;color:var(--muted);margin-top:4px;">${state.config.commissionPct}% commission is deducted from earner share at release — never added on top.</div>
        `;
      }

      [unitsEl, pkmEl, rkmEl, matEl, tipEl].forEach(el => el?.addEventListener("input", updateSum));
      depEl?.addEventListener("change", () => {
        if (gWrap) gWrap.style.display = depEl.value.includes("Minor") ? "flex" : "none";
      });
      updateSum();

      root.querySelector("#bk-confirm").addEventListener("click", () => {
        if (depEl && depEl.value.includes("Minor") && !root.querySelector("#bk-guardian")?.checked) {
          toast("Guardian consent is required for minors (Rule R-06).");
          return;
        }
        const bk = {
          id: `BK-${1043 + state.bookings.length}`,
          providerId: p.id,
          providerName: p.name,
          category: p.category,
          archetype: p.archetype,
          mode: root.querySelector("#bk-mode").value,
          seekerName: "Abena Serwaa",
          dependant: depEl?.value ? `${depEl.value} · Consent ✓` : null,
          units: Math.max(1, parseFloat(unitsEl.value) || 1),
          unitLabel: p.unit,
          unitPrice: p.price,
          materials: Math.max(0, parseFloat(matEl.value) || 0),
          tip: Math.max(0, parseFloat(tipEl.value) || 0),
          pickupKm: pkmEl ? Math.max(0, parseFloat(pkmEl.value) || 0) : 0,
          returnKm: rkmEl ? Math.max(0, parseFloat(rkmEl.value) || 0) : 0,
          riderRate: state.riderProfile.ratePerKm,
          status: "Confirmed",
          startCode: String(Math.floor(1000 + Math.random() * 9000)),
          sealCode: isCustody ? `SL-${Math.floor(1000 + Math.random() * 9000)}` : null,
          riderPickupStatus: isCustody ? "Assigned" : "N/A",
          riderReturnStatus: isCustody ? "Pending" : "N/A",
          createdAt: "Just now",
          notes: root.querySelector("#bk-notes").value.trim() || "Standard service booking.",
          quoteAmount: null,
          reviewed: false,
        };
        state.bookings.unshift(bk);
        state.tab = "bookings";
        save();
        closeModal();
        toast(`Escrow funded! ${bk.id} sent to ${p.name}.`);
        render();
      });
    });
  }

  function openSosModal() {
    openModal("Emergency SOS & Safety Desk (UC-015)", `
      <div class="callout callout-danger"><strong>In immediate danger?</strong> Call Ghana Emergency Services: <strong>112</strong>. Dextro Safety Desk monitors every active engagement.</div>
      <div class="field"><label for="sos-type">Alert Type</label>
        <select id="sos-type" class="select">
          <option value="SOS Urgent">SOS Urgent — Need Immediate Help</option>
          <option value="Silent Alarm">Silent Alarm (Discreet)</option>
          <option value="Safeguarding Report">Safeguarding Report (Minor / Vulnerable Adult)</option>
        </select>
      </div>
      <div class="field"><label for="sos-detail">Details / Location Note</label>
        <textarea id="sos-detail" class="textarea" placeholder="Brief description or landmark (optional — never delays alert)"></textarea>
      </div>
      <button type="button" class="btn btn-danger" style="width:100%;justify-content:center;padding:11px;" id="sos-send">Trigger Safety Desk Alert Now</button>
    `, (root) => {
      root.querySelector("#sos-send").addEventListener("click", () => {
        state.safetyAlerts.unshift({
          id: `SOS-${100 + state.safetyAlerts.length}`,
          type: root.querySelector("#sos-type").value,
          user: `${state.role.toUpperCase()} User`,
          detail: root.querySelector("#sos-detail").value.trim() || "No extra note supplied; GPS & active booking attached.",
          time: "Just now",
          status: "Open",
        });
        save();
        closeModal();
        toast("Safety Desk alerted! Switch to Admin & Safety to view.");
        render();
      });
    });
  }

  // ---------- RENDER ----------
  function render() {
    document.getElementById("greeting-sub").textContent = GREETINGS[state.lang] || GREETINGS.en;
    document.getElementById("lang-select").value = state.lang;
    document.getElementById("low-data-toggle").checked = state.lowData;
    document.getElementById("large-text-toggle").checked = state.largeText;
    document.documentElement.classList.toggle("low-data", state.lowData);
    document.documentElement.classList.toggle("large-text", state.largeText);

    document.querySelectorAll(".role-btn").forEach(b => b.classList.toggle("active", b.dataset.role === state.role));
    const labels = { seeker: "Seeker Menu", provider: "Provider Console", rider: "Rider Dispatch", admin: "Admin, Talent & Safety" };
    document.getElementById("role-sidebar-label").textContent = labels[state.role];

    navEl.innerHTML = ROLE_TABS[state.role].map(t => {
      const cnt = t.count ? t.count() : null;
      return `
        <button type="button" class="nav-item ${state.tab === t.id ? "active" : ""}" data-tab="${t.id}">
          <span>${esc(t.label)}</span>
          ${cnt !== null && cnt > 0 ? `<span class="badge-count ${t.alert ? "alert" : ""}">${cnt}</span>` : ""}
        </button>
      `;
    }).join("");

    let html = "";
    if (state.tab === "discover") html = renderDiscover();
    else if (state.tab === "bookings") html = renderBookings();
    else if (state.tab === "household") html = renderHousehold();
    else if (state.tab === "rewards") html = renderRewards();
    else if (state.tab === "careers") html = renderCareersPublic();
    else if (state.tab === "orders") html = renderProviderOrders();
    else if (state.tab === "listing") html = renderProviderListing();
    else if (state.tab === "verification") html = renderProviderVerification();
    else if (state.tab === "wallet") html = renderWallet();
    else if (state.tab === "dispatch") html = renderRiderDispatch();
    else if (state.tab === "rider-profile") html = renderRiderProfile();
    else if (state.tab === "safety") html = renderSafetyDesk();
    else if (state.tab === "disputes") html = renderDisputes();
    else if (state.tab === "talent") html = renderAdminTalent();
    else if (state.tab === "config") html = renderAdminConfig();

    mainRoot.innerHTML = html;
    bindDynamicEvents();
  }

  function bindDynamicEvents() {
    navEl.querySelectorAll("[data-tab]").forEach(btn => {
      btn.addEventListener("click", () => { state.tab = btn.dataset.tab; save(); closeMobile(); render(); });
    });

    mainRoot.querySelectorAll("[data-goto-tab]").forEach(btn => {
      btn.addEventListener("click", () => { state.tab = btn.dataset.gotoTab; save(); render(); });
    });

    const si = document.getElementById("search-input");
    if (si) si.addEventListener("input", () => {
      const pos = si.selectionStart;
      state.search = si.value;
      render();
      const n = document.getElementById("search-input");
      if (n) { n.focus(); n.setSelectionRange(pos, pos); }
    });
    document.getElementById("cat-group")?.addEventListener("change", (e) => { state.catGroup = e.target.value; render(); });
    document.getElementById("mode-filter")?.addEventListener("change", (e) => { state.modeFilter = e.target.value; render(); });

    mainRoot.querySelectorAll("[data-book]").forEach(btn => btn.addEventListener("click", () => openBookingModal(btn.dataset.book)));

    mainRoot.querySelectorAll("[data-complete-booking]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = state.bookings.find(x => x.id === btn.dataset.completeBooking);
        if (!b || b.status === "Completed") return;
        b.status = "Completed";
        const t = calcTotals(b);
        state.ledger.unshift({
          id: `LDG-${902 + state.ledger.length}`, ref: b.id, role: "Provider",
          label: `${b.providerName} · Released on completion`,
          gross: t.labour + b.materials + b.tip, commission: t.pComm, passThrough: b.materials, net: t.providerNet, time: "Just now",
        });
        state.rewards.points += 50;
        save();
        toast(`Escrow released! ${ghs(t.providerNet)} paid to ${b.providerName} (+50 pts).`);
        render();
      });
    });

    mainRoot.querySelectorAll("[data-book-return]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = state.bookings.find(x => x.id === btn.dataset.bookReturn);
        if (!b) return;
        b.riderReturnStatus = "Booked";
        save();
        toast("Return Rider booked! Switch to Rider role to complete delivery.");
        render();
      });
    });

    mainRoot.querySelectorAll("[data-cancel-booking]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = state.bookings.find(x => x.id === btn.dataset.cancelBooking);
        if (!b) return;
        b.status = "Cancelled";
        save();
        toast(`${b.id} cancelled — full escrow refund queued.`);
        render();
      });
    });

    mainRoot.querySelectorAll("[data-review-booking]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = state.bookings.find(x => x.id === btn.dataset.reviewBooking);
        if (!b) return;
        const restricted = b.category.includes("Counselling") || b.category.includes("Medical");
        openModal(`Review ${b.providerName}`, `
          ${restricted ? `<div class="callout callout-info"><strong>Privacy Shield (UC-008):</strong> Clinical or therapy details are blocked in reviews to protect your privacy.</div>` : ""}
          <div class="field"><label>Rating (1–5)</label><select id="rv-stars" class="select"><option>5 — Excellent</option><option>4 — Good</option><option>3 — Fair</option><option>2 — Needs improvement</option><option>1 — Poor</option></select></div>
          <div class="field"><label>Optional comment</label><textarea id="rv-text" class="textarea" placeholder="Punctuality, communication, workmanship…"></textarea></div>
          <button type="button" class="btn btn-primary" id="rv-submit">Submit Review (+20 pts)</button>
        `, (root) => {
          root.querySelector("#rv-submit").addEventListener("click", () => {
            b.reviewed = true;
            state.rewards.points += 20;
            save();
            closeModal();
            toast("Review published! +20 loyalty points earned.");
            render();
          });
        });
      });
    });

    mainRoot.querySelectorAll("[data-dispute-booking]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = state.bookings.find(x => x.id === btn.dataset.disputeBooking);
        if (!b) return;
        openModal(`Dispute / Assurance Claim — ${b.id}`, `
          <div class="field"><label>Type</label>
            <select id="dp-kind" class="select">
              <option>Dextro Assurance (Lost/Damaged Item — Refund First)</option>
              <option>Quality / Incomplete Service Dispute</option>
              <option>No-Show / Late Arrival</option>
            </select>
          </div>
          <div class="field"><label>Describe the issue</label><textarea id="dp-reason" class="textarea" placeholder="Photos & logs are attached automatically."></textarea></div>
          <button type="button" class="btn btn-danger" id="dp-submit">Open Case</button>
        `, (root) => {
          root.querySelector("#dp-submit").addEventListener("click", () => {
            b.status = "Disputed";
            state.disputes.unshift({
              id: `DSP-${200 + state.disputes.length}`, bookingId: b.id,
              kind: root.querySelector("#dp-kind").value,
              reason: root.querySelector("#dp-reason").value.trim() || "Evidence submitted for review.",
              status: "Open",
            });
            save(); closeModal();
            toast("Case opened. Review it in Admin & Safety → Disputes.");
            render();
          });
        });
      });
    });

    document.getElementById("add-dep-btn")?.addEventListener("click", () => {
      openModal("Add Dependant Profile (UC-003)", `
        <div class="field"><label>Name</label><input id="dep-name" class="input" placeholder="e.g. Ama Jr." /></div>
        <div class="field"><label>Age Band</label><select id="dep-age" class="select"><option>6–9 (Minor)</option><option>10–14 (Minor)</option><option>15–17 (Minor)</option><option>Vulnerable Adult</option></select></div>
        <div class="field"><label>Needs / Preferences</label><input id="dep-needs" class="input" placeholder="Language, learning goals, accessibility…" /></div>
        <label class="toggle-row" style="margin-bottom:14px;"><input type="checkbox" id="dep-consent" checked /><span>I confirm legal guardian consent.</span></label>
        <button type="button" class="btn btn-primary" id="dep-save">Save Dependant</button>
      `, (root) => {
        root.querySelector("#dep-save").addEventListener("click", () => {
          const name = root.querySelector("#dep-name").value.trim();
          if (!name) return;
          state.dependants.push({
            id: `DEP-${state.dependants.length + 1}`,
            name, ageBand: root.querySelector("#dep-age").value,
            needs: root.querySelector("#dep-needs").value.trim() || "None specified",
            guardianConsent: root.querySelector("#dep-consent").checked,
          });
          save(); closeModal(); toast(`${name} added to household.`); render();
        });
      });
    });

    document.getElementById("copy-ref-btn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(`https://johnkup1.github.io/dextro-spec/?ref=${state.rewards.referralCode}`).then(() => toast("Referral link copied!"));
    });

    mainRoot.querySelectorAll("[data-apply-job]").forEach(btn => {
      btn.addEventListener("click", () => {
        const j = state.jobOffers.find(x => x.id === btn.dataset.applyJob);
        if (!j) return;
        j.applicants += 1;
        state.applicants.unshift({ id: `APP-${Date.now()}`, name: "New Applicant (You)", role: j.title, stage: "Applied" });
        save();
        toast("Application submitted! Track in Admin → Job Offers & Pipeline.");
        render();
      });
    });

    // Provider events
    document.getElementById("lone-worker-btn")?.addEventListener("click", () => toast("Lone-worker check-in logged with Safety Desk."));
    mainRoot.querySelectorAll("[data-checkin]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = state.bookings.find(x => x.id === btn.dataset.checkin);
        if (!b) return;
        openModal(`Check In — ${b.id}`, `
          <p style="font-size:13px;color:var(--muted);">Ask Seeker for their 4-digit Start Code (Hint: <strong>${esc(b.startCode)}</strong>).</p>
          <div class="field"><label>4-Digit Start Code</label><input id="ci-code" class="input" maxlength="4" value="${esc(b.startCode)}" /></div>
          <button type="button" class="btn btn-primary" id="ci-go">Verify &amp; Start Timer</button>
        `, (root) => {
          root.querySelector("#ci-go").addEventListener("click", () => {
            if (root.querySelector("#ci-code").value.trim() !== b.startCode) {
              toast("Code does not match!"); return;
            }
            b.status = "In Progress";
            save(); closeModal(); toast("Checked in! Service timer started."); render();
          });
        });
      });
    });
    mainRoot.querySelectorAll("[data-mark-ready]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = state.bookings.find(x => x.id === btn.dataset.markReady);
        if (!b) return;
        b.status = "Ready";
        save(); toast("Marked Ready! Seeker can now book the return Rider leg."); render();
      });
    });

    document.getElementById("prov-select")?.addEventListener("change", (e) => {
      state.providerProfile.activeId = e.target.value; save(); render();
    });
    document.getElementById("save-listing-btn")?.addEventListener("click", () => {
      const p = state.providers.find(x => x.id === state.providerProfile.activeId);
      const val = parseFloat(document.getElementById("prov-rate").value);
      if (isNaN(val) || val < p.bandMin || val > p.bandMax) {
        toast(`Rejected! Rate must be inside GHS ${p.bandMin}–${p.bandMax}.`);
        return;
      }
      p.price = val;
      p.available = document.getElementById("prov-avail").checked;
      save(); toast("Listing updated and synced to Discovery."); render();
    });

    // Rider events
    mainRoot.querySelectorAll("[data-rider-pickup]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = state.bookings.find(x => x.id === btn.dataset.riderPickup);
        if (!b) return;
        b.riderPickupStatus = "Completed";
        const gross = b.pickupKm * b.riderRate;
        const comm = gross * (state.config.commissionPct / 100);
        const net = gross - comm;
        state.riderProfile.wallet += net;
        state.ledger.unshift({ id: `LDG-${Date.now()}`, ref: b.id, role: "Rider", label: "Pickup leg handoff", gross, commission: comm, passThrough: 0, net, time: "Just now" });
        save(); toast(`Pickup confirmed! ${ghs(net)} paid to Rider wallet.`); render();
      });
    });
    mainRoot.querySelectorAll("[data-rider-return]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = state.bookings.find(x => x.id === btn.dataset.riderReturn);
        if (!b) return;
        b.riderReturnStatus = "Completed";
        const gross = b.returnKm * b.riderRate;
        const comm = gross * (state.config.commissionPct / 100);
        const net = gross - comm;
        state.riderProfile.wallet += net;
        state.ledger.unshift({ id: `LDG-${Date.now()}`, ref: b.id, role: "Rider", label: "Return leg delivered", gross, commission: comm, passThrough: 0, net, time: "Just now" });
        save(); toast(`Return delivered! ${ghs(net)} paid to Rider wallet.`); render();
      });
    });
    document.getElementById("save-rider-rate-btn")?.addEventListener("click", () => {
      const val = parseFloat(document.getElementById("rider-rate-input").value);
      if (isNaN(val) || val < state.config.riderMin || val > state.config.riderMax) {
        toast(`Rejected! Must be GHS ${state.config.riderMin}–${state.config.riderMax}/km.`);
        return;
      }
      state.riderProfile.ratePerKm = val; save(); toast("Rider rate saved."); render();
    });

    // Admin events
    mainRoot.querySelectorAll("[data-resolve-sos]").forEach(btn => {
      btn.addEventListener("click", () => {
        const a = state.safetyAlerts.find(x => x.id === btn.dataset.resolveSos);
        if (a) a.status = "Resolved";
        save(); toast("Safety alert resolved."); render();
      });
    });
    mainRoot.querySelectorAll("[data-resolve-dispute]").forEach(btn => {
      btn.addEventListener("click", () => {
        const d = state.disputes.find(x => x.id === btn.dataset.resolveDispute);
        if (!d) return;
        d.status = "Resolved (Refunded)";
        const b = state.bookings.find(x => x.id === d.bookingId);
        if (b) b.status = "Cancelled";
        save(); toast("Refund-first Assurance approved & case closed."); render();
      });
    });
    mainRoot.querySelectorAll("[data-advance-app]").forEach(btn => {
      btn.addEventListener("click", () => {
        const stages = ["Applied", "Assessment", "Offer", "V1–V3 Onboarding"];
        const a = state.applicants.find(x => x.id === btn.dataset.advanceApp);
        if (!a) return;
        const idx = stages.indexOf(a.stage);
        if (idx >= 0 && idx < stages.length - 1) a.stage = stages[idx + 1];
        save(); toast(`${a.name} moved to ${a.stage}.`); render();
      });
    });
    document.getElementById("new-job-btn")?.addEventListener("click", () => {
      openModal("Publish Job Offer (UC-004)", `
        <div class="field"><label>Role Title</label><input id="jo-title" class="input" placeholder="e.g. Gardeners & Landscapers" /></div>
        <div class="field"><label>City / Mode</label><input id="jo-city" class="input" value="Accra" /></div>
        <div class="field"><label>Price Band (typical, not guaranteed)</label><input id="jo-band" class="input" value="GHS 100–500/day" /></div>
        <button type="button" class="btn btn-primary" id="jo-save">Publish Offer</button>
      `, (root) => {
        root.querySelector("#jo-save").addEventListener("click", () => {
          const t = root.querySelector("#jo-title").value.trim();
          if (!t) return;
          state.jobOffers.unshift({ id: `JOB-${state.jobOffers.length + 1}`, title: t, city: root.querySelector("#jo-city").value.trim(), tiers: "V1 V2", band: root.querySelector("#jo-band").value.trim(), applicants: 0, status: "Open" });
          save(); closeModal(); toast("Job offer published!"); render();
        });
      });
    });
    document.getElementById("save-cfg-btn")?.addEventListener("click", () => {
      state.config.commissionPct = Math.max(0, Math.min(40, parseFloat(document.getElementById("cfg-comm").value) || 15));
      state.config.riderMin = Math.max(1, parseFloat(document.getElementById("cfg-rmin").value) || 10);
      state.config.riderMax = Math.max(state.config.riderMin, parseFloat(document.getElementById("cfg-rmax").value) || 30);
      save(); toast("Platform configuration updated."); render();
    });
  }

  // Global bindings
  document.querySelectorAll(".role-btn").forEach(btn => btn.addEventListener("click", () => setRole(btn.dataset.role)));
  document.getElementById("sos-btn").addEventListener("click", openSosModal);
  document.getElementById("theme-btn").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("dextro_theme", next); } catch { /* ignore */ }
  });
  document.getElementById("lang-select").addEventListener("change", (e) => { state.lang = e.target.value; save(); render(); });
  document.getElementById("low-data-toggle").addEventListener("change", (e) => { state.lowData = e.target.checked; save(); render(); });
  document.getElementById("large-text-toggle").addEventListener("change", (e) => { state.largeText = e.target.checked; save(); render(); });
  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    state = createSeedState(); save(); toast("Demo data reset."); render();
  });
  document.getElementById("menu-btn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("backdrop").classList.add("open");
  });
  document.getElementById("backdrop").addEventListener("click", closeMobile);

  // Theme init
  try {
    const t = localStorage.getItem("dextro_theme");
    if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
  } catch { /* ignore */ }

  render();
})();
