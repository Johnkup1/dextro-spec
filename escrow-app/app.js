(() => {
  'use strict';

  const D = window.DEXTRO_DATA;
  const STORAGE_KEY = 'dextro_v2_pure_marketplace_state';

  const GROUP_ORDER = [
    { id: 'A', label: 'Group A · Education & Counselling' },
    { id: 'B', label: 'Group B · Services & Property Care' },
    { id: 'C', label: 'Group C · Repairs & Maintenance' },
    { id: 'D', label: 'Group D · Mobility, Dispatch & Ride-Hailing' },
    { id: 'E', label: 'Group E · Cross-Border Trade & Digital' }
  ];

  const CORE_RULES = [
    ['R-01', 'Three-Guarantee Gate (V1): Verified ID (Ghana Card / EU e-ID / Smart-ID), location proof & immutable Guarantor for every Agent.'],
    ['R-02', 'Tiered Risk Verification (V1–V3): Credentials/licences (V2) & criminal/safeguarding clearance (V3) scaled to category risk.'],
    ['R-03', 'Escrow Before Notification: Payment locked in append-only idempotent ledger before the Agent is notified.'],
    ['R-04', 'Band-Enforced Pricing & 15% Commission: Agents set own rates within GHS/EUR bands; 15% deducted from Agent share, 0% on materials/tips.'],
    ['R-05', 'Hard Filtering & Zero Paid Placement: Ineligible/suspended Agents never appear; explainable trust ranking only.'],
    ['R-06', 'Minor Safeguarding & Guardian Consent: No unaccompanied minor (<18) bookings without verified guardian consent & V3 Agents.'],
    ['R-07', 'Safety Before Money & Lone-Worker Protection: SOS, silent alarms, share-my-trip & Safety Desk across every job and ride.'],
    ['R-08', 'Refund-First Assurance (Dextro Assurance): Seekers refunded first for custody loss/damage; fault investigated afterwards.'],
    ['R-09', 'Mode-of-Transport Dispatch (replaces leg-based): Fees & matching use the transport mode declared by the Agent upon registration.'],
    ['R-10', 'Evidence Over Argument & Force Majeure: GPS, 4-digit PINs, photos, offline sync & no-fault weather/outage reschedules.'],
    ['R-11', 'Anti-Leakage & Appealable Enforcement: Graduated, human-reviewed sanctions under EU Platform Work Directive & AI Act.'],
    ['R-12', 'Least Data, Discreet Billing & Privacy: Field-level encryption, neutral descriptors, self-service DSRs (Act 843 & GDPR).'],
    ['R-13', 'EUDR Evidence Integrity (Africa → EU): WGS 84 geolocation (point <4 ha, polygon ≥4 ha), 31 Dec 2020 cut-off, TRACES DDS & 5-year vault.']
  ];

  const JOB_OFFERS = [
    { cat: 'A1–A4', role: 'Teachers & Instructors (All Subjects / ESL / Adult Ed)', tiers: 'V1 V2 V3', market: 'GH & EU' },
    { cat: 'A5', role: 'Psychology Graduates & Licensed Counsellors', tiers: 'V1 V2 V3 + Sup.', market: 'GH & EU' },
    { cat: 'B1', role: 'Gardeners & Snow/Exterior Care Crew', tiers: 'V1 V2 V3', market: 'GH & EE' },
    { cat: 'B2', role: 'Hairdressers & Barbers', tiers: 'V1 V2 (V3 home)', market: 'GH & EU' },
    { cat: 'B3', role: 'Laundry & Home Cleaning Agents', tiers: 'V1 (V3 cleaners)', market: 'GH & EU' },
    { cat: 'B4', role: 'Carpenters, Masons, Electricians, Plumbers, Welders, Painters, Chimney Sweeps & HVAC', tiers: 'V1 V2 V3', market: 'GH & EE' },
    { cat: 'B5', role: 'Fashion Designers & Dressmakers', tiers: 'V1 V2', market: 'GH & EU' },
    { cat: 'B6', role: 'Beauticians & Beauty Product Sellers', tiers: 'V1 V2', market: 'GH & EU' },
    { cat: 'B7', role: 'Licensed Paramedics & Clinicians', tiers: 'V1 V2 V3 + Licence', market: 'GH & EE' },
    { cat: 'B8', role: 'House Mold Remediation & Damp Technicians', tiers: 'V1 V2 V3 (BPR/EPA)', market: 'GH & EE' },
    { cat: 'B9', role: 'Solar, Generator, Borehole, Tank, CCTV & Sauna Techs', tiers: 'V1 V2 (V3 home)', market: 'GH & EE' },
    { cat: 'B10', role: 'Nannies, Babysitters & House Helps', tiers: 'V1 V2 V3 (no minors)', market: 'GH & EE' },
    { cat: 'B11', role: 'Licensed Unarmed House Security Guards', tiers: 'V1 V2 V3 + L.I.1571 / Turvaseadus', market: 'GH & EE' },
    { cat: 'B12', role: 'Caregivers (Elderly, Disability & Recovery)', tiers: 'V1 V2 V3 + First Aid', market: 'GH & EE' },
    { cat: 'C1', role: 'Phone/Laptop Repairers & IT Professionals', tiers: 'V1 V2', market: 'GH & EU' },
    { cat: 'C2', role: 'Qualified Auto-Mechanics, EV Techs & Tow Operators', tiers: 'V1 V2', market: 'GH & EU' },
    { cat: 'D1', role: 'Dispatch Riders & Couriers (Foot/Bike/Moto/Trike/Van)', tiers: 'V1 V2', market: 'GH & EE' },
    { cat: 'D2', role: 'Licensed Taxi & Ride-Hailing Drivers (Bolt-Style)', tiers: 'V1 V2 V3 + Licence', market: 'GH & EE' },
    { cat: 'E1', role: 'Agronomists, Foresters, GIS & EUDR Auditors', tiers: 'V1 V2 V3 + Audit', market: 'Africa → EU' },
    { cat: 'E2', role: 'Translators, Bookkeepers (GRA/EMTA) & Diaspora Inspectors', tiers: 'V1 V2 (V3 docs)', market: 'GH ↔ EE' }
  ];

  const DEFAULT_STATE = {
    market: 'GH',
    tab: 'home',
    groupFilter: 'ALL',
    search: '',
    safetySub: 'desk', // 'desk' | 'rules' | 'compliance'
    theme: 'light',
    appliedJobs: [],
    agentProfile: {
      name: 'Kwame Mensah',
      modeOfTransport: 'car',
      v1: true, v2: true, v3: true,
      ratePerKmGhs: 14,
      ratePerKmEur: 1.25
    },
    bookings: [
      {
        id: 'DX-GH-2084',
        market: 'GH',
        catCode: 'E1',
        title: 'EUDR Cocoa Plot Verification (4 lots)',
        buyer: 'Ashanti Cocoa Co-op',
        modeOfTransport: 'Saloon / Hatchback Car',
        gross: 2800,
        status: 'IN_ESCROW',
        pin: '7390',
        extra: 'Cocoa · 5 ha (WGS 84 Polygon) · 31 Dec 2020 Cut-Off · TRACES DDS',
        createdAt: '2026-12-30'
      },
      {
        id: 'DX-EE-1041',
        market: 'EU',
        catCode: 'B8',
        title: 'House Mold Treatment — Tallinn Apt (18 m²)',
        buyer: 'Katri Tamm',
        modeOfTransport: 'Cargo Van / Box Truck',
        gross: 320,
        status: 'IN_ESCROW',
        pin: '4821',
        extra: '18 m² · EU BPR (528/2012) & REACH SDS required',
        createdAt: '2026-12-30'
      }
    ],
    sosAlerts: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const p = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...p,
        agentProfile: { ...DEFAULT_STATE.agentProfile, ...(p.agentProfile || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  let deferredInstallPrompt = null;

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function fmt(num, mkt) {
    const n = Number(num) || 0;
    return (mkt === 'EU' ? '€' : 'GHS ') + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2800);
  }

  function openModal(html) {
    const bd = document.getElementById('modal-backdrop');
    const sh = document.getElementById('modal-sheet');
    if (!bd || !sh) return;
    sh.innerHTML = html;
    bd.hidden = false;
  }

  function closeModal() {
    const bd = document.getElementById('modal-backdrop');
    if (bd) bd.hidden = true;
  }

  function badgeClass(status) {
    if (status === 'IN_ESCROW') return 'badge-escrow';
    if (status === 'COMPLETED') return 'badge-released';
    if (status === 'REFUNDED') return 'badge-refunded';
    return 'badge-pending';
  }

  // ---------------------------------------------------------------------------
  // TAB 1: ALL 20 CATEGORIES (A1–E2 grouped)
  // ---------------------------------------------------------------------------
  function renderHome() {
    const isEU = state.market === 'EU';
    const q = state.search.trim().toLowerCase();

    const chips = [
      ['ALL', 'All (23)'],
      ['A', 'A · Edu (5)'],
      ['B', 'B · Home (12)'],
      ['C', 'C · Repairs (2)'],
      ['D', 'D · Mobility (2)'],
      ['E', 'E · EUDR/Trade (2)']
    ];

    const matching = D.categories.filter((cat) => {
      if (state.groupFilter !== 'ALL' && cat.group !== state.groupFilter) return false;
      if (!q) return true;
      return `${cat.code} ${cat.name} ${cat.desc} ${cat.groupName} ${cat.uc}`.toLowerCase().includes(q);
    });

    const groupedHtml = GROUP_ORDER.map((g) => {
      const items = matching.filter((c) => c.group === g.id);
      if (!items.length) return '';
      return `
        <div class="group-banner">
          <span class="group-banner-title">${esc(g.label)}</span>
          <span class="group-banner-count">${items.length} categor${items.length === 1 ? 'y' : 'ies'}</span>
        </div>
        ${items.map((cat) => {
          const band = isEU ? `€${cat.eur[0]}–${cat.eur[1]}` : `GHS ${cat.ghs[0]}–${cat.ghs[1]}`;
          return `
            <article class="cat-card">
              <div class="cat-top">
                <div style="display:flex;align-items:center;gap:7px;">
                  <span class="cat-code">${cat.code}</span>
                  <h3 class="cat-title">${esc(cat.name)}</h3>
                </div>
                <span class="badge badge-teal">${cat.uc}</span>
              </div>
              <p class="cat-desc">${esc(cat.desc)}</p>
              <div class="cat-meta">
                <span>${esc(cat.archetype)}</span> · <span>Tiers: <strong>${esc(cat.tiers)}</strong></span>
              </div>
              <div class="cat-foot">
                <div class="cat-price">${band} <span style="font-weight:500;color:var(--text-muted);font-size:11px;">/ ${esc(cat.unit)}</span></div>
                <button type="button" class="btn btn-primary btn-sm" data-book="${cat.code}">Book</button>
              </div>
            </article>
          `;
        }).join('')}
      `;
    }).join('');

    return `
      <section class="card">
        <div class="card-header" style="margin-bottom:6px;">
          <div>
            <h2 class="card-title">All 23 Dextro v2.0 Categories</h2>
            <p class="card-sub">Every service provider is an <strong>Agent</strong>. Transport uses the <strong>Mode of Transport</strong> declared at registration.</p>
          </div>
          <span class="badge badge-teal">A1–E2</span>
        </div>
        <input id="cat-search" class="search-input" type="search" placeholder="Search taxi, dispatch, mold, chimney, EUDR, cocoa, tuition…" value="${esc(state.search)}" />
        <div class="chip-row" style="margin-top:8px;">
          ${chips.map(([id, lbl]) => `<button type="button" class="chip ${state.groupFilter === id ? 'active' : ''}" data-group="${id}">${lbl}</button>`).join('')}
        </div>
      </section>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${groupedHtml || '<div class="card"><p class="card-sub">No categories match your search.</p></div>'}
      </div>
    `;
  }

  function openBookingModal(catCode) {
    const cat = D.categories.find((x) => x.code === catCode);
    if (!cat) return;
    const mkt = state.market;
    const isEU = mkt === 'EU';
    const isTransport = cat.code === 'D1' || cat.code === 'D2';
    const isEudr = cat.code === 'E1';
    const isMold = cat.code === 'B8';
    const baseGross = isEU ? cat.sampleEur : cat.sampleGhs;

    openModal(`
      <div class="card-header">
        <div>
          <h2 class="card-title">${cat.code} · ${esc(cat.name)}</h2>
          <p class="card-sub">${cat.uc} · Escrow protected before Agent is notified (R-03)</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="modal-close">✕</button>
      </div>
      <form id="book-form" class="form-grid">
        <div class="form-field full">
          <label>Request Details</label>
          <input id="bk-title" required value="${esc(cat.name + (isEU ? ' — Tallinn' : ' — Accra'))}" />
        </div>
        <div class="form-field full">
          <label>Seeker Name</label>
          <input id="bk-buyer" required value="${isEU ? 'Katri Tamm' : 'Ama Boateng'}" />
        </div>
        ${isTransport ? `
          <div class="form-field">
            <label>Mode of Transport (Registered)</label>
            <select id="bk-mot">
              ${D.modesOfTransport.filter((m) => m.id !== 'virtual').map((m) => `<option value="${m.id}" ${m.id === (cat.code === 'D1' ? 'motorcycle' : 'car') ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label>Road Distance (km)</label>
            <input id="bk-km" type="number" min="1" step="0.5" value="8" />
          </div>
        ` : ''}
        ${isEudr ? `
          <div class="form-field full">
            <label>EUDR Commodity (Reg. (EU) 2023/1115)</label>
            <select id="bk-commodity">${D.eudrCommodities.map((x) => `<option>${esc(x)}</option>`).join('')}</select>
          </div>
          <div class="form-field full">
            <label>Plot Area (hectares) — WGS 84 Rule</label>
            <input id="bk-ha" type="number" min="0.5" step="0.5" value="5" />
            <div id="eudr-hint" class="note-box" style="margin-top:4px;"></div>
          </div>
        ` : ''}
        ${isMold ? `
          <div class="form-field full">
            <label>Affected Area (m²)</label>
            <input id="bk-area" type="number" min="1" value="14" />
            <div class="note-box" style="margin-top:4px;">${isEU ? 'EU Biocidal Products Regulation (BPR 528/2012) & REACH SDS required.' : 'Ghana EPA / Public Health Act (Act 851) approved biocides required.'}</div>
          </div>
        ` : ''}
        <div class="form-field full">
          <label>Total Price (${isEU ? 'EUR' : 'GHS'})</label>
          <input id="bk-gross" type="number" min="1" step="0.01" required value="${baseGross}" />
        </div>
        <div class="form-field full"><div id="bk-fees" class="breakdown"></div></div>
        <div class="form-field full"><button type="submit" class="btn btn-primary" style="width:100%;">Fund Escrow &amp; Send to Agent</button></div>
      </form>
    `);

    const updateCalc = () => {
      const haEl = document.getElementById('bk-ha');
      const hint = document.getElementById('eudr-hint');
      if (haEl && hint) {
        const ha = Number(haEl.value) || 0;
        hint.innerHTML = ha >= 4
          ? `<strong>≥ 4 ha:</strong> Closed <strong>WGS 84 Polygon</strong> + 31 Dec 2020 cut-off + TRACES DDS dossier.`
          : `<strong>&lt; 4 ha:</strong> Single <strong>WGS 84 GPS Point</strong> + 31 Dec 2020 cut-off + TRACES DDS dossier.`;
      }
      const kmEl = document.getElementById('bk-km');
      const motEl = document.getElementById('bk-mot');
      const grossEl = document.getElementById('bk-gross');
      if (kmEl && motEl && grossEl) {
        const mot = D.modesOfTransport.find((m) => m.id === motEl.value);
        if (mot) {
          const rate = isEU ? (mot.eurPerKm[0] + mot.eurPerKm[1]) / 2 : (mot.ghsPerKm[0] + mot.ghsPerKm[1]) / 2;
          grossEl.value = ((isEU ? 3.5 : 12) + (Number(kmEl.value) || 1) * rate).toFixed(2);
        }
      }
      const feesEl = document.getElementById('bk-fees');
      if (feesEl && grossEl) {
        const g = Number(grossEl.value) || 0;
        const comm = g * 0.15;
        feesEl.innerHTML = `
          <div class="breakdown-row"><span>Escrow Deposit (Seeker pays)</span><strong>${fmt(g, mkt)}</strong></div>
          <div class="breakdown-row"><span>Dextro Commission (15% from Agent)</span><span>${fmt(comm, mkt)}</span></div>
          <div class="breakdown-row total"><span>Agent Net Payout on Release</span><span>${fmt(g - comm, mkt)}</span></div>
        `;
      }
    };

    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('bk-gross')?.addEventListener('input', updateCalc);
    document.getElementById('bk-km')?.addEventListener('input', updateCalc);
    document.getElementById('bk-mot')?.addEventListener('change', updateCalc);
    document.getElementById('bk-ha')?.addEventListener('input', updateCalc);
    updateCalc();

    document.getElementById('book-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = `DX-${mkt}-${Math.floor(1000 + Math.random() * 8999)}`;
      const gross = Math.max(1, Number(document.getElementById('bk-gross').value) || baseGross);
      const motObj = D.modesOfTransport.find((m) => m.id === (document.getElementById('bk-mot')?.value || state.agentProfile.modeOfTransport));
      let extra = `${cat.archetype} · ${cat.tiers}`;
      if (isEudr) {
        const ha = Number(document.getElementById('bk-ha')?.value) || 1;
        extra = `${document.getElementById('bk-commodity')?.value || 'Cocoa'} · ${ha} ha (${ha >= 4 ? 'WGS 84 Polygon' : 'GPS Point'}) · TRACES DDS`;
      } else if (isMold) {
        extra = `${document.getElementById('bk-area')?.value || 14} m² · ${isEU ? 'EU BPR' : 'Ghana EPA'} Compliant`;
      } else if (isTransport) {
        extra = `${document.getElementById('bk-km')?.value || 8} km · Mode: ${motObj ? motObj.label : 'Car'}`;
      }
      state.bookings.unshift({
        id, market: mkt, catCode: cat.code,
        title: document.getElementById('bk-title').value.trim(),
        buyer: document.getElementById('bk-buyer').value.trim(),
        modeOfTransport: motObj ? motObj.label : 'Virtual / Remote-Only',
        gross, status: 'IN_ESCROW',
        pin: String(Math.floor(1000 + Math.random() * 8999)),
        extra, createdAt: new Date().toISOString().slice(0, 10)
      });
      state.tab = 'bookings';
      saveState();
      closeModal();
      render();
      showToast(`Funded ${id} in escrow! Share PIN when Agent arrives.`);
    });
  }

  // ---------------------------------------------------------------------------
  // TAB 2: BOOKINGS
  // ---------------------------------------------------------------------------
  function renderBookings() {
    const list = state.bookings.filter((b) => b.market === state.market);
    return `
      <section class="card">
        <div class="card-header">
          <div><h2 class="card-title">Escrow Bookings (${list.length})</h2><p class="card-sub">Confirm 4-digit start/delivery PIN to release payout, or trigger refund-first Assurance (R-08).</p></div>
          <span class="badge badge-teal">${state.market === 'EU' ? 'EUR' : 'GHS'}</span>
        </div>
      </section>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${list.length === 0 ? '<div class="card"><p class="card-sub">No bookings in this market yet. Tap <strong>Categories</strong> to book any of the 20 services.</p></div>' : list.map((b) => `
          <article class="order-card">
            <div class="order-top">
              <span class="order-title">${esc(b.catCode)} · ${esc(b.title)}</span>
              <span class="badge ${badgeClass(b.status)}">${esc(b.status)}</span>
            </div>
            <div class="order-meta">
              <strong>${esc(b.id)}</strong> · PIN: <code>${esc(b.pin)}</code> · ${esc(b.buyer)}<br/>
              Mode: <strong>${esc(b.modeOfTransport)}</strong> · ${esc(b.extra)}<br/>
              Escrow: <strong>${fmt(b.gross, b.market)}</strong> · Agent Net (85%): <strong>${fmt(b.gross * 0.85, b.market)}</strong>
            </div>
            <div class="btn-row">
              ${b.status === 'IN_ESCROW' ? `
                <button type="button" class="btn btn-ok btn-sm" data-bact="complete" data-id="${esc(b.id)}">Confirm PIN → Release</button>
                <button type="button" class="btn btn-danger btn-sm" data-bact="refund" data-id="${esc(b.id)}">Assurance Refund</button>
              ` : ''}
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 3: AGENT HUB (Mode of Transport + V1–V3)
  // ---------------------------------------------------------------------------
  function renderAgent() {
    const a = state.agentProfile;
    const isEU = state.market === 'EU';
    const mot = D.modesOfTransport.find((m) => m.id === a.modeOfTransport) || D.modesOfTransport[4];
    const incoming = state.bookings.filter((b) => b.market === state.market && b.status === 'IN_ESCROW');
    const earned = state.bookings.filter((b) => b.market === state.market && b.status === 'COMPLETED').reduce((s, b) => s + b.gross * 0.85, 0);

    return `
      <section class="card">
        <div class="card-header">
          <div><h2 class="card-title">Agent Hub (UC-001 / UC-002)</h2><p class="card-sub">All service providers, couriers, taxi drivers &amp; EUDR verifiers are unified as <strong>Agents</strong>.</p></div>
          <span class="badge badge-released">V1·V2·V3</span>
        </div>
        <div class="kpi-grid" style="margin-bottom:10px;">
          <div class="kpi"><div class="kpi-label">Active Funded Jobs</div><div class="kpi-value">${incoming.length}</div></div>
          <div class="kpi"><div class="kpi-label">Net Payouts (85%)</div><div class="kpi-value">${fmt(earned, state.market)}</div></div>
        </div>
        <div class="form-grid">
          <div class="form-field full"><label>Agent Name</label><input id="ag-name" value="${esc(a.name)}" /></div>
          <div class="form-field full">
            <label>Mode of Transport Declared at Registration</label>
            <select id="ag-mot">
              ${D.modesOfTransport.map((m) => `<option value="${m.id}" ${m.id === a.modeOfTransport ? 'selected' : ''}>${esc(m.label)} — ${esc(m.payload)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field full">
            <div class="note-box">
              <strong>Replaces leg-based dispatch (R-09):</strong><br/>
              Radius: <strong>${mot.radiusKm ? mot.radiusKm + ' km' : 'Global / Virtual'}</strong> · Payload: <strong>${esc(mot.payload)}</strong><br/>
              Tiers: <strong>${esc(mot.tiers.join(', '))}</strong> · Permit: <strong>${esc(mot.permit)}</strong><br/>
              Price Band: <strong>${isEU ? `€${mot.eurPerKm[0]}–${mot.eurPerKm[1]}/km` : `GHS ${mot.ghsPerKm[0]}–${mot.ghsPerKm[1]}/km`}</strong>
            </div>
          </div>
        </div>
      </section>
      <section class="card">
        <h2 class="card-title" style="margin-bottom:6px;">Incoming Funded Jobs (${incoming.length})</h2>
        ${incoming.length === 0 ? '<p class="card-sub">No funded jobs waiting in this market.</p>' : incoming.map((b) => `
          <div class="order-card" style="margin-bottom:6px;">
            <div class="order-top"><span class="order-title">${esc(b.catCode)} · ${esc(b.title)}</span><span class="badge badge-escrow">IN_ESCROW</span></div>
            <div class="order-meta">PIN: <code>${esc(b.pin)}</code> · Payout: <strong>${fmt(b.gross * 0.85, b.market)}</strong></div>
          </div>
        `).join('')}
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 4: JOB OFFERS & TALENT PIPELINE (UC-004 / UC-005)
  // ---------------------------------------------------------------------------
  function renderJobs() {
    return `
      <section class="card">
        <div class="card-header">
          <div><h2 class="card-title">Job Offers &amp; Talent Pipeline</h2><p class="card-sub">Open Agent roles across all 20 Dextro categories (UC-004 / UC-005).</p></div>
          <span class="badge badge-teal">${JOB_OFFERS.length} Roles</span>
        </div>
      </section>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${JOB_OFFERS.map((j) => {
          const applied = state.appliedJobs.includes(j.cat);
          return `
            <article class="cat-card">
              <div class="cat-top">
                <div style="display:flex;align-items:center;gap:7px;">
                  <span class="cat-code">${j.cat}</span>
                  <h3 class="cat-title">${esc(j.role)}</h3>
                </div>
              </div>
              <div class="cat-foot">
                <span class="cat-meta">${esc(j.market)} · Tiers: <strong>${esc(j.tiers)}</strong></span>
                <button type="button" class="btn ${applied ? 'btn-secondary' : 'btn-primary'} btn-sm" data-apply="${j.cat}" ${applied ? 'disabled' : ''}>${applied ? 'Applied ✓' : 'Apply'}</button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 5: SAFETY, CORE RULES (R-01..R-13) & COMPLIANCE PACKS (10)
  // ---------------------------------------------------------------------------
  function renderSafety() {
    const sub = state.safetySub;
    let body = '';
    if (sub === 'desk') {
      body = `
        <section class="card">
          <h2 class="card-title" style="margin-bottom:6px;">Safety Desk &amp; SOS (UC-015 · R-07)</h2>
          <div class="note-box"><strong>🇬🇭 Ghana:</strong> Emergency <strong>112</strong> · Ambulance <strong>193</strong> · Police <strong>191</strong><br/><strong>🇪🇺 Estonia / EU:</strong> Emergency <strong>112</strong></div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px;">
            ${state.sosAlerts.length === 0 ? '<p class="card-sub">No active SOS alerts. Tap red <strong>SOS</strong> in the top bar anytime.</p>' : state.sosAlerts.map((s) => `<div class="order-card"><div class="order-top"><strong style="color:var(--danger);">SOS · ${esc(s.market)}</strong><span class="badge badge-refunded">${esc(s.ts)}</span></div><div class="order-meta">${esc(s.note)}</div></div>`).join('')}
          </div>
        </section>
      `;
    } else if (sub === 'rules') {
      body = `<div style="display:flex;flex-direction:column;gap:6px;">${CORE_RULES.map(([id, text]) => `<div class="comp-card"><div class="comp-id">${id}</div><div>${esc(text)}</div></div>`).join('')}</div>`;
    } else {
      body = `<div style="display:flex;flex-direction:column;gap:8px;">${D.compliancePacks.map((p) => `<div class="comp-card"><div class="comp-id">${p.id}</div><div style="font-weight:700;margin:2px 0 4px;">${esc(p.title)}</div><div><strong>🇬🇭 Ghana:</strong> ${esc(p.gh)}</div><div style="margin-top:3px;"><strong>🇪🇺 EU / Estonia:</strong> ${esc(p.eu)}</div></div>`).join('')}</div>`;
    }
    return `
      <div class="subtab-row">
        <button type="button" class="subtab-btn ${sub === 'desk' ? 'active' : ''}" data-saf="desk">SOS (${state.sosAlerts.length})</button>
        <button type="button" class="subtab-btn ${sub === 'rules' ? 'active' : ''}" data-saf="rules">Rules (13)</button>
        <button type="button" class="subtab-btn ${sub === 'compliance' ? 'active' : ''}" data-saf="compliance">Laws (12)</button>
      </div>
      ${body}
    `;
  }

  // ---------------------------------------------------------------------------
  // RENDER LOOP & EVENTS
  // ---------------------------------------------------------------------------
  function render() {
    document.documentElement.dataset.theme = state.theme;
    document.querySelectorAll('.corridor-tab').forEach((b) => {
      const a = b.dataset.market === state.market;
      b.classList.toggle('active', a);
      b.setAttribute('aria-selected', String(a));
    });
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === state.tab));

    const sub = document.getElementById('market-subtitle');
    if (sub) sub.textContent = state.market === 'EU' ? 'Estonia / EU · EUR · 23 Categories' : 'Ghana · GHS · 23 Categories';

    const main = document.getElementById('main-content');
    if (state.tab === 'home') main.innerHTML = renderHome();
    else if (state.tab === 'bookings') main.innerHTML = renderBookings();
    else if (state.tab === 'agent') main.innerHTML = renderAgent();
    else if (state.tab === 'jobs') main.innerHTML = renderJobs();
    else if (state.tab === 'safety') main.innerHTML = renderSafety();

    document.getElementById('cat-search')?.addEventListener('input', (e) => {
      state.search = e.target.value;
      render();
      const el = document.getElementById('cat-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    document.querySelectorAll('[data-group]').forEach((b) => b.addEventListener('click', () => { state.groupFilter = b.dataset.group; render(); }));
    document.querySelectorAll('[data-book]').forEach((b) => b.addEventListener('click', () => openBookingModal(b.dataset.book)));

    document.querySelectorAll('[data-bact]').forEach((b) => b.addEventListener('click', () => {
      const ord = state.bookings.find((x) => x.id === b.dataset.id);
      if (!ord) return;
      if (b.dataset.bact === 'complete') {
        ord.status = 'COMPLETED';
        showToast(`PIN confirmed! Released ${fmt(ord.gross * 0.85, ord.market)} to Agent.`);
      } else {
        ord.status = 'REFUNDED';
        showToast(`Refund-first Assurance triggered (${fmt(ord.gross, ord.market)}).`);
      }
      saveState();
      render();
    }));

    document.getElementById('ag-name')?.addEventListener('input', (e) => { state.agentProfile.name = e.target.value; saveState(); });
    document.getElementById('ag-mot')?.addEventListener('change', (e) => { state.agentProfile.modeOfTransport = e.target.value; saveState(); render(); showToast('Mode of Transport saved.'); });

    document.querySelectorAll('[data-apply]').forEach((b) => b.addEventListener('click', () => {
      if (!state.appliedJobs.includes(b.dataset.apply)) {
        state.appliedJobs.push(b.dataset.apply);
        saveState();
        render();
        showToast(`Application submitted for ${b.dataset.apply}!`);
      }
    }));

    document.querySelectorAll('[data-saf]').forEach((b) => b.addEventListener('click', () => { state.safetySub = b.dataset.saf; saveState(); render(); }));
  }

  document.querySelectorAll('.corridor-tab').forEach((b) => b.addEventListener('click', () => { state.market = b.dataset.market; saveState(); render(); }));
  document.querySelectorAll('.nav-btn').forEach((b) => b.addEventListener('click', () => { state.tab = b.dataset.tab; saveState(); render(); window.scrollTo({ top: 0, behavior: 'instant' }); }));
  document.getElementById('theme-btn')?.addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); render(); });
  document.getElementById('modal-backdrop')?.addEventListener('click', (e) => { if (e.target.id === 'modal-backdrop') closeModal(); });

  document.getElementById('sos-btn')?.addEventListener('click', () => {
    const isEU = state.market === 'EU';
    openModal(`
      <div class="card-header"><div><h2 class="card-title" style="color:var(--danger);">Emergency SOS (R-07)</h2><p class="card-sub">Safety before money. Leave unsafe situations immediately with zero penalty.</p></div><button type="button" class="btn btn-secondary btn-sm" id="modal-close">✕</button></div>
      <div class="note-box" style="margin-bottom:10px;"><strong>${isEU ? 'Estonia / EU Emergency: 112' : 'Ghana Emergency: 112 · Ambulance: 193 · Police: 191'}</strong></div>
      <button type="button" id="trigger-sos" class="btn btn-danger" style="width:100%;">Send Live SOS Alert to Safety Desk</button>
    `);
    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('trigger-sos')?.addEventListener('click', () => {
      const d = new Date();
      const ts = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      state.sosAlerts.unshift({ market: state.market, ts, note: `SOS triggered by ${state.agentProfile.name}. Safety Desk alerted.` });
      state.tab = 'safety';
      state.safetySub = 'desk';
      saveState();
      closeModal();
      render();
      showToast('SOS logged in Safety Desk!');
    });
  });

  const installBtn = document.getElementById('install-btn');
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; if (installBtn) installBtn.hidden = false; });
  installBtn?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.hidden = true;
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }

  render();
})();
