(() => {
  'use strict';

  const D = window.DEXTRO_DATA;
  const STORAGE_KEY = 'dextrosoft_v2_aligned_v6';

  const GROUP_ORDER = [
    { id: 'A', label: 'Group A · Education & Counselling' },
    { id: 'B', label: 'Group B · Services, Home & Personal Care' },
    { id: 'C', label: 'Group C · Repairs & Maintenance' },
    { id: 'D', label: 'Group D · Mobility, Dispatch & Ride-Hailing' },
    { id: 'E', label: 'Group E · Cross-Border Trade & Digital' }
  ];

  const CORE_RULES = [
    ['R-01', 'Three-Guarantee Gate (V1): Verified ID (Ghana Card / EU e-ID / Smart-ID), location proof & immutable Guarantor for every Agent.'],
    ['R-02', 'Tiered Risk Verification (V1–V3): Credentials/licences (V2) & criminal/safeguarding clearance (V3) scaled to category risk.'],
    ['R-03', 'Escrow Before Notification: Payment captured into licensed PSP (Stripe Connect / Paystack) & webhook-verified before Agent notification.'],
    ['R-04', 'Band-Enforced Pricing & 15% Commission: Agents set own rates within GHS/EUR bands; 15% deducted from Agent share, 0% on materials/tips.'],
    ['R-05', 'Hard Filtering & Zero Paid Placement: Ineligible/suspended Agents never appear; explainable trust ranking only.'],
    ['R-06', 'Minor Safeguarding & Guardian Consent: No unaccompanied minor (<18) bookings and zero child labour (Ghana Act 560 / Estonia Lastekaitseseadus).'],
    ['R-07', 'Safety Before Money & Lone-Worker Protection: SOS, silent alarms, share-my-trip & Safety Desk across every job and ride.'],
    ['R-08', 'Refund-First Assurance (Dextro Assurance): Seekers refunded first for custody loss/damage; fault investigated afterwards.'],
    ['R-09', 'Mode-of-Transport Dispatch (replaces leg-based): Fees & matching use the transport mode declared by the Agent upon registration.'],
    ['R-10', 'Evidence Over Argument & Force Majeure: GPS, 4-digit PINs, photos, offline sync & no-fault weather/outage reschedules.'],
    ['R-11', 'Anti-Leakage & Appealable Enforcement: Graduated, human-reviewed sanctions under EU Platform Work Directive & AI Act.'],
    ['R-12', 'Least Data, Discreet Billing & Privacy: Field-level encryption, neutral descriptors, self-service DSRs (Act 843 & GDPR/IKS).'],
    ['R-13', 'EUDR Evidence Integrity (Africa → EU): WGS 84 geolocation (point <4 ha, polygon ≥4 ha), 31 Dec 2020 cut-off, TRACES DDS & 5-year vault.']
  ];

  const JOB_OFFERS = [
    { cat: 'A1–A4', role: 'Teachers & Instructors (All Subjects / ESL / Adult Ed)', tiers: 'V1 V2 V3', market: 'GH & EU' },
    { cat: 'A5', role: 'Psychology Graduates & Licensed Counsellors', tiers: 'V1 V2 V3 + Sup.', market: 'GH & EU' },
    { cat: 'B1', role: 'Gardeners & Compound Landscapers', roleEU: 'Gardeners, Snow Clearing & Exterior Crew', tiers: 'V1 V2 V3', market: 'GH & EE' },
    { cat: 'B2', role: 'Hairdressers & Barbers', tiers: 'V1 V2 (V3 home)', market: 'GH & EU' },
    { cat: 'B3', role: 'Laundry & Home Cleaning Agents', tiers: 'V1 (V3 cleaners)', market: 'GH & EU' },
    { cat: 'B4', role: 'Carpenters, Masons, Electricians, Plumbers, Welders, Painters & Fumigators', roleEU: 'Electricians, Plumbers, Carpenters, Masons, Chimney Sweeps & HVAC', tiers: 'V1 V2 V3', market: 'GH & EE' },
    { cat: 'B5', role: 'Fashion Designers & Dressmakers', tiers: 'V1 V2', market: 'GH & EU' },
    { cat: 'B6', role: 'Beauticians & Beauty Product Sellers', tiers: 'V1 V2', market: 'GH & EU' },
    { cat: 'B7', role: 'Licensed Paramedics & Clinicians', tiers: 'V1 V2 V3 + Licence', market: 'GH & EE' },
    { cat: 'B8', role: 'House Mold Remediation & Damp Technicians', tiers: 'V1 V2 V3 (EPA)', tiersEU: 'V1 V2 V3 (BPR/REACH)', market: 'GH & EE' },
    { cat: 'B9', role: 'Solar, Generator, Borehole, Water-Tank & CCTV Techs', roleEU: 'Heat-Pump, Sauna, HRV & Smart-Home Techs', tiers: 'V1 V2 (V3 home)', market: 'GH & EE' },
    { cat: 'B10', role: 'Nannies, Babysitters & House Helps', tiers: 'V1 V2 V3 (no minors)', market: 'GH & EE' },
    { cat: 'B11', role: 'Licensed Unarmed House Security Guards', tiers: 'V1 V2 V3 + L.I.1571 / Turvaseadus', market: 'GH & EE' },
    { cat: 'B12', role: 'Caregivers (Elderly, Disability & Post-Hospital)', tiers: 'V1 V2 V3 + First Aid', market: 'GH & EE' },
    { cat: 'C1', role: 'Phone/Laptop Repairers & IT Professionals', tiers: 'V1 V2', market: 'GH & EU' },
    { cat: 'C2', role: 'Qualified Auto-Mechanics, EV Techs & Tow Operators', tiers: 'V1 V2', market: 'GH & EU' },
    { cat: 'D1', role: 'Dispatch Riders & Couriers (Foot/Bike/Moto/Trike/Van)', tiers: 'V1 V2', market: 'GH & EE' },
    { cat: 'D2', role: 'Licensed Taxi & Ride-Hailing Drivers (Bolt-Style)', tiers: 'V1 V2 V3 + Licence', market: 'GH & EE' },
    { cat: 'E1', role: 'Agronomists, Foresters, GIS & EUDR Auditors', tiers: 'V1 V2 V3 + Audit', market: 'Africa → EU' },
    { cat: 'E2', role: 'Translators, Bookkeepers (GRA/EMTA) & Diaspora Inspectors', tiers: 'V1 V2 (V3 docs)', market: 'GH ↔ EE' }
  ];

  const CHECKLIST_EE = [
    ['ee_id', 'Estonian ID / Residence Permit / Smart-ID (no e-Residency needed)'],
    ['ee_reg', 'Incorporate OÜ online (€265 fee; €0.01 min capital; 1–3 days)'],
    ['ee_addr', 'Legal address in Estonia (€0 with landlord consent)'],
    ['ee_bank', 'Open EU bank account (LHV, Swedbank, Wise, Payoneer)'],
    ['ee_stripe', 'Activate Stripe Connect under Estonian OÜ'],
    ['ee_acc', 'Estonian cloud accountant (€50–€100/mo once active)']
  ];
  const CHECKLIST_GH = [
    ['gh_card', 'Founder Ghana Card (PIN = individual GRA TIN)'],
    ['gh_pass', 'Ghanaian Passport scan (bank KYC)'],
    ['gh_permit', 'Estonian Residence Permit + proof of address'],
    ['gh_codir', 'Ghana-resident Co-Director (Act 992; no GIPC foreign minimum)'],
    ['gh_form26', 'Form 26A, Constitution & Beneficial Ownership declarations'],
    ['gh_orc', 'ORC filing (GHS 585 + 1% stamp duty + ~GHS 80 name search)'],
    ['gh_sec', 'Company Secretary consent letter'],
    ['gh_aud', 'Licensed Ghanaian Auditor consent letter (Act 992)'],
    ['gh_bank', 'Corporate GHS bank account (Ecobank, Stanbic, GCB)'],
    ['gh_psp', 'Paystack / Flutterwave Registered Business + Transfers API'],
    ['ic_signed', 'Signed Intercompany Software License Agreement (OÜ → Ltd)']
  ];

  const DEFAULT_STATE = {
    market: 'GH',         // 'GH' (Ghana Ltd / Paystack / GHS) | 'EU' (Estonia OÜ / Stripe Connect / EUR)
    tab: 'home',          // 'home' | 'orders' | 'agent' | 'jobs' | 'ops'
    groupFilter: 'ALL',
    search: '',
    opsSub: 'api',        // 'api' | 'tax' | 'laws' | 'launch' | 'safety'
    theme: 'light',
    openApiStep: 1,
    appliedJobs: [],
    agentProfile: {
      name: 'Kwame Mensah',
      modeOfTransport: 'car',
      v1: true, v2: true, v3: true,
      ghRecipient: 'RCP_kwame_momo_024',
      euAccount: 'acct_1Q9xDextroEE01',
      ratePerKmGhs: 14,
      ratePerKmEur: 1.25
    },
    orders: [
      {
        id: 'DX-GH-2084',
        market: 'GH',
        catCode: 'E1',
        title: 'EUDR Cocoa Plot Verification (4 lots)',
        buyer: 'Ashanti Cocoa Co-op',
        method: 'MTN MoMo',
        modeOfTransport: 'Saloon / Hatchback Car',
        gross: 2800,
        status: 'IN_ESCROW',
        pin: '7390',
        gatewayRef: 'PSTK_gh_9982410a',
        recipientCode: 'RCP_kwame_momo_024',
        idempotencyKey: 'idem_gh_2084_init',
        webhookVerified: true,
        extra: 'Cocoa · 5 ha (WGS 84 Polygon) · 31 Dec 2020 Clear · TRACES DDS'
      },
      {
        id: 'DX-GH-2109',
        market: 'GH',
        catCode: 'B11',
        title: 'Night Watch House Security (12h)',
        buyer: 'East Legon Residence',
        method: 'Telecel Cash',
        modeOfTransport: 'Public Transit',
        gross: 180,
        status: 'PENDING',
        pin: '5512',
        gatewayRef: 'PSTK_gh_2109sec',
        recipientCode: 'RCP_sec_accra_19',
        idempotencyKey: 'idem_gh_2109_init',
        webhookVerified: false,
        extra: 'Unarmed · L.I. 1571 Licensed Guard · V3 Cleared'
      },
      {
        id: 'DX-EE-1041',
        market: 'EU',
        catCode: 'B8',
        title: 'House Mold Treatment — Tallinn Apt (18 m²)',
        buyer: 'Katri Tamm',
        method: 'SEPA Instant',
        modeOfTransport: 'Cargo Van / Box Truck',
        gross: 320,
        status: 'IN_ESCROW',
        pin: '4821',
        gatewayRef: 'pi_3Qf8xK2eZvKYlo2C1',
        recipientCode: 'acct_1Q9xNordCleanEU',
        idempotencyKey: 'idem_eu_1041_init',
        webhookVerified: true,
        extra: '18 m² · EU BPR (528/2012) & REACH SDS attached'
      },
      {
        id: 'DX-EE-1052',
        market: 'EU',
        catCode: 'B12',
        title: 'Elderly Home Care Shift (8h)',
        buyer: 'Perekond Kask',
        method: 'EU Card',
        modeOfTransport: 'Electric Vehicle (EV)',
        gross: 120,
        status: 'PENDING',
        pin: '9042',
        gatewayRef: 'pi_3Qf9cARE1052EE',
        recipientCode: 'acct_1Q9xCareEE02',
        idempotencyKey: 'idem_eu_1052_init',
        webhookVerified: false,
        extra: 'Non-clinical · Sotsiaalhoolekande seadus · GDPR Art. 9'
      }
    ],
    ledger: [
      { ts: '09:10', orderId: 'DX-EE-1041', event: 'WEBHOOK payment_intent.succeeded', state: 'IN_ESCROW', net: '€272.00', idem: 'idem_eu_1041_init' },
      { ts: '11:25', orderId: 'DX-GH-2084', event: 'WEBHOOK charge.success', state: 'IN_ESCROW', net: 'GHS 2,380.00', idem: 'idem_gh_2084_init' }
    ],
    royalty: {
      grossCommissionGhs: 120000,
      gatewayFeesGhs: 18500,
      localOpexGhs: 21500,
      royaltyPct: 75,
      ghsPerEur: 16.5,
      whtPct: 10
    },
    checklist: {
      ee_id: true, ee_reg: false, ee_addr: true, ee_bank: false, ee_stripe: false, ee_acc: false,
      gh_card: true, gh_pass: true, gh_permit: true, gh_codir: false, gh_form26: false,
      gh_orc: false, gh_sec: false, gh_aud: false, gh_bank: false, gh_psp: false, ic_signed: false
    },
    agreement: {
      eeName: 'Dextrosoft OÜ',
      eeCode: '16900000',
      eeAddr: 'Riia 12, Tartu, 51004, Estonia',
      ghName: 'Dextrosoft Ghana LIMITED',
      ghOrc: 'CS000002026',
      ghTin: 'C0000000000',
      ghAddr: 'GA-123-4567, Independence Ave, Accra, Ghana',
      appName: 'Dextrosoft',
      effDate: '15 January 2027',
      royaltyPct: '75',
      founderName: 'John Kupagme',
      coDirName: '[Resident Co-Director Full Name]'
    },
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
        agentProfile: { ...DEFAULT_STATE.agentProfile, ...(p.agentProfile || {}) },
        royalty: { ...DEFAULT_STATE.royalty, ...(p.royalty || {}) },
        checklist: { ...DEFAULT_STATE.checklist, ...(p.checklist || {}) },
        agreement: { ...DEFAULT_STATE.agreement, ...(p.agreement || {}) }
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

  // Exact Blueprint Gateway Fee Calculation
  function calcFees(gross, mkt) {
    const g = Math.max(0, Number(gross) || 0);
    const comm = g * 0.15;
    const netAgent = Math.max(0, g - comm);
    if (mkt === 'EU') {
      const collectFee = g * 0.015 + 0.25;
      const payoutFee = netAgent * 0.0025 + 0.10;
      return { gross: g, comm, netAgent, collectFee, payoutFee, netMargin: comm - collectFee - payoutFee };
    }
    const collectFee = g * 0.0195;
    const payoutFee = Math.min(10, Math.max(1, netAgent * 0.015));
    return { gross: g, comm, netAgent, collectFee, payoutFee, netMargin: comm - collectFee - payoutFee };
  }

  function nowClock() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function randId(prefix) {
    return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
  }

  function badgeClass(status) {
    if (status === 'IN_ESCROW') return 'badge-escrow';
    if (status === 'RELEASED') return 'badge-released';
    if (status === 'REFUNDED') return 'badge-refunded';
    return 'badge-pending';
  }

  function stepDots(o) {
    const isRef = o.status === 'REFUNDED';
    const flags = [true, Boolean(o.gatewayRef), Boolean(o.webhookVerified), o.status === 'RELEASED', isRef];
    return `<div class="stepper">${flags.map((f, i) => `<div class="step-dot ${f ? (i === 4 && isRef ? 'warn' : 'done') : ''}"></div>`).join('')}</div>`;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2900);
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

  // ---------------------------------------------------------------------------
  // TAB 1: ALL 23 CATEGORIES (A1–E2)
  // ---------------------------------------------------------------------------
  function catName(cat, mkt) {
    return mkt === 'EU' ? (cat.nameEU || cat.name) : (cat.nameGH || cat.name);
  }
  function catDesc(cat, mkt) {
    return mkt === 'EU' ? (cat.descEU || cat.desc || '') : (cat.descGH || cat.desc || '');
  }
  function modesForMarket(mkt) {
    return D.modesOfTransport
      .filter((m) => !m.markets || m.markets.includes(mkt))
      .map((m) => ({
        ...m,
        label: mkt === 'EU' ? (m.labelEU || m.label) : m.label,
        payload: mkt === 'EU' ? (m.payloadEU || m.payload) : m.payload,
        tiers: mkt === 'EU' ? (m.tiersEU || m.tiers) : m.tiers
      }));
  }

  function renderHome() {
    const isEU = state.market === 'EU';
    const q = state.search.trim().toLowerCase();
    const chips = [
      ['ALL', 'All (23)'], ['A', 'A · Edu (5)'], ['B', 'B · Home/Care (12)'],
      ['C', 'C · Repairs (2)'], ['D', 'D · Mobility (2)'], ['E', 'E · EUDR/Trade (2)']
    ];

    const matching = D.categories.filter((cat) => {
      if (state.groupFilter !== 'ALL' && cat.group !== state.groupFilter) return false;
      if (!q) return true;
      return `${cat.code} ${catName(cat, state.market)} ${catDesc(cat, state.market)} ${cat.groupName} ${cat.uc}`.toLowerCase().includes(q);
    });

    const grouped = GROUP_ORDER.map((g) => {
      const items = matching.filter((c) => c.group === g.id);
      if (!items.length) return '';
      return `
        <div class="group-banner">
          <span class="group-banner-title">${esc(g.label)}</span>
          <span class="group-banner-count">${items.length}</span>
        </div>
        ${items.map((cat) => {
          const band = isEU ? `€${cat.eur[0]}–${cat.eur[1]}` : `GHS ${cat.ghs[0]}–${cat.ghs[1]}`;
          return `
            <article class="cat-card">
              <div class="cat-top">
                <div style="display:flex;align-items:center;gap:7px;">
                  <span class="cat-code">${cat.code}</span>
                  <h3 class="cat-title">${esc(catName(cat, state.market))}</h3>
                </div>
                <span class="badge badge-teal">${cat.uc}</span>
              </div>
              <p class="cat-desc">${esc(catDesc(cat, state.market))}</p>
              <div class="cat-meta"><span>${esc(cat.archetype)}</span> · <span>Tiers: <strong>${esc(cat.tiers)}</strong></span></div>
              <div class="cat-foot">
                <div class="cat-price">${band} <span style="font-weight:500;color:var(--text-muted);font-size:11px;">/ ${esc(cat.unit)}</span></div>
                <button type="button" class="btn btn-primary btn-sm" data-book="${cat.code}">Book (Escrow)</button>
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
            <h2 class="card-title">All 23 Dextrosoft OÜ Categories</h2>
            <p class="card-sub">Unified <strong>Agents</strong> · Routed via <strong>${isEU ? 'Estonian OÜ · Stripe Connect (EUR)' : 'Ghanaian Ltd · Paystack/FLW (GHS)'}</strong>.</p>
          </div>
          <span class="badge badge-teal">A1–E2</span>
        </div>
        <input id="cat-search" class="search-input" type="search" placeholder="Search nanny, security, caregiver, mold, taxi, EUDR…" value="${esc(state.search)}" />
        <div class="chip-row" style="margin-top:8px;">
          ${chips.map(([id, lbl]) => `<button type="button" class="chip ${state.groupFilter === id ? 'active' : ''}" data-group="${id}">${lbl}</button>`).join('')}
        </div>
      </section>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${grouped || '<div class="card"><p class="card-sub">No matching categories.</p></div>'}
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
    const isNanny = cat.code === 'B10';
    const isSecurity = cat.code === 'B11';
    const isCare = cat.code === 'B12';
    const baseGross = isEU ? cat.sampleEur : cat.sampleGhs;

    openModal(`
      <div class="card-header">
        <div>
          <h2 class="card-title">${cat.code} · ${esc(catName(cat, mkt))}</h2>
          <p class="card-sub">${isEU ? 'Estonia OÜ · Stripe Connect (EUR)' : 'Ghana Ltd · Paystack / FLW (GHS)'}</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="modal-close">✕</button>
      </div>
      <form id="book-form" class="form-grid">
        <div class="form-field full"><label>Request Details</label><input id="bk-title" required value="${esc(catName(cat, mkt) + (isEU ? ' — Tallinn' : ' — Accra'))}" /></div>
        <div class="form-field"><label>Seeker Name</label><input id="bk-buyer" required value="${isEU ? 'Katri Tamm' : 'Ama Boateng'}" /></div>
        <div class="form-field">
          <label>Payment Channel</label>
          <select id="bk-method">
            ${isEU ? '<option>SEPA Transfer</option><option>EU Card</option><option>Apple Pay</option>' : '<option>MTN MoMo</option><option>Telecel Cash</option><option>AirtelTigo Money</option><option>Local Card</option>'}
          </select>
        </div>
        ${isTransport ? `
          <div class="form-field"><label>Mode of Transport</label><select id="bk-mot">${modesForMarket(mkt).filter((m) => m.id !== 'virtual').map((m) => `<option value="${m.id}" ${m.id === (cat.code === 'D1' ? 'motorcycle' : 'car') ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}</select></div>
          <div class="form-field"><label>Distance (km)</label><input id="bk-km" type="number" min="1" step="0.5" value="8" /></div>
        ` : ''}
        ${isEudr ? `
          <div class="form-field full"><label>EUDR Commodity (Reg. (EU) 2023/1115)</label><select id="bk-commodity">${D.eudrCommodities.map((x) => `<option>${esc(x)}</option>`).join('')}</select></div>
          <div class="form-field full"><label>Plot Area (ha)</label><input id="bk-ha" type="number" min="0.5" step="0.5" value="5" /><div id="eudr-hint" class="note-box" style="margin-top:4px;"></div></div>
        ` : ''}
        ${isMold ? `<div class="form-field full"><div class="note-box">${isEU ? 'EU BPR (528/2012) & REACH SDS required.' : 'Ghana EPA / Public Health Act (Act 851) approved biocides required.'}</div></div>` : ''}
        ${isNanny ? `<div class="form-field full"><div class="note-box">${isEU ? 'Estonia Lastekaitseseadus & Social Welfare Act (lapsehoiuteenus). Strict 18+ Agent gate.' : 'Ghana Children\'s Act (Act 560 — zero child labour) & Labour Act (Act 651) written scope.'}</div></div>` : ''}
        ${isSecurity ? `<div class="form-field full"><div class="note-box">${isEU ? 'Unarmed scope · Estonia Turvaseadus guard qualification & GDPR/IKS CCTV rules.' : 'Unarmed scope · Ghana Private Security Regulations (L.I. 1571) & Act 843 CCTV privacy.'}</div></div>` : ''}
        ${isCare ? `<div class="form-field full"><div class="note-box">${isEU ? 'Non-clinical scope · Sotsiaalhoolekande seadus & GDPR Art. 9 encrypted care plan.' : 'Non-clinical scope · Act 715/857 (medical acts restricted to B7) & Act 843 privacy.'}</div></div>` : ''}
        <div class="form-field full"><label>Gross Escrow Amount (${isEU ? 'EUR' : 'GHS'})</label><input id="bk-gross" type="number" min="1" step="0.01" required value="${baseGross}" /></div>
        <div class="form-field full"><div id="bk-fees" class="breakdown"></div></div>
        <div class="form-field full"><button type="submit" class="btn btn-primary" style="width:100%;">Initialize Escrow Order (PENDING)</button></div>
      </form>
    `);

    const updateCalc = () => {
      const haEl = document.getElementById('bk-ha');
      const hint = document.getElementById('eudr-hint');
      if (haEl && hint) {
        const ha = Number(haEl.value) || 0;
        hint.innerHTML = ha >= 4 ? `<strong>≥ 4 ha:</strong> Closed <strong>WGS 84 Polygon</strong> + 31 Dec 2020 cut-off + TRACES DDS.` : `<strong>&lt; 4 ha:</strong> Single <strong>WGS 84 GPS Point</strong> + 31 Dec 2020 cut-off + TRACES DDS.`;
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
        const f = calcFees(grossEl.value, mkt);
        feesEl.innerHTML = `
          <div class="breakdown-row"><span>Gross Payment</span><span>${fmt(f.gross, mkt)}</span></div>
          <div class="breakdown-row"><span>Platform Commission (15% of Agent)</span><span>${fmt(f.comm, mkt)}</span></div>
          <div class="breakdown-row"><span>Est. Gateway Fees (${isEU ? 'Stripe' : 'Paystack'})</span><span>− ${fmt(f.collectFee + f.payoutFee, mkt)}</span></div>
          <div class="breakdown-row"><span>Net Platform Margin</span><span>${fmt(f.netMargin, mkt)}</span></div>
          <div class="breakdown-row total"><span>Agent Net Payout</span><span>${fmt(f.netAgent, mkt)}</span></div>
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
      const method = document.getElementById('bk-method').value;
      const motObj = D.modesOfTransport.find((m) => m.id === (document.getElementById('bk-mot')?.value || state.agentProfile.modeOfTransport));
      let extra = `${cat.archetype} · ${cat.tiers}`;
      if (isEudr) {
        const ha = Number(document.getElementById('bk-ha')?.value) || 1;
        extra = `${document.getElementById('bk-commodity')?.value || 'Cocoa'} · ${ha} ha (${ha >= 4 ? 'WGS 84 Polygon' : 'GPS Point'}) · TRACES DDS`;
      } else if (isTransport) {
        extra = `${document.getElementById('bk-km')?.value || 8} km · Mode: ${motObj ? motObj.label : 'Car'}`;
      } else if (isNanny) extra = isEU ? 'V3 · Lastekaitseseadus' : 'V3 · Act 560 / Act 651';
      else if (isSecurity) extra = isEU ? 'Unarmed · Turvaseadus' : 'Unarmed · L.I. 1571';
      else if (isCare) extra = isEU ? 'Non-clinical · GDPR Art. 9' : 'Non-clinical · Act 715/857';

      const order = {
        id, market: mkt, catCode: cat.code,
        title: document.getElementById('bk-title').value.trim(),
        buyer: document.getElementById('bk-buyer').value.trim(),
        method, modeOfTransport: motObj ? motObj.label : 'Virtual / Remote-Only',
        gross, status: 'PENDING',
        pin: String(Math.floor(1000 + Math.random() * 8999)),
        gatewayRef: isEU ? randId('pi') : randId('PSTK'),
        recipientCode: isEU ? state.agentProfile.euAccount : state.agentProfile.ghRecipient,
        idempotencyKey: randId(`idem_${mkt.toLowerCase()}`),
        webhookVerified: false, extra
      };
      state.orders.unshift(order);
      const f = calcFees(gross, mkt);
      state.ledger.unshift({ ts: nowClock(), orderId: id, event: `INIT ${cat.code} (${method})`, state: 'PENDING', net: fmt(f.netAgent, mkt), idem: order.idempotencyKey });
      state.tab = 'orders';
      saveState();
      closeModal();
      render();
      showToast(`Created ${id}. Verify webhook to lock escrow.`);
    });
  }

  // ---------------------------------------------------------------------------
  // TAB 2: ORDERS & DOUBLE-ENTRY ESCROW LEDGER
  // ---------------------------------------------------------------------------
  function renderOrders() {
    const mkt = state.market;
    const isEU = mkt === 'EU';
    const list = state.orders.filter((o) => o.market === mkt);
    const inEscrow = list.filter((o) => o.status === 'IN_ESCROW').reduce((s, o) => s + o.gross, 0);
    const released = list.filter((o) => o.status === 'RELEASED').reduce((s, o) => s + o.gross, 0);

    return `
      <section class="card">
        <div class="card-header">
          <div><h2 class="card-title">${isEU ? 'Stripe Connect Escrow (EUR)' : 'Paystack / FLW Escrow (GHS)'}</h2><p class="card-sub">5-Step Lifecycle: Init → Webhook Verify → IN_ESCROW → PIN Release (Idempotent) / Refund.</p></div>
          <span class="badge badge-teal">${isEU ? 'EU OÜ' : 'GH Ltd'}</span>
        </div>
        <div class="kpi-grid">
          <div class="kpi"><div class="kpi-label">In Escrow</div><div class="kpi-value">${fmt(inEscrow, mkt)}</div></div>
          <div class="kpi"><div class="kpi-label">Released</div><div class="kpi-value">${fmt(released, mkt)}</div></div>
        </div>
        <div class="note-box" style="margin-top:8px;">
          <strong>Demo Sync Note:</strong> Bookings save on this device (<code>localStorage</code>). Connect a free backend webhook (Supabase / Firebase / Formspree / Google Sheets) to receive live bookings from other users' phones.
        </div>
      </section>

      <div style="display:flex;flex-direction:column;gap:8px;">
        ${list.map((o) => {
          const f = calcFees(o.gross, o.market);
          return `
            <article class="order-card">
              <div class="order-top"><span class="order-title">${esc(o.catCode)} · ${esc(o.title)}</span><span class="badge ${badgeClass(o.status)}">${esc(o.status)}</span></div>
              ${stepDots(o)}
              <div class="order-meta">
                <strong>${esc(o.id)}</strong> · ${esc(o.method)} · PIN: <code>${esc(o.pin)}</code><br/>
                Mode: <strong>${esc(o.modeOfTransport)}</strong> · ${esc(o.extra)}<br/>
                Gross: <strong>${fmt(f.gross, o.market)}</strong> · Agent Net (85%): <strong>${fmt(f.netAgent, o.market)}</strong><br/>
                Ref: <code>${esc(o.gatewayRef)}</code> · Payout: <code>${esc(o.recipientCode)}</code>
              </div>
              <div class="btn-row">
                ${o.status === 'PENDING' ? `<button type="button" class="btn btn-primary btn-sm" data-act="verify" data-id="${esc(o.id)}">Verify Webhook (${isEU ? 'Stripe-Sig' : 'x-paystack-sig'})</button>` : ''}
                ${o.status === 'IN_ESCROW' ? `
                  <button type="button" class="btn btn-ok btn-sm" data-act="release" data-id="${esc(o.id)}">Confirm PIN → Release</button>
                  <button type="button" class="btn btn-danger btn-sm" data-act="refund" data-id="${esc(o.id)}">Dispute → Refund</button>
                ` : ''}
                ${o.status === 'RELEASED' ? `<button type="button" class="btn btn-secondary btn-sm" data-act="replay" data-id="${esc(o.id)}">Test Duplicate Payout Block</button>` : ''}
              </div>
            </article>
          `;
        }).join('')}
      </div>

      <section class="card">
        <div class="card-header"><div><h2 class="card-title">Double-Entry Internal Ledger</h2></div><button type="button" id="reset-demo-btn" class="btn btn-secondary btn-sm">Reset</button></div>
        <div class="ledger-table-wrap">
          <table class="ledger-table">
            <thead><tr><th>Time</th><th>Order</th><th>Event</th><th>State</th><th>Net</th><th>Idempotency</th></tr></thead>
            <tbody>${state.ledger.slice(0, 15).map((l) => `<tr><td>${esc(l.ts)}</td><td>${esc(l.orderId)}</td><td>${esc(l.event)}</td><td><span class="badge ${badgeClass(l.state)}">${esc(l.state)}</span></td><td>${esc(l.net)}</td><td><code>${esc(l.idem)}</code></td></tr>`).join('')}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 3: AGENT HUB (Mode of Transport + KYC/Payout)
  // ---------------------------------------------------------------------------
  function renderAgent() {
    const a = state.agentProfile;
    const isEU = state.market === 'EU';
    const availModes = modesForMarket(state.market);
    const mot = availModes.find((m) => m.id === a.modeOfTransport) || availModes.find((m) => m.id === 'car') || availModes[0];
    const incoming = state.orders.filter((o) => o.market === state.market && o.status === 'IN_ESCROW');

    return `
      <section class="card">
        <div class="card-header"><div><h2 class="card-title">Agent Hub (UC-001 / UC-002)</h2><p class="card-sub">All service providers, nannies, guards, caregivers, drivers &amp; EUDR verifiers are unified as <strong>Agents</strong>.</p></div><span class="badge badge-released">V1·V2·V3</span></div>
        <div class="form-grid">
          <div class="form-field full"><label>Agent Name</label><input id="ag-name" value="${esc(a.name)}" /></div>
          <div class="form-field full"><label>Mode of Transport Declared at Registration</label><select id="ag-mot">${availModes.map((m) => `<option value="${m.id}" ${m.id === mot.id ? 'selected' : ''}>${esc(m.label)} — ${esc(m.payload)}</option>`).join('')}</select></div>
          <div class="form-field full"><div class="note-box"><strong>Replaces leg-based dispatch (R-09):</strong><br/>Radius: <strong>${mot.radiusKm ? mot.radiusKm + ' km' : 'Global / Virtual'}</strong> · Payload: <strong>${esc(mot.payload)}</strong><br/>Tiers: <strong>${esc(mot.tiers.join(', '))}</strong> · Permit: <strong>${esc(mot.permit)}</strong><br/>Band: <strong>${isEU ? `€${mot.eurPerKm[0]}–${mot.eurPerKm[1]}/km` : `GHS ${mot.ghsPerKm[0]}–${mot.ghsPerKm[1]}/km`}</strong></div></div>
          <div class="form-field"><label>${isEU ? 'Stripe Account (acct_...)' : 'Paystack Recipient (RCP_...)'}</label><input id="ag-payout" value="${esc(isEU ? a.euAccount : a.ghRecipient)}" /></div>
          <div class="form-field"><label>Rate (${isEU ? 'EUR/km' : 'GHS/km'})</label><input id="ag-rate" type="number" step="0.1" value="${esc(isEU ? a.ratePerKmEur : a.ratePerKmGhs)}" /></div>
        </div>
      </section>
      <section class="card">
        <h2 class="card-title" style="margin-bottom:6px;">Incoming Funded Jobs (${incoming.length})</h2>
        ${incoming.length === 0 ? '<p class="card-sub">No funded jobs in this corridor.</p>' : incoming.map((o) => `<div class="order-card" style="margin-bottom:6px;"><div class="order-top"><span class="order-title">${esc(o.catCode)} · ${esc(o.title)}</span><span class="badge badge-escrow">IN_ESCROW</span></div><div class="order-meta">PIN: <code>${esc(o.pin)}</code> · Payout: <strong>${fmt(o.gross * 0.85, o.market)}</strong></div></div>`).join('')}
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 4: APPLY TO JOIN AS A VERIFIED PARTNER (UC-004 / UC-005)
  // ---------------------------------------------------------------------------
  function renderApply() {
    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Apply to Join as a Partner</h2>
            <p class="card-sub">This is <strong>not a job board</strong> — verified Agents who have passed <strong>V1–V3 verification steps</strong> apply below to partner with <strong>Dextrosoft OÜ</strong> across any of the 23 categories.</p>
          </div>
          <span class="badge badge-teal">${state.appliedJobs.length} Sent</span>
        </div>
        <div class="note-box">
          <strong>Test Mode Notice:</strong> Applications submitted here save locally in this browser (<code>localStorage</code>). To receive live alerts when others apply or book from their phones, connect a free backend webhook (Supabase, Firebase, Formspree, or Google Sheets Apps Script).
        </div>
      </section>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${JOB_OFFERS.map((j) => {
          const applied = state.appliedJobs.includes(j.cat);
          const roleLabel = (state.market === 'EU' && j.roleEU) ? j.roleEU : j.role;
          const tiersLabel = (state.market === 'EU' && j.tiersEU) ? j.tiersEU : j.tiers;
          return `<article class="cat-card"><div class="cat-top"><div style="display:flex;align-items:center;gap:7px;"><span class="cat-code">${j.cat}</span><h3 class="cat-title">${esc(roleLabel)}</h3></div></div><div class="cat-foot"><span class="cat-meta">${state.market === 'EU' ? 'Estonia / EU' : 'Ghana'} · Required: <strong>${esc(tiersLabel)}</strong></span><button type="button" class="btn ${applied ? 'btn-secondary' : 'btn-primary'} btn-sm" data-apply="${j.cat}" ${applied ? 'disabled' : ''}>${applied ? 'Partner Applied ✓' : 'Apply as Partner'}</button></div></article>`;
        }).join('')}
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 5: OPS & LAW (API Flow | Tax/Royalty | Laws (12) + Rules (13) | Launch)
  // ---------------------------------------------------------------------------
  function buildAgreementText() {
    const a = state.agreement;
    return `INTERCOMPANY SOFTWARE LICENSE AND PLATFORM OPERATION AGREEMENT
Effective Date: ${a.effDate}
1. ${a.eeName} (Estonia Reg: ${a.eeCode}), ${a.eeAddr} ("Licensor")
2. ${a.ghName} (Ghana Act 992, ORC: ${a.ghOrc}, TIN: ${a.ghTin}), ${a.ghAddr} ("Licensee")

• Scope: ${a.appName} platform — all 23 categories (A1–E2), unified Agent model, Mode-of-Transport dispatch, Nanny/Security/Caregivers & EUDR verification.
• IP Ownership: 100% Estonian OÜ; non-exclusive, revocable license to Ghana Ltd.
• Escrow: Facilitators only; customer funds held by Stripe Connect (EU) & Paystack/Flutterwave (GH).
• Royalty: ${a.royaltyPct}% of Net Platform Commission Revenue quarterly in EUR; Ghana WHT (Act 896) remitted to GRA with credit certificate within 30 days.
• Dual Compliance: Ghana Act 843/987/992/560/651/857/L.I.1571 & EU GDPR/IKS/PSD2/DSA/P2B/EUDR/Turvaseadus/Lastekaitseseadus.
• Governing Law: Estonia; arbitration in Tallinn.

Licensor: ${a.eeName} — ${a.founderName}
Licensee: ${a.ghName} — ${a.coDirName}`;
  }

  function renderOps() {
    const sub = state.opsSub;
    const isEU = state.market === 'EU';
    let body = '';

    if (sub === 'api') {
      const steps = isEU ? [
        [1, 'Step 1 · Seller KYC (Stripe Connect)', 'Create Express/Custom connected account. Stripe verifies EU ID & IBAN.', `POST https://api.stripe.com/v1/accounts\n{ "type": "express", "country": "EE", "settings": { "payouts": { "schedule": { "interval": "manual" } } } }`],
        [2, 'Step 2 · Checkout & Escrow Lock (EUR)', 'PaymentIntent with transfer_group & manual payout schedule.', `POST https://api.stripe.com/v1/payment_intents\n{ "amount": 32000, "currency": "eur", "transfer_group": "DX-EE-1041" }`],
        [3, 'Step 3 · Verify Stripe-Signature', 'HMAC verification before updating order status to IN_ESCROW.', `Header: Stripe-Signature: t=...,v1=...\nEvent: payment_intent.succeeded -> IN_ESCROW`],
        [4, 'Step 4 · Confirm PIN → Transfers API', 'Release net EUR (85%) with unique Idempotency-Key.', `POST https://api.stripe.com/v1/transfers\nIdempotency-Key: idem_rel_DX-EE-1041`],
        [5, 'Step 5 · Dispute → Refunds API', 'Return full EUR amount directly to buyer card/bank.', `POST https://api.stripe.com/v1/refunds\n{ "payment_intent": "pi_..." }`]
      ] : [
        [1, 'Step 1 · Agent KYC (Ghana Card + MoMo)', 'Verify Ghana Card; create Paystack Transfer Recipient code.', `POST https://api.paystack.co/transferrecipient\n{ "type": "mobile_money", "bank_code": "MTN", "currency": "GHS" }`],
        [2, 'Step 2 · Checkout & Escrow Lock (GHS)', 'Buyer authorizes MTN MoMo, Telecel Cash, AirtelTigo or card.', `POST https://api.paystack.co/transaction/initialize\n{ "amount": 280000, "currency": "GHS", "channels": ["mobile_money","card"] }`],
        [3, 'Step 3 · Verify x-paystack-signature', 'HMAC-SHA512 check before setting order IN_ESCROW.', `Header: x-paystack-signature: sha512_hmac(...)\nEvent: charge.success -> IN_ESCROW`],
        [4, 'Step 4 · Confirm PIN → Initiate Transfer', 'Payout net GHS (85%) protected by unique reference key.', `POST https://api.paystack.co/transfer\n{ "amount": 238000, "currency": "GHS", "recipient": "RCP_..." }`],
        [5, 'Step 5 · Dispute → Refund API', 'Push GHS back to buyer MoMo wallet or card.', `POST https://api.paystack.co/refund\n{ "transaction": "PSTK_gh_...", "currency": "GHS" }`]
      ];
      body = `
        <div class="note-box"><strong>Zero Licensing Cost:</strong> Estonian OÜ (Stripe Connect) &amp; Ghanaian Ltd (Paystack/Flutterwave) never hold customer deposits on their own balance sheet.</div>
        ${steps.map(([n, t, d, code]) => `<div class="api-step"><div class="api-step-head" data-api-step="${n}"><span class="api-step-title">${esc(t)}</span><span style="font-size:11.5px;color:var(--accent);font-weight:700;">${state.openApiStep === n ? 'Hide' : 'View'}</span></div>${state.openApiStep === n ? `<div class="api-step-body"><p style="margin:0 0 6px;color:var(--text-muted);">${esc(d)}</p><div class="code-block">${esc(code)}</div></div>` : ''}</div>`).join('')}
      `;
    } else if (sub === 'tax') {
      const r = state.royalty;
      body = `
        <section class="card">
          <h2 class="card-title" style="margin-bottom:4px;">Quarterly Royalty &amp; GRA WHT</h2>
          <p class="card-sub" style="margin-bottom:10px;">Arm's-length license fee from Ghana Ltd to Estonian OÜ (Act 896).</p>
          <div class="form-grid">
            <div class="form-field"><label>Gross Comm (GHS)</label><input id="r-gross" type="number" value="${r.grossCommissionGhs}" /></div>
            <div class="form-field"><label>Gateway Fees (GHS)</label><input id="r-gw" type="number" value="${r.gatewayFeesGhs}" /></div>
            <div class="form-field"><label>Local OpEx (GHS)</label><input id="r-opex" type="number" value="${r.localOpexGhs}" /></div>
            <div class="form-field"><label>Royalty (%)</label><input id="r-pct" type="number" value="${r.royaltyPct}" /></div>
            <div class="form-field"><label>FX (GHS / 1 EUR)</label><input id="r-fx" type="number" step="0.1" value="${r.ghsPerEur}" /></div>
            <div class="form-field"><label>Ghana WHT (%)</label><input id="r-wht" type="number" step="0.5" value="${r.whtPct}" /></div>
          </div>
          <div id="royalty-output" class="breakdown"></div>
        </section>
      `;
    } else if (sub === 'laws') {
      body = `
        <div class="group-banner"><span class="group-banner-title">12 Ghana &amp; EU/Estonia Compliance Packs</span></div>
        <div style="display:flex;flex-direction:column;gap:7px;">${D.compliancePacks.map((p) => `<div class="comp-card"><div class="comp-id">${p.id}</div><div style="font-weight:700;margin:2px 0 4px;">${esc(p.title)}</div><div><strong>🇬🇭 GH:</strong> ${esc(p.gh)}</div><div style="margin-top:2px;"><strong>🇪🇺 EE/EU:</strong> ${esc(p.eu)}</div></div>`).join('')}</div>
        <div class="group-banner" style="margin-top:10px;"><span class="group-banner-title">13 Canonical Core Rules (R-01–R-13)</span></div>
        <div style="display:flex;flex-direction:column;gap:6px;">${CORE_RULES.map(([id, text]) => `<div class="comp-card"><div class="comp-id">${id}</div><div>${esc(text)}</div></div>`).join('')}</div>
      `;
    } else {
      const all = [...CHECKLIST_EE, ...CHECKLIST_GH];
      const done = all.filter(([k]) => state.checklist[k]).length;
      const pct = Math.round((done / all.length) * 100);
      body = `
        <section class="card">
          <div class="card-header"><div><h2 class="card-title">Launch Checklist (${done}/${all.length})</h2></div><span class="badge badge-teal">${pct}%</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        </section>
        <section class="card"><h2 class="card-title" style="margin-bottom:6px;">🇪🇪 Estonia Parent (OÜ)</h2><div class="check-list">${CHECKLIST_EE.map(([k, l]) => `<label class="check-item ${state.checklist[k] ? 'checked' : ''}"><input type="checkbox" data-check="${k}" ${state.checklist[k] ? 'checked' : ''} /><span>${esc(l)}</span></label>`).join('')}</div></section>
        <section class="card"><h2 class="card-title" style="margin-bottom:6px;">🇬🇭 Ghana Subsidiary (Ltd · Act 992)</h2><div class="check-list">${CHECKLIST_GH.map(([k, l]) => `<label class="check-item ${state.checklist[k] ? 'checked' : ''}"><input type="checkbox" data-check="${k}" ${state.checklist[k] ? 'checked' : ''} /><span>${esc(l)}</span></label>`).join('')}</div></section>
        <section class="card">
          <div class="card-header"><div><h2 class="card-title">Intercompany Agreement</h2></div><div style="display:flex;gap:6px;"><button type="button" id="copy-ag-btn" class="btn btn-primary btn-sm">Copy</button><button type="button" id="dl-ag-btn" class="btn btn-secondary btn-sm">.txt</button></div></div>
          <div id="ag-preview" class="agreement-preview">${esc(buildAgreementText())}</div>
        </section>
      `;
    }

    return `
      <div class="subtab-row" style="grid-template-columns:repeat(4,1fr);">
        <button type="button" class="subtab-btn ${sub === 'api' ? 'active' : ''}" data-ops="api">API Flow</button>
        <button type="button" class="subtab-btn ${sub === 'tax' ? 'active' : ''}" data-ops="tax">Royalty</button>
        <button type="button" class="subtab-btn ${sub === 'laws' ? 'active' : ''}" data-ops="laws">Laws (12)</button>
        <button type="button" class="subtab-btn ${sub === 'launch' ? 'active' : ''}" data-ops="launch">Launch</button>
      </div>
      ${body}
    `;
  }

  function updateRoyaltyOutput() {
    const out = document.getElementById('royalty-output');
    if (!out) return;
    const r = state.royalty;
    const netComm = Math.max(0, r.grossCommissionGhs - r.gatewayFeesGhs - r.localOpexGhs);
    const royGhs = netComm * (r.royaltyPct / 100);
    const royEur = r.ghsPerEur > 0 ? royGhs / r.ghsPerEur : 0;
    const whtEur = royEur * (r.whtPct / 100);
    out.innerHTML = `
      <div class="breakdown-row"><span>Net Commission Pool</span><strong>${fmt(netComm, 'GH')}</strong></div>
      <div class="breakdown-row"><span>Quarterly Royalty (${r.royaltyPct}%)</span><span>${fmt(royGhs, 'GH')} / ${fmt(royEur, 'EU')}</span></div>
      <div class="breakdown-row"><span>Less: Ghana WHT (${r.whtPct}%)</span><span>− ${fmt(whtEur, 'EU')}</span></div>
      <div class="breakdown-row total"><span>Net Wire to Estonian OÜ</span><span>${fmt(Math.max(0, royEur - whtEur), 'EU')}</span></div>
    `;
  }

  function render() {
    document.documentElement.dataset.theme = state.theme;
    document.querySelectorAll('.corridor-tab').forEach((b) => {
      const a = b.dataset.market === state.market;
      b.classList.toggle('active', a);
      b.setAttribute('aria-selected', String(a));
    });
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === state.tab));

    const sub = document.getElementById('market-subtitle');
    if (sub) sub.textContent = state.market === 'EU' ? 'Estonia OÜ · EUR · Stripe Connect' : 'Ghana Ltd · GHS · Paystack/FLW';

    const main = document.getElementById('main-content');
    if (state.tab === 'home') main.innerHTML = renderHome();
    else if (state.tab === 'orders') main.innerHTML = renderOrders();
    else if (state.tab === 'agent') main.innerHTML = renderAgent();
    else if (state.tab === 'apply') main.innerHTML = renderApply();
    else if (state.tab === 'ops') main.innerHTML = renderOps();

    document.getElementById('cat-search')?.addEventListener('input', (e) => {
      state.search = e.target.value;
      render();
      const el = document.getElementById('cat-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    document.querySelectorAll('[data-group]').forEach((b) => b.addEventListener('click', () => { state.groupFilter = b.dataset.group; render(); }));
    document.querySelectorAll('[data-book]').forEach((b) => b.addEventListener('click', () => openBookingModal(b.dataset.book)));

    document.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
      const ord = state.orders.find((o) => o.id === b.dataset.id);
      if (!ord) return;
      const f = calcFees(ord.gross, ord.market);
      const act = b.dataset.act;
      if (act === 'verify') {
        ord.webhookVerified = true;
        ord.status = 'IN_ESCROW';
        state.ledger.unshift({ ts: nowClock(), orderId: ord.id, event: ord.market === 'EU' ? 'WEBHOOK payment_intent.succeeded' : 'WEBHOOK charge.success', state: 'IN_ESCROW', net: fmt(f.netAgent, ord.market), idem: ord.idempotencyKey });
        showToast(`Webhook verified! ${ord.id} is IN_ESCROW.`);
      } else if (act === 'release') {
        ord.status = 'RELEASED';
        ord.idempotencyKey = `idem_rel_${ord.id}`;
        state.ledger.unshift({ ts: nowClock(), orderId: ord.id, event: ord.market === 'EU' ? 'STRIPE TRANSFER RELEASE' : 'PAYSTACK TRANSFER RELEASE', state: 'RELEASED', net: fmt(f.netAgent, ord.market), idem: ord.idempotencyKey });
        showToast(`Released ${fmt(f.netAgent, ord.market)} to Agent!`);
      } else if (act === 'refund') {
        ord.status = 'REFUNDED';
        ord.idempotencyKey = `idem_ref_${ord.id}`;
        state.ledger.unshift({ ts: nowClock(), orderId: ord.id, event: ord.market === 'EU' ? 'STRIPE REFUND' : 'PAYSTACK REFUND', state: 'REFUNDED', net: fmt(0, ord.market), idem: ord.idempotencyKey });
        showToast(`Refunded ${fmt(ord.gross, ord.market)} to buyer.`);
      } else if (act === 'replay') {
        showToast(`BLOCKED by Idempotency-Key (${ord.idempotencyKey})!`);
        return;
      }
      saveState();
      render();
    }));

    document.getElementById('reset-demo-btn')?.addEventListener('click', () => { state = structuredClone(DEFAULT_STATE); saveState(); render(); showToast('Reset complete.'); });
    document.getElementById('ag-name')?.addEventListener('input', (e) => { state.agentProfile.name = e.target.value; saveState(); });
    document.getElementById('ag-mot')?.addEventListener('change', (e) => { state.agentProfile.modeOfTransport = e.target.value; saveState(); render(); showToast('Mode of Transport saved.'); });
    document.getElementById('ag-payout')?.addEventListener('input', (e) => { if (state.market === 'EU') state.agentProfile.euAccount = e.target.value; else state.agentProfile.ghRecipient = e.target.value; saveState(); });
    document.getElementById('ag-rate')?.addEventListener('input', (e) => { if (state.market === 'EU') state.agentProfile.ratePerKmEur = Number(e.target.value) || 0; else state.agentProfile.ratePerKmGhs = Number(e.target.value) || 0; saveState(); });

    document.querySelectorAll('[data-apply]').forEach((b) => b.addEventListener('click', () => {
      if (!state.appliedJobs.includes(b.dataset.apply)) { state.appliedJobs.push(b.dataset.apply); saveState(); render(); showToast(`Partner application submitted for ${b.dataset.apply}!`); }
    }));

    document.querySelectorAll('[data-ops]').forEach((b) => b.addEventListener('click', () => { state.opsSub = b.dataset.ops; saveState(); render(); }));
    document.querySelectorAll('[data-api-step]').forEach((el) => el.addEventListener('click', () => { const n = Number(el.dataset.apiStep); state.openApiStep = state.openApiStep === n ? 0 : n; render(); }));
    if (state.tab === 'ops' && state.opsSub === 'tax') {
      [['r-gross', 'grossCommissionGhs'], ['r-gw', 'gatewayFeesGhs'], ['r-opex', 'localOpexGhs'], ['r-pct', 'royaltyPct'], ['r-fx', 'ghsPerEur'], ['r-wht', 'whtPct']].forEach(([id, k]) => {
        document.getElementById(id)?.addEventListener('input', (e) => { state.royalty[k] = Number(e.target.value) || 0; saveState(); updateRoyaltyOutput(); });
      });
      updateRoyaltyOutput();
    }
    document.querySelectorAll('[data-check]').forEach((cb) => cb.addEventListener('change', () => { state.checklist[cb.dataset.check] = cb.checked; saveState(); render(); }));
    document.getElementById('copy-ag-btn')?.addEventListener('click', async () => { try { await navigator.clipboard.writeText(buildAgreementText()); showToast('Copied agreement!'); } catch { showToast('Copy failed.'); } });
    document.getElementById('dl-ag-btn')?.addEventListener('click', () => {
      const blob = new Blob([buildAgreementText()], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'Dextrosoft_Estonia_Ghana_Intercompany_Agreement.txt'; a.click(); URL.revokeObjectURL(url);
    });
  }

  document.querySelectorAll('.corridor-tab').forEach((b) => b.addEventListener('click', () => { state.market = b.dataset.market; saveState(); render(); }));
  document.querySelectorAll('.nav-btn').forEach((b) => b.addEventListener('click', () => { state.tab = b.dataset.tab; saveState(); render(); window.scrollTo({ top: 0, behavior: 'instant' }); }));
  document.getElementById('theme-btn')?.addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); render(); });
  document.getElementById('modal-backdrop')?.addEventListener('click', (e) => { if (e.target.id === 'modal-backdrop') closeModal(); });

  document.getElementById('sos-btn')?.addEventListener('click', () => {
    const isEU = state.market === 'EU';
    openModal(`
      <div class="card-header"><div><h2 class="card-title" style="color:var(--danger);">Emergency SOS &amp; Safety Desk (R-07)</h2><p class="card-sub">Safety before money. Leave unsafe situations immediately with zero penalty.</p></div><button type="button" class="btn btn-secondary btn-sm" id="modal-close">✕</button></div>
      <div class="note-box" style="margin-bottom:10px;"><strong>${isEU ? 'Estonia / EU Emergency: 112' : 'Ghana Emergency: 112 · Ambulance: 193 · Police: 191'}</strong></div>
      <button type="button" id="trigger-sos" class="btn btn-danger" style="width:100%;">Send Live SOS Alert to Safety Desk</button>
    `);
    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('trigger-sos')?.addEventListener('click', () => {
      state.sosAlerts.unshift({ market: state.market, ts: nowClock(), note: `Live SOS triggered by ${state.agentProfile.name}.` });
      saveState();
      closeModal();
      showToast('SOS alert logged with Safety Desk!');
    });
  });

  const installBtn = document.getElementById('install-btn');
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; if (installBtn) installBtn.hidden = false; });
  installBtn?.addEventListener('click', async () => { if (!deferredInstallPrompt) return; deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice; deferredInstallPrompt = null; installBtn.hidden = true; });
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));

  render();
})();
