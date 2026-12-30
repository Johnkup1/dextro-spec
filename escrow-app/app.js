(() => {
  'use strict';

  const STORAGE_KEY = 'dextro_escrow_android_v1';

  const DEFAULT_STATE = {
    corridor: 'EU',
    tab: 'escrow',
    theme: 'light',
    orders: [
      {
        id: 'ORD-EU-1041',
        corridor: 'EU',
        title: 'House Mold Remediation — Tallinn Apt',
        buyer: 'Katri Tamm',
        seller: 'NordClean OÜ',
        method: 'SEPA Instant',
        gross: 420.00,
        commissionPct: 15,
        status: 'IN_ESCROW',
        gatewayRef: 'pi_3Qf8xK2eZvKYlo2C1',
        recipientCode: 'acct_1Q9xNordCleanEU',
        idempotencyKey: 'idem_eu_1041_init',
        webhookVerified: true,
        kycDone: true,
        createdAt: '2026-12-30T09:10:00Z'
      },
      {
        id: 'ORD-GH-2084',
        corridor: 'GH',
        title: 'EUDR Cocoa Plot Verification (4 lots)',
        buyer: 'Ashanti Cocoa Co-op',
        seller: 'Kwame Mensah (Agent)',
        method: 'MTN MoMo',
        gross: 2800.00,
        commissionPct: 15,
        status: 'RELEASED',
        gatewayRef: 'PSTK_gh_9982410a',
        recipientCode: 'RCP_kwame_momo_024',
        idempotencyKey: 'idem_gh_2084_rel',
        webhookVerified: true,
        kycDone: true,
        createdAt: '2026-12-29T16:40:00Z'
      }
    ],
    ledger: [
      { ts: '09:10', orderId: 'ORD-EU-1041', corridor: 'EU', event: 'WEBHOOK payment_intent.succeeded', state: 'IN_ESCROW', gross: '€420.00', netSeller: '€357.00', idem: 'idem_eu_1041_init' },
      { ts: '16:42', orderId: 'ORD-GH-2084', corridor: 'GH', event: 'TRANSFER RELEASED (Paystack)', state: 'RELEASED', gross: 'GHS 2,800.00', netSeller: 'GHS 2,380.00', idem: 'idem_gh_2084_rel' }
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
      ee_id: true,
      ee_reg: false,
      ee_addr: true,
      ee_bank: false,
      ee_stripe: false,
      ee_acc: false,
      gh_card: true,
      gh_pass: true,
      gh_permit: true,
      gh_codir: false,
      gh_form26: false,
      gh_orc: false,
      gh_sec: false,
      gh_aud: false,
      gh_bank: false,
      gh_psp: false,
      ic_signed: false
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
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        royalty: { ...DEFAULT_STATE.royalty, ...(parsed.royalty || {}) },
        checklist: { ...DEFAULT_STATE.checklist, ...(parsed.checklist || {}) },
        agreement: { ...DEFAULT_STATE.agreement, ...(parsed.agreement || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  let deferredInstallPrompt = null;
  let openApiStep = 1;
  let usedIdempotencyKeys = new Set(state.ledger.map((l) => l.idem).filter(Boolean));

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmt(num, corridor) {
    const n = Number(num) || 0;
    const sym = corridor === 'EU' ? '€' : 'GHS ';
    return sym + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function calcFees(gross, commissionPct, corridor) {
    const g = Math.max(0, Number(gross) || 0);
    const comm = g * (Math.max(0, Number(commissionPct) || 0) / 100);
    const netSeller = Math.max(0, g - comm);
    if (corridor === 'EU') {
      // Blueprint: ~1.5% + €0.25 collection; 0.25% + €0.10 payout
      const collectFee = g * 0.015 + 0.25;
      const payoutFee = netSeller * 0.0025 + 0.10;
      const netPlatform = comm - collectFee - payoutFee;
      return { gross: g, comm, netSeller, collectFee, payoutFee, netPlatform };
    }
    // Blueprint: ~1.95% collection; ~GHS 1–10 (avg GHS 5 or 1.5% capped at 10) payout
    const collectFee = g * 0.0195;
    const payoutFee = Math.min(10, Math.max(1, netSeller * 0.015));
    const netPlatform = comm - collectFee - payoutFee;
    return { gross: g, comm, netSeller, collectFee, payoutFee, netPlatform };
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2700);
  }

  function randId(prefix) {
    return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
  }

  function nowClock() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function badgeClass(status) {
    if (status === 'IN_ESCROW') return 'badge-escrow';
    if (status === 'RELEASED') return 'badge-released';
    if (status === 'REFUNDED') return 'badge-refunded';
    return 'badge-pending';
  }

  function stepDots(order) {
    const isRef = order.status === 'REFUNDED';
    const flags = [
      order.kycDone,
      Boolean(order.gatewayRef),
      Boolean(order.webhookVerified),
      order.status === 'RELEASED',
      isRef
    ];
    return `<div class="stepper" aria-label="Order lifecycle steps">
      ${flags.map((f, idx) => `<div class="step-dot ${f ? (idx === 4 && isRef ? 'warn' : 'done') : ''}"></div>`).join('')}
    </div>`;
  }

  // ---------------------------------------------------------------------------
  // VIEW 1: ESCROW SIMULATOR & LEDGER
  // ---------------------------------------------------------------------------
  function renderEscrow() {
    const c = state.corridor;
    const isEU = c === 'EU';
    const filtered = state.orders.filter((o) => o.corridor === c);
    const inEscrowTotal = filtered.filter((o) => o.status === 'IN_ESCROW').reduce((s, o) => s + o.gross, 0);
    const releasedTotal = filtered.filter((o) => o.status === 'RELEASED').reduce((s, o) => s + o.gross, 0);

    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">${isEU ? 'Estonian OÜ · Stripe Connect' : 'Ghanaian Ltd · Paystack / Flutterwave'}</h2>
            <p class="card-sub">${isEU
              ? 'EUR → EUR corridor. SEPA, Apple Pay & EU cards held via delayed/manual payouts (up to 90 days). 0% tax on reinvested profit.'
              : 'GHS → GHS corridor. MTN MoMo, Telecel Cash, AirtelTigo & card held in PSP merchant balance until delivery confirmation.'}</p>
          </div>
          <span class="badge badge-teal">${isEU ? 'EUR · EU' : 'GHS · GH'}</span>
        </div>
        <div class="kpi-grid">
          <div class="kpi">
            <div class="kpi-label">Locked in Escrow</div>
            <div class="kpi-value">${fmt(inEscrowTotal, c)}</div>
            <div class="kpi-note">${filtered.filter((o) => o.status === 'IN_ESCROW').length} active order(s)</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Released Volume</div>
            <div class="kpi-value">${fmt(releasedTotal, c)}</div>
            <div class="kpi-note">Net payouts settled</div>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">New Escrow Order</h2>
            <p class="card-sub">Simulates backend region routing (${isEU ? 'Stripe Connect' : 'Paystack Transfers API'}) with exact blueprint fees.</p>
          </div>
        </div>
        <form id="new-order-form" class="form-grid">
          <div class="form-field full">
            <label for="ord-title">Service / Order Title</label>
            <input id="ord-title" required value="${isEU ? 'Apartment Chimney Sweep & Report' : 'Laptop Screen Repair + Sealed Courier'}" />
          </div>
          <div class="form-field">
            <label for="ord-buyer">Buyer (Seeker)</label>
            <input id="ord-buyer" required value="${isEU ? 'Marek Kask' : 'Ama Boateng'}" />
          </div>
          <div class="form-field">
            <label for="ord-seller">Seller (Agent)</label>
            <input id="ord-seller" required value="${isEU ? 'PuhasKodu OÜ' : 'TechFix Accra'}" />
          </div>
          <div class="form-field">
            <label for="ord-gross">Gross Amount (${isEU ? 'EUR' : 'GHS'})</label>
            <input id="ord-gross" type="number" step="0.01" min="1" required value="${isEU ? '180' : '650'}" />
          </div>
          <div class="form-field">
            <label for="ord-comm">Platform Commission (%)</label>
            <input id="ord-comm" type="number" step="0.5" min="0" max="40" required value="15" />
          </div>
          <div class="form-field full">
            <label for="ord-method">Payment Method</label>
            <select id="ord-method">
              ${isEU
                ? '<option>SEPA Transfer</option><option>EU Card (Visa/MC)</option><option>Apple Pay</option>'
                : '<option>MTN MoMo</option><option>Telecel Cash</option><option>AirtelTigo Money</option><option>Local Card</option>'}
            </select>
          </div>
          <div class="form-field full">
            <div id="fee-preview" class="breakdown"></div>
          </div>
          <div class="form-field full">
            <button type="submit" class="btn btn-primary" style="width:100%;">Create &amp; Lock Order (PENDING)</button>
          </div>
        </form>
      </section>

      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Active &amp; Completed Orders (${filtered.length})</h2>
            <p class="card-sub">Step each order through KYC → Webhook Verify → Escrow Release or Refund.</p>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${filtered.length === 0
            ? `<p class="card-sub">No ${c} orders yet. Create one above.</p>`
            : filtered.map((o) => {
                const f = calcFees(o.gross, o.commissionPct, o.corridor);
                return `
                  <article class="order-card">
                    <div class="order-top">
                      <span class="order-title">${esc(o.title)}</span>
                      <span class="badge ${badgeClass(o.status)}">${esc(o.status)}</span>
                    </div>
                    ${stepDots(o)}
                    <div class="order-meta">
                      <strong>${esc(o.id)}</strong> · ${esc(o.method)} · ${esc(o.buyer)} → ${esc(o.seller)}<br/>
                      Gross: <strong>${fmt(f.gross, o.corridor)}</strong> · Comm (${o.commissionPct}%): ${fmt(f.comm, o.corridor)} · Seller Net: <strong>${fmt(f.netSeller, o.corridor)}</strong><br/>
                      Ref: <code>${esc(o.gatewayRef)}</code> · Recipient: <code>${esc(o.recipientCode)}</code>
                    </div>
                    <div class="btn-row">
                      ${o.status === 'PENDING' && !o.webhookVerified ? `
                        <button type="button" class="btn btn-primary btn-sm" data-act="verify-webhook" data-id="${esc(o.id)}">
                          Verify Webhook (${isEU ? 'Stripe-Sig' : 'x-paystack-sig'})
                        </button>
                      ` : ''}
                      ${o.status === 'IN_ESCROW' ? `
                        <button type="button" class="btn btn-ok btn-sm" data-act="release" data-id="${esc(o.id)}">Confirm Delivery → Release</button>
                        <button type="button" class="btn btn-danger btn-sm" data-act="refund" data-id="${esc(o.id)}">Dispute → Refund</button>
                      ` : ''}
                      ${o.status === 'RELEASED' ? `
                        <button type="button" class="btn btn-secondary btn-sm" data-act="replay" data-id="${esc(o.id)}">Test Duplicate Payout Block</button>
                      ` : ''}
                    </div>
                  </article>
                `;
              }).join('')}
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Double-Entry Internal Ledger</h2>
            <p class="card-sub">Append-only audit trail tracking state, gateway ref, and idempotency key.</p>
          </div>
          <button type="button" id="reset-demo-btn" class="btn btn-secondary btn-sm">Reset</button>
        </div>
        <div class="ledger-table-wrap">
          <table class="ledger-table">
            <thead>
              <tr><th>Time</th><th>Order</th><th>Event</th><th>State</th><th>Net</th><th>Idempotency Key</th></tr>
            </thead>
            <tbody>
              ${state.ledger.slice(0, 15).map((l) => `
                <tr>
                  <td>${esc(l.ts)}</td>
                  <td>${esc(l.orderId)}</td>
                  <td>${esc(l.event)}</td>
                  <td><span class="badge ${badgeClass(l.state)}">${esc(l.state)}</span></td>
                  <td>${esc(l.netSeller)}</td>
                  <td><code>${esc(l.idem)}</code></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // VIEW 2: DUAL-GATEWAY API FLOW & SECURITY INSPECTOR
  // ---------------------------------------------------------------------------
  function renderApiFlow() {
    const isEU = state.corridor === 'EU';
    const steps = isEU ? [
      {
        n: 1,
        title: 'Step 1 · Seller Onboarding (KYC & IBAN)',
        desc: 'Call Stripe Connect Accounts API to create an Express/Custom connected account. Stripe handles EU ID & IBAN verification directly.',
        code: `POST https://api.stripe.com/v1/accounts
Idempotency-Key: idem_kyc_eu_seller_01
{
  "type": "express",
  "country": "EE",
  "capabilities": { "transfers": { "requested": true } },
  "settings": { "payouts": { "schedule": { "interval": "manual" } } }
}`
      },
      {
        n: 2,
        title: 'Step 2 · Buyer Checkout & Escrow Lock',
        desc: 'Create a PaymentIntent with transfer_group and manual connected-account payout schedule. Buyer pays via SEPA, Apple Pay, or EU card.',
        code: `POST https://api.stripe.com/v1/payment_intents
{
  "amount": 42000,
  "currency": "eur",
  "capture_method": "automatic",
  "transfer_group": "ORD-EU-1041",
  "payment_method_types": ["card", "sepa_debit"]
}`
      },
      {
        n: 3,
        title: 'Step 3 · Webhook Signature Verification',
        desc: 'Verify Stripe-Signature HMAC header BEFORE updating order status to IN_ESCROW and notifying the seller.',
        code: `Header: Stripe-Signature: t=1767085800,v1=8c4f...
Event:  payment_intent.succeeded
Action: verifySignature(rawBody, sig, STRIPE_WEBHOOK_SECRET)
        -> DB UPDATE orders SET status='IN_ESCROW'`
      },
      {
        n: 4,
        title: 'Step 4 · Delivery Confirmation & Release',
        desc: 'Buyer taps Confirm Delivery (or auto-release timer expires). Transfer net EUR (minus app fee) with a unique Idempotency-Key.',
        code: `POST https://api.stripe.com/v1/transfers
Idempotency-Key: idem_rel_ORD-EU-1041
{
  "amount": 35700,
  "currency": "eur",
  "destination": "acct_1Q9xNordCleanEU",
  "transfer_group": "ORD-EU-1041"
}`
      },
      {
        n: 5,
        title: 'Step 5 · Dispute / Refund Handling',
        desc: 'If seller fails to deliver, call Stripe Refunds API to return full EUR amount directly to the buyer.',
        code: `POST https://api.stripe.com/v1/refunds
Idempotency-Key: idem_ref_ORD-EU-1041
{ "payment_intent": "pi_3Qf8xK2eZvKYlo2C1" }`
      }
    ] : [
      {
        n: 1,
        title: 'Step 1 · Seller Onboarding (Ghana Card + MoMo)',
        desc: 'Verify Ghana Card in-app, then call Paystack/Flutterwave Transfer Recipient API to obtain a recipient_code.',
        code: `POST https://api.paystack.co/transferrecipient
{
  "type": "mobile_money",
  "name": "Kwame Mensah",
  "account_number": "0240000000",
  "bank_code": "MTN",
  "currency": "GHS"
}
// -> returns recipient_code: "RCP_kwame_momo_024"`
      },
      {
        n: 2,
        title: 'Step 2 · Buyer Checkout & Escrow Lock (GHS)',
        desc: 'Initialize Paystack/Flutterwave transaction in GHS (pesewas). Buyer approves MTN MoMo, Telecel Cash, AirtelTigo, or card prompt.',
        code: `POST https://api.paystack.co/transaction/initialize
{
  "email": "buyer@example.gh",
  "amount": 280000,
  "currency": "GHS",
  "reference": "ORD-GH-2084",
  "channels": ["mobile_money", "card"]
}`
      },
      {
        n: 3,
        title: 'Step 3 · Webhook Verification (x-paystack-signature)',
        desc: 'Verify HMAC-SHA512 x-paystack-signature (or Flutterwave verif-hash) and re-query reference before marking IN_ESCROW.',
        code: `Header: x-paystack-signature: sha512_hmac(...)
Event:  charge.success
Action: verifyHmac(rawBody, sig, PAYSTACK_SECRET)
        -> DB UPDATE orders SET status='IN_ESCROW'`
      },
      {
        n: 4,
        title: 'Step 4 · Confirm Delivery & Payout (Transfers API)',
        desc: 'Compute Seller Payout = Gross Amount - App Commission. Call Initiate Transfer API with a unique reference/idempotency key.',
        code: `POST https://api.paystack.co/transfer
{
  "source": "balance",
  "amount": 238000,
  "currency": "GHS",
  "recipient": "RCP_kwame_momo_024",
  "reference": "idem_gh_2084_rel",
  "reason": "Escrow release ORD-GH-2084"
}`
      },
      {
        n: 5,
        title: 'Step 5 · Dispute / Refund to MoMo Wallet',
        desc: 'On non-delivery or valid dispute, call Paystack/Flutterwave Refund API to push GHS directly back to the buyer.',
        code: `POST https://api.paystack.co/refund
{
  "transaction": "PSTK_gh_9982410a",
  "currency": "GHS"
}`
      }
    ];

    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Backend Region-Routing Architecture</h2>
            <p class="card-sub">Single backend under Estonian OÜ routes by buyer country/currency so funds never cross FX borders unnecessarily.</p>
          </div>
          <span class="badge badge-teal">${isEU ? 'Stripe Connect' : 'Paystack / FLW'}</span>
        </div>
        <div class="note-box">
          <strong>Zero Licensing Cost:</strong> Neither Estonian OÜ nor Ghanaian Ltd holds customer deposits on its own balance sheet — avoiding the €125,000 EU Payment Institution licence requirement.
        </div>
      </section>

      <div style="display:flex;flex-direction:column;gap:8px;">
        ${steps.map((s) => `
          <div class="api-step">
            <div class="api-step-head" data-api-step="${s.n}">
              <span class="api-step-title">${esc(s.title)}</span>
              <span style="font-size:12px;color:var(--accent);font-weight:700;">${openApiStep === s.n ? 'Hide' : 'View'}</span>
            </div>
            ${openApiStep === s.n ? `
              <div class="api-step-body">
                <p style="margin:0 0 6px;color:var(--text-muted);">${esc(s.desc)}</p>
                <div class="code-block">${esc(s.code)}</div>
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>

      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Essential Security Rules</h2>
            <p class="card-sub">From the Intercompany Agreement &amp; API Flow appendix.</p>
          </div>
        </div>
        <div class="breakdown" style="margin-top:0;">
          <div><strong>1. Double-Entry Ledger:</strong> Track <code>PENDING → IN_ESCROW → RELEASED / REFUNDED</code>, gateway ref, fees &amp; net payout.</div>
          <div><strong>2. Idempotency Keys:</strong> Unique key on every transfer/payout so retries never pay a seller twice.</div>
          <div><strong>3. Webhook Signatures:</strong> Verify <code>Stripe-Signature</code> / <code>x-paystack-signature</code> / <code>verif-hash</code> before funding.</div>
        </div>
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // VIEW 3: INTERCOMPANY TRANSFER PRICING & WHT CALCULATOR
  // ---------------------------------------------------------------------------
  function renderRoyalty() {
    const r = state.royalty;
    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Intercompany Royalty &amp; WHT Calculator</h2>
            <p class="card-sub">Quarterly Software License Fee from Ghana Ltd to Estonian OÜ (arm's-length transfer pricing + GRA Withholding Tax).</p>
          </div>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label for="r-gross">Gross Commissions (GHS)</label>
            <input id="r-gross" type="number" step="100" value="${esc(r.grossCommissionGhs)}" />
          </div>
          <div class="form-field">
            <label for="r-gw">Gateway Fees (GHS)</label>
            <input id="r-gw" type="number" step="100" value="${esc(r.gatewayFeesGhs)}" />
          </div>
          <div class="form-field">
            <label for="r-opex">Local OpEx (GHS)</label>
            <input id="r-opex" type="number" step="100" value="${esc(r.localOpexGhs)}" />
          </div>
          <div class="form-field">
            <label for="r-pct">Royalty Share (%)</label>
            <input id="r-pct" type="number" step="1" min="1" max="100" value="${esc(r.royaltyPct)}" />
          </div>
          <div class="form-field">
            <label for="r-fx">FX Rate (GHS per 1 EUR)</label>
            <input id="r-fx" type="number" step="0.1" min="0.1" value="${esc(r.ghsPerEur)}" />
          </div>
          <div class="form-field">
            <label for="r-wht">Ghana WHT Rate (%) · Act 896</label>
            <input id="r-wht" type="number" step="0.5" min="0" max="30" value="${esc(r.whtPct)}" />
          </div>
        </div>
        <div id="royalty-output" class="breakdown"></div>
      </section>

      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Tax &amp; Audit Notes</h2>
          </div>
        </div>
        <div class="note-box">
          <strong>Estonia OÜ:</strong> 0% corporate tax on reinvested profits (20/80 taxed only upon dividend distribution).<br/><br/>
          <strong>Ghana WHT Credit:</strong> Deduct applicable WHT under Income Tax Act, 2015 (Act 896), remit to GRA, and issue the official WHT Credit Certificate within 30 days so Estonia OÜ can claim foreign tax credit relief. Confirm final rates with local tax advisors.
        </div>
      </section>
    `;
  }

  function updateRoyaltyOutput() {
    const out = document.getElementById('royalty-output');
    if (!out) return;
    const r = state.royalty;
    const netComm = Math.max(0, r.grossCommissionGhs - r.gatewayFeesGhs - r.localOpexGhs);
    const royaltyGhs = netComm * (r.royaltyPct / 100);
    const royaltyEur = r.ghsPerEur > 0 ? royaltyGhs / r.ghsPerEur : 0;
    const whtGhs = royaltyGhs * (r.whtPct / 100);
    const whtEur = r.ghsPerEur > 0 ? whtGhs / r.ghsPerEur : 0;
    const netWireEur = Math.max(0, royaltyEur - whtEur);
    const retainedGhs = Math.max(0, netComm - royaltyGhs);

    out.innerHTML = `
      <div class="breakdown-row"><span>Net Platform Commission (GHS)</span><strong>${fmt(netComm, 'GH')}</strong></div>
      <div class="breakdown-row"><span>Retained in Ghana Ltd (${100 - r.royaltyPct}%)</span><span>${fmt(retainedGhs, 'GH')}</span></div>
      <div class="breakdown-row"><span>Quarterly Royalty Invoice (${r.royaltyPct}%)</span><strong>${fmt(royaltyGhs, 'GH')} / ${fmt(royaltyEur, 'EU')}</strong></div>
      <div class="breakdown-row"><span>Less: Ghana WHT to GRA (${r.whtPct}%)</span><span>− ${fmt(whtGhs, 'GH')} (${fmt(whtEur, 'EU')})</span></div>
      <div class="breakdown-row total"><span>Net Wire to Estonian OÜ</span><span>${fmt(netWireEur, 'EU')}</span></div>
    `;
  }

  // ---------------------------------------------------------------------------
  // VIEW 4: SETUP CHECKLIST, COSTS & EXPANSION ROADMAP
  // ---------------------------------------------------------------------------
  const CHECKLIST_EE = [
    ['ee_id', 'Estonian Residence Permit / ID card / Smart-ID ready (no e-Residency needed)'],
    ['ee_reg', 'Incorporate Estonian OÜ online via e-Business Register (€265 fee; €0.01 min capital)'],
    ['ee_addr', 'Confirm Estonian residential address for legal seat (€0 with landlord consent)'],
    ['ee_bank', 'Open EU business bank account (LHV, Swedbank, Wise, or Payoneer)'],
    ['ee_stripe', 'Activate Stripe Connect under Estonian OÜ'],
    ['ee_acc', 'Appoint Estonian cloud accountant (€50–€100/mo once active)']
  ];

  const CHECKLIST_GH = [
    ['gh_card', 'Founder Ghana Card (front/back) — PIN serves as individual GRA TIN'],
    ['gh_pass', 'Valid Ghanaian Passport bio-data scan (bank KYC)'],
    ['gh_permit', 'Estonian Residence Permit card + proof of address (bank KYC)'],
    ['gh_codir', 'Confirm Ghana-resident Co-Director (Act 992 requires ≥2 directors, 1 resident)'],
    ['gh_form26', 'Sign Form 26A (Consent to Act as Director) + Beneficial Ownership & Constitution'],
    ['gh_orc', 'File ORC incorporation (GHS 585 + 1% stamp duty + ~GHS 80 name search)'],
    ['gh_sec', 'Engage chartered Company Secretary (consent letter)'],
    ['gh_aud', 'Obtain licensed Ghanaian Auditor consent letter (mandatory under Act 992)'],
    ['gh_bank', 'Open corporate GHS bank account (Ecobank, Stanbic, GCB) via co-director'],
    ['gh_psp', 'Complete Paystack / Flutterwave Registered Business onboarding (Transfers API)'],
    ['ic_signed', 'Sign Intercompany Software License Agreement (OÜ → Ltd)']
  ];

  function renderSetup() {
    const all = [...CHECKLIST_EE, ...CHECKLIST_GH];
    const done = all.filter(([k]) => state.checklist[k]).length;
    const pct = Math.round((done / all.length) * 100);

    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Launch Readiness Progress</h2>
            <p class="card-sub">${done} of ${all.length} incorporation &amp; compliance steps checked (saved locally).</p>
          </div>
          <span class="badge badge-teal">${pct}%</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      </section>

      <section class="card">
        <h2 class="card-title" style="margin-bottom:8px;">🇪🇪 Estonia Parent (OÜ) Checklist</h2>
        <div class="check-list">
          ${CHECKLIST_EE.map(([k, lbl]) => `
            <label class="check-item ${state.checklist[k] ? 'checked' : ''}">
              <input type="checkbox" data-check="${k}" ${state.checklist[k] ? 'checked' : ''} />
              <span>${esc(lbl)}</span>
            </label>
          `).join('')}
        </div>
      </section>

      <section class="card">
        <h2 class="card-title" style="margin-bottom:8px;">🇬🇭 Ghana Subsidiary (Ltd · Act 992) Checklist</h2>
        <div class="check-list">
          ${CHECKLIST_GH.map(([k, lbl]) => `
            <label class="check-item ${state.checklist[k] ? 'checked' : ''}">
              <input type="checkbox" data-check="${k}" ${state.checklist[k] ? 'checked' : ''} />
              <span>${esc(lbl)}</span>
            </label>
          `).join('')}
        </div>
        <div class="note-box" style="margin-top:10px;">
          <strong>Ghanaian Citizen Advantage:</strong> 100% ownership with <strong>no GIPC foreign capital threshold</strong> ($200k–$500k bypassed).
        </div>
      </section>

      <section class="card">
        <h2 class="card-title" style="margin-bottom:6px;">Phased Pan-African Expansion Roadmap</h2>
        <div class="roadmap-item">
          <div class="roadmap-phase">Phase 1 · Months 1–3 (Europe &amp; Ghana)</div>
          <div class="roadmap-desc">EUR marketplace via Estonian OÜ + Stripe Connect; GHS marketplace via Ghanaian Ltd + Paystack/Flutterwave.</div>
        </div>
        <div class="roadmap-item">
          <div class="roadmap-phase">Phase 2 · Months 4–12 (West Africa)</div>
          <div class="roadmap-desc">Nigeria (CAC entity, NGN bank/USSD/card) &amp; Francophone West Africa (Côte d'Ivoire, Senegal, Burkina Faso — XOF Orange Money, Wave, MTN MoMo).</div>
        </div>
        <div class="roadmap-item">
          <div class="roadmap-phase">Phase 3 · Year 2+ (East &amp; Southern Africa)</div>
          <div class="roadmap-desc">Kenya/Tanzania (M-Pesa), South Africa (EFT), or Enterprise Cross-Border Aggregator (Flutterwave Enterprise, Cellulant, DPO Group).</div>
        </div>
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // VIEW 5: EDITABLE INTERCOMPANY AGREEMENT
  // ---------------------------------------------------------------------------
  function buildAgreementText() {
    const a = state.agreement;
    return `INTERCOMPANY SOFTWARE LICENSE AND PLATFORM OPERATION AGREEMENT

Effective Date: ${a.effDate}

BETWEEN:
1. ${a.eeName}, a private limited company incorporated in the Republic of Estonia (Registry Code: ${a.eeCode}), registered at ${a.eeAddr} ("Licensor" / "Parent"); and
2. ${a.ghName}, a private company limited by shares incorporated under the Companies Act, 2019 (Act 992) of the Republic of Ghana (ORC: ${a.ghOrc}, TIN: ${a.ghTin}), registered at ${a.ghAddr} ("Licensee" / "Local Operator").

1. DEFINITIONS & TERRITORY
1.1 Territory: Republic of Ghana (and additional African jurisdictions via Schedule A).
1.2 Platform: The ${a.appName} mobile apps (iOS & Android), web interfaces, APIs, databases, branding, and updates.

2. GRANT OF LICENSE & IP OWNERSHIP
2.1 Licensor grants Licensee a non-exclusive, non-transferable, revocable license to market and operate the Platform in the Territory.
2.2 Licensor retains 100% sole ownership of all source code, algorithms, UI/UX, trade secrets, and trademarks.
2.3 Licensee shall not reverse engineer, sublicense, pledge, or assign the Platform without prior written consent.

3. ESCROW FACILITATION & PAYMENT PROCESSING
3.1 Both Parties act strictly as software marketplace facilitators — neither is a bank or electronic money issuer.
3.2 All customer funds in the Territory are processed, held in virtual escrow, and disbursed solely through licensed PSPs approved by the Bank of Ghana (Paystack / Flutterwave). Customer funds are never commingled with corporate operating funds.

4. LICENSE FEES, TRANSFER PRICING & TAX
4.1 Quarterly Software License Fee: ${a.royaltyPct}% of Licensee's Net Platform Commission Revenue (gross commissions minus gateway fees and direct local operating expenses), invoiced in EUR within 15 days after quarter-end.
4.2 Withholding Tax (Act 896): Licensee deducts statutory Ghanaian WHT, remits to GRA, and provides the official WHT Credit Certificate within 30 days for Estonian foreign tax credit relief.

5. DATA PROTECTION & KYC
5.1 Dual compliance with Ghana Data Protection Act, 2012 (Act 843) and EU GDPR (EU) 2016/679.
5.2 Licensee enforces seller KYC (Ghana Card verification) required by local payment partners.

6. TERM, TERMINATION & GOVERNING LAW
6.1 Remains in force until terminated on 60 days' written notice (or immediately for material breach).
6.2 Governed by the laws of the Republic of Estonia; unresolved disputes referred to arbitration in Tallinn, Estonia.

SIGNATURES:
Licensor (Estonia): ${a.eeName} — ${a.founderName}, Management Board
Licensee (Ghana):   ${a.ghName} — ${a.coDirName}, Director`;
  }

  function renderAgreement() {
    const a = state.agreement;
    return `
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Intercompany Agreement Builder</h2>
            <p class="card-sub">Edit company details below to generate your Estonia OÜ → Ghana Ltd software license template.</p>
          </div>
        </div>
        <div class="form-grid">
          <div class="form-field full"><label>Estonian Parent Name (OÜ)</label><input data-ag="eeName" value="${esc(a.eeName)}" /></div>
          <div class="form-field"><label>EE Registry Code</label><input data-ag="eeCode" value="${esc(a.eeCode)}" /></div>
          <div class="form-field"><label>Effective Date</label><input data-ag="effDate" value="${esc(a.effDate)}" /></div>
          <div class="form-field full"><label>Estonian Address</label><input data-ag="eeAddr" value="${esc(a.eeAddr)}" /></div>
          <div class="form-field full"><label>Ghana Subsidiary Name (Ltd)</label><input data-ag="ghName" value="${esc(a.ghName)}" /></div>
          <div class="form-field"><label>ORC Number</label><input data-ag="ghOrc" value="${esc(a.ghOrc)}" /></div>
          <div class="form-field"><label>Company TIN</label><input data-ag="ghTin" value="${esc(a.ghTin)}" /></div>
          <div class="form-field full"><label>GhanaPostGPS &amp; Address</label><input data-ag="ghAddr" value="${esc(a.ghAddr)}" /></div>
          <div class="form-field"><label>App Name</label><input data-ag="appName" value="${esc(a.appName)}" /></div>
          <div class="form-field"><label>Royalty (%)</label><input data-ag="royaltyPct" type="number" min="1" max="100" value="${esc(a.royaltyPct)}" /></div>
          <div class="form-field"><label>Founder (EE Board)</label><input data-ag="founderName" value="${esc(a.founderName)}" /></div>
          <div class="form-field"><label>GH Resident Co-Director</label><input data-ag="coDirName" value="${esc(a.coDirName)}" /></div>
        </div>
        <div class="btn-row">
          <button type="button" id="copy-ag-btn" class="btn btn-primary btn-sm">Copy Text</button>
          <button type="button" id="dl-ag-btn" class="btn btn-secondary btn-sm">Download .txt</button>
        </div>
      </section>

      <section class="card">
        <h2 class="card-title" style="margin-bottom:8px;">Live Agreement Preview</h2>
        <div id="ag-preview" class="agreement-preview">${esc(buildAgreementText())}</div>
        <p class="card-sub" style="margin-top:8px;">Disclaimer: Template for operational planning. Have qualified tax/corporate counsel in Estonia and Ghana review before execution.</p>
      </section>
    `;
  }

  // ---------------------------------------------------------------------------
  // RENDER & EVENT WIRING
  // ---------------------------------------------------------------------------
  function updateFeePreview() {
    const prev = document.getElementById('fee-preview');
    const gEl = document.getElementById('ord-gross');
    const cEl = document.getElementById('ord-comm');
    if (!prev || !gEl || !cEl) return;
    const f = calcFees(gEl.value, cEl.value, state.corridor);
    prev.innerHTML = `
      <div class="breakdown-row"><span>Gross Payment</span><span>${fmt(f.gross, state.corridor)}</span></div>
      <div class="breakdown-row"><span>App Commission (${esc(cEl.value)}%)</span><span>${fmt(f.comm, state.corridor)}</span></div>
      <div class="breakdown-row"><span>Est. Gateway Fee (in + out)</span><span>− ${fmt(f.collectFee + f.payoutFee, state.corridor)}</span></div>
      <div class="breakdown-row"><span>Net Platform Margin</span><span>${fmt(f.netPlatform, state.corridor)}</span></div>
      <div class="breakdown-row total"><span>Seller Escrow Payout</span><span>${fmt(f.netSeller, state.corridor)}</span></div>
    `;
  }

  function render() {
    document.documentElement.dataset.theme = state.theme;

    document.querySelectorAll('.corridor-tab').forEach((btn) => {
      const active = btn.dataset.corridor === state.corridor;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === state.tab);
    });

    const sub = document.getElementById('corridor-subtitle');
    if (sub) {
      sub.textContent = state.corridor === 'EU'
        ? 'EU Corridor · Estonian OÜ (EUR)'
        : 'GH Corridor · Ghanaian Ltd (GHS)';
    }

    const main = document.getElementById('main-content');
    if (state.tab === 'escrow') main.innerHTML = renderEscrow();
    else if (state.tab === 'api') main.innerHTML = renderApiFlow();
    else if (state.tab === 'royalty') main.innerHTML = renderRoyalty();
    else if (state.tab === 'setup') main.innerHTML = renderSetup();
    else if (state.tab === 'agreement') main.innerHTML = renderAgreement();

    // Wire dynamic view handlers
    if (state.tab === 'escrow') {
      updateFeePreview();
      document.getElementById('ord-gross')?.addEventListener('input', updateFeePreview);
      document.getElementById('ord-comm')?.addEventListener('input', updateFeePreview);
      document.getElementById('new-order-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const c = state.corridor;
        const id = `ORD-${c}-${Math.floor(1000 + Math.random() * 8999)}`;
        const gross = Math.max(1, Number(document.getElementById('ord-gross').value) || 0);
        const commPct = Math.max(0, Number(document.getElementById('ord-comm').value) || 15);
        const order = {
          id,
          corridor: c,
          title: document.getElementById('ord-title').value.trim(),
          buyer: document.getElementById('ord-buyer').value.trim(),
          seller: document.getElementById('ord-seller').value.trim(),
          method: document.getElementById('ord-method').value,
          gross,
          commissionPct: commPct,
          status: 'PENDING',
          gatewayRef: c === 'EU' ? randId('pi') : randId('PSTK'),
          recipientCode: c === 'EU' ? randId('acct') : randId('RCP'),
          idempotencyKey: randId(`idem_${c.toLowerCase()}`),
          webhookVerified: false,
          kycDone: true,
          createdAt: new Date().toISOString()
        };
        state.orders.unshift(order);
        const f = calcFees(gross, commPct, c);
        state.ledger.unshift({
          ts: nowClock(), orderId: id, corridor: c,
          event: `INIT (${order.method})`, state: 'PENDING',
          gross: fmt(gross, c), netSeller: fmt(f.netSeller, c), idem: order.idempotencyKey
        });
        saveState();
        render();
        showToast(`Created ${id}. Verify webhook to lock escrow.`);
      });

      document.querySelectorAll('[data-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          const act = btn.dataset.act;
          const ord = state.orders.find((o) => o.id === id);
          if (!ord) return;
          const f = calcFees(ord.gross, ord.commissionPct, ord.corridor);

          if (act === 'verify-webhook') {
            ord.webhookVerified = true;
            ord.status = 'IN_ESCROW';
            state.ledger.unshift({
              ts: nowClock(), orderId: ord.id, corridor: ord.corridor,
              event: ord.corridor === 'EU' ? 'WEBHOOK payment_intent.succeeded' : 'WEBHOOK charge.success',
              state: 'IN_ESCROW', gross: fmt(ord.gross, ord.corridor),
              netSeller: fmt(f.netSeller, ord.corridor), idem: ord.idempotencyKey
            });
            showToast(`Signature valid! ${ord.id} moved to IN_ESCROW.`);
          } else if (act === 'release') {
            const relKey = `idem_rel_${ord.id}`;
            ord.status = 'RELEASED';
            ord.idempotencyKey = relKey;
            usedIdempotencyKeys.add(relKey);
            state.ledger.unshift({
              ts: nowClock(), orderId: ord.id, corridor: ord.corridor,
              event: ord.corridor === 'EU' ? 'STRIPE TRANSFER RELEASE' : 'PAYSTACK TRANSFER RELEASE',
              state: 'RELEASED', gross: fmt(ord.gross, ord.corridor),
              netSeller: fmt(f.netSeller, ord.corridor), idem: relKey
            });
            showToast(`Released ${fmt(f.netSeller, ord.corridor)} to seller.`);
          } else if (act === 'refund') {
            const refKey = `idem_ref_${ord.id}`;
            ord.status = 'REFUNDED';
            ord.idempotencyKey = refKey;
            state.ledger.unshift({
              ts: nowClock(), orderId: ord.id, corridor: ord.corridor,
              event: ord.corridor === 'EU' ? 'STRIPE REFUND' : 'PAYSTACK REFUND',
              state: 'REFUNDED', gross: fmt(ord.gross, ord.corridor),
              netSeller: fmt(0, ord.corridor), idem: refKey
            });
            showToast(`Refunded ${fmt(ord.gross, ord.corridor)} to buyer.`);
          } else if (act === 'replay') {
            showToast(`BLOCKED by Idempotency-Key (${ord.idempotencyKey}). No duplicate payout!`);
            return;
          }
          saveState();
          render();
        });
      });

      document.getElementById('reset-demo-btn')?.addEventListener('click', () => {
        state = structuredClone(DEFAULT_STATE);
        usedIdempotencyKeys = new Set(state.ledger.map((l) => l.idem));
        saveState();
        render();
        showToast('Demo data reset.');
      });
    }

    if (state.tab === 'api') {
      document.querySelectorAll('[data-api-step]').forEach((el) => {
        el.addEventListener('click', () => {
          const n = Number(el.dataset.apiStep);
          openApiStep = openApiStep === n ? 0 : n;
          render();
        });
      });
    }

    if (state.tab === 'royalty') {
      const bind = (id, key) => {
        document.getElementById(id)?.addEventListener('input', (e) => {
          state.royalty[key] = Number(e.target.value) || 0;
          saveState();
          updateRoyaltyOutput();
        });
      };
      bind('r-gross', 'grossCommissionGhs');
      bind('r-gw', 'gatewayFeesGhs');
      bind('r-opex', 'localOpexGhs');
      bind('r-pct', 'royaltyPct');
      bind('r-fx', 'ghsPerEur');
      bind('r-wht', 'whtPct');
      updateRoyaltyOutput();
    }

    if (state.tab === 'setup') {
      document.querySelectorAll('[data-check]').forEach((cb) => {
        cb.addEventListener('change', () => {
          state.checklist[cb.dataset.check] = cb.checked;
          saveState();
          render();
        });
      });
    }

    if (state.tab === 'agreement') {
      document.querySelectorAll('[data-ag]').forEach((inp) => {
        inp.addEventListener('input', () => {
          state.agreement[inp.dataset.ag] = inp.value;
          saveState();
          const p = document.getElementById('ag-preview');
          if (p) p.textContent = buildAgreementText();
        });
      });
      document.getElementById('copy-ag-btn')?.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(buildAgreementText());
          showToast('Agreement copied to clipboard!');
        } catch {
          showToast('Copy failed — select preview text manually.');
        }
      });
      document.getElementById('dl-ag-btn')?.addEventListener('click', () => {
        const blob = new Blob([buildAgreementText()], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Estonia_Ghana_Intercompany_Agreement.txt';
        a.click();
        URL.revokeObjectURL(url);
        showToast('Downloaded agreement (.txt).');
      });
    }
  }

  // Global navigation & theme listeners
  document.querySelectorAll('.corridor-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.corridor = btn.dataset.corridor;
      saveState();
      render();
    });
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.tab;
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  });

  document.getElementById('theme-btn')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    render();
  });

  // Android PWA Install Prompt
  const installBtn = document.getElementById('install-btn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.hidden = false;
  });
  installBtn?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') showToast('App installed on your Android home screen!');
    deferredInstallPrompt = null;
    installBtn.hidden = true;
  });

  // Register Service Worker for offline Android use
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  render();
})();
