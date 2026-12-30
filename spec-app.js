(() => {
  "use strict";

  const DATA = window.DEXTRO_DATA;
  const viewRoot = document.getElementById("view-root");
  const navList = document.getElementById("nav-list");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const toastEl = document.getElementById("toast");

  const state = {
    view: "overview",
    ucId: null,
    search: "",
    partFilter: "ALL",
    moduleFilter: "ALL",
    ruleFilter: "ALL",
    savedOnly: false,
    archTab: "modules",
    catFilter: "ALL",
    bookmarks: loadBookmarks(),
    calc: {
      bandIdx: 0,
      rate: 45,
      units: 5,
      includeRider: true,
      pickupKm: 4,
      returnKm: 4,
      riderRate: 15,
      materials: 0,
      tip: 0,
    },
  };

  function loadBookmarks() {
    try {
      return new Set(JSON.parse(localStorage.getItem("dextro_bookmarks") || "[]"));
    } catch {
      return new Set();
    }
  }

  function saveBookmarks() {
    try {
      localStorage.setItem("dextro_bookmarks", JSON.stringify([...state.bookmarks]));
    } catch { /* ignore */ }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const lbl = document.getElementById("theme-label");
    if (lbl) lbl.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    try { localStorage.setItem("dextro_theme", theme); } catch { /* ignore */ }
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem("dextro_theme"); } catch { /* ignore */ }
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }

  function closeMobileNav() {
    sidebar.classList.remove("open");
    backdrop.classList.remove("open");
  }

  function navigate(view, ucId = null) {
    state.view = view;
    state.ucId = ucId;
    const hash = ucId ? `#uc/${ucId}` : `#${view}`;
    if (location.hash !== hash) history.pushState(null, "", hash);
    closeMobileNav();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function parseHash() {
    const h = (location.hash || "#overview").replace(/^#/, "");
    if (h.startsWith("uc/")) {
      const id = h.slice(3).toUpperCase();
      if (DATA.useCases.some(u => u.id === id)) {
        state.view = "use-cases";
        state.ucId = id;
        return;
      }
    }
    const allowed = ["overview", "use-cases", "rules", "categories", "pricing", "architecture", "questions"];
    state.view = allowed.includes(h) ? h : "overview";
    state.ucId = null;
  }

  function updateNavHighlight() {
    navList.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
  }

  function ucById(id) {
    return DATA.useCases.find(u => u.id === id);
  }

  function renderUcChip(id) {
    const u = ucById(id);
    if (!u) return `<span class="chip">${esc(id)}</span>`;
    return `<button type="button" class="chip chip-accent" data-open-uc="${esc(id)}" title="${esc(u.title)}">${esc(id)}</button>`;
  }

  function renderOverview() {
    const s = DATA.stats;
    return `
      <div class="page-header">
        <div class="eyebrow">Ghana Multi-Category Services Platform · v1.0</div>
        <h1>Dextro Use Case Specification</h1>
        <p class="lead">
          A redundancy-free, interactive edition of the 159-page Dextro specification covering
          <strong>40 use cases</strong> across Education, Services, Repairs, Talent/Job Offers,
          Escrow, Safeguarding, Leg-Based Dispatch, and Platform Governance.
        </p>
      </div>

      <div class="grid-4">
        <div class="card stat-card">
          <div class="stat-label">Use Cases</div>
          <div class="stat-value">${s.totalUseCases}</div>
          <div class="stat-sub">9 parts · 23 modules</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Word Count Reduction</div>
          <div class="stat-value">−${s.reductionPct}%</div>
          <div class="stat-sub">${s.rawWords.toLocaleString()} → ${s.dedupedWords.toLocaleString()} words</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Regulatory Consolidation</div>
          <div class="stat-value">${s.regCitationsBefore} → ${s.regCitationsAfter}</div>
          <div class="stat-sub">${s.compliancePacks} Compliance Packs (${s.intraCellDuplicatesRemoved} intra-cell dups removed)</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Hoisted Core Rules</div>
          <div class="stat-value">${s.coreRulesHoisted}</div>
          <div class="stat-sub">${s.redundantHeaderRowsRemoved} redundant header rows cut</div>
        </div>
      </div>

      <h2>Redundancy Removal Audit</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Original PDF (159 pages)</th>
              <th>Deduplicated App &amp; Spec</th>
            </tr>
          </thead>
          <tbody>
            ${s.redundancyCategories.map(c => `
              <tr>
                <td><strong>${esc(c.area)}</strong></td>
                <td>${esc(c.before)}</td>
                <td>${esc(c.after)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <h2>Platform Thesis</h2>
      <div class="card">
        ${DATA.thesis.intro.map(p => `<p style="margin:0 0 10px;">${esc(p)}</p>`).join("")}
      </div>

      <div class="grid-2" style="margin-top:14px;">
        <div class="card">
          <h3>Retained from Laundex (Unchanged)</h3>
          <ul class="list-clean">
            ${DATA.thesis.retained.map(x => `<li>${esc(x)}</li>`).join("")}
          </ul>
        </div>
        <div class="card">
          <h3>New in Dextro</h3>
          <ul class="list-clean">
            ${DATA.thesis.newInDextro.map(x => `<li>${esc(x)}</li>`).join("")}
          </ul>
        </div>
      </div>

      <h2>Design Principles</h2>
      <div class="grid-3">
        ${DATA.thesis.designPrinciples.map(x => `
          <div class="card" style="padding:14px 16px;">
            <p style="margin:0;font-size:13.5px;">${esc(x)}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  function filteredUcs() {
    const q = state.search.trim().toLowerCase();
    return DATA.useCases.filter(u => {
      if (state.partFilter !== "ALL" && u.part !== state.partFilter) return false;
      if (state.moduleFilter !== "ALL" && u.module !== state.moduleFilter) return false;
      if (state.ruleFilter !== "ALL" && !u.coreRules.includes(state.ruleFilter)) return false;
      if (state.savedOnly && !state.bookmarks.has(u.id)) return false;
      if (q) {
        const hay = [
          u.id, u.title, u.module, u.primaryActor, u.appliesTo, u.purpose,
          u.trigger, u.coreRules.join(" "), u.compliancePacks.join(" "),
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderUseCaseDetail(u) {
    const idx = DATA.useCases.findIndex(x => x.id === u.id);
    const prev = DATA.useCases[idx - 1];
    const next = DATA.useCases[idx + 1];
    const saved = state.bookmarks.has(u.id);

    return `
      <div class="detail-nav">
        <button type="button" class="btn" data-back-list>← All Use Cases</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="bookmark-btn ${saved ? "saved" : ""}" data-toggle-bookmark="${esc(u.id)}">
            ${saved ? "★ Saved" : "☆ Save"}
          </button>
          <button type="button" class="btn" id="copy-md-btn">Copy Markdown</button>
          <button type="button" class="btn" id="copy-link-btn">Copy Link</button>
          ${prev ? `<button type="button" class="btn" data-open-uc="${esc(prev.id)}">← ${esc(prev.id)}</button>` : ""}
          ${next ? `<button type="button" class="btn" data-open-uc="${esc(next.id)}">${esc(next.id)} →</button>` : ""}
        </div>
      </div>

      <div class="card">
        <div class="eyebrow">${esc(u.part)} — ${esc(u.partTitle)} · Module: <code>${esc(u.module)}</code></div>
        <h1 style="margin-top:4px;">${esc(u.id)} — ${esc(u.title)}</h1>
        <p class="lead" style="margin-bottom:14px;">${esc(u.purpose)}</p>
        <div class="grid-3" style="margin-top:12px;">
          <div style="background:var(--surface-subtle);padding:10px 12px;border-radius:8px;font-size:13px;">
            <strong style="display:block;font-size:11px;color:var(--text-muted);text-transform:uppercase;">Primary Actor</strong>
            ${esc(u.primaryActor)}
          </div>
          <div style="background:var(--surface-subtle);padding:10px 12px;border-radius:8px;font-size:13px;">
            <strong style="display:block;font-size:11px;color:var(--text-muted);text-transform:uppercase;">Trigger</strong>
            ${esc(u.trigger)}
          </div>
          <div style="background:var(--surface-subtle);padding:10px 12px;border-radius:8px;font-size:13px;">
            <strong style="display:block;font-size:11px;color:var(--text-muted);text-transform:uppercase;">Applies To</strong>
            ${esc(u.appliesTo)}
          </div>
        </div>

        <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:14px;">
          <div>
            <span style="font-size:11px;font-weight:600;color:var(--text-muted);text-transform:uppercase;display:block;margin-bottom:4px;">Core Rules</span>
            <div class="chips">
              ${u.coreRules.map(r => `<button type="button" class="chip chip-ok" data-goto-rule="${esc(r)}">${esc(r)}</button>`).join("") || `<span class="chip">—</span>`}
            </div>
          </div>
          <div>
            <span style="font-size:11px;font-weight:600;color:var(--text-muted);text-transform:uppercase;display:block;margin-bottom:4px;">Compliance Packs</span>
            <div class="chips">
              ${u.compliancePacks.map(c => `<button type="button" class="chip chip-warn" data-goto-comp="${esc(c)}">${esc(c)}</button>`).join("") || `<span class="chip">—</span>`}
            </div>
          </div>
          <div>
            <span style="font-size:11px;font-weight:600;color:var(--text-muted);text-transform:uppercase;display:block;margin-bottom:4px;">Related Use Cases</span>
            <div class="chips">
              ${u.relatedUcs.map(renderUcChip).join("") || `<span class="chip">—</span>`}
            </div>
          </div>
        </div>
      </div>

      <div class="grid-2 detail-section">
        <div class="card">
          <h3>Pre-Conditions</h3>
          <ul class="list-clean">${u.preconditions.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="card">
          <h3>Post-Conditions</h3>
          <ul class="list-clean">${u.postConditions.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
      </div>

      <div class="grid-2 detail-section">
        <div class="card">
          <h3>Success Guarantees</h3>
          <ul class="list-clean">${u.successGuarantees.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="card">
          <h3>Minimal Guarantees</h3>
          <ul class="list-clean">${u.minimalGuarantees.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
      </div>

      <div class="card detail-section">
        <h3>Main Success Scenario (${u.mainFlow.length} steps)</h3>
        <ol class="flow-list">
          ${u.mainFlow.map(st => `
            <li class="flow-step">
              <span class="step-num">${esc(st.step)}</span>
              <span>${esc(st.action)}</span>
            </li>
          `).join("")}
        </ol>
      </div>

      ${u.altFlows.length ? `
        <div class="card detail-section">
          <h3>Alternative &amp; Exception Flows (${u.altFlows.length})</h3>
          <div class="grid-2" style="margin-top:10px;">
            ${u.altFlows.map(af => `
              <div style="background:var(--surface-subtle);padding:12px;border-radius:9px;">
                <strong style="font-size:13.5px;display:block;margin-bottom:4px;">${esc(af.label)}</strong>
                <span style="font-size:13px;color:var(--text-muted);">${esc(af.detail)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      ${u.edgeCases.length ? `
        <div class="detail-section">
          <h2>Edge Cases &amp; System Responses (${u.edgeCases.length})</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Condition</th><th>System Response</th></tr></thead>
              <tbody>
                ${u.edgeCases.map(ec => `
                  <tr><td><strong>${esc(ec.condition)}</strong></td><td>${esc(ec.response)}</td></tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      ` : ""}

      <div class="grid-2 detail-section">
        <div class="card">
          <h3>Actors &amp; Responsibilities</h3>
          <ul class="list-clean">
            ${u.actors.map(a => `<li><strong>${esc(a.actor)}:</strong> ${esc(a.role)}</li>`).join("")}
          </ul>
        </div>
        <div class="card">
          <h3>Experience Enhancers</h3>
          <ul class="list-clean">
            ${u.enhancers.map(e => `<li>${esc(e)}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  function renderUseCases() {
    if (state.ucId) {
      const u = ucById(state.ucId);
      if (u) return renderUseCaseDetail(u);
    }
    const list = filteredUcs();
    return `
      <div class="page-header">
        <div class="eyebrow">Normalized Specification</div>
        <h1>Use Cases Explorer</h1>
        <p class="lead">Filter all 40 deduplicated use cases by part, module, canonical core rule, or keyword. Press <kbd>/</kbd> anytime to search.</p>
      </div>

      <div class="toolbar">
        <input id="uc-search" type="search" class="input input-grow" placeholder="Search UC ID, title, actor, purpose, rule…" value="${esc(state.search)}" />
        <select id="part-filter" class="select" aria-label="Filter by part">
          <option value="ALL">All Parts (I–IX)</option>
          ${DATA.parts.map(p => `<option value="${esc(p.id)}" ${state.partFilter === p.id ? "selected" : ""}>${esc(p.id)} — ${esc(p.title)}</option>`).join("")}
        </select>
        <select id="module-filter" class="select" aria-label="Filter by module">
          <option value="ALL">All Modules</option>
          ${DATA.modules.map(m => `<option value="${esc(m)}" ${state.moduleFilter === m ? "selected" : ""}>${esc(m)}</option>`).join("")}
        </select>
        <select id="rule-filter" class="select" aria-label="Filter by core rule">
          <option value="ALL">All Core Rules</option>
          ${DATA.coreRules.map(r => `<option value="${esc(r.id)}" ${state.ruleFilter === r.id ? "selected" : ""}>${esc(r.id)} — ${esc(r.title)}</option>`).join("")}
        </select>
        <button type="button" id="saved-only-btn" class="btn ${state.savedOnly ? "active" : ""}">★ Saved (${state.bookmarks.size})</button>
      </div>

      <div style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">
        Showing <strong>${list.length}</strong> of ${DATA.useCases.length} use cases
      </div>

      ${list.length ? `
        <div class="grid-2">
          ${list.map(u => {
            const saved = state.bookmarks.has(u.id);
            return `
              <article class="card uc-card" data-open-uc="${esc(u.id)}">
                <div class="uc-card-top">
                  <span class="uc-id">${esc(u.id)} · ${esc(u.module)}</span>
                  <button type="button" class="bookmark-btn ${saved ? "saved" : ""}" data-toggle-bookmark="${esc(u.id)}" title="Save bookmark">${saved ? "★" : "☆"}</button>
                </div>
                <h3 class="uc-title">${esc(u.title)}</h3>
                <p class="uc-purpose">${esc(u.purpose)}</p>
                <div class="chips">
                  ${u.coreRules.slice(0, 4).map(r => `<span class="chip chip-ok">${esc(r)}</span>`).join("")}
                  ${u.compliancePacks.slice(0, 2).map(c => `<span class="chip chip-warn">${esc(c)}</span>`).join("")}
                </div>
                <div class="uc-meta">${esc(u.part)} · ${u.mainFlow.length} steps · ${u.edgeCases.length} edge cases</div>
              </article>
            `;
          }).join("")}
        </div>
      ` : `<div class="card empty-state">No use cases match your current filters.</div>`}
    `;
  }

  function renderRules() {
    return `
      <div class="page-header">
        <div class="eyebrow">Single Source of Truth</div>
        <h1>Core Rules &amp; Compliance Registry</h1>
        <p class="lead">Instead of repeating verification, escrow, commission, safeguarding, and Ghana statutory text across 40 tables, Dextro hoists them into 12 Core Rules and 9 Compliance Packs.</p>
      </div>

      <h2>Canonical Core Rules (R-01 to R-12)</h2>
      <div class="grid-2">
        ${DATA.coreRules.map(r => `
          <div class="card" id="rule-${esc(r.id)}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;">
              <span class="chip chip-ok">${esc(r.id)}</span>
              <span style="font-size:11.5px;color:var(--text-muted);font-weight:600;">${esc(r.category)}</span>
            </div>
            <h3>${esc(r.title)}</h3>
            <p style="font-size:13.5px;margin:0 0 8px;">${esc(r.summary)}</p>
            <p style="font-size:12.5px;color:var(--text-muted);margin:0 0 10px;">${esc(r.details)}</p>
            <div class="chips">
              ${r.appliesTo.map(renderUcChip).join("")}
            </div>
          </div>
        `).join("")}
      </div>

      <h2>Verification Tiers (Appendix A)</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Tier</th><th>Guarantee</th><th>Requirements</th></tr></thead>
          <tbody>
            ${DATA.appendices.verificationTiers.map(t => `
              <tr>
                <td><strong>${esc(t.tier)}</strong></td>
                <td>${esc(t.guarantee)}</td>
                <td>${esc(t.requires)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <h2>Canonical Compliance Packs (COMP-*)</h2>
      <div class="grid-2">
        ${DATA.compliancePacks.map(cp => {
          const users = DATA.useCases.filter(u => u.compliancePacks.includes(cp.id)).map(u => u.id);
          return `
            <div class="card" id="comp-${esc(cp.id)}">
              <div style="margin-bottom:6px;"><span class="chip chip-warn">${esc(cp.id)}</span></div>
              <h3>${esc(cp.title)}</h3>
              <ul class="list-clean" style="margin-bottom:10px;">
                ${cp.statutes.map(st => `<li>${esc(st)}</li>`).join("")}
              </ul>
              <div class="chips">${users.map(renderUcChip).join("")}</div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderCategories() {
    const archetypes = ["ALL", "Session", "Programme", "Appointment", "Custody Order", "Quoted Job"];
    const rows = DATA.appendices.categories.filter(c =>
      state.catFilter === "ALL" || c.archetype.toLowerCase().includes(state.catFilter.toLowerCase())
    );
    return `
      <div class="page-header">
        <div class="eyebrow">Appendix D · Coverage Matrix</div>
        <h1>14 Service Categories (A1–C2)</h1>
        <p class="lead">Maps every Education, Services, and Repairs category to its engagement archetype, delivery mode, price unit, verification tiers, and matching Job Offer pipeline.</p>
      </div>

      <div class="toolbar">
        ${archetypes.map(a => `
          <button type="button" class="btn ${state.catFilter === a ? "active" : ""}" data-cat-filter="${esc(a)}">${esc(a === "ALL" ? "All Archetypes" : a)}</button>
        `).join("")}
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Archetype</th>
              <th>Delivery</th>
              <th>Price Unit</th>
              <th>Tiers</th>
              <th>Use Cases</th>
              <th>Job Offer Role</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(c => {
              const ucIds = [...new Set((c.useCases.match(/\b\d{3}\b/g) || []).map(n => "UC-" + n))];
              return `
                <tr>
                  <td><strong>${esc(c.category)}</strong></td>
                  <td><span class="chip chip-accent">${esc(c.archetype)}</span></td>
                  <td>${esc(c.delivery)}</td>
                  <td>${esc(c.priceUnit)}</td>
                  <td><strong>${esc(c.tiers)}</strong></td>
                  <td><div class="chips">${ucIds.map(renderUcChip).join("")}</div></td>
                  <td>${esc(c.jobOffer)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderPricing() {
    const bands = DATA.appendices.priceBands;
    const c = state.calc;
    const selected = bands[c.bandIdx] || bands[0];
    const inBand = c.rate >= selected.min && c.rate <= selected.max;
    const riderInBand = c.riderRate >= 10 && c.riderRate <= 30;
    const labourGross = c.rate * c.units;
    const riderLegsGross = c.includeRider ? (c.pickupKm + c.returnKm) * c.riderRate : 0;
    const seekerTotal = labourGross + riderLegsGross + c.materials + c.tip;
    const providerComm = labourGross * 0.15;
    const riderComm = riderLegsGross * 0.15;
    const providerNet = labourGross - providerComm + c.materials + c.tip;
    const riderNet = riderLegsGross - riderComm;

    return `
      <div class="page-header">
        <div class="eyebrow">Appendix E · Live Escrow Model</div>
        <h1>Price Bands &amp; Commission Calculator</h1>
        <p class="lead">Commission (initial default: 15%) is always deducted from each earner's own share at release — never added on top of the Seeker's price, and never charged on pass-through materials or tips.</p>
      </div>

      <div class="calc-grid">
        <div class="card">
          <h3>Interactive Booking Calculator (GHS)</h3>
          <div class="field">
            <label for="calc-band">Category / Unit</label>
            <select id="calc-band" class="select">
              ${bands.map((b, i) => `<option value="${i}" ${i === c.bandIdx ? "selected" : ""}>${esc(b.category)} (GHS ${esc(b.band)})</option>`).join("")}
            </select>
          </div>
          <div class="grid-2">
            <div class="field">
              <label for="calc-rate">Provider Rate (GHS)</label>
              <input id="calc-rate" type="number" step="1" class="input" value="${c.rate}" />
              <div class="field-hint ${inBand ? "ok" : "err"}">
                ${inBand ? `✓ Inside band (${selected.min}–${selected.max} GHS)` : `✕ Out of band — must be ${selected.min}–${selected.max} GHS`}
              </div>
            </div>
            <div class="field">
              <label for="calc-units">Units (hours / kg / jobs / days)</label>
              <input id="calc-units" type="number" min="1" step="0.5" class="input" value="${c.units}" />
            </div>
          </div>

          <div class="field">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
              <input id="calc-rider-toggle" type="checkbox" ${c.includeRider ? "checked" : ""} />
              Include Custody Order Rider Legs (Pickup + Return)
            </label>
          </div>

          ${c.includeRider ? `
            <div class="grid-3">
              <div class="field">
                <label for="calc-pickup-km">Pickup km</label>
                <input id="calc-pickup-km" type="number" min="0" step="0.5" class="input" value="${c.pickupKm}" />
              </div>
              <div class="field">
                <label for="calc-return-km">Return km</label>
                <input id="calc-return-km" type="number" min="0" step="0.5" class="input" value="${c.returnKm}" />
              </div>
              <div class="field">
                <label for="calc-rider-rate">Rider GHS/km</label>
                <input id="calc-rider-rate" type="number" step="1" class="input" value="${c.riderRate}" />
                <div class="field-hint ${riderInBand ? "ok" : "err"}">${riderInBand ? "✓ 10–30 GHS/km" : "✕ Band: 10–30"}</div>
              </div>
            </div>
          ` : ""}

          <div class="grid-2">
            <div class="field">
              <label for="calc-materials">Pass-Through Materials (GHS, 0% fee)</label>
              <input id="calc-materials" type="number" min="0" step="1" class="input" value="${c.materials}" />
            </div>
            <div class="field">
              <label for="calc-tip">Optional Tip (GHS, 100% to Provider)</label>
              <input id="calc-tip" type="number" min="0" step="1" class="input" value="${c.tip}" />
            </div>
          </div>
        </div>

        <div class="card">
          <h3>Escrow &amp; Payout Breakdown</h3>
          <div class="breakdown-row"><span>Provider Labour (${c.units} × GHS ${c.rate})</span><span>GHS ${labourGross.toFixed(2)}</span></div>
          ${c.includeRider ? `<div class="breakdown-row"><span>Rider Legs (${(c.pickupKm + c.returnKm).toFixed(1)} km × GHS ${c.riderRate})</span><span>GHS ${riderLegsGross.toFixed(2)}</span></div>` : ""}
          <div class="breakdown-row"><span>Materials Pass-Through (receipts)</span><span>GHS ${c.materials.toFixed(2)}</span></div>
          <div class="breakdown-row"><span>Tip (0% commission)</span><span>GHS ${c.tip.toFixed(2)}</span></div>
          <div class="breakdown-row total"><span>Seeker Escrow Total</span><span>GHS ${seekerTotal.toFixed(2)}</span></div>

          <h3 style="margin-top:20px;">Net Release (15% Earner Commission)</h3>
          <div class="breakdown-row"><span>Provider Net Payout (incl. materials &amp; tip)</span><strong>GHS ${providerNet.toFixed(2)}</strong></div>
          ${c.includeRider ? `<div class="breakdown-row"><span>Rider Net Payout (leg-by-leg)</span><strong>GHS ${riderNet.toFixed(2)}</strong></div>` : ""}
          <div class="breakdown-row" style="color:var(--accent);"><span>Dextro Commission (15% of labour &amp; legs)</span><strong>GHS ${(providerComm + riderComm).toFixed(2)}</strong></div>
        </div>
      </div>

      <h2>Configured Price Bands (Appendix E)</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Category / Unit</th><th>Initial Band (GHS)</th><th>Notes</th><th>Status</th></tr></thead>
          <tbody>
            ${bands.map(b => `
              <tr>
                <td><strong>${esc(b.category)}</strong></td>
                <td style="font-variant-numeric:tabular-nums;">${esc(b.band)}</td>
                <td>${esc(b.notes)}</td>
                <td><span class="chip ${b.status.toLowerCase().includes("carried") ? "chip-ok" : "chip-warn"}">${esc(b.status)}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderArchitecture() {
    const tab = state.archTab;
    const states = ["Draft", "Funding", "Confirmed", "Scheduled", "In Progress", "Completed", "Disputed", "Closed"];
    let body = "";
    if (tab === "modules") {
      body = `
        <div class="card" style="margin-bottom:14px;">
          <h3>Unified Engagement State Machine (5 Archetypes)</h3>
          <div class="state-flow">
            ${states.map((st, i) => `<span class="state-pill">${esc(st)}</span>${i < states.length - 1 ? `<span class="state-arrow">→</span>` : ""}`).join("")}
          </div>
          <p style="font-size:13px;color:var(--text-muted);margin:6px 0 0;">
            Session, Programme, Appointment, Custody Order, and Quoted Job share this state machine with archetype-specific sub-states and release rules.
          </p>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Service Module</th><th>Responsibility</th></tr></thead>
            <tbody>
              ${DATA.appendices.architectureModules.map(m => `
                <tr><td><code>${esc(m.module)}</code></td><td>${esc(m.responsibility)}</td></tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <h2>Key Architectural Notes</h2>
        <div class="card"><ul class="list-clean">${DATA.appendices.architectureNotes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></div>
      `;
    } else if (tab === "crud") {
      body = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Entity</th><th>Create</th><th>Read</th><th>Update</th><th>Delete / Deactivate</th></tr></thead>
            <tbody>
              ${DATA.appendices.crudMatrix.map(r => `
                <tr>
                  <td><strong>${esc(r.entity)}</strong></td>
                  <td>${esc(r.create)}</td>
                  <td>${esc(r.read)}</td>
                  <td>${esc(r.update)}</td>
                  <td>${esc(r.delete)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (tab === "edge") {
      body = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Condition</th><th>Standard Response</th><th>Owner</th></tr></thead>
            <tbody>
              ${DATA.appendices.crossEdgeCases.map(ec => {
                const ucIds = [...new Set((ec.owner.match(/\b\d{3}\b/g) || []).map(n => "UC-" + n))];
                return `
                  <tr>
                    <td><strong>${esc(ec.condition)}</strong></td>
                    <td>${esc(ec.response)}</td>
                    <td><div class="chips">${ucIds.map(renderUcChip).join("") || esc(ec.owner)}</div></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else {
      body = `
        <div class="grid-2">
          ${DATA.appendices.glossary.map(g => `
            <div class="card" style="padding:14px 16px;">
              <h3>${esc(g.concept)}</h3>
              <p style="margin:0;font-size:13.5px;color:var(--text-muted);">${esc(g.definition)}</p>
            </div>
          `).join("")}
        </div>
      `;
    }

    return `
      <div class="page-header">
        <div class="eyebrow">Appendices B, C, F &amp; G</div>
        <h1>Architecture, Data Provenance &amp; Glossary</h1>
        <p class="lead">Go backend &amp; React/Next.js frontend module mapping, entity CRUD provenance, cross-cutting edge cases, and canonical platform terms.</p>
      </div>
      <div class="tabs">
        <button type="button" class="btn ${tab === "modules" ? "active" : ""}" data-arch-tab="modules">Modules &amp; State Machine</button>
        <button type="button" class="btn ${tab === "crud" ? "active" : ""}" data-arch-tab="crud">Entity CRUD Matrix (23)</button>
        <button type="button" class="btn ${tab === "edge" ? "active" : ""}" data-arch-tab="edge">Cross-Cutting Edge Cases (20)</button>
        <button type="button" class="btn ${tab === "glossary" ? "active" : ""}" data-arch-tab="glossary">Glossary (23)</button>
      </div>
      ${body}
    `;
  }

  function renderQuestions() {
    return `
      <div class="page-header">
        <div class="eyebrow">Appendix H · Pre-Launch Readiness</div>
        <h1>Assumptions, Open Questions &amp; Next Steps</h1>
        <p class="lead">Key legal, clinical, regulatory, pricing, and phasing assumptions requiring validation before production launch in Ghana.</p>
      </div>
      <div class="grid-2">
        ${DATA.appendices.openQuestions.map(q => {
          const dot = q.indexOf(".");
          const title = dot > 0 && dot < 40 ? q.slice(0, dot) : "Assumption";
          const rest = dot > 0 && dot < 40 ? q.slice(dot + 1).trim() : q;
          return `
            <div class="card">
              <div class="eyebrow">${esc(title)}</div>
              <p style="margin:4px 0 0;font-size:13.5px;">${esc(rest)}</p>
            </div>
          `;
        }).join("")}
      </div>
      <div class="card" style="margin-top:18px;">
        <h3>Export Full Deduplicated Specification</h3>
        <p style="margin:0 0 12px;font-size:13.5px;color:var(--text-muted);">Download the clean, redundancy-free Markdown specification containing all 40 use cases, 12 core rules, 9 compliance packs, and appendices.</p>
        <a class="btn btn-primary" href="./Dextro_Use_Case_Specification_v1_0_Deduplicated.md" download>Download Dextro_Use_Case_Specification_v1_0_Deduplicated.md</a>
      </div>
    `;
  }

  function render() {
    updateNavHighlight();
    if (state.view === "overview") viewRoot.innerHTML = renderOverview();
    else if (state.view === "use-cases") viewRoot.innerHTML = renderUseCases();
    else if (state.view === "rules") viewRoot.innerHTML = renderRules();
    else if (state.view === "categories") viewRoot.innerHTML = renderCategories();
    else if (state.view === "pricing") viewRoot.innerHTML = renderPricing();
    else if (state.view === "architecture") viewRoot.innerHTML = renderArchitecture();
    else if (state.view === "questions") viewRoot.innerHTML = renderQuestions();
    bindViewEvents();
  }

  function ucToMarkdown(u) {
    return [
      `# ${u.id} — ${u.title}`,
      `**Part:** ${u.part} (${u.partTitle}) | **Module:** \`${u.module}\` | **Primary Actor:** ${u.primaryActor}`,
      `**Core Rules:** ${u.coreRules.join(", ") || "—"} | **Compliance:** ${u.compliancePacks.join(", ") || "—"}`,
      "",
      `**Purpose:** ${u.purpose}`,
      "",
      `**Trigger:** ${u.trigger}`,
      "",
      "## Pre-Conditions", ...u.preconditions.map(x => `- ${x}`), "",
      "## Success Guarantees", ...u.successGuarantees.map(x => `- ${x}`), "",
      "## Minimal Guarantees", ...u.minimalGuarantees.map(x => `- ${x}`), "",
      "## Main Success Scenario", ...u.mainFlow.map(s => `${s.step}. ${s.action}`), "",
      "## Alternative & Exception Flows", ...u.altFlows.map(a => `- **${a.label}:** ${a.detail}`), "",
      "## Edge Cases", ...u.edgeCases.map(e => `- **${e.condition}:** ${e.response}`),
    ].join("\n");
  }

  function bindViewEvents() {
    viewRoot.querySelectorAll("[data-open-uc]").forEach(el => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-toggle-bookmark]")) return;
        navigate("use-cases", el.dataset.openUc);
      });
    });

    viewRoot.querySelectorAll("[data-toggle-bookmark]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.toggleBookmark;
        if (state.bookmarks.has(id)) {
          state.bookmarks.delete(id);
          showToast(`Removed ${id} from saved`);
        } else {
          state.bookmarks.add(id);
          showToast(`Saved ${id}`);
        }
        saveBookmarks();
        render();
      });
    });

    const back = viewRoot.querySelector("[data-back-list]");
    if (back) back.addEventListener("click", () => navigate("use-cases", null));

    const copyMd = document.getElementById("copy-md-btn");
    if (copyMd && state.ucId) {
      copyMd.addEventListener("click", () => {
        const u = ucById(state.ucId);
        navigator.clipboard?.writeText(ucToMarkdown(u)).then(() => showToast(`Copied ${u.id} Markdown`));
      });
    }

    const copyLink = document.getElementById("copy-link-btn");
    if (copyLink && state.ucId) {
      copyLink.addEventListener("click", () => {
        navigator.clipboard?.writeText(location.href).then(() => showToast("Deep link copied"));
      });
    }

    viewRoot.querySelectorAll("[data-goto-rule]").forEach(btn => {
      btn.addEventListener("click", () => {
        navigate("rules");
        setTimeout(() => document.getElementById(`rule-${btn.dataset.gotoRule}`)?.scrollIntoView({ behavior: "smooth" }), 50);
      });
    });
    viewRoot.querySelectorAll("[data-goto-comp]").forEach(btn => {
      btn.addEventListener("click", () => {
        navigate("rules");
        setTimeout(() => document.getElementById(`comp-${btn.dataset.gotoComp}`)?.scrollIntoView({ behavior: "smooth" }), 50);
      });
    });

    const ucSearch = document.getElementById("uc-search");
    if (ucSearch) {
      ucSearch.addEventListener("input", () => {
        const pos = ucSearch.selectionStart;
        state.search = ucSearch.value;
        render();
        const next = document.getElementById("uc-search");
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }
    const pf = document.getElementById("part-filter");
    if (pf) pf.addEventListener("change", () => { state.partFilter = pf.value; render(); });
    const mf = document.getElementById("module-filter");
    if (mf) mf.addEventListener("change", () => { state.moduleFilter = mf.value; render(); });
    const rf = document.getElementById("rule-filter");
    if (rf) rf.addEventListener("change", () => { state.ruleFilter = rf.value; render(); });
    const sb = document.getElementById("saved-only-btn");
    if (sb) sb.addEventListener("click", () => { state.savedOnly = !state.savedOnly; render(); });

    viewRoot.querySelectorAll("[data-cat-filter]").forEach(btn => {
      btn.addEventListener("click", () => { state.catFilter = btn.dataset.catFilter; render(); });
    });

    viewRoot.querySelectorAll("[data-arch-tab]").forEach(btn => {
      btn.addEventListener("click", () => { state.archTab = btn.dataset.archTab; render(); });
    });

    // Calculator bindings
    const cBand = document.getElementById("calc-band");
    if (cBand) {
      cBand.addEventListener("change", () => {
        const idx = parseInt(cBand.value, 10) || 0;
        const b = DATA.appendices.priceBands[idx];
        state.calc.bandIdx = idx;
        state.calc.rate = Math.round((b.min + b.max) / 2);
        render();
      });
      const numBind = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("change", () => {
          state.calc[key] = Math.max(0, parseFloat(el.value) || 0);
          render();
        });
      };
      numBind("calc-rate", "rate");
      numBind("calc-units", "units");
      numBind("calc-pickup-km", "pickupKm");
      numBind("calc-return-km", "returnKm");
      numBind("calc-rider-rate", "riderRate");
      numBind("calc-materials", "materials");
      numBind("calc-tip", "tip");
      const rt = document.getElementById("calc-rider-toggle");
      if (rt) rt.addEventListener("change", () => { state.calc.includeRider = rt.checked; render(); });
    }
  }

  // Global bindings
  navList.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => navigate(btn.dataset.view, null));
  });

  document.getElementById("quick-search-btn")?.addEventListener("click", () => {
    navigate("use-cases", null);
    setTimeout(() => document.getElementById("uc-search")?.focus(), 40);
  });

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
  document.getElementById("theme-toggle-mobile")?.addEventListener("click", () => {
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  document.getElementById("menu-toggle")?.addEventListener("click", () => {
    sidebar.classList.add("open");
    backdrop.classList.add("open");
  });
  document.getElementById("sidebar-close")?.addEventListener("click", closeMobileNav);
  backdrop?.addEventListener("click", closeMobileNav);

  window.addEventListener("keydown", (e) => {
    if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      navigate("use-cases", null);
      setTimeout(() => document.getElementById("uc-search")?.focus(), 40);
    }
  });

  window.addEventListener("hashchange", () => { parseHash(); render(); });

  initTheme();
  parseHash();
  render();
})();
