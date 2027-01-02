(() => {
  'use strict';

  const D = window.DEXTRO_DATA;
  const STORAGE_KEY = 'dextrosoft_v3_shared';

  const GROUP_ORDER = [
    { id: 'A', label: 'Group A · Education, Research & Counselling' },
    { id: 'B', label: 'Group B · Services, Home & Personal Care' },
    { id: 'C', label: 'Group C · Repairs & Maintenance' },
    { id: 'D', label: 'Group D · Mobility, Dispatch & Ride-Hailing' },
    { id: 'E', label: 'Group E · Cross-Border Trade & Digital' }
  ];

  const PARTNER_ROLES = [
    { cat: 'A1–A4', role: 'Teachers & Instructors (All Subjects / ESL / Adult Ed)', tiers: 'V1 V2 V3' },
    { cat: 'A5', role: 'Psychology Graduates & Licensed Counsellors', tiers: 'V1 V2 V3 + Sup.' },
    { cat: 'A6', role: 'Research & Thesis Coaches (Editing/Methodology — No Ghostwriting)', tiers: 'V1 V2 + Integrity', tiersEU: 'V1 V2 + Integrity (AI Act)' },
    { cat: 'A7', role: 'Data Analysts, Statisticians & BI Visualization Specialists', tiers: 'V1 V2 + Act 843', tiersEU: 'V1 V2 + GDPR Art. 89' },
    { cat: 'B1', role: 'Gardeners & Compound Landscapers', roleEU: 'Gardeners, Snow Clearing & Exterior Crew', tiers: 'V1 V2 V3' },
    { cat: 'B2', role: 'Hairdressers & Barbers', tiers: 'V1 V2 (V3 home)' },
    { cat: 'B3', role: 'Laundry & Home Cleaning Agents', tiers: 'V1 (V3 cleaners)' },
    { cat: 'B4', role: 'Carpenters, Masons, Electricians, Plumbers, Welders, Painters & Fumigators', roleEU: 'Electricians, Plumbers, Carpenters, Masons, Chimney Sweeps & HVAC', tiers: 'V1 V2 V3' },
    { cat: 'B5', role: 'Fashion Designers & Dressmakers', tiers: 'V1 V2' },
    { cat: 'B6', role: 'Beauticians & Beauty Product Sellers', tiers: 'V1 V2' },
    { cat: 'B7', role: 'Licensed Paramedics & Clinicians', tiers: 'V1 V2 V3 + Licence' },
    { cat: 'B8', role: 'House Mold Remediation & Damp Technicians', tiers: 'V1 V2 V3 (EPA)', tiersEU: 'V1 V2 V3 (BPR/REACH)' },
    { cat: 'B9', role: 'Solar, Generator, Borehole, Water-Tank & CCTV Techs', roleEU: 'Heat-Pump, Sauna, HRV & Smart-Home Techs', tiers: 'V1 V2 (V3 home)' },
    { cat: 'B10', role: 'Nannies, Babysitters & House Helps', tiers: 'V1 V2 V3 (18+)' },
    { cat: 'B11', role: 'Licensed Unarmed House Security Guards', tiers: 'V1 V2 V3 + L.I. 1571', tiersEU: 'V1 V2 V3 + Turvaseadus' },
    { cat: 'B12', role: 'Caregivers (Elderly, Disability & Post-Hospital)', tiers: 'V1 V2 V3 + First Aid' },
    { cat: 'C1', role: 'Phone/Laptop Repairers & IT Professionals', tiers: 'V1 V2' },
    { cat: 'C2', role: 'Qualified Auto-Mechanics, EV Techs & Tow Operators', tiers: 'V1 V2' },
    { cat: 'D1', role: 'Dispatch Riders & Couriers (Foot/Bike/Okada/Aboboyaa/Van)', roleEU: 'Couriers (Foot/E-Bike/Scooter/Car/EV/Van)', tiers: 'V1 V2' },
    { cat: 'D2', role: 'Licensed Taxi & Ride-Hailing Drivers (Bolt-Style)', tiers: 'V1 V2 V3 + DVLA', tiersEU: 'V1 V2 V3 + Ühistranspordiseadus' },
    { cat: 'E1', role: 'Agronomists, Foresters, GIS & EUDR Verifiers', tiers: 'V1 V2 V3 + Audit' },
    { cat: 'E2', role: 'Diaspora Inspectors, GRA Tax Prep & Translators', roleEU: 'e-Residency, EMTA Tax & Certified Translators', tiers: 'V1 V2 (V3 docs)' }
  ];

  const DEFAULT_STATE = {
    market: 'GH',
    tab: 'home',
    groupFilter: 'ALL',
    search: '',
    theme: 'light',
    appliedPartners: [],
    agentProfile: {
      name: 'Kwame Mensah',
      modeOfTransport: 'car',
      ghRecipient: 'RCP_kwame_momo_024',
      euAccount: 'acct_1Q9xDextroEE01',
      ratePerKmGhs: 14,
      ratePerKmEur: 1.25,
      guarantorName: '',
      guarantorPhone: '',
      phone: '',
      email: '',
      docs: {}
    },
    orders: [
      {
        id: 'DX-GH-2084', market: 'GH', catCode: 'E1',
        title: 'EUDR Cocoa Plot Verification (4 lots)', buyer: 'Ashanti Cocoa Co-op',
        method: 'MTN MoMo', modeOfTransport: 'Saloon / Hatchback Car',
        gross: 2800, status: 'IN_ESCROW', pin: '7390',
        gatewayRef: 'PSTK_gh_9982410a', recipientCode: 'RCP_kwame_momo_024',
        idempotencyKey: 'idem_gh_2084_init', webhookVerified: true,
        extra: 'Cocoa · 5 ha (WGS 84 Polygon) · 31 Dec 2020 Clear · TRACES DDS'
      },
      {
        id: 'DX-EE-1041', market: 'EU', catCode: 'A7',
        title: 'SPSS / R Survey Analytics & Charts', buyer: 'Tartu Research Group',
        method: 'SEPA Instant', modeOfTransport: 'Virtual / Remote-Only',
        gross: 220, status: 'IN_ESCROW', pin: '4821',
        gatewayRef: 'pi_3Qf8xK2eZvKYlo2C1', recipientCode: 'acct_1Q9xDataEE01',
        idempotencyKey: 'idem_eu_1041_init', webhookVerified: true,
        extra: 'Anonymised dataset · GDPR Art. 89 · Reproducible R script'
      }
    ],
    ledger: [
      { ts: '09:10', orderId: 'DX-EE-1041', market: 'EU', event: 'WEBHOOK payment_intent.succeeded', state: 'IN_ESCROW', net: '€187.00', idem: 'idem_eu_1041_init' },
      { ts: '11:25', orderId: 'DX-GH-2084', market: 'GH', event: 'WEBHOOK charge.success', state: 'IN_ESCROW', net: 'GHS 2,380.00', idem: 'idem_gh_2084_init' }
    ],
    supportTickets: [],
    sosAlerts: [],
    royalty: { grossCommissionGhs: 120000, gatewayFeesGhs: 18500, localOpexGhs: 21500, royaltyPct: 75, ghsPerEur: 16.5, whtPct: 10 },
    checklist: {
      ee_id: true, ee_reg: false, ee_addr: true, ee_bank: false, ee_stripe: false, ee_acc: false,
      gh_card: true, gh_pass: true, gh_permit: true, gh_codir: false, gh_form26: false,
      gh_orc: false, gh_sec: false, gh_aud: false, gh_bank: false, gh_psp: false, ic_signed: false
    },
    agreement: {
      eeName: 'Dextrosoft OÜ', eeCode: '16900000', eeAddr: 'Riia 12, Tartu, 51004, Estonia',
      ghName: 'Dextrosoft Ghana LIMITED', ghOrc: 'CS000002026', ghTin: 'C0000000000',
      ghAddr: 'GA-123-4567, Independence Ave, Accra, Ghana',
      appName: 'Dextrosoft', effDate: '15 January 2027', royaltyPct: '75',
      founderName: 'John Kupagme', coDirName: '[Resident Co-Director Full Name]'
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const p = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE), ...p,
        agentProfile: { ...DEFAULT_STATE.agentProfile, ...(p.agentProfile || {}) },
        royalty: { ...DEFAULT_STATE.royalty, ...(p.royalty || {}) },
        checklist: { ...DEFAULT_STATE.checklist, ...(p.checklist || {}) },
        agreement: { ...DEFAULT_STATE.agreement, ...(p.agreement || {}) }
      };
    } catch { return structuredClone(DEFAULT_STATE); }
  }

  let state = loadState();
  let session = window.DEXTRO_AUTH.getSession();
  let deferredInstallPrompt = null;

  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }
  function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function fmt(n, mkt) { return (mkt === 'EU' ? '€' : 'GHS ') + (Number(n) || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function nowClock() { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
  function randId(p) { return `${p}_${Math.random().toString(36).slice(2, 9)}`; }
  function badgeClass(st) { return st === 'IN_ESCROW' ? 'badge-escrow' : st === 'RELEASED' ? 'badge-released' : st === 'REFUNDED' ? 'badge-refunded' : 'badge-pending'; }
  function catName(c, m) { return m === 'EU' ? (c.nameEU || c.name) : (c.nameGH || c.name); }
  function catDesc(c, m) { return m === 'EU' ? (c.descEU || c.desc || '') : (c.descGH || c.desc || ''); }
  function modesForMarket(m) {
    return D.modesOfTransport.filter((x) => !x.markets || x.markets.includes(m)).map((x) => ({
      ...x, label: m === 'EU' ? (x.labelEU || x.label) : x.label,
      payload: m === 'EU' ? (x.payloadEU || x.payload) : x.payload,
      tiers: m === 'EU' ? (x.tiersEU || x.tiers) : x.tiers
    }));
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg; el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2800);
  }
  function openModal(html) {
    const bd = document.getElementById('modal-backdrop'), sh = document.getElementById('modal-sheet');
    if (bd && sh) { sh.innerHTML = html; bd.hidden = false; }
  }
  function closeModal() { const bd = document.getElementById('modal-backdrop'); if (bd) bd.hidden = true; }

  // ---------------------------------------------------------------------------
  // TAB 1: CATEGORIES (25, localized Ghana vs Estonia/EU)
  // ---------------------------------------------------------------------------
  function renderHome() {
    const isEU = state.market === 'EU';
    const q = state.search.trim().toLowerCase();
    const chips = [
      ['ALL', 'All (25)'], ['A', 'A · Edu/Research (7)'], ['B', 'B · Home/Care (12)'],
      ['C', 'C · Repairs (2)'], ['D', 'D · Mobility (2)'], ['E', 'E · EUDR/Trade (2)']
    ];
    const matching = D.categories.filter((c) => {
      if (state.groupFilter !== 'ALL' && c.group !== state.groupFilter) return false;
      if (!q) return true;
      return `${c.code} ${catName(c, state.market)} ${catDesc(c, state.market)} ${c.uc}`.toLowerCase().includes(q);
    });
    const grouped = GROUP_ORDER.map((g) => {
      const items = matching.filter((c) => c.group === g.id);
      if (!items.length) return '';
      return `<div class="group-banner"><span class="group-banner-title">${esc(g.label)}</span><span class="group-banner-count">${items.length}</span></div>` +
        items.map((cat) => {
          const band = isEU ? `€${cat.eur[0]}–${cat.eur[1]}` : `GHS ${cat.ghs[0]}–${cat.ghs[1]}`;
          return `<article class="cat-card">
            <div class="cat-top">
              <div style="display:flex;align-items:center;gap:7px;"><span class="cat-code">${cat.code}</span><h3 class="cat-title">${esc(catName(cat, state.market))}</h3></div>
              <span class="badge badge-teal">${cat.uc}</span>
            </div>
            <p class="cat-desc">${esc(catDesc(cat, state.market))}</p>
            <div class="cat-meta"><span>${esc(cat.archetype)}</span> · <span>Tiers: <strong>${esc(cat.tiers)}</strong></span></div>
            <div class="cat-foot">
              <div class="cat-price">${band} <span style="font-weight:500;color:var(--text-muted);font-size:11px;">/ ${esc(cat.unit)}</span></div>
              <button type="button" class="btn btn-primary btn-sm" data-book="${cat.code}">Book</button>
            </div>
          </article>`;
        }).join('');
    }).join('');

    return `
      <section class="card">
        <div class="card-header" style="margin-bottom:6px;">
          <div>
            <h2 class="card-title">Dextrosoft Services (25 Categories)</h2>
            <p class="card-sub">Escrow-protected booking with verified <strong>Agents</strong> in ${isEU ? 'Estonia / EU (EUR)' : 'Ghana (GHS)'}.</p>
          </div>
        </div>
        <input id="cat-search" class="search-input" type="search" placeholder="Search research, thesis, data, nanny, security, taxi, EUDR…" value="${esc(state.search)}" />
        <div class="chip-row" style="margin-top:8px;">
          ${chips.map(([id, lbl]) => `<button type="button" class="chip ${state.groupFilter === id ? 'active' : ''}" data-group="${id}">${lbl}</button>`).join('')}
        </div>
      </section>
      <div style="display:flex;flex-direction:column;gap:8px;">${grouped || '<div class="card"><p class="card-sub">No matching categories.</p></div>'}</div>
    `;
  }

  function openBookingModal(catCode) {
    const cat = D.categories.find((x) => x.code === catCode);
    if (!cat) return;
    const mkt = state.market, isEU = mkt === 'EU';
    const isTransport = cat.code === 'D1' || cat.code === 'D2';
    const isEudr = cat.code === 'E1';
    const isResearch = cat.code === 'A6' || cat.code === 'A7';
    const baseGross = isEU ? cat.sampleEur : cat.sampleGhs;

    openModal(`
      <div class="card-header">
        <div><h2 class="card-title">${cat.code} · ${esc(catName(cat, mkt))}</h2><p class="card-sub">Escrow protected until you confirm completion with your PIN.</p></div>
        <button type="button" class="btn btn-secondary btn-sm" id="modal-close">✕</button>
      </div>
      <form id="book-form" class="form-grid">
        <div class="form-field full"><label>Service Request Title</label><input id="bk-title" required value="${esc(catName(cat, mkt))}" /></div>
        <div class="form-field full"><label>Brief Description of the Task</label><textarea id="bk-desc" rows="2" required placeholder="Briefly describe scope, location details, timing, or special needs…"></textarea></div>
        <div class="form-field"><label>Seeker Full Name</label><input id="bk-buyer" required value="${esc(session?.name || (isEU ? 'Katri Tamm' : 'Ama Boateng'))}" /></div>
        <div class="form-field"><label>${isEU ? 'Estonian ID Code (isikukood)' : 'Ghana Card PIN'}</label><input id="bk-idcode" required placeholder="${isEU ? 'e.g., 39001010000' : 'e.g., GHA-000000000-0'}" /></div>
        <div class="form-field"><label>Seeker Phone Number</label><input id="bk-phone" type="tel" required placeholder="${isEU ? '+372 ...' : '+233 ...'}" /></div>
        <div class="form-field"><label>Seeker Email Address</label><input id="bk-email" type="email" required value="${esc(session?.email || '')}" placeholder="you@example.com" /></div>
        <div class="form-field full"><label>Payment Method</label><select id="bk-method">${isEU ? '<option>SEPA Transfer</option><option>EU Card</option><option>Apple Pay</option>' : '<option>MTN MoMo</option><option>Telecel Cash</option><option>AirtelTigo Money</option><option>Local Card</option>'}</select></div>
        ${isTransport ? `<div class="form-field"><label>Mode of Transport</label><select id="bk-mot">${modesForMarket(mkt).filter((m) => m.id !== 'virtual').map((m) => `<option value="${m.id}" ${m.id === (cat.code === 'D1' ? 'motorcycle' : 'car') ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}</select></div><div class="form-field"><label>Distance (km)</label><input id="bk-km" type="number" min="1" step="0.5" value="8" /></div>` : ''}
        ${isEudr ? `<div class="form-field full"><label>EUDR Commodity</label><select id="bk-commodity">${D.eudrCommodities.map((x) => `<option>${esc(x)}</option>`).join('')}</select></div><div class="form-field full"><label>Plot Area (ha)</label><input id="bk-ha" type="number" min="0.5" step="0.5" value="5" /><div id="eudr-hint" class="note-box" style="margin-top:4px;"></div></div>` : ''}
        ${isResearch ? `<div class="form-field full"><div class="note-box">${cat.code === 'A6' ? (isEU ? 'Ethical coaching/editing only — NO ghostwriting (Autoriõiguse seadus, Kõrgharidusseadus & EU AI Act).' : 'Ethical coaching/editing only — NO ghostwriting (Ghana Copyright Act 690 & GTEC ethics).') : (isEU ? 'Anonymise datasets before upload (GDPR Art. 89 / IKS / DSM Copyright).' : 'Anonymise personal/survey data before upload (Ghana Act 843 & Act 1038).')}</div></div>` : ''}
        <div class="form-field full"><label>Escrow Amount (${isEU ? 'EUR' : 'GHS'})</label><input id="bk-gross" type="number" min="1" step="0.01" required value="${baseGross}" /></div>
        <div class="form-field full">
          <label style="display:flex;align-items:flex-start;gap:7px;font-size:11px;font-weight:500;">
            <input type="checkbox" id="bk-consent" required style="width:16px;height:16px;margin-top:2px;flex-shrink:0;" />
            <span>I consent to Dextrosoft OÜ collecting my contact, ID code &amp; task details solely to fulfill and protect this booking under <strong>Ghana Data Protection Act, 2012 (Act 843)</strong> and <strong>EU GDPR (2016/679) / Estonian Personal Data Protection Act (IKS)</strong>.</span>
          </label>
        </div>
        <div class="form-field full"><button type="submit" class="btn btn-primary" style="width:100%;">Submit Booking to Escrow</button></div>
      </form>
    `);

    const sync = () => {
      const haEl = document.getElementById('bk-ha'), hint = document.getElementById('eudr-hint');
      if (haEl && hint) {
        const ha = Number(haEl.value) || 0;
        hint.innerHTML = ha >= 4 ? `<strong>≥ 4 ha:</strong> Closed <strong>WGS 84 Polygon</strong> + TRACES DDS.` : `<strong>&lt; 4 ha:</strong> Single <strong>WGS 84 GPS Point</strong> + TRACES DDS.`;
      }
      const kmEl = document.getElementById('bk-km'), motEl = document.getElementById('bk-mot'), gEl = document.getElementById('bk-gross');
      if (kmEl && motEl && gEl) {
        const mot = D.modesOfTransport.find((m) => m.id === motEl.value);
        if (mot) {
          const rate = isEU ? (mot.eurPerKm[0] + mot.eurPerKm[1]) / 2 : (mot.ghsPerKm[0] + mot.ghsPerKm[1]) / 2;
          gEl.value = ((isEU ? 3.5 : 12) + (Number(kmEl.value) || 1) * rate).toFixed(2);
        }
      }
    };
    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('bk-km')?.addEventListener('input', sync);
    document.getElementById('bk-mot')?.addEventListener('change', sync);
    document.getElementById('bk-ha')?.addEventListener('input', sync);
    sync();

    document.getElementById('book-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = `DX-${mkt}-${Math.floor(1000 + Math.random() * 8999)}`;
      const gross = Math.max(1, Number(document.getElementById('bk-gross').value) || baseGross);
      const method = document.getElementById('bk-method').value;
      const motObj = D.modesOfTransport.find((m) => m.id === (document.getElementById('bk-mot')?.value || state.agentProfile.modeOfTransport));
      let extra = `${cat.archetype} · ${cat.tiers}`;
      if (isEudr) {
        const ha = Number(document.getElementById('bk-ha')?.value) || 1;
        extra = `${document.getElementById('bk-commodity')?.value || 'Cocoa'} · ${ha} ha (${ha >= 4 ? 'WGS 84 Polygon' : 'GPS Point'})`;
      } else if (isTransport) extra = `${document.getElementById('bk-km')?.value || 8} km · Mode: ${motObj ? motObj.label : 'Car'}`;
      const ord = {
        id, market: mkt, catCode: cat.code,
        title: document.getElementById('bk-title').value.trim(),
        taskDescription: document.getElementById('bk-desc').value.trim(),
        buyer: document.getElementById('bk-buyer').value.trim(),
        buyerPhone: document.getElementById('bk-phone').value.trim(),
        buyerEmail: document.getElementById('bk-email').value.trim(),
        buyerIdCode: document.getElementById('bk-idcode').value.trim(),
        dataConsent: true,
        method, modeOfTransport: motObj ? motObj.label : 'Virtual / Remote-Only',
        gross, status: 'PENDING', pin: String(Math.floor(1000 + Math.random() * 8999)),
        gatewayRef: isEU ? randId('pi') : randId('PSTK'),
        recipientCode: isEU ? state.agentProfile.euAccount : state.agentProfile.ghRecipient,
        idempotencyKey: randId(`idem_${mkt.toLowerCase()}`), webhookVerified: false, extra
      };
      state.orders.unshift(ord);
      state.ledger.unshift({ ts: nowClock(), orderId: id, market: mkt, event: `INIT ${cat.code} (${method})`, state: 'PENDING', net: fmt(gross * 0.85, mkt), idem: ord.idempotencyKey });
      state.tab = 'orders';
      saveState(); closeModal(); render();
      showToast(`Booking ${id} submitted!`);
    });
  }

  // ---------------------------------------------------------------------------
  // TAB 2: ORDERS (User view — clean status, PIN & dispute)
  // ---------------------------------------------------------------------------
  function renderOrders() {
    const list = state.orders.filter((o) => o.market === state.market);
    return `
      <section class="card"><div class="card-header"><div><h2 class="card-title">My Bookings (${list.length})</h2><p class="card-sub">Share your 4-digit PIN only after service is delivered to release escrow.</p></div></div></section>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${list.length === 0 ? '<div class="card"><p class="card-sub">No bookings yet. Tap <strong>Categories</strong> to book.</p></div>' : list.map((o) => `
          <article class="order-card">
            <div class="order-top"><span class="order-title">${esc(o.catCode)} · ${esc(o.title)}</span><span class="badge ${badgeClass(o.status)}">${esc(o.status)}</span></div>
            <div class="order-meta">
              <strong>${esc(o.id)}</strong> · ${esc(o.method)} · PIN: <code>${esc(o.pin)}</code><br/>
              ${o.taskDescription ? `<strong>Task:</strong> ${esc(o.taskDescription)}<br/>` : ''}
              ${(o.buyerPhone || o.buyerEmail || o.buyerIdCode) ? `<strong>ID/Contact:</strong> ${esc(o.buyerIdCode || '')}${o.buyerPhone ? ' · ' + esc(o.buyerPhone) : ''}${o.buyerEmail ? ' · ' + esc(o.buyerEmail) : ''}<br/>` : ''}
              ${esc(o.extra)} · Total: <strong>${fmt(o.gross, o.market)}</strong>
            </div>
            <div class="btn-row">
              ${o.status === 'IN_ESCROW' ? `<button type="button" class="btn btn-ok btn-sm" data-uact="confirm" data-id="${esc(o.id)}">Confirm PIN Done</button><button type="button" class="btn btn-danger btn-sm" data-uact="dispute" data-id="${esc(o.id)}">Report Issue</button>` : ''}
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 3: AGENT HUB (Mode of Transport declaration)
  // ---------------------------------------------------------------------------
  function vaultDocSlots(mkt) {
    const isEU = mkt === 'EU';
    return [
      { key: 'v1_id', tier: 'V1', label: isEU ? 'Estonian e-ID / Smart-ID / Passport + Permit' : 'Ghana Card (Front & Back) + Selfie' },
      { key: 'v1_loc', tier: 'V1', label: isEU ? 'Proof of Address (Utility / Lease)' : 'Location Proof (GhanaPostGPS / Utility Bill)' },
      { key: 'v2_lic', tier: 'V2', label: isEU ? 'Licence / Credential / Degree / Card' : 'Trade / DVLA / L.I.1571 / Degree / Cert' },
      { key: 'v3_clr', tier: 'V3', label: isEU ? 'Criminal Record Extract (Karistusregister)' : 'Police Clearance Certificate' }
    ];
  }

  function renderAgent() {
    const a = state.agentProfile, isEU = state.market === 'EU';
    const docs = a.docs || {};
    const slots = vaultDocSlots(state.market);
    const uploadedCount = slots.filter((s) => Boolean(docs[s.key])).length;
    const pct = Math.round((uploadedCount / slots.length) * 100);
    const avail = modesForMarket(state.market);
    const mot = avail.find((m) => m.id === a.modeOfTransport) || avail.find((m) => m.id === 'car') || avail[0];
    const incoming = state.orders.filter((o) => o.market === state.market && o.status === 'IN_ESCROW');

    return `
      <section class="card">
        <div class="card-header">
          <div><h2 class="card-title">My Verification Documents</h2><p class="card-sub">Upload your required <strong>V1–V3</strong> documents once here (PDF, JPG, or PNG).</p></div>
          <span class="badge ${uploadedCount === slots.length ? 'badge-released' : 'badge-pending'}">${uploadedCount}/${slots.length} Ready</span>
        </div>
        <div class="progress-bar" style="margin-bottom:10px;"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="form-grid" style="margin-bottom:10px;">
          <div class="form-field"><label>Guarantor Full Name (V1)</label><input id="ag-gname" placeholder="Full legal name" value="${esc(a.guarantorName || '')}" /></div>
          <div class="form-field"><label>Guarantor Phone (V1)</label><input id="ag-gphone" placeholder="${isEU ? '+372 ...' : '+233 ...'}" value="${esc(a.guarantorPhone || '')}" /></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${slots.map((s) => {
            const f = docs[s.key];
            return `
              <div style="border:1px solid ${f ? 'var(--ok)' : 'var(--border)'};border-radius:11px;padding:10px;background:var(--surface-alt);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                  <span style="font-size:12px;font-weight:700;">${esc(s.label)}</span>
                  <span class="badge ${f ? 'badge-released' : 'badge-teal'}">${f ? '✓ ' + s.tier : s.tier}</span>
                </div>
                ${f ? `<div style="font-size:11px;color:var(--ok);margin-bottom:6px;">Uploaded: <strong>${esc(f.name)}</strong> (${f.sizeKb} KB) ${f.dataUrl ? `· <a href="${f.dataUrl}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:700;">View</a>` : ''}</div>` : `<div style="font-size:11px;color:var(--text-muted);margin-bottom:6px;">Not uploaded yet</div>`}
                <label class="btn ${f ? 'btn-secondary' : 'btn-primary'} btn-sm" style="cursor:pointer;">
                  ${f ? 'Replace File' : 'Choose & Upload File'}
                  <input type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" data-vault-key="${s.key}" data-vault-tier="${s.tier}" data-vault-label="${esc(s.label)}" hidden />
                </label>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="card">
        <div class="card-header"><div><h2 class="card-title">Agent Profile</h2><p class="card-sub">All service providers, researchers, analysts, nannies, guards, caregivers &amp; drivers are unified as <strong>Agents</strong>.</p></div><span class="badge badge-released">V1·V2·V3</span></div>
        <div class="form-grid">
          <div class="form-field full"><label>Agent Name</label><input id="ag-name" value="${esc(a.name)}" /></div>
          <div class="form-field"><label>Phone Number</label><input id="ag-phone" type="tel" placeholder="${isEU ? '+372 ...' : '+233 ...'}" value="${esc(a.phone || '')}" /></div>
          <div class="form-field"><label>Email Address</label><input id="ag-email" type="email" placeholder="you@example.com" value="${esc(a.email || session?.email || '')}" /></div>
          <div class="form-field full"><label>Mode of Transport Declared at Registration</label><select id="ag-mot">${avail.map((m) => `<option value="${m.id}" ${m.id === mot.id ? 'selected' : ''}>${esc(m.label)} — ${esc(m.payload)}</option>`).join('')}</select></div>
          <div class="form-field full"><div class="note-box">Radius: <strong>${mot.radiusKm ? mot.radiusKm + ' km' : 'Global / Virtual'}</strong> · Payload: <strong>${esc(mot.payload)}</strong><br/>Tiers: <strong>${esc(mot.tiers.join(', '))}</strong> · Band: <strong>${isEU ? `€${mot.eurPerKm[0]}–${mot.eurPerKm[1]}/km` : `GHS ${mot.ghsPerKm[0]}–${mot.ghsPerKm[1]}/km`}</strong></div></div>
        </div>
      </section>
      <section class="card">
        <h2 class="card-title" style="margin-bottom:6px;">Funded Assignments (${incoming.length})</h2>
        ${incoming.length === 0 ? '<p class="card-sub">No funded assignments right now.</p>' : incoming.map((o) => `<div class="order-card" style="margin-bottom:6px;"><div class="order-top"><span class="order-title">${esc(o.catCode)} · ${esc(o.title)}</span><span class="badge badge-escrow">IN_ESCROW</span></div><div class="order-meta">PIN: <code>${esc(o.pin)}</code> · Your Net (85%): <strong>${fmt(o.gross * 0.85, o.market)}</strong></div></div>`).join('')}
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // REQUIRED PARTNER VERIFICATION DOCUMENTS (V1, V2, V3 — GH vs EU)
  // ---------------------------------------------------------------------------
  function requiredDocsFor(cat, mkt) {
    const isEU = mkt === 'EU';
    const docs = [
      { key: 'v1_id', tier: 'V1', label: isEU ? 'Estonian e-ID / Smart-ID / Passport + Permit' : 'Ghana Card (Front & Back) + Selfie' },
      { key: 'v1_loc', tier: 'V1', label: isEU ? 'Proof of Estonian/EU Address (Utility/Lease)' : 'Location Proof (GhanaPostGPS / Utility Bill)' }
    ];
    if (cat.startsWith('D1') || cat.startsWith('D2')) {
      docs.push({ key: 'v2_lic', tier: 'V2', label: isEU ? 'EU Licence & Ühistranspordiseadus Cards' : 'DVLA Commercial Licence & Roadworthiness' });
    } else if (cat === 'B11') {
      docs.push({ key: 'v2_lic', tier: 'V2', label: isEU ? 'Estonia Turvaseadus Guard Qualification' : 'Ghana L.I. 1571 Security Licence / Vetting' });
    } else if (cat === 'B7') {
      docs.push({ key: 'v2_lic', tier: 'V2', label: isEU ? 'Terviseamet Clinical Licence' : 'MDC / NMC / HeFRA Licence' });
    } else if (cat === 'B12') {
      docs.push({ key: 'v2_lic', tier: 'V2', label: 'Caregiver Certificate + First Aid / CPR' });
    } else if (cat === 'B8') {
      docs.push({ key: 'v2_lic', tier: 'V2', label: isEU ? 'EU BPR / REACH Biocide Handling Cert' : 'Ghana EPA Biocide & Remediation Cert' });
    } else if (cat === 'A6' || cat === 'A7') {
      docs.push({ key: 'v2_lic', tier: 'V2', label: 'Degree / Transcript / Data Portfolio' });
    } else if (cat === 'E1') {
      docs.push({ key: 'v2_lic', tier: 'V2', label: 'Agronomy / Forestry / GIS Auditor Accreditation' });
    } else if (cat !== 'B3') {
      docs.push({ key: 'v2_lic', tier: 'V2', label: isEU ? 'Category Credential / Trade Certificate' : 'Category Credential / Trade Licence' });
    }
    const needsV3 = ['A1–A4', 'A5', 'B1', 'B2', 'B3', 'B4', 'B7', 'B8', 'B9', 'B10', 'B11', 'B12', 'D2', 'E1', 'E2'].includes(cat);
    if (needsV3) {
      docs.push({ key: 'v3_clr', tier: 'V3', label: isEU ? 'Criminal Record Extract (Karistusregister)' : 'Police Clearance Certificate' });
    }
    return docs;
  }

  function openPartnerApplyModal(cat) {
    const isEU = state.market === 'EU';
    const roleObj = PARTNER_ROLES.find((r) => r.cat === cat);
    const roleTitle = roleObj ? ((isEU && roleObj.roleEU) ? roleObj.roleEU : roleObj.role) : cat;
    const reqDocs = requiredDocsFor(cat, state.market);
    const attached = {};

    openModal(`
      <div class="card-header">
        <div>
          <h2 class="card-title">Partner Verification · ${esc(cat)}</h2>
          <p class="card-sub">${esc(roleTitle)}</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="modal-close">✕</button>
      </div>
      <form id="partner-apply-form" class="form-grid">
        <div class="form-field full">
          <label>Applicant Full Name</label>
          <input id="pa-name" required value="${esc(session?.name || state.agentProfile.name)}" />
        </div>
        <div class="form-field">
          <label>Applicant Phone Number</label>
          <input id="pa-phone" type="tel" required placeholder="${isEU ? '+372 ...' : '+233 ...'}" value="${esc(state.agentProfile.phone || '')}" />
        </div>
        <div class="form-field">
          <label>Applicant Email Address</label>
          <input id="pa-email" type="email" required placeholder="you@example.com" value="${esc(state.agentProfile.email || session?.email || '')}" />
        </div>
        <div class="form-field">
          <label>Guarantor Full Name (V1 · Mandatory)</label>
          <input id="pa-gname" required placeholder="Full legal name" />
        </div>
        <div class="form-field">
          <label>Guarantor Phone (V1 · Mandatory)</label>
          <input id="pa-gphone" required placeholder="${isEU ? '+372 ...' : '+233 ...'}" />
        </div>
        <div class="form-field full">
          <label>Guarantor Relationship</label>
          <input id="pa-grel" placeholder="e.g., Employer, Parent, Community Leader" />
        </div>
        <div class="form-field full">
          <div class="note-box" style="margin-bottom:4px;"><strong>Required Documents (${reqDocs.length}):</strong> Attach clear PDF, JPG, or PNG copies.</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${reqDocs.map((d) => `
              <div style="border:1px solid var(--border);border-radius:10px;padding:8px 10px;background:var(--surface-alt);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                  <span style="font-size:11.5px;font-weight:700;">${esc(d.label)}</span>
                  <span class="badge badge-teal">${d.tier}</span>
                </div>
                <input type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" data-doc-key="${d.key}" data-doc-label="${esc(d.label)}" data-doc-tier="${d.tier}" required style="font-size:11.5px;padding:4px 0;background:transparent;border:none;" />
                <div id="status-${d.key}" style="font-size:10.5px;color:var(--text-muted);">No file selected</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="form-field full">
          <label style="display:flex;align-items:flex-start;gap:7px;font-size:11px;font-weight:500;">
            <input type="checkbox" id="pa-attest" required style="width:16px;height:16px;margin-top:2px;flex-shrink:0;" />
            <span>I confirm all uploaded documents are genuine and consent to verification and processing under both <strong>Ghana Data Protection Act, 2012 (Act 843)</strong> and <strong>EU GDPR (2016/679) / Estonian Personal Data Protection Act (IKS)</strong>.</span>
          </label>
        </div>
        <div class="form-field full">
          <button type="submit" class="btn btn-primary" style="width:100%;">Submit Application &amp; Documents</button>
        </div>
      </form>
    `);

    document.getElementById('modal-close')?.addEventListener('click', closeModal);

    document.querySelectorAll('[data-doc-key]').forEach((inp) => {
      inp.addEventListener('change', () => {
        const file = inp.files?.[0];
        const statusEl = document.getElementById(`status-${inp.dataset.docKey}`);
        if (!file) { delete attached[inp.dataset.docKey]; if (statusEl) statusEl.textContent = 'No file selected'; return; }
        const kb = Math.max(1, Math.round(file.size / 1024));
        const entry = { key: inp.dataset.docKey, tier: inp.dataset.docTier, label: inp.dataset.docLabel, name: file.name, sizeKb: kb, type: file.type, dataUrl: '' };
        // Store preview data URL only for small images (≤180 KB) to keep localStorage fast
        if (file.type.startsWith('image/') && file.size <= 180 * 1024) {
          const reader = new FileReader();
          reader.onload = () => { entry.dataUrl = String(reader.result || ''); };
          reader.readAsDataURL(file);
        }
        attached[inp.dataset.docKey] = entry;
        if (statusEl) statusEl.innerHTML = `<span style="color:var(--ok);font-weight:700;">✓ ${esc(file.name)} (${kb} KB)</span>`;
      });
    });

    document.getElementById('partner-apply-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const missing = reqDocs.filter((d) => !attached[d.key]);
      if (missing.length) {
        showToast(`Please attach all ${reqDocs.length} required documents.`);
        return;
      }
      state.appliedPartners.unshift({
        cat,
        market: state.market,
        name: document.getElementById('pa-name').value.trim(),
        phone: document.getElementById('pa-phone').value.trim(),
        email: document.getElementById('pa-email').value.trim(),
        guarantorName: document.getElementById('pa-gname').value.trim(),
        guarantorPhone: document.getElementById('pa-gphone').value.trim(),
        guarantorRelation: document.getElementById('pa-grel').value.trim(),
        documents: Object.values(attached),
        ts: nowClock(),
        status: 'PENDING_REVIEW'
      });
      saveState();
      closeModal();
      render();
      showToast(`Application + ${reqDocs.length} verified documents sent for ${cat}!`);
    });
  }

  // ---------------------------------------------------------------------------
  // TAB 4: APPLY TO JOIN AS A PARTNER
  // ---------------------------------------------------------------------------
  function renderApply() {
    const isEU = state.market === 'EU';
    const docs = state.agentProfile.docs || {};
    const readyCount = vaultDocSlots(state.market).filter((s) => Boolean(docs[s.key])).length;
    return `
      <section class="card">
        <div class="card-header">
          <div><h2 class="card-title">Apply to Join as a Partner</h2><p class="card-sub">Upload your required <strong>V1–V3 verification documents</strong> &amp; Guarantor details to partner with <strong>Dextrosoft OÜ</strong>.</p></div>
          <span class="badge badge-teal">${state.appliedPartners.length} Sent</span>
        </div>
        <button type="button" id="goto-docs-btn" class="btn btn-secondary btn-sm" style="width:100%;">Upload Required Documents (${readyCount}/4 Ready) →</button>
      </section>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${PARTNER_ROLES.map((j) => {
          const appObj = state.appliedPartners.find((x) => x.cat === j.cat);
          const roleLabel = (isEU && j.roleEU) ? j.roleEU : j.role;
          const tiersLabel = (isEU && j.tiersEU) ? j.tiersEU : j.tiers;
          const docCount = requiredDocsFor(j.cat, state.market).length;
          return `<article class="cat-card">
            <div class="cat-top"><div style="display:flex;align-items:center;gap:7px;"><span class="cat-code">${j.cat}</span><h3 class="cat-title">${esc(roleLabel)}</h3></div></div>
            <div class="cat-foot">
              <span class="cat-meta">${isEU ? 'Estonia / EU' : 'Ghana'} · <strong>${esc(tiersLabel)}</strong> · ${docCount} docs</span>
              <button type="button" class="btn ${appObj ? 'btn-secondary' : 'btn-primary'} btn-sm" data-apply="${j.cat}" ${appObj ? 'disabled' : ''}>${appObj ? `${appObj.status === 'APPROVED' ? 'Approved ✓' : appObj.status === 'REJECTED' ? 'Rejected' : 'Docs Sent ✓'}` : 'Upload & Apply'}</button>
            </div>
          </article>`;
        }).join('')}
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // RENDER & EVENTS
  // ---------------------------------------------------------------------------
  function syncChromeForAuth() {
    const loggedIn = Boolean(session && session.role !== 'admin');
    const strip = document.getElementById('corridor-strip');
    const nav = document.getElementById('user-nav');
    const sup = document.getElementById('support-btn');
    const sos = document.getElementById('sos-btn');
    const out = document.getElementById('logout-btn');
    if (strip) strip.hidden = !loggedIn;
    if (nav) {
      nav.hidden = !loggedIn;
      const isAgent = session?.role === 'agent';
      nav.querySelectorAll('[data-role-only="agent"]').forEach((el) => { el.hidden = !isAgent; });
      nav.style.gridTemplateColumns = isAgent ? 'repeat(4,1fr)' : 'repeat(2,1fr)';
    }
    if (sup) sup.hidden = !loggedIn;
    if (sos) sos.hidden = !loggedIn;
    if (out) out.hidden = !loggedIn;
  }

  function render() {
    document.documentElement.dataset.theme = state.theme;
    session = window.DEXTRO_AUTH.getSession();

    // Admin logging into index.html routes automatically to Admin Console
    if (session && session.role === 'admin') {
      window.location.href = './admin.html';
      return;
    }

    syncChromeForAuth();
    const main = document.getElementById('main-content');

    if (!session) {
      const sub = document.getElementById('market-subtitle');
      if (sub) sub.textContent = 'Sign in required · Ghana & Estonia/EU';
      window.DEXTRO_AUTH.renderLoginScreen(main, {
        adminOnly: false,
        onSuccess: (s) => {
          session = s;
          state.tab = 'home';
          render();
          showToast(`Welcome, ${s.name} (${s.role})!`);
        }
      });
      return;
    }

    // Enforce RBAC: Seekers cannot open Agent or Apply tabs
    if (session.role === 'seeker' && (state.tab === 'agent' || state.tab === 'apply')) {
      state.tab = 'home';
    }

    document.querySelectorAll('.corridor-tab').forEach((b) => { const a = b.dataset.market === state.market; b.classList.toggle('active', a); b.setAttribute('aria-selected', String(a)); });
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === state.tab));
    const sub = document.getElementById('market-subtitle');
    if (sub) sub.textContent = `${session.role.toUpperCase()} · ${state.market === 'EU' ? 'EU (EUR)' : 'GH (GHS)'}`;

    if (state.tab === 'home') main.innerHTML = renderHome();
    else if (state.tab === 'orders') main.innerHTML = renderOrders();
    else if (state.tab === 'agent') main.innerHTML = renderAgent();
    else if (state.tab === 'apply') main.innerHTML = renderApply();

    document.getElementById('cat-search')?.addEventListener('input', (e) => {
      state.search = e.target.value; render();
      const el = document.getElementById('cat-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    document.querySelectorAll('[data-group]').forEach((b) => b.addEventListener('click', () => { state.groupFilter = b.dataset.group; render(); }));
    document.querySelectorAll('[data-book]').forEach((b) => b.addEventListener('click', () => openBookingModal(b.dataset.book)));

    document.querySelectorAll('[data-uact]').forEach((b) => b.addEventListener('click', () => {
      const ord = state.orders.find((o) => o.id === b.dataset.id);
      if (!ord) return;
      if (b.dataset.uact === 'confirm') {
        ord.status = 'RELEASED';
        ord.idempotencyKey = `idem_rel_${ord.id}`;
        state.ledger.unshift({ ts: nowClock(), orderId: ord.id, market: ord.market, event: 'USER PIN RELEASE', state: 'RELEASED', net: fmt(ord.gross * 0.85, ord.market), idem: ord.idempotencyKey });
        showToast('PIN confirmed! Escrow released to Agent.');
      } else {
        state.supportTickets.unshift({ id: randId('TKT'), market: ord.market, ts: nowClock(), from: ord.buyer, subject: `Dispute on ${ord.id}`, message: `Issue raised on ${ord.title}.` });
        showToast('Issue sent to Admin Support!');
      }
      saveState(); render();
    }));

    document.getElementById('ag-name')?.addEventListener('input', (e) => { state.agentProfile.name = e.target.value; saveState(); });
    document.getElementById('ag-phone')?.addEventListener('input', (e) => { state.agentProfile.phone = e.target.value; saveState(); });
    document.getElementById('ag-email')?.addEventListener('input', (e) => { state.agentProfile.email = e.target.value; saveState(); });
    document.getElementById('ag-gname')?.addEventListener('input', (e) => { state.agentProfile.guarantorName = e.target.value; saveState(); });
    document.getElementById('ag-gphone')?.addEventListener('input', (e) => { state.agentProfile.guarantorPhone = e.target.value; saveState(); });
    document.getElementById('ag-mot')?.addEventListener('change', (e) => { state.agentProfile.modeOfTransport = e.target.value; saveState(); render(); showToast('Mode of Transport saved.'); });
    document.querySelectorAll('[data-vault-key]').forEach((inp) => inp.addEventListener('change', () => {
      const file = inp.files?.[0];
      if (!file) return;
      state.agentProfile.docs = state.agentProfile.docs || {};
      const entry = {
        key: inp.dataset.vaultKey,
        tier: inp.dataset.vaultTier,
        label: inp.dataset.vaultLabel,
        name: file.name,
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
        type: file.type,
        dataUrl: ''
      };
      const done = () => {
        state.agentProfile.docs[entry.key] = entry;
        saveState();
        render();
        showToast(`Uploaded ${entry.name}!`);
      };
      if (file.type.startsWith('image/') && file.size <= 180 * 1024) {
        const reader = new FileReader();
        reader.onload = () => { entry.dataUrl = String(reader.result || ''); done(); };
        reader.readAsDataURL(file);
      } else {
        done();
      }
    }));
    document.getElementById('goto-docs-btn')?.addEventListener('click', () => { state.tab = 'agent'; saveState(); render(); window.scrollTo({ top: 0, behavior: 'instant' }); });

    document.querySelectorAll('[data-apply]').forEach((b) => b.addEventListener('click', () => openPartnerApplyModal(b.dataset.apply)));
  }

  document.querySelectorAll('.corridor-tab').forEach((b) => b.addEventListener('click', () => { state.market = b.dataset.market; saveState(); render(); }));
  document.querySelectorAll('.nav-btn').forEach((b) => b.addEventListener('click', () => { state.tab = b.dataset.tab; saveState(); render(); window.scrollTo({ top: 0, behavior: 'instant' }); }));
  document.getElementById('logout-btn')?.addEventListener('click', () => {
    window.DEXTRO_AUTH.logout();
    session = null;
    state.tab = 'home';
    render();
    showToast('Signed out.');
  });
  document.getElementById('theme-btn')?.addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); render(); });
  document.getElementById('modal-backdrop')?.addEventListener('click', (e) => { if (e.target.id === 'modal-backdrop') closeModal(); });

  document.getElementById('support-btn')?.addEventListener('click', () => {
    openModal(`
      <div class="card-header"><div><h2 class="card-title">Contact Support</h2><p class="card-sub">Sent directly to Dextrosoft OÜ Admin Support queue.</p></div><button type="button" class="btn btn-secondary btn-sm" id="modal-close">✕</button></div>
      <form id="sup-form" class="form-grid">
        <div class="form-field full"><label>Your Name</label><input id="sup-from" required value="${esc(state.agentProfile.name)}" /></div>
        <div class="form-field full"><label>Subject</label><input id="sup-sub" required placeholder="Booking help, refund, verification…" /></div>
        <div class="form-field full"><label>Message</label><textarea id="sup-msg" rows="3" required placeholder="Describe how we can help…"></textarea></div>
        <div class="form-field full"><button type="submit" class="btn btn-primary" style="width:100%;">Send Ticket</button></div>
      </form>
    `);
    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('sup-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.supportTickets.unshift({ id: randId('TKT'), market: state.market, ts: nowClock(), from: document.getElementById('sup-from').value.trim(), subject: document.getElementById('sup-sub').value.trim(), message: document.getElementById('sup-msg').value.trim() });
      saveState(); closeModal(); showToast('Support ticket sent!');
    });
  });

  document.getElementById('sos-btn')?.addEventListener('click', () => {
    const isEU = state.market === 'EU';
    openModal(`
      <div class="card-header"><div><h2 class="card-title" style="color:var(--danger);">Emergency SOS (R-07)</h2><p class="card-sub">Safety before money. Leave unsafe situations immediately.</p></div><button type="button" class="btn btn-secondary btn-sm" id="modal-close">✕</button></div>
      <div class="note-box" style="margin-bottom:10px;"><strong>${isEU ? 'Estonia / EU Emergency: 112' : 'Ghana Emergency: 112 · Ambulance: 193 · Police: 191'}</strong></div>
      <button type="button" id="trigger-sos" class="btn btn-danger" style="width:100%;">Send Live SOS Alert to Admin Safety Desk</button>
    `);
    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('trigger-sos')?.addEventListener('click', () => {
      state.sosAlerts.unshift({ market: state.market, ts: nowClock(), note: `Live SOS triggered by ${state.agentProfile.name}.` });
      saveState(); closeModal(); showToast('SOS sent to Admin Safety Desk!');
    });
  });

  const installBtn = document.getElementById('install-btn');
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; if (installBtn) installBtn.hidden = false; });
  installBtn?.addEventListener('click', async () => { if (!deferredInstallPrompt) return; deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice; deferredInstallPrompt = null; installBtn.hidden = true; });
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));

  render();
})();
