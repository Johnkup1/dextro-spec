// Dextrosoft OÜ — RBAC Session & Demo Auth Module
// NOTE: On static GitHub Pages this enforces role-based UI gating using localStorage.
// For production server-enforced RBAC & cross-device sync, connect supabase-schema.sql.

(function () {
  'use strict';

  const SESSION_KEY = 'dextrosoft_auth_session_v1';
  const USERS_KEY = 'dextrosoft_auth_users_v1';

  const DEFAULT_USERS = [
    { email: 'admin@dextrosoft.eu', pass: 'Admin2027!', role: 'admin', name: 'Dextrosoft Admin' },
    { email: 'agent@dextrosoft.eu', pass: 'Agent2027!', role: 'agent', name: 'Kwame Mensah' },
    { email: 'user@dextrosoft.eu',  pass: 'User2027!',  role: 'seeker', name: 'Ama Boateng' }
  ];

  function getUsers() {
    try {
      const extra = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
      return [...DEFAULT_USERS, ...extra];
    } catch {
      return [...DEFAULT_USERS];
    }
  }

  function getSession() {
    try {
      const s = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      return s && s.email && s.role ? s : null;
    } catch {
      return null;
    }
  }

  function setSession(user) {
    const s = { email: user.email, role: user.role, name: user.name, ts: Date.now() };
    localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    return s;
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  function login(email, pass) {
    const e = String(email || '').trim().toLowerCase();
    const u = getUsers().find((x) => x.email.toLowerCase() === e && x.pass === pass);
    if (!u) return { ok: false, error: 'Invalid email or password.' };
    return { ok: true, session: setSession(u) };
  }

  // Self-registration NEVER allows creating an admin account
  function register(name, email, pass, role) {
    const safeRole = role === 'agent' ? 'agent' : 'seeker';
    const e = String(email || '').trim().toLowerCase();
    const n = String(name || '').trim();
    if (!n || !e || String(pass || '').length < 6) {
      return { ok: false, error: 'Enter name, valid email, and password (6+ chars).' };
    }
    if (getUsers().some((x) => x.email.toLowerCase() === e)) {
      return { ok: false, error: 'Account already exists. Sign in instead.' };
    }
    try {
      const extra = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
      extra.push({ email: e, pass, role: safeRole, name: n });
      localStorage.setItem(USERS_KEY, JSON.stringify(extra));
    } catch {}
    return { ok: true, session: setSession({ email: e, role: safeRole, name: n }) };
  }

  function renderLoginScreen(targetEl, opts = {}) {
    const adminOnly = Boolean(opts.adminOnly);
    const subtitle = adminOnly
      ? 'Restricted — Dextrosoft OÜ Admin Sign-In Required'
      : 'Sign in to book services or join as a verified Agent';

    targetEl.innerHTML = `
      <div class="auth-wrap">
        <div class="card auth-card">
          <div style="text-align:center;margin-bottom:12px;">
            <img src="./icons/logo.png" alt="Dextrosoft OÜ" class="auth-logo" />
            <h1 class="auth-title">${adminOnly ? 'Admin Console Sign-In' : 'Welcome to Dextrosoft OÜ'}</h1>
            <p class="card-sub">${subtitle}</p>
          </div>

          ${opts.deniedMsg ? `<div class="note-box" style="background:var(--danger-soft);color:var(--danger);margin-bottom:10px;">${opts.deniedMsg}</div>` : ''}

          <div id="auth-error" class="note-box" style="background:var(--danger-soft);color:var(--danger);margin-bottom:10px;" hidden></div>

          <form id="auth-login-form" class="form-grid">
            <div class="form-field full">
              <label for="auth-email">Email</label>
              <input id="auth-email" type="email" required autocomplete="username" placeholder="${adminOnly ? 'admin@dextrosoft.eu' : 'you@example.com'}" />
            </div>
            <div class="form-field full">
              <label for="auth-pass">Password</label>
              <input id="auth-pass" type="password" required autocomplete="current-password" placeholder="••••••" />
            </div>
            <div class="form-field full">
              <button type="submit" class="btn btn-primary" style="width:100%;">Sign In</button>
            </div>
          </form>

          ${!adminOnly ? `
            <div style="text-align:center;margin:10px 0 6px;font-size:11.5px;color:var(--text-muted);">— or create a new user/agent account —</div>
            <form id="auth-reg-form" class="form-grid" hidden>
              <div class="form-field full"><label>Full Name</label><input id="reg-name" required placeholder="Your full name" /></div>
              <div class="form-field full"><label>Email</label><input id="reg-email" type="email" required placeholder="you@example.com" /></div>
              <div class="form-field full"><label>Password (6+ chars)</label><input id="reg-pass" type="password" required minlength="6" /></div>
              <div class="form-field full">
                <label>Account Type (Admin cannot be self-assigned)</label>
                <select id="reg-role">
                  <option value="seeker">Seeker (Book Services)</option>
                  <option value="agent">Agent / Partner (Offer Services)</option>
                </select>
              </div>
              <div class="form-field full"><button type="submit" class="btn btn-ok" style="width:100%;">Create Account</button></div>
            </form>
            <button type="button" id="toggle-reg-btn" class="btn btn-secondary btn-sm" style="width:100%;">Create Account</button>
          ` : `
            <a href="./index.html" class="btn btn-secondary btn-sm" style="width:100%;margin-top:8px;text-decoration:none;display:flex;">← Back to User App</a>
          `}

          <div class="demo-creds">
            <div style="font-weight:800;margin-bottom:4px;">Test Accounts (Tap to Fill)</div>
            ${adminOnly ? `
              <button type="button" class="cred-btn" data-fill="admin@dextrosoft.eu|Admin2027!"><strong>Admin:</strong> admin@dextrosoft.eu / Admin2027!</button>
            ` : `
              <button type="button" class="cred-btn" data-fill="user@dextrosoft.eu|User2027!"><strong>Seeker (User):</strong> user@dextrosoft.eu / User2027!</button>
              <button type="button" class="cred-btn" data-fill="agent@dextrosoft.eu|Agent2027!"><strong>Agent (Partner):</strong> agent@dextrosoft.eu / Agent2027!</button>
              <button type="button" class="cred-btn" data-fill="admin@dextrosoft.eu|Admin2027!"><strong>Admin:</strong> admin@dextrosoft.eu / Admin2027!</button>
            `}
          </div>
          <p class="card-sub" style="margin-top:10px;font-size:10.5px;text-align:center;">
            Prototype notice: Login runs locally in this browser. Deploy <code>supabase-schema.sql</code> for server-enforced RBAC &amp; cross-device sync.
          </p>
        </div>
      </div>
    `;

    const errEl = targetEl.querySelector('#auth-error');
    const showErr = (m) => { if (errEl) { errEl.textContent = m; errEl.hidden = false; } };

    targetEl.querySelectorAll('[data-fill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [e, p] = btn.dataset.fill.split('|');
        targetEl.querySelector('#auth-email').value = e;
        targetEl.querySelector('#auth-pass').value = p;
      });
    });

    targetEl.querySelector('#auth-login-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const res = login(targetEl.querySelector('#auth-email').value, targetEl.querySelector('#auth-pass').value);
      if (!res.ok) return showErr(res.error);
      if (adminOnly && res.session.role !== 'admin') {
        logout();
        return showErr('Access denied: This account does not have Admin privileges.');
      }
      if (!adminOnly && res.session.role === 'admin') {
        window.location.href = './admin.html';
        return;
      }
      if (typeof opts.onSuccess === 'function') opts.onSuccess(res.session);
    });

    const toggleBtn = targetEl.querySelector('#toggle-reg-btn');
    const regForm = targetEl.querySelector('#auth-reg-form');
    toggleBtn?.addEventListener('click', () => {
      const showing = !regForm.hidden;
      regForm.hidden = showing;
      toggleBtn.textContent = showing ? 'Create Account' : 'Back to Sign In';
    });

    regForm?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const res = register(
        targetEl.querySelector('#reg-name').value,
        targetEl.querySelector('#reg-email').value,
        targetEl.querySelector('#reg-pass').value,
        targetEl.querySelector('#reg-role').value
      );
      if (!res.ok) return showErr(res.error);
      if (typeof opts.onSuccess === 'function') opts.onSuccess(res.session);
    });
  }

  window.DEXTRO_AUTH = { getSession, logout, login, register, renderLoginScreen };
})();
