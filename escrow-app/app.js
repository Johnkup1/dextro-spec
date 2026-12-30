(() => {
  'use strict';

  const D = window.DEXTRO_DATA;
  const STORAGE_KEY = 'dextro_v2_unified_android_state';

  const DEFAULT_STATE = {
    corridor: 'EU',     // 'EU' (Estonia OÜ / Stripe Connect / EUR) | 'GH' (Ghana Ltd / Paystack / GHS)
    tab: 'market',      // 'market' | 'orders' | 'agent' | 'finance' | 'launch'
    groupFilter: 'ALL', // 'ALL' | 'A' | 'B' | 'C' | 'D' | 'E'
    search: '',
    financeSub: 'api',  // 'api' | 'royalty' | 'compliance'
    launchSub: 'setup', // 'setup' | 'agreement' | 'safety'
    theme: 'light',
    openApiStep: 1,
    agentProfile: {
      name: 'Kwame Mensah',
      modeOfTransport: 'car',
      v1: true,
      v2: true,
      v3: true,
      ghRecipient: 'RCP_kwame_momo_024',
      euAccount: 'acct_1Q9xDextroEE01',
      ratePerKmGhs: 14,
      ratePerKmEur: 1.25
    },
    orders: [
      {
        id: 'ORD-EU-1041',
        corridor: 'EU',
        catCode: 'B8',
        title: 'House Mold Treatment — Tallinn Apt (18 m²)',
        buyer: 'Katri Tamm',
        agent: 'NordClean OÜ (Agent)',
        method: 'SEPA Instant',
        modeOfTransport: 'Cargo Van / Box Truck',
        gross: 420.00,
        commissionPct: 15,
        status: 'IN_ESCROW',
        pin: '4821',
        gatewayRef: 'pi_3Qf8xK2eZvKYlo2C1',
        recipientCode: 'acct_1Q9xNordCleanEU',
        idempotencyKey: 'idem_eu_1041_init',
        webhookVerified: true,
        extra: 'BPR-compliant biocide · SDS attached',
        createdAt: '2026-12-30T09:10:00Z'
      },
      {
        id: 'ORD-GH-2084',
        corridor: 'GH',
        catCode: 'E1',
        title: 'EUDR Cocoa Plot Verification (4 lots)',
        buyer: 'Ashanti Cocoa Co-op',
        agent: 'Kwame Mensah (EUDR Agent)',
        method: 'MTN MoMo',
        modeOfTransport: 'Saloon / Hatchback Car',
        gross: 2800.00,
        commissionPct: 15,
        status: 'RELEASED',
        pin: '7390',
        gatewayRef: 'PSTK_gh_9982410a',
        recipientCode: 'RCP_kwame_momo_024',
        idempotencyKey: 'idem_gh_2084_rel',
        webhookVerified: true,
        extra: 'WGS 84 Polygon (≥4 ha) · 31 Dec 2020 Clear · TRACES DDS Ready',
        createdAt: '2026-12-29T16:40:00Z'
      }
    ],
    ledger: [
      { ts: '09:10', orderId: 'ORD-EU-1041', corridor: 'EU', event: 'WEBHOOK payment_intent.succeeded', state: 'IN_ESCROW', netSeller: '€357.00', idem: 'idem_eu_1041_init' },
      { ts: '16:42', orderId: 'ORD-GH-2084', corridor: 'GH', event: 'PAYSTACK TRANSFER RELEASE', state: 'RELEASED', netSeller: 'GHS 2,380.00', idem: 'idem_gh_2084_rel' }
    ],
    sosAlerts: [],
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
      eeName: 'Dextro Technologies OÜ',
      eeCode: '16900000',
      eeAddr: 'Riia 12, Tartu, 51004, Estonia',
      ghName: 'Dextro Ghana LIMITED',
      ghOrc: 'CS000002026',
      ghTin: 'C0000000000',
      ghAddr: 'GA-123-4567, Independence Ave, Accra, Ghana',
      appName: 'Dextro',
      effDate: '15 January 2027',
      royaltyPct: '75',
      founderName: 'John Kupagme',
      coDirName: '[Resident Co-Director Full Name]'
    }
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

  function fmt(num, corridor) {
    const n = Number(num) || 0;
    const sym = corridor === 'EU' ? '€' : 'GHS ';
    return sym + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function calcFees(gross, commPct, corridor) {
    const g = Math.max(0, Number(gross) || 0);
    const comm = g * (Math.max(0, Number(commPct) || 0) / 100);
    const netSeller = Math.max(0, g - comm);
    if (corridor === 'EU') {
      const collectFee = g * 0.015 + 0.25;
      const payoutFee = netSeller * 0.0025 + 0.10;
      return { gross: g, comm, netSeller, collectFee, payoutFee, netPlatform: comm - collectFee - payoutFee };
    }
    const collectFee = g * 0.0195;
    const payoutFee = Math.min(10, Math.max(1, netSeller * 0.015));
    return { gross: g, comm, netSeller, collectFee, payoutFee, netPlatform: comm - collectFee - payoutFee };
  }

  function nowClock() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function randId(prefix) {
    return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
  }

  function randPin() {
    return String(Math.floor(1000 + Math.random() * 8999));
  }

  function badgeClass(status) {
    if (status === 'IN_ESCROW') return 'badge-escrow';
    if (status === 'RELEASED') return 'badge-released';
    if (status === 'REFUNDED') return 'badge-refunded';
    return 'badge-pending';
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

  function stepDots(o) {
    const isRef = o.status === 'REFUNDED';
    const flags = [true, Boolean(o.gatewayRef), Boolean(o.webhookVerified), o.status === 'RELEASED', isRef];
    return `<div class="stepper">${flags.map((f, i) => `<div class="step-dot ${f ? (i === 4 && isRef ? 'warn' : 'done') : ''}"></div>`).join('')}</div>`;
  }

  // ---------------------------------------------------------------------------
  // TAB 1: MARKET (All 20 Dextro v2.0 Categories A1–E2)
  // ---------------------------------------------------------------------------
  function renderMarket() {
    const c = state.corridor;
    const isEU = c === 'EU';
    const q = state.search.trim().toLowerCase();
    const list = D.categories.filter((cat) => {
      if (state.groupFilter !== 'ALL' && cat.group !== state.groupFilter) return false;
      if (!q) return true;
      return `${cat.code} ${cat.name} ${cat.desc} ${cat.groupName} ${cat.uc}`.toLowerCase().includes(q);
    });

    const groups = [
      ['ALL', 'All (20)'],
      ['A', 'A · Edu/Care'],
      ['B', 'B · Home/Mold'],
      ['C', 'C · Repairs'],
      ['D', 'D · Taxi/Dispatch'],
      ['E', 'E · EUDR/Digital']
    ];

    return `
      <section class="card">
        <div class="card-header" style="margin-bottom:6px;">
          <div>
            <h2 class="card-title">Dextro v2.0 Marketplace</h2>
            <p class="card-sub">All service providers are <strong>Agents</strong>. Escrow routes via <strong>${isEU ? 'Estonian OÜ · Stripe Connect (EUR)' : 'Ghanaian Ltd · Paystack/FLW (GHS)'}</strong>.</p>
          </div>
          <span class="badge badge-teal">20 Cats</span>
        </div>
        <input id="market-search" class="search-input" type="search" placeholder="Search taxi, dispatch, mold, EUDR, cocoa, tuition…" value="${esc(state.search)}" />
        <div class="chip-row" style="margin-top:8px;">
          ${groups.map(([g, lbl]) => `<button type="button" class="chip ${state.groupFilter === g ? 'active' : ''}" data-group="${g}">${lbl}</button>`).join('')}
        </div>
      </section>

      <div style="display:flex;flex-direction:column;gap:8px;">
        ${list.map((cat) => {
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
                <span>${esc(cat.archetype)}</span> ·
                <span>Tiers: <strong>${esc(cat.tiers)}</strong></span>
              </div>
              <div class="cat-foot">
                <div class="cat-price">${band} <span style="font-weight:500;color:var(--text-muted);font-size:11px;">/ ${esc(cat.unit)}</span></div>
                <button type="button" class="btn btn-primary btn-sm" data-book="${cat.code}">Book (Escrow)</button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function openBookingModal(catCode) {
    const cat = D.categories.find((x) => x.code === catCode);
    if (!cat) return;
    const c = state.corridor;
    const isEU = c === 'EU';
    const isTransport = cat.code === 'D1' || cat.code === 'D2';
    const isEudr = cat.code === 'E1';
    const isMold = cat.code === 'B8';
    const baseGross = isEU ? cat.sampleEur : cat.sampleGhs;

    openModal(`
      <div class="card-header">
        <div>
          <h2 class="card-title">${cat.code} · ${esc(cat.name)}</h2>
          <p class="card-sub">Escrow before Agent notification · ${isEU ? 'Stripe Connect (EUR)' : 'Paystack / FLW (GHS)'}</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="modal-close">✕</button>
      </div>
      <form id="book-form" class="form-grid">
        <div class="form-field full">
          <label>Job / Request Summary</label>
          <input id="bk-title" required value="${esc(cat.name + (isEU ? ' — Tallinn' : ' — Accra'))}" />
        </div>
        <div class="form-field">
          <label>Buyer (Seeker)</label>
          <input id="bk-buyer" required value="${isEU ? 'Katri Tamm' : 'Ama Boateng'}" />
        </div>
        <div class="form-field">
          <label>Payment Method</label>
          <select id="bk-method">
            ${isEU
              ? '<option>SEPA Transfer</option><option>EU Card</option><option>Apple Pay</option>'
              : '<option>MTN MoMo</option><option>Telecel Cash</option><option>AirtelTigo Money</option><option>Local Card</option>'}
          </select>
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
            <select id="bk-commodity">
              ${D.eudrCommodities.map((x) => `<option>${esc(x)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field full">
            <label>Plot Area (hectares) — Auto WGS 84 Rule</label>
            <input id="bk-ha" type="number" min="0.5" step="0.5" value="5" />
            <div id="eudr-rule-hint" class="note-box" style="margin-top:4px;"></div>
          </div>
        ` : ''}
        ${isMold ? `
          <div class="form-field full">
            <label>Affected Area (m²) &amp; Chemical Standard</label>
            <input id="bk-area" type="number" min="1" value="12" />
            <div class="note-box" style="margin-top:4px;">${isEU ? 'EU Biocidal Products Regulation (BPR 528/2012) & REACH SDS required.' : 'Ghana EPA / Public Health Act (Act 851) approved biocides required.'}</div>
          </div>
        ` : ''}
        <div class="form-field full">
          <label>Gross Escrow Amount (${isEU ? 'EUR' : 'GHS'})</label>
          <input id="bk-gross" type="number" min="1" step="0.01" required value="${baseGross}" />
        </div>
        <div class="form-field full">
          <div id="bk-fees" class="breakdown"></div>
        </div>
        <div class="form-field full">
          <button type="submit" class="btn btn-primary" style="width:100%;">Confirm &amp; Initialize Escrow (PENDING)</button>
        </div>
      </form>
    `);

    const updateModal = () => {
      const haEl = document.getElementById('bk-ha');
      const hint = document.getElementById('eudr-rule-hint');
      if (haEl && hint) {
        const ha = Number(haEl.value) || 0;
        hint.innerHTML = ha >= 4
          ? `<strong>≥ 4 ha:</strong> Closed <strong>WGS 84 GeoJSON Polygon</strong> required + 31 Dec 2020 cut-off check + TRACES DDS.`
          : `<strong>&lt; 4 ha:</strong> Single <strong>WGS 84 GPS Point</strong> required + 31 Dec 2020 cut-off check + TRACES DDS.`;
      }
      const kmEl = document.getElementById('bk-km');
      const motEl = document.getElementById('bk-mot');
      const grossEl = document.getElementById('bk-gross');
      if (kmEl && motEl && grossEl) {
        const mot = D.modesOfTransport.find((m) => m.id === motEl.value);
        if (mot) {
          const perKm = isEU ? (mot.eurPerKm[0] + mot.eurPerKm[1]) / 2 : (mot.ghsPerKm[0] + mot.ghsPerKm[1]) / 2;
          const base = isEU ? 3.5 : 12;
          grossEl.value = (base + (Number(kmEl.value) || 1) * perKm).toFixed(2);
        }
      }
      const feesEl = document.getElementById('bk-fees');
      if (feesEl && grossEl) {
        const f = calcFees(grossEl.value, 15, c);
        feesEl.innerHTML = `
          <div class="breakdown-row"><span>Gross Payment</span><span>${fmt(f.gross, c)}</span></div>
          <div class="breakdown-row"><span>Platform Commission (15% of Agent)</span><span>${fmt(f.comm, c)}</span></div>
          <div class="breakdown-row"><span>Est. Gateway Fee (${isEU ? 'Stripe' : 'Paystack'})</span><span>− ${fmt(f.collectFee + f.payoutFee, c)}</span></div>
          <div class="breakdown-row total"><span>Agent Escrow Payout</span><span>${fmt(f.netSeller, c)}</span></div>
        `;
      }
    };

    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('bk-gross')?.addEventListener('input', updateModal);
    document.getElementById('bk-km')?.addEventListener('input', updateModal);
    document.getElementById('bk-mot')?.addEventListener('change', updateModal);
    document.getElementById('bk-ha')?.addEventListener('input', updateModal);
    updateModal();

    document.getElementById('book-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = `ORD-${c}-${Math.floor(1000 + Math.random() * 8999)}`;
      const gross = Math.max(1, Number(document.getElementById('bk-gross').value) || baseGross);
      const method = document.getElementById('bk-method').value;
      const motObj = D.modesOfTransport.find((m) => m.id === (document.getElementById('bk-mot')?.value || state.agentProfile.modeOfTransport));
      let extra = `${cat.archetype} · ${cat.tiers}`;
      if (isEudr) {
        const ha = Number(document.getElementById('bk-ha')?.value) || 1;
        const commName = document.getElementById('bk-commodity')?.value || 'Cocoa';
        extra = `${commName} · ${ha} ha (${ha >= 4 ? 'WGS 84 Polygon' : 'GPS Point'}) · 31 Dec 2020 Cut-Off`;
      } else if (isMold) {
        extra = `${document.getElementById('bk-area')?.value || 12} m² · ${isEU ? 'EU BPR' : 'Ghana EPA'} Compliant`;
      } else if (isTransport) {
        extra = `${document.getElementById('bk-km')?.value || 8} km · Mode: ${motObj ? motObj.label : 'Car'}`;
      }

      const order = {
        id, corridor: c, catCode: cat.code,
        title: document.getElementById('bk-title').value.trim(),
        buyer: document.getElementById('bk-buyer').value.trim(),
        agent: `${state.agentProfile.name} (Agent)`,
        method,
        modeOfTransport: motObj ? motObj.label : 'Virtual / Remote-Only',
        gross, commissionPct: 15, status: 'PENDING',
        pin: randPin(),
        gatewayRef: isEU ? randId('pi') : randId('PSTK'),
        recipientCode: isEU ? state.agentProfile.euAccount : state.agentProfile.ghRecipient,
        idempotencyKey: randId(`idem_${c.toLowerCase()}`),
        webhookVerified: false,
        extra,
        createdAt: new Date().toISOString()
      };
      state.orders.unshift(order);
      const f = calcFees(gross, 15, c);
      state.ledger.unshift({
        ts: nowClock(), orderId: id, corridor: c,
        event: `INIT ${cat.code} (${method})`, state: 'PENDING',
        netSeller: fmt(f.netSeller, c), idem: order.idempotencyKey
      });
      state.tab = 'orders';
      saveState();
      closeModal();
      render();
      showToast(`Order ${id} created. Verify webhook to lock escrow.`);
    });
  }

  // ---------------------------------------------------------------------------
  // TAB 2: ORDERS & DOUBLE-ENTRY ESCROW LEDGER
  // ---------------------------------------------------------------------------
  function renderOrders() {
    const c = state.corridor;
    const isEU = c === 'EU';
    const filtered = state.orders.filter((o) => o.corridor === c);
    const inEscrow = filtered.filter((o) => o.status === 'IN_ESCROW').reduce((s, o) => s + o.gross, 0);
    const released = filtered.filter((o) => o.status === 'RELEASED').reduce((s, o) => s + o.gross, 0);

    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">${isEU ? 'Stripe Connect Escrow (EUR)' : 'Paystack / FLW Escrow (GHS)'}</h2>
            <p class="card-sub">Step each order: Webhook Verify → PIN Confirm Delivery → Release (with Idempotency Key) or Refund.</p>
          </div>
          <span class="badge badge-teal">${isEU ? 'EU OÜ' : 'GH Ltd'}</span>
        </div>
        <div class="kpi-grid">
          <div class="kpi"><div class="kpi-label">In Escrow</div><div class="kpi-value">${fmt(inEscrow, c)}</div></div>
          <div class="kpi"><div class="kpi-label">Released</div><div class="kpi-value">${fmt(released, c)}</div></div>
        </div>
      </section>

      <div style="display:flex;flex-direction:column;gap:8px;">
        ${filtered.length === 0 ? `<div class="card"><p class="card-sub">No ${c} orders yet. Book a service from the <strong>Market</strong> tab.</p></div>` : filtered.map((o) => {
          const f = calcFees(o.gross, o.commissionPct, o.corridor);
          return `
            <article class="order-card">
              <div class="order-top">
                <span class="order-title">${esc(o.catCode)} · ${esc(o.title)}</span>
                <span class="badge ${badgeClass(o.status)}">${esc(o.status)}</span>
              </div>
              ${stepDots(o)}
              <div class="order-meta">
                <strong>${esc(o.id)}</strong> · ${esc(o.method)} · PIN: <code>${esc(o.pin)}</code><br/>
                Mode: <strong>${esc(o.modeOfTransport)}</strong> · ${esc(o.extra)}<br/>
                Gross: <strong>${fmt(f.gross, o.corridor)}</strong> · Comm (15%): ${fmt(f.comm, o.corridor)} · Agent Net: <strong>${fmt(f.netSeller, o.corridor)}</strong><br/>
                Ref: <code>${esc(o.gatewayRef)}</code> · Payout ID: <code>${esc(o.recipientCode)}</code>
              </div>
              <div class="btn-row">
                ${o.status === 'PENDING' ? `<button type="button" class="btn btn-primary btn-sm" data-act="verify-webhook" data-id="${esc(o.id)}">Verify Webhook (${isEU ? 'Stripe-Sig' : 'x-paystack-sig'})</button>` : ''}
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
        <div class="card-header">
          <div><h2 class="card-title">Double-Entry Internal Ledger</h2><p class="card-sub">Append-only state, gateway ref &amp; idempotency log.</p></div>
          <button type="button" id="reset-demo-btn" class="btn btn-secondary btn-sm">Reset</button>
        </div>
        <div class="ledger-table-wrap">
          <table class="ledger-table">
            <thead><tr><th>Time</th><th>Order</th><th>Event</th><th>State</th><th>Net</th><th>Idempotency</th></tr></thead>
            <tbody>
              ${state.ledger.slice(0, 15).map((l) => `
                <tr><td>${esc(l.ts)}</td><td>${esc(l.orderId)}</td><td>${esc(l.event)}</td><td><span class="badge ${badgeClass(l.state)}">${esc(l.state)}</span></td><td>${esc(l.netSeller)}</td><td><code>${esc(l.idem)}</code></td></tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 3: AGENT HUB (Unified Provider + Mode of Transport Declaration)
  // ---------------------------------------------------------------------------
  function renderAgent() {
    const a = state.agentProfile;
    const isEU = state.corridor === 'EU';
    const mot = D.modesOfTransport.find((m) => m.id === a.modeOfTransport) || D.modesOfTransport[4];
    const incoming = state.orders.filter((o) => o.corridor === state.corridor && o.status === 'IN_ESCROW');

    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Agent Profile &amp; Mode of Transport</h2>
            <p class="card-sub">All service providers, couriers, taxi drivers &amp; EUDR verifiers register as <strong>Agents</strong> (UC-001 / UC-002).</p>
          </div>
          <span class="badge badge-released">V1·V2·V3</span>
        </div>
        <div class="form-grid">
          <div class="form-field full">
            <label>Agent Name</label>
            <input id="ag-name" value="${esc(a.name)}" />
          </div>
          <div class="form-field full">
            <label>Mode of Transport Declared at Registration</label>
            <select id="ag-mot">
              ${D.modesOfTransport.map((m) => `<option value="${m.id}" ${m.id === a.modeOfTransport ? 'selected' : ''}>${esc(m.label)} (${esc(m.payload)})</option>`).join('')}
            </select>
          </div>
          <div class="form-field full">
            <div class="note-box">
              <strong>Selected Mode Rules (replaces leg-based pricing):</strong><br/>
              Radius: <strong>${mot.radiusKm ? mot.radiusKm + ' km' : 'Global / Virtual'}</strong> · Payload: <strong>${esc(mot.payload)}</strong><br/>
              Eligible Tiers: <strong>${esc(mot.tiers.join(', '))}</strong> · Permit: <strong>${esc(mot.permit)}</strong><br/>
              Band: <strong>${isEU ? `€${mot.eurPerKm[0]}–${mot.eurPerKm[1]}/km` : `GHS ${mot.ghsPerKm[0]}–${mot.ghsPerKm[1]}/km`}</strong>
            </div>
          </div>
          <div class="form-field">
            <label>${isEU ? 'Stripe Account ID (EUR)' : 'Paystack Recipient Code (GHS)'}</label>
            <input id="ag-payout" value="${esc(isEU ? a.euAccount : a.ghRecipient)}" />
          </div>
          <div class="form-field">
            <label>My Rate (${isEU ? 'EUR/km' : 'GHS/km'})</label>
            <input id="ag-rate" type="number" step="0.1" value="${esc(isEU ? a.ratePerKmEur : a.ratePerKmGhs)}" />
          </div>
        </div>
      </section>

      <section class="card">
        <h2 class="card-title" style="margin-bottom:6px;">Active Escrow-Funded Jobs (${incoming.length})</h2>
        <p class="card-sub" style="margin-bottom:8px;">Guaranteed by ${isEU ? 'Stripe Connect' : 'Paystack'} before you start travel.</p>
        ${incoming.length === 0 ? '<p class="card-sub">No IN_ESCROW jobs in this corridor yet.</p>' : incoming.map((o) => `
          <article class="order-card" style="margin-bottom:6px;">
            <div class="order-top"><span class="order-title">${esc(o.title)}</span><span class="badge badge-escrow">FUNDED</span></div>
            <div class="order-meta">PIN: <code>${esc(o.pin)}</code> · ${esc(o.extra)} · Payout: <strong>${fmt(calcFees(o.gross, 15, o.corridor).netSeller, o.corridor)}</strong></div>
          </article>
        `).join('')}
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 4: API & TAX (5-Step Flow | Royalty/WHT | 10 Compliance Packs)
  // ---------------------------------------------------------------------------
  function renderFinance() {
    const sub = state.financeSub;
    const isEU = state.corridor === 'EU';
    let body = '';

    if (sub === 'api') {
      const steps = isEU ? [
        [1, 'Step 1 · Seller KYC (Stripe Connect)', 'Create Express/Custom connected account. Stripe verifies EU ID & IBAN.', `POST https://api.stripe.com/v1/accounts\n{ "type": "express", "country": "EE",\n  "settings": { "payouts": { "schedule": { "interval": "manual" } } } }`],
        [2, 'Step 2 · Checkout & Escrow Lock (EUR)', 'PaymentIntent with transfer_group and manual connected-account payout schedule.', `POST https://api.stripe.com/v1/payment_intents\n{ "amount": 42000, "currency": "eur", "transfer_group": "ORD-EU-1041" }`],
        [3, 'Step 3 · Verify Stripe-Signature Webhook', 'Cryptographic HMAC check before updating order state to IN_ESCROW.', `Header: Stripe-Signature: t=...,v1=...\nEvent: payment_intent.succeeded -> IN_ESCROW`],
        [4, 'Step 4 · Confirm Delivery → Transfers API', 'Release net EUR (minus 15% commission) using unique Idempotency-Key.', `POST https://api.stripe.com/v1/transfers\nIdempotency-Key: idem_rel_ORD-EU-1041\n{ "amount": 35700, "currency": "eur", "destination": "acct_..." }`],
        [5, 'Step 5 · Dispute → Refunds API', 'Return full EUR amount directly to buyer card/bank.', `POST https://api.stripe.com/v1/refunds\n{ "payment_intent": "pi_3Qf8xK2eZvKYlo2C1" }`]
      ] : [
        [1, 'Step 1 · Agent KYC (Ghana Card + MoMo)', 'Verify Ghana Card in-app; call Paystack Transfer Recipient API for recipient_code.', `POST https://api.paystack.co/transferrecipient\n{ "type": "mobile_money", "bank_code": "MTN", "currency": "GHS" }`],
        [2, 'Step 2 · Checkout & Escrow Lock (GHS)', 'Buyer authorizes MTN MoMo, Telecel Cash, AirtelTigo, or card prompt.', `POST https://api.paystack.co/transaction/initialize\n{ "amount": 280000, "currency": "GHS", "channels": ["mobile_money", "card"] }`],
        [3, 'Step 3 · Verify x-paystack-signature', 'Verify HMAC-SHA512 webhook signature before updating order to IN_ESCROW.', `Header: x-paystack-signature: sha512_hmac(...)\nEvent: charge.success -> IN_ESCROW`],
        [4, 'Step 4 · Confirm Delivery → Initiate Transfer', 'Net Payout = Gross - 15% Commission, protected by unique reference key.', `POST https://api.paystack.co/transfer\n{ "amount": 238000, "currency": "GHS", "recipient": "RCP_..." }`],
        [5, 'Step 5 · Dispute → Refund API', 'Push GHS directly back to buyer MoMo wallet or card.', `POST https://api.paystack.co/refund\n{ "transaction": "PSTK_gh_9982410a", "currency": "GHS" }`]
      ];
      body = `
        <div class="note-box"><strong>Zero Licensing Cost:</strong> Estonian OÜ (Stripe Connect) &amp; Ghanaian Ltd (Paystack/Flutterwave) never hold customer deposits on their own balance sheet — avoiding the €125,000 EU Payment Institution licence.</div>
        ${steps.map(([n, t, d, code]) => `
          <div class="api-step">
            <div class="api-step-head" data-api-step="${n}"><span class="api-step-title">${esc(t)}</span><span style="font-size:11.5px;color:var(--accent);font-weight:700;">${state.openApiStep === n ? 'Hide' : 'View'}</span></div>
            ${state.openApiStep === n ? `<div class="api-step-body"><p style="margin:0 0 6px;color:var(--text-muted);">${esc(d)}</p><div class="code-block">${esc(code)}</div></div>` : ''}
          </div>
        `).join('')}
      `;
    } else if (sub === 'royalty') {
      const r = state.royalty;
      body = `
        <section class="card">
          <h2 class="card-title" style="margin-bottom:4px;">Quarterly Royalty &amp; GRA WHT Calculator</h2>
          <p class="card-sub" style="margin-bottom:10px;">Arm's-length Software License Fee (Ghana Ltd → Estonian OÜ) + Act 896 WHT credit.</p>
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
    } else {
      body = `
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${D.compliancePacks.map((p) => `
            <div class="comp-card">
              <div class="comp-id">${p.id}</div>
              <div style="font-weight:700;margin:2px 0 4px;">${esc(p.title)}</div>
              <div><strong>🇬🇭 Ghana:</strong> ${esc(p.gh)}</div>
              <div style="margin-top:3px;"><strong>🇪🇺 EU / Estonia:</strong> ${esc(p.eu)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="subtab-row">
        <button type="button" class="subtab-btn ${sub === 'api' ? 'active' : ''}" data-fin="api">API Flow</button>
        <button type="button" class="subtab-btn ${sub === 'royalty' ? 'active' : ''}" data-fin="royalty">Royalty &amp; WHT</button>
        <button type="button" class="subtab-btn ${sub === 'compliance' ? 'active' : ''}" data-fin="compliance">Compliance (10)</button>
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
    const netWire = Math.max(0, royEur - whtEur);
    out.innerHTML = `
      <div class="breakdown-row"><span>Net Commission Pool</span><strong>${fmt(netComm, 'GH')}</strong></div>
      <div class="breakdown-row"><span>Quarterly Royalty (${r.royaltyPct}%)</span><span>${fmt(royGhs, 'GH')} / ${fmt(royEur, 'EU')}</span></div>
      <div class="breakdown-row"><span>Less: Ghana WHT (${r.whtPct}%)</span><span>− ${fmt(whtEur, 'EU')}</span></div>
      <div class="breakdown-row total"><span>Net Wire to Estonian OÜ</span><span>${fmt(netWire, 'EU')}</span></div>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 5: LAUNCH (Checklist | Editable Intercompany Agreement | Safety Desk)
  // ---------------------------------------------------------------------------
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

  function buildAgreementText() {
    const a = state.agreement;
    return `INTERCOMPANY SOFTWARE LICENSE AND PLATFORM OPERATION AGREEMENT

Effective Date: ${a.effDate}

BETWEEN:
1. ${a.eeName} (Estonia Registry Code: ${a.eeCode}), ${a.eeAddr} ("Licensor" / "Parent"); and
2. ${a.ghName} (Ghana Act 992, ORC: ${a.ghOrc}, TIN: ${a.ghTin}), ${a.ghAddr} ("Licensee" / "Local Operator").

1. TERRITORY & PLATFORM: Republic of Ghana (+ African expansion via Schedule A) for the ${a.appName} platform (20 categories A1–E2, unified Agent model, Mode-of-Transport dispatch & EUDR verification).
2. IP OWNERSHIP: Licensor retains 100% ownership of source code, algorithms, UI/UX, and trademarks. Non-exclusive, revocable license to Licensee.
3. ESCROW ROLE: Strictly software marketplace facilitators; customer funds held exclusively by licensed PSPs (Stripe Connect in EU; Paystack/Flutterwave in Ghana). Zero commingling.
4. ROYALTY & WHT: Quarterly license fee of ${a.royaltyPct}% of Net Platform Commission Revenue, invoiced in EUR. Licensee deducts statutory Ghana WHT (Act 896), remits to GRA, and provides WHT Credit Certificate within 30 days.
5. DATA & KYC: Dual compliance with Ghana Data Protection Act (Act 843), EU GDPR (2016/679), Estonian IKS & EUDR (EU 2023/1115).
6. LAW & DISPUTES: Laws of Estonia; arbitration in Tallinn.

Licensor: ${a.eeName} — ${a.founderName}, Management Board
Licensee: ${a.ghName} — ${a.coDirName}, Director`;
  }

  function renderLaunch() {
    const sub = state.launchSub;
    let body = '';

    if (sub === 'setup') {
      const all = [...CHECKLIST_EE, ...CHECKLIST_GH];
      const done = all.filter(([k]) => state.checklist[k]).length;
      const pct = Math.round((done / all.length) * 100);
      body = `
        <section class="card">
          <div class="card-header"><div><h2 class="card-title">Launch Readiness</h2><p class="card-sub">${done}/${all.length} incorporation steps complete.</p></div><span class="badge badge-teal">${pct}%</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        </section>
        <section class="card">
          <h2 class="card-title" style="margin-bottom:6px;">🇪🇪 Estonia Parent (OÜ)</h2>
          <div class="check-list">${CHECKLIST_EE.map(([k, l]) => `<label class="check-item ${state.checklist[k] ? 'checked' : ''}"><input type="checkbox" data-check="${k}" ${state.checklist[k] ? 'checked' : ''} /><span>${esc(l)}</span></label>`).join('')}</div>
        </section>
        <section class="card">
          <h2 class="card-title" style="margin-bottom:6px;">🇬🇭 Ghana Subsidiary (Ltd · Act 992)</h2>
          <div class="check-list">${CHECKLIST_GH.map(([k, l]) => `<label class="check-item ${state.checklist[k] ? 'checked' : ''}"><input type="checkbox" data-check="${k}" ${state.checklist[k] ? 'checked' : ''} /><span>${esc(l)}</span></label>`).join('')}</div>
        </section>
        <section class="card">
          <h2 class="card-title" style="margin-bottom:6px;">Expansion Roadmap</h2>
          <div class="roadmap-item"><div class="roadmap-phase">Phase 1 (Months 1–3)</div><div class="roadmap-desc">Estonia OÜ + Stripe Connect (EUR) &amp; Ghana Ltd + Paystack/FLW (GHS).</div></div>
          <div class="roadmap-item"><div class="roadmap-phase">Phase 2 (Months 4–12)</div><div class="roadmap-desc">Nigeria (CAC/NGN) &amp; Francophone West Africa (XOF Orange Money, Wave, MTN MoMo).</div></div>
          <div class="roadmap-item"><div class="roadmap-phase">Phase 3 (Year 2+)</div><div class="roadmap-desc">Kenya/Tanzania (M-Pesa), South Africa (EFT), or Enterprise Aggregator.</div></div>
        </section>
      `;
    } else if (sub === 'agreement') {
      const a = state.agreement;
      body = `
        <section class="card">
          <h2 class="card-title" style="margin-bottom:8px;">Intercompany Agreement</h2>
          <div class="form-grid">
            <div class="form-field full"><label>Estonian Parent (OÜ)</label><input data-ag="eeName" value="${esc(a.eeName)}" /></div>
            <div class="form-field"><label>EE Registry Code</label><input data-ag="eeCode" value="${esc(a.eeCode)}" /></div>
            <div class="form-field"><label>Royalty (%)</label><input data-ag="royaltyPct" type="number" value="${esc(a.royaltyPct)}" /></div>
            <div class="form-field full"><label>Ghana Subsidiary (Ltd)</label><input data-ag="ghName" value="${esc(a.ghName)}" /></div>
            <div class="form-field"><label>ORC Number</label><input data-ag="ghOrc" value="${esc(a.ghOrc)}" /></div>
            <div class="form-field"><label>Company TIN</label><input data-ag="ghTin" value="${esc(a.ghTin)}" /></div>
          </div>
          <div class="btn-row">
            <button type="button" id="copy-ag-btn" class="btn btn-primary btn-sm">Copy Text</button>
            <button type="button" id="dl-ag-btn" class="btn btn-secondary btn-sm">Download .txt</button>
          </div>
        </section>
        <section class="card">
          <div id="ag-preview" class="agreement-preview">${esc(buildAgreementText())}</div>
        </section>
      `;
    } else {
      body = `
        <section class="card">
          <h2 class="card-title" style="margin-bottom:6px;">Safety Desk &amp; Emergency Lines (R-07)</h2>
          <div class="note-box"><strong>🇪🇺 Estonia / EU:</strong> Emergency <strong>112</strong><br/><strong>🇬🇭 Ghana:</strong> Emergency <strong>112</strong> · Ambulance <strong>193</strong> · Police <strong>191</strong></div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px;">
            ${state.sosAlerts.length === 0 ? '<p class="card-sub">No SOS alerts triggered. Tap red <strong>SOS</strong> in the top bar to test.</p>' : state.sosAlerts.map((s) => `<div class="order-card"><div class="order-top"><strong style="color:var(--danger);">SOS · ${esc(s.corridor)}</strong><span class="badge badge-refunded">${esc(s.ts)}</span></div><div class="order-meta">${esc(s.note)}</div></div>`).join('')}
          </div>
        </section>
      `;
    }

    return `
      <div class="subtab-row">
        <button type="button" class="subtab-btn ${sub === 'setup' ? 'active' : ''}" data-lch="setup">Setup</button>
        <button type="button" class="subtab-btn ${sub === 'agreement' ? 'active' : ''}" data-lch="agreement">Agreement</button>
        <button type="button" class="subtab-btn ${sub === 'safety' ? 'active' : ''}" data-lch="safety">Safety (${state.sosAlerts.length})</button>
      </div>
      ${body}
    `;
  }

  // ---------------------------------------------------------------------------
  // MAIN RENDER & LISTENERS
  // ---------------------------------------------------------------------------
  function render() {
    document.documentElement.dataset.theme = state.theme;
    document.querySelectorAll('.corridor-tab').forEach((b) => {
      const a = b.dataset.corridor === state.corridor;
      b.classList.toggle('active', a);
      b.setAttribute('aria-selected', String(a));
    });
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === state.tab));

    const sub = document.getElementById('corridor-subtitle');
    if (sub) {
      sub.textContent = state.corridor === 'EU'
        ? 'Estonia OÜ · EUR · Stripe Connect'
        : 'Ghana Ltd · GHS · Paystack / FLW';
    }

    const main = document.getElementById('main-content');
    if (state.tab === 'market') main.innerHTML = renderMarket();
    else if (state.tab === 'orders') main.innerHTML = renderOrders();
    else if (state.tab === 'agent') main.innerHTML = renderAgent();
    else if (state.tab === 'finance') main.innerHTML = renderFinance();
    else if (state.tab === 'launch') main.innerHTML = renderLaunch();

    // Wire dynamic events
    document.getElementById('market-search')?.addEventListener('input', (e) => {
      state.search = e.target.value;
      render();
      const el = document.getElementById('market-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    document.querySelectorAll('[data-group]').forEach((b) => b.addEventListener('click', () => { state.groupFilter = b.dataset.group; render(); }));
    document.querySelectorAll('[data-book]').forEach((b) => b.addEventListener('click', () => openBookingModal(b.dataset.book)));

    document.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
      const ord = state.orders.find((o) => o.id === b.dataset.id);
      if (!ord) return;
      const f = calcFees(ord.gross, ord.commissionPct, ord.corridor);
      const act = b.dataset.act;
      if (act === 'verify-webhook') {
        ord.webhookVerified = true;
        ord.status = 'IN_ESCROW';
        state.ledger.unshift({ ts: nowClock(), orderId: ord.id, corridor: ord.corridor, event: ord.corridor === 'EU' ? 'WEBHOOK payment_intent.succeeded' : 'WEBHOOK charge.success', state: 'IN_ESCROW', netSeller: fmt(f.netSeller, ord.corridor), idem: ord.idempotencyKey });
        showToast(`Signature valid! ${ord.id} is IN_ESCROW.`);
      } else if (act === 'release') {
        ord.status = 'RELEASED';
        ord.idempotencyKey = `idem_rel_${ord.id}`;
        state.ledger.unshift({ ts: nowClock(), orderId: ord.id, corridor: ord.corridor, event: ord.corridor === 'EU' ? 'STRIPE TRANSFER RELEASE' : 'PAYSTACK TRANSFER RELEASE', state: 'RELEASED', netSeller: fmt(f.netSeller, ord.corridor), idem: ord.idempotencyKey });
        showToast(`PIN verified. Released ${fmt(f.netSeller, ord.corridor)} to Agent.`);
      } else if (act === 'refund') {
        ord.status = 'REFUNDED';
        ord.idempotencyKey = `idem_ref_${ord.id}`;
        state.ledger.unshift({ ts: nowClock(), orderId: ord.id, corridor: ord.corridor, event: ord.corridor === 'EU' ? 'STRIPE REFUND' : 'PAYSTACK REFUND', state: 'REFUNDED', netSeller: fmt(0, ord.corridor), idem: ord.idempotencyKey });
        showToast(`Refunded ${fmt(ord.gross, ord.corridor)} to buyer.`);
      } else if (act === 'replay') {
        showToast(`BLOCKED by Idempotency-Key (${ord.idempotencyKey}). No duplicate payout!`);
        return;
      }
      saveState();
      render();
    }));

    document.getElementById('reset-demo-btn')?.addEventListener('click', () => {
      state = structuredClone(DEFAULT_STATE);
      saveState();
      render();
      showToast('Demo state reset.');
    });

    document.getElementById('ag-name')?.addEventListener('input', (e) => { state.agentProfile.name = e.target.value; saveState(); });
    document.getElementById('ag-mot')?.addEventListener('change', (e) => { state.agentProfile.modeOfTransport = e.target.value; saveState(); render(); showToast('Mode of Transport updated.'); });
    document.getElementById('ag-payout')?.addEventListener('input', (e) => {
      if (state.corridor === 'EU') state.agentProfile.euAccount = e.target.value;
      else state.agentProfile.ghRecipient = e.target.value;
      saveState();
    });
    document.getElementById('ag-rate')?.addEventListener('input', (e) => {
      if (state.corridor === 'EU') state.agentProfile.ratePerKmEur = Number(e.target.value) || 0;
      else state.agentProfile.ratePerKmGhs = Number(e.target.value) || 0;
      saveState();
    });

    document.querySelectorAll('[data-fin]').forEach((b) => b.addEventListener('click', () => { state.financeSub = b.dataset.fin; saveState(); render(); }));
    document.querySelectorAll('[data-lch]').forEach((b) => b.addEventListener('click', () => { state.launchSub = b.dataset.lch; saveState(); render(); }));
    document.querySelectorAll('[data-api-step]').forEach((el) => el.addEventListener('click', () => {
      const n = Number(el.dataset.apiStep);
      state.openApiStep = state.openApiStep === n ? 0 : n;
      render();
    }));

    if (state.tab === 'finance' && state.financeSub === 'royalty') {
      [['r-gross', 'grossCommissionGhs'], ['r-gw', 'gatewayFeesGhs'], ['r-opex', 'localOpexGhs'], ['r-pct', 'royaltyPct'], ['r-fx', 'ghsPerEur'], ['r-wht', 'whtPct']].forEach(([id, k]) => {
        document.getElementById(id)?.addEventListener('input', (e) => { state.royalty[k] = Number(e.target.value) || 0; saveState(); updateRoyaltyOutput(); });
      });
      updateRoyaltyOutput();
    }

    document.querySelectorAll('[data-check]').forEach((cb) => cb.addEventListener('change', () => { state.checklist[cb.dataset.check] = cb.checked; saveState(); render(); }));
    document.querySelectorAll('[data-ag]').forEach((inp) => inp.addEventListener('input', () => {
      state.agreement[inp.dataset.ag] = inp.value;
      saveState();
      const p = document.getElementById('ag-preview');
      if (p) p.textContent = buildAgreementText();
    }));
    document.getElementById('copy-ag-btn')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(buildAgreementText()); showToast('Copied agreement!'); } catch { showToast('Copy failed.'); }
    });
    document.getElementById('dl-ag-btn')?.addEventListener('click', () => {
      const blob = new Blob([buildAgreementText()], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'Dextro_Estonia_Ghana_Intercompany_Agreement.txt'; a.click(); URL.revokeObjectURL(url);
    });
  }

  // Global bar listeners
  document.querySelectorAll('.corridor-tab').forEach((b) => b.addEventListener('click', () => { state.corridor = b.dataset.corridor; saveState(); render(); }));
  document.querySelectorAll('.nav-btn').forEach((b) => b.addEventListener('click', () => { state.tab = b.dataset.tab; saveState(); render(); window.scrollTo({ top: 0, behavior: 'instant' }); }));
  document.getElementById('theme-btn')?.addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); render(); });
  document.getElementById('modal-backdrop')?.addEventListener('click', (e) => { if (e.target.id === 'modal-backdrop') closeModal(); });

  document.getElementById('sos-btn')?.addEventListener('click', () => {
    const isEU = state.corridor === 'EU';
    openModal(`
      <div class="card-header"><div><h2 class="card-title" style="color:var(--danger);">Emergency SOS &amp; Safety Desk (R-07)</h2><p class="card-sub">Safety before money. Leave unsafe situations immediately with zero penalty.</p></div><button type="button" class="btn btn-secondary btn-sm" id="modal-close">✕</button></div>
      <div class="note-box" style="margin-bottom:10px;"><strong>${isEU ? 'Estonia / EU Emergency: 112' : 'Ghana Emergency: 112 · Ambulance: 193 · Police: 191'}</strong></div>
      <button type="button" id="trigger-sos" class="btn btn-danger" style="width:100%;">Send Live SOS Alert to Safety Desk</button>
    `);
    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('trigger-sos')?.addEventListener('click', () => {
      state.sosAlerts.unshift({ corridor: state.corridor, ts: nowClock(), note: `Live SOS triggered by ${state.agentProfile.name}. Safety Desk notified.` });
      state.tab = 'launch';
      state.launchSub = 'safety';
      saveState();
      closeModal();
      render();
      showToast('SOS logged in Safety Desk!');
    });
  });

  // PWA install prompt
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
