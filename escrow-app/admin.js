(() => {
  'use strict';

  const D = window.DEXTRO_DATA;
  const STORAGE_KEY = 'dextrosoft_v3_shared';

  const CORE_RULES = [
    ['R-01', 'Three-Guarantee Gate (V1): Verified ID (Ghana Card / EU e-ID / Smart-ID), location proof & immutable Guarantor.'],
    ['R-02', 'Tiered Risk Verification (V1–V3): Credentials (V2) & criminal/safeguarding clearance (V3) scaled to risk.'],
    ['R-03', 'Escrow Before Notification: Payment locked in licensed PSP & webhook-verified before Agent notification.'],
    ['R-04', 'Band-Enforced Pricing & 15% Commission: Deducted from Agent share; 0% on pass-through materials/tips.'],
    ['R-05', 'Hard Filtering & Zero Paid Placement: Explainable ranking; ineligible Agents hidden.'],
    ['R-06', 'Minor Safeguarding & Guardian Consent: Zero child labour (Act 560 / Lastekaitseseadus).'],
    ['R-07', 'Safety Before Money: SOS, silent alarms & Safety Desk across every job and ride.'],
    ['R-08', 'Refund-First Assurance: Seekers refunded first for custody loss/damage; fault later.'],
    ['R-09', 'Mode-of-Transport Dispatch: Fees & matching use Agent\'s registered mode (replaces leg-based pricing).'],
    ['R-10', 'Evidence Over Argument & Force Majeure: GPS, PINs, photos & no-fault weather reschedules.'],
    ['R-11', 'Anti-Leakage & Appealable Enforcement: Human-reviewed sanctions (Platform Work Directive / AI Act).'],
    ['R-12', 'Least Data & Discreet Billing: Field-level encryption & DSRs (Act 843 & GDPR/IKS).'],
    ['R-13', 'EUDR Evidence Integrity: WGS 84 geolocation (<4 ha point, ≥4 ha polygon), 31 Dec 2020 cut-off & TRACES DDS.']
  ];

  const CHECKLIST_EE = [
    ['ee_id', 'Estonian ID / Residence Permit / Smart-ID (no e-Residency needed)'],
    ['ee_reg', 'Incorporate Dextrosoft OÜ online (€265 fee; €0.01 min capital)'],
    ['ee_addr', 'Legal address in Estonia (€0 with landlord consent)'],
    ['ee_bank', 'Open EU bank account (LHV, Swedbank, Wise, Payoneer)'],
    ['ee_stripe', 'Activate Stripe Connect under Dextrosoft OÜ'],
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

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return {
      market: 'GH', theme: 'light', orders: [], ledger: [], supportTickets: [], sosAlerts: [], appliedPartners: [],
      royalty: { grossCommissionGhs: 120000, gatewayFeesGhs: 18500, localOpexGhs: 21500, royaltyPct: 75, ghsPerEur: 16.5, whtPct: 10 },
      checklist: {},
      agreement: {
        eeName: 'Dextrosoft OÜ', eeCode: '16900000', eeAddr: 'Riia 12, Tartu, 51004, Estonia',
        ghName: 'Dextrosoft Ghana LIMITED', ghOrc: 'CS000002026', ghTin: 'C0000000000',
        ghAddr: 'GA-123-4567, Independence Ave, Accra, Ghana', appName: 'Dextrosoft',
        effDate: '15 January 2027', royaltyPct: '75', founderName: 'John Kupagme', coDirName: '[Resident Co-Director Full Name]'
      }
    };
  }

  let state = loadState();
  let tab = 'payments';
  let openApiStep = 1;

  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }
  function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function fmt(n, mkt) { return (mkt === 'EU' ? '€' : 'GHS ') + (Number(n) || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function nowClock() { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
  function badgeClass(st) { return st === 'IN_ESCROW' ? 'badge-escrow' : st === 'RELEASED' ? 'badge-released' : st === 'REFUNDED' ? 'badge-refunded' : 'badge-pending'; }
  function showToast(msg) { const el = document.getElementById('toast'); if (!el) return; el.textContent = msg; el.hidden = false; clearTimeout(showToast._t); showToast._t = setTimeout(() => { el.hidden = true; }, 2800); }

  function calcFees(gross, mkt) {
    const g = Math.max(0, Number(gross) || 0), comm = g * 0.15, netAgent = g - comm;
    if (mkt === 'EU') {
      const gw = g * 0.015 + 0.25 + netAgent * 0.0025 + 0.10;
      return { gross: g, comm, netAgent, gw, margin: comm - gw };
    }
    const gw = g * 0.0195 + Math.min(10, Math.max(1, netAgent * 0.015));
    return { gross: g, comm, netAgent, gw, margin: comm - gw };
  }

  // ---------------------------------------------------------------------------
  // TAB 1: PAYMENTS, ESCROW CONTROLS, LEDGER & API FLOW
  // ---------------------------------------------------------------------------
  function renderPayments() {
    const mkt = state.market || 'GH', isEU = mkt === 'EU';
    const list = (state.orders || []).filter((o) => o.market === mkt);
    const inEscrow = list.filter((o) => o.status === 'IN_ESCROW').reduce((s, o) => s + o.gross, 0);
    const released = list.filter((o) => o.status === 'RELEASED').reduce((s, o) => s + o.gross, 0);

    const steps = isEU ? [
      [1, 'Step 1 · Stripe Connect KYC', 'Create Express/Custom connected account (EU ID & IBAN).', 'POST /v1/accounts { "type": "express", "country": "EE" }'],
      [2, 'Step 2 · PaymentIntent Escrow Lock', 'Hold EUR with manual connected-account payout.', 'POST /v1/payment_intents { "currency": "eur", "transfer_group": "DX-EE-..." }'],
      [3, 'Step 3 · Verify Stripe-Signature', 'HMAC check before IN_ESCROW.', 'Stripe-Signature -> payment_intent.succeeded'],
      [4, 'Step 4 · Release (Transfers API)', 'Send 85% net EUR with Idempotency-Key.', 'POST /v1/transfers (Idempotency-Key: idem_rel_...)'],
      [5, 'Step 5 · Dispute Refund', 'Refund buyer EUR directly.', 'POST /v1/refunds { "payment_intent": "pi_..." }']
    ] : [
      [1, 'Step 1 · Paystack Recipient KYC', 'Ghana Card KYC + MoMo/bank recipient_code.', 'POST /transferrecipient { "type": "mobile_money", "currency": "GHS" }'],
      [2, 'Step 2 · Checkout Escrow Lock', 'MTN MoMo / Telecel / AirtelTigo / card in GHS.', 'POST /transaction/initialize { "currency": "GHS" }'],
      [3, 'Step 3 · Verify x-paystack-signature', 'HMAC-SHA512 check before IN_ESCROW.', 'x-paystack-signature -> charge.success'],
      [4, 'Step 4 · Release (Transfers API)', 'Send 85% net GHS with unique reference.', 'POST /transfer { "recipient": "RCP_...", "currency": "GHS" }'],
      [5, 'Step 5 · Dispute Refund', 'Push GHS back to buyer MoMo/card.', 'POST /refund { "transaction": "PSTK_...", "currency": "GHS" }']
    ];

    return `
      <section class="card">
        <div class="card-header"><div><h2 class="card-title">Payments &amp; Escrow (${isEU ? 'Stripe Connect EUR' : 'Paystack/FLW GHS'})</h2><p class="card-sub">Verify webhooks, release payouts, issue refunds &amp; monitor the double-entry ledger.</p></div><span class="badge badge-teal">${isEU ? 'EU OÜ' : 'GH Ltd'}</span></div>
        <div class="kpi-grid">
          <div class="kpi"><div class="kpi-label">Locked in Escrow</div><div class="kpi-value">${fmt(inEscrow, mkt)}</div></div>
          <div class="kpi"><div class="kpi-label">Released Payouts</div><div class="kpi-value">${fmt(released, mkt)}</div></div>
        </div>
      </section>

      <div style="display:flex;flex-direction:column;gap:8px;">
        ${list.length === 0 ? '<div class="card"><p class="card-sub">No orders in this corridor yet.</p></div>' : list.map((o) => {
          const f = calcFees(o.gross, o.market);
          return `<article class="order-card">
            <div class="order-top"><span class="order-title">${esc(o.catCode)} · ${esc(o.title)}</span><span class="badge ${badgeClass(o.status)}">${esc(o.status)}</span></div>
            <div class="order-meta"><strong>${esc(o.id)}</strong> · ${esc(o.method)} · Gross: ${fmt(f.gross, o.market)} · Comm: ${fmt(f.comm, o.market)} · GW: ${fmt(f.gw, o.market)} · Agent Net: <strong>${fmt(f.netAgent, o.market)}</strong><br/>${o.taskDescription ? `<strong>Task:</strong> ${esc(o.taskDescription)}<br/>` : ''}${(o.buyerIdCode || o.buyerPhone || o.buyerEmail) ? `<strong>Seeker:</strong> ${esc(o.buyer || '')} · ID: <code>${esc(o.buyerIdCode || 'N/A')}</code>${o.buyerPhone ? ` · <a href="tel:${esc(o.buyerPhone)}" style="color:var(--accent);">${esc(o.buyerPhone)}</a>` : ''}${o.buyerEmail ? ` · <a href="mailto:${esc(o.buyerEmail)}" style="color:var(--accent);">${esc(o.buyerEmail)}</a>` : ''}<br/>` : ''}Ref: <code>${esc(o.gatewayRef)}</code> · Payout: <code>${esc(o.recipientCode)}</code></div>
            <div class="btn-row">
              ${o.status === 'PENDING' ? `<button type="button" class="btn btn-primary btn-sm" data-act="verify" data-id="${esc(o.id)}">Verify Webhook</button>` : ''}
              ${o.status === 'IN_ESCROW' ? `<button type="button" class="btn btn-ok btn-sm" data-act="release" data-id="${esc(o.id)}">Release Payout</button><button type="button" class="btn btn-danger btn-sm" data-act="refund" data-id="${esc(o.id)}">Refund Buyer</button>` : ''}
              ${o.status === 'RELEASED' ? `<button type="button" class="btn btn-secondary btn-sm" data-act="replay" data-id="${esc(o.id)}">Test Idempotency</button>` : ''}
            </div>
          </article>`;
        }).join('')}
      </div>

      <section class="card">
        <div class="card-header"><div><h2 class="card-title">Double-Entry Ledger</h2></div><button type="button" id="csv-btn" class="btn btn-secondary btn-sm">Export CSV</button></div>
        <div class="ledger-table-wrap"><table class="ledger-table"><thead><tr><th>Time</th><th>Order</th><th>Event</th><th>State</th><th>Net</th><th>Idempotency</th></tr></thead><tbody>
          ${(state.ledger || []).slice(0, 20).map((l) => `<tr><td>${esc(l.ts)}</td><td>${esc(l.orderId)}</td><td>${esc(l.event)}</td><td><span class="badge ${badgeClass(l.state)}">${esc(l.state)}</span></td><td>${esc(l.net)}</td><td><code>${esc(l.idem)}</code></td></tr>`).join('')}
        </tbody></table></div>
      </section>

      <section class="card">
        <h2 class="card-title" style="margin-bottom:6px;">5-Step Escrow API Flow</h2>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${steps.map(([n, t, d, code]) => `<div class="api-step"><div class="api-step-head" data-api="${n}"><span class="api-step-title">${esc(t)}</span><span style="font-size:11px;color:var(--accent);font-weight:700;">${openApiStep === n ? 'Hide' : 'View'}</span></div>${openApiStep === n ? `<div class="api-step-body"><p style="margin:0 0 4px;color:var(--text-muted);">${esc(d)}</p><div class="code-block">${esc(code)}</div></div>` : ''}</div>`).join('')}
        </div>
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 2: TAX & REPORTING (Royalty, WHT, DAC7/EMTA, GRA e-VAT)
  // ---------------------------------------------------------------------------
  function renderTax() {
    const r = state.royalty;
    return `
      <section class="card">
        <h2 class="card-title" style="margin-bottom:4px;">Tax &amp; Reporting — Royalty / WHT Calculator</h2>
        <p class="card-sub" style="margin-bottom:10px;">Quarterly Software License Fee from <strong>Dextrosoft Ghana LIMITED</strong> → <strong>Dextrosoft OÜ</strong> (Act 896).</p>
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
      <section class="card">
        <h2 class="card-title" style="margin-bottom:6px;">Statutory Reporting Duties</h2>
        <div class="note-box">
          <strong>🇬🇭 Ghana (GRA):</strong> e-VAT/commission tax, monthly WHT remittance (Act 896) &amp; WHT Credit Certificate within 30 days.<br/><br/>
          <strong>🇪🇺 Estonia (EMTA):</strong> 0% CIT on reinvested profit (20/80 on dividends), annual <strong>DAC7 (EU 2021/514)</strong> seller earnings report &amp; foreign tax credit claim.
        </div>
      </section>
    `;
  }

  function updateRoyalty() {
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
      <div class="breakdown-row total"><span>Net Wire to Dextrosoft OÜ</span><span>${fmt(Math.max(0, royEur - whtEur), 'EU')}</span></div>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 3: SUPPORT, SOS QUEUE & PARTNER APPLICATIONS
  // ---------------------------------------------------------------------------
  function renderSupport() {
    const tickets = state.supportTickets || [];
    const sos = state.sosAlerts || [];
    const apps = state.appliedPartners || [];
    return `
      <section class="card">
        <div class="card-header"><div><h2 class="card-title">SOS Alerts (${sos.length})</h2><p class="card-sub">Ghana: 112 / 193 / 191 · Estonia / EU: 112</p></div></div>
        ${sos.length === 0 ? '<p class="card-sub">No active SOS alerts.</p>' : sos.map((s) => `<div class="order-card" style="margin-bottom:6px;"><div class="order-top"><strong style="color:var(--danger);">SOS · ${esc(s.market)}</strong><span class="badge badge-refunded">${esc(s.ts)}</span></div><div class="order-meta">${esc(s.note)}</div></div>`).join('')}
      </section>
      <section class="card">
        <div class="card-header"><div><h2 class="card-title">Support &amp; Dispute Tickets (${tickets.length})</h2><p class="card-sub">Submitted from the User App Support button or Order Issues.</p></div></div>
        ${tickets.length === 0 ? '<p class="card-sub">No support tickets yet.</p>' : tickets.map((t) => `<div class="order-card" style="margin-bottom:6px;"><div class="order-top"><span class="order-title">${esc(t.subject)}</span><span class="badge badge-pending">${esc(t.market)} · ${esc(t.ts)}</span></div><div class="order-meta"><strong>${esc(t.from)}:</strong> ${esc(t.message)}</div></div>`).join('')}
      </section>
      <section class="card">
        <div class="card-header"><div><h2 class="card-title">Partner Applications (${apps.length})</h2><p class="card-sub">Review uploaded V1–V3 documents &amp; Guarantor before approving.</p></div></div>
        ${apps.length === 0 ? '<p class="card-sub">No partner applications yet.</p>' : apps.map((a, idx) => `
          <div class="order-card" style="margin-bottom:8px;">
            <div class="order-top"><span class="order-title">${esc(a.cat)} · ${esc(a.name)}</span><span class="badge ${a.status === 'APPROVED' ? 'badge-released' : a.status === 'REJECTED' ? 'badge-refunded' : 'badge-pending'}">${esc(a.status)}</span></div>
            <div class="order-meta">
              ${esc(a.market)} · ${esc(a.ts)}<br/>
              ${(a.phone || a.email) ? `<strong>Contact:</strong> ${a.phone ? `<a href="tel:${esc(a.phone)}" style="color:var(--accent);">${esc(a.phone)}</a>` : ''}${(a.phone && a.email) ? ' · ' : ''}${a.email ? `<a href="mailto:${esc(a.email)}" style="color:var(--accent);">${esc(a.email)}</a>` : ''}<br/>` : ''}
              ${a.guarantorName ? `<strong>Guarantor:</strong> ${esc(a.guarantorName)} (${esc(a.guarantorPhone || '')}${a.guarantorRelation ? ' · ' + esc(a.guarantorRelation) : ''})<br/>` : ''}
            </div>
            ${Array.isArray(a.documents) && a.documents.length ? `
              <div style="display:flex;flex-direction:column;gap:4px;margin-top:4px;">
                ${a.documents.map((d) => `
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 8px;border-radius:8px;background:var(--surface);border:1px solid var(--border);font-size:11px;">
                    <span><strong style="color:var(--accent);">${esc(d.tier)}</strong> · ${esc(d.label)} <span style="color:var(--text-muted);">(${esc(d.name)}, ${d.sizeKb} KB)</span></span>
                    ${d.dataUrl ? `<a href="${d.dataUrl}" target="_blank" rel="noopener" style="font-weight:700;color:var(--accent);text-decoration:none;flex-shrink:0;">View</a>` : `<span style="color:var(--ok);font-weight:700;flex-shrink:0;">✓</span>`}
                  </div>
                `).join('')}
              </div>
            ` : `<div class="order-meta" style="color:var(--warn);">No documents attached.</div>`}
            ${a.status === 'PENDING_REVIEW' ? `<div class="btn-row"><button type="button" class="btn btn-ok btn-sm" data-app-act="APPROVED" data-idx="${idx}">Approve</button><button type="button" class="btn btn-danger btn-sm" data-app-act="REJECTED" data-idx="${idx}">Reject</button></div>` : ''}
          </div>`).join('')}
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 4: COMPLIANCE, CHECKLIST & INTERCOMPANY AGREEMENT
  // ---------------------------------------------------------------------------
  function buildAgreementText() {
    const a = state.agreement;
    return `INTERCOMPANY SOFTWARE LICENSE AND PLATFORM OPERATION AGREEMENT
Effective Date: ${a.effDate}
1. ${a.eeName} (Estonia Reg: ${a.eeCode}), ${a.eeAddr} ("Licensor")
2. ${a.ghName} (Ghana Act 992, ORC: ${a.ghOrc}, TIN: ${a.ghTin}), ${a.ghAddr} ("Licensee")

• Scope: ${a.appName} — 25 categories (A1–E2), Research/Thesis/Data Analytics (A6–A7), Nanny/Security/Caregivers (B10–B12), Mobility (D1–D2) & EUDR (E1).
• IP Ownership: 100% ${a.eeName}; non-exclusive, revocable license to ${a.ghName}.
• Escrow: Facilitators only; customer funds held by Stripe Connect (EU) & Paystack/Flutterwave (GH).
• Royalty: ${a.royaltyPct}% of Net Platform Commission Revenue quarterly in EUR; Ghana WHT (Act 896) remitted to GRA.
• Governing Law: Estonia; arbitration in Tallinn.

Licensor: ${a.eeName} — ${a.founderName}
Licensee: ${a.ghName} — ${a.coDirName}`;
  }

  function renderCompliance() {
    const all = [...CHECKLIST_EE, ...CHECKLIST_GH];
    const done = all.filter(([k]) => (state.checklist || {})[k]).length;
    const pct = Math.round((done / all.length) * 100);
    return `
      <section class="card">
        <div class="card-header"><div><h2 class="card-title">Incorporation Checklist (${done}/${all.length})</h2></div><span class="badge badge-teal">${pct}%</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <h3 style="font-size:12.5px;margin:10px 0 4px;">🇪🇪 Dextrosoft OÜ (Estonia)</h3>
        <div class="check-list">${CHECKLIST_EE.map(([k, l]) => `<label class="check-item ${(state.checklist || {})[k] ? 'checked' : ''}"><input type="checkbox" data-check="${k}" ${(state.checklist || {})[k] ? 'checked' : ''} /><span>${esc(l)}</span></label>`).join('')}</div>
        <h3 style="font-size:12.5px;margin:10px 0 4px;">🇬🇭 Dextrosoft Ghana LIMITED (Act 992)</h3>
        <div class="check-list">${CHECKLIST_GH.map(([k, l]) => `<label class="check-item ${(state.checklist || {})[k] ? 'checked' : ''}"><input type="checkbox" data-check="${k}" ${(state.checklist || {})[k] ? 'checked' : ''} /><span>${esc(l)}</span></label>`).join('')}</div>
      </section>
      <section class="card">
        <div class="card-header"><div><h2 class="card-title">Intercompany Agreement</h2></div><div style="display:flex;gap:6px;"><button type="button" id="copy-ag" class="btn btn-primary btn-sm">Copy</button><button type="button" id="dl-ag" class="btn btn-secondary btn-sm">.txt</button></div></div>
        <div class="agreement-preview">${esc(buildAgreementText())}</div>
      </section>
      <div class="group-banner"><span class="group-banner-title">13 Ghana &amp; EU/Estonia Compliance Packs</span></div>
      <div style="display:flex;flex-direction:column;gap:7px;">${D.compliancePacks.map((p) => `<div class="comp-card"><div class="comp-id">${p.id}</div><div style="font-weight:700;margin:2px 0 4px;">${esc(p.title)}</div><div><strong>🇬🇭 GH:</strong> ${esc(p.gh)}</div><div style="margin-top:2px;"><strong>🇪🇺 EE/EU:</strong> ${esc(p.eu)}</div></div>`).join('')}</div>
      <div class="group-banner" style="margin-top:8px;"><span class="group-banner-title">13 Canonical Core Rules (R-01–R-13)</span></div>
      <div style="display:flex;flex-direction:column;gap:6px;">${CORE_RULES.map(([id, text]) => `<div class="comp-card"><div class="comp-id">${id}</div><div>${esc(text)}</div></div>`).join('')}</div>
    `;
  }

  function updateInboxBadge() {
    const badge = document.getElementById('admin-inbox-badge');
    if (!badge) return;
    const pendingApps = (state.appliedPartners || []).filter((a) => a.status === 'PENDING_REVIEW').length;
    const count = pendingApps + (state.supportTickets || []).length + (state.sosAlerts || []).length;
    badge.textContent = String(count);
    badge.hidden = count === 0;
  }

  function render() {
    state = loadState();
    document.documentElement.dataset.theme = state.theme || 'light';
    const session = window.DEXTRO_AUTH.getSession();
    const isAdmin = Boolean(session && session.role === 'admin');
    const strip = document.getElementById('admin-corridor-strip');
    const nav = document.getElementById('admin-nav');
    const out = document.getElementById('admin-logout-btn');
    if (strip) strip.hidden = !isAdmin;
    if (nav) nav.hidden = !isAdmin;
    if (out) out.hidden = !isAdmin;

    const el = document.getElementById('admin-content');
    if (!isAdmin) {
      window.DEXTRO_AUTH.renderLoginScreen(el, {
        adminOnly: true,
        deniedMsg: session ? `Signed in as ${session.role.toUpperCase()} (${session.email}). Admin privileges are required.` : '',
        onSuccess: () => render()
      });
      return;
    }

    updateInboxBadge();
    document.querySelectorAll('.corridor-tab').forEach((b) => { const a = b.dataset.market === (state.market || 'GH'); b.classList.toggle('active', a); b.setAttribute('aria-selected', String(a)); });
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));

    if (tab === 'payments') el.innerHTML = renderPayments();
    else if (tab === 'tax') el.innerHTML = renderTax();
    else if (tab === 'support') el.innerHTML = renderSupport();
    else if (tab === 'compliance') el.innerHTML = renderCompliance();

    document.querySelectorAll('[data-app-act]').forEach((btn) => btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const next = btn.dataset.appAct;
      if (state.appliedPartners && state.appliedPartners[idx]) {
        state.appliedPartners[idx].status = next;
        saveState();
        render();
        showToast(`Application ${next.toLowerCase()}!`);
      }
    }));

    document.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
      const ord = (state.orders || []).find((o) => o.id === b.dataset.id);
      if (!ord) return;
      const f = calcFees(ord.gross, ord.market);
      const act = b.dataset.act;
      if (act === 'verify') {
        ord.webhookVerified = true; ord.status = 'IN_ESCROW';
        state.ledger.unshift({ ts: nowClock(), orderId: ord.id, market: ord.market, event: ord.market === 'EU' ? 'WEBHOOK payment_intent.succeeded' : 'WEBHOOK charge.success', state: 'IN_ESCROW', net: fmt(f.netAgent, ord.market), idem: ord.idempotencyKey });
        showToast(`Verified ${ord.id} → IN_ESCROW`);
      } else if (act === 'release') {
        ord.status = 'RELEASED'; ord.idempotencyKey = `idem_rel_${ord.id}`;
        state.ledger.unshift({ ts: nowClock(), orderId: ord.id, market: ord.market, event: ord.market === 'EU' ? 'STRIPE TRANSFER' : 'PAYSTACK TRANSFER', state: 'RELEASED', net: fmt(f.netAgent, ord.market), idem: ord.idempotencyKey });
        showToast(`Released ${fmt(f.netAgent, ord.market)}`);
      } else if (act === 'refund') {
        ord.status = 'REFUNDED'; ord.idempotencyKey = `idem_ref_${ord.id}`;
        state.ledger.unshift({ ts: nowClock(), orderId: ord.id, market: ord.market, event: 'REFUND ISSUED', state: 'REFUNDED', net: fmt(0, ord.market), idem: ord.idempotencyKey });
        showToast(`Refunded ${fmt(ord.gross, ord.market)}`);
      } else if (act === 'replay') { showToast(`BLOCKED by Idempotency-Key (${ord.idempotencyKey})!`); return; }
      saveState(); render();
    }));

    document.querySelectorAll('[data-api]').forEach((h) => h.addEventListener('click', () => { const n = Number(h.dataset.api); openApiStep = openApiStep === n ? 0 : n; render(); }));
    document.getElementById('csv-btn')?.addEventListener('click', () => {
      const rows = [['Time', 'Order', 'Market', 'Event', 'State', 'Net', 'IdempotencyKey'], ...(state.ledger || []).map((l) => [l.ts, l.orderId, l.market || '', l.event, l.state, l.net, l.idem])];
      const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'dextrosoft_ledger.csv'; a.click(); URL.revokeObjectURL(url);
      showToast('Exported ledger CSV.');
    });

    if (tab === 'tax') {
      [['r-gross', 'grossCommissionGhs'], ['r-gw', 'gatewayFeesGhs'], ['r-opex', 'localOpexGhs'], ['r-pct', 'royaltyPct'], ['r-fx', 'ghsPerEur'], ['r-wht', 'whtPct']].forEach(([id, k]) => {
        document.getElementById(id)?.addEventListener('input', (e) => { state.royalty[k] = Number(e.target.value) || 0; saveState(); updateRoyalty(); });
      });
      updateRoyalty();
    }

    document.querySelectorAll('[data-check]').forEach((cb) => cb.addEventListener('change', () => { state.checklist = state.checklist || {}; state.checklist[cb.dataset.check] = cb.checked; saveState(); render(); }));
    document.getElementById('copy-ag')?.addEventListener('click', async () => { try { await navigator.clipboard.writeText(buildAgreementText()); showToast('Copied agreement!'); } catch {} });
    document.getElementById('dl-ag')?.addEventListener('click', () => { const blob = new Blob([buildAgreementText()], { type: 'text/plain;charset=utf-8' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'Dextrosoft_Intercompany_Agreement.txt'; a.click(); URL.revokeObjectURL(url); });
  }

  document.querySelectorAll('.corridor-tab').forEach((b) => b.addEventListener('click', () => { state.market = b.dataset.market; saveState(); render(); }));
  document.querySelectorAll('.nav-btn').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; render(); window.scrollTo({ top: 0, behavior: 'instant' }); }));
  document.getElementById('admin-logout-btn')?.addEventListener('click', () => {
    window.DEXTRO_AUTH.logout();
    render();
    showToast('Admin signed out.');
  });
  document.getElementById('theme-btn')?.addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); render(); });

  render();
})();
