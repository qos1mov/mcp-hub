
window.addEventListener("message", (ev) => {
  if (ev?.data?.type === "mcp-hub-oauth-connected") {
    loadAccount().catch(() => {});
  }
});

async function startConnectorOAuth(id) {
  try {
    const data = await authApi(`/api/account/${state.accountId}/connectors/${id}/oauth/start`, {
      method: "POST",
      body: "{}",
    });
    if (data?.authorizeUrl) {
      const win = window.open(data.authorizeUrl, "mcpHubOAuth", "width=540,height=720");
      if (!win || win.closed) {
        openModal("OAuth 2.1 Ulanish", `
          <p class="hint" style="margin-top:0">Brauzer popup oynani blokladi. Quyidagi tugma orqali OAuth ruxsat sahifasini oching:</p>
          <div style="margin-top:16px;display:flex;gap:10px;justify-content:flex-end">
            <a class="primary" href="${escapeHtml(data.authorizeUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;padding:10px 18px;border-radius:0px;text-decoration:none;font-weight:600">
              ${icon("link")} OAuth sahifasini ochish
            </a>
          </div>
        `);
      }
    }
  } catch (err) {
    toast(err.message || "OAuth boshlashda xatolik", "err");
  }
}

/**
 * MCP Hub Frontend Application — Timeless Dark Developer Edition
 * 4-Tab Architecture (Connectors, Live Playground / Inspector, Endpoints & Clients, OAuth Tokens & Security)
 */

const $ = (id) => document.getElementById(id);

const ICONS = {
  check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  edit: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>`,
  tools: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  play: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  gear: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  refresh: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
  save: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  alert: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  search: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  chevronDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  chevronUp: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,
  power: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>`,
  user: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  key: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-1.5 1.5L14 9l-3 3-2 2-3 3 2 2 3-3 2-2 3.5-3.5a5.5 5.5 0 1 0-7.78-7.78z"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>`,
  logout: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  link: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  code: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  list: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  terminal: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  shield: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  spinner: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" class="spin"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>`
};

function icon(name) {
  return ICONS[name] || "";
}

const VALID_TABS = ["connectors", "playground", "endpoints", "security"];

function parseHashTab() {
  const raw = String(location.hash || "").replace(/^#\/?/, "").split("?")[0].trim().toLowerCase();
  return VALID_TABS.includes(raw) ? raw : "connectors";
}

const state = {
  accountId: localStorage.getItem("hub_accountId") || "",
  password: localStorage.getItem("hub_password") || "",
  mcpKey: localStorage.getItem("hub_mcpKey") || "",
  username: localStorage.getItem("hub_username") || "",
  account: null,
  authTab: "login",
  activeTab: parseHashTab(),
  oauthTokens: [],
  playground: {
    connectorId: "",
    toolsByConnector: {},
    selectedTool: "",
    argsJson: "{}",
    lastRequest: null,
    lastResponse: null,
    lastStatus: null,
    lastLatencyMs: null,
    lastOk: null,
    running: false,
  },
  endpointClientTab: "claude",
};

const oauthContext = {
  active: false,
  status: "idle",
  params: null,
  clientName: "",
  error: "",
};

function isOAuthRoute() {
  return location.pathname === "/oauth/authorize" || location.pathname === "/oauth/authorize/";
}

function buildOAuthRedirectUrl(redirectUri, extraParams = {}) {
  const u = new URL(redirectUri);
  for (const [k, v] of Object.entries(extraParams)) {
    if (v !== undefined && v !== null && String(v) !== "") {
      u.searchParams.set(k, String(v));
    }
  }
  return u.toString();
}

let toastTimer;
function toast(text, type = "") {
  const el = $("toast");
  const iconMarkup = type === "ok" ? icon("check") : type === "err" ? icon("alert") : "";
  el.innerHTML = `${iconMarkup}<span>${escapeHtml(text)}</span>`;
  el.className = "toast-wrap show" + (type ? " " + type : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = "toast-wrap"; }, 3200);
}

async function copyText(text, label = "Buferga nusxalandi") {
  try {
    await navigator.clipboard.writeText(text);
    toast(label, "ok");
  } catch {
    toast("Nusxalashda xatolik", "err");
  }
}

function saveSession() {
  localStorage.setItem("hub_accountId", state.accountId);
  localStorage.setItem("hub_password", state.password);
  localStorage.setItem("hub_mcpKey", state.mcpKey);
  localStorage.setItem("hub_username", state.username);
}

function getOAuthParams() {
  if (!isOAuthRoute()) return null;
  const sp = new URLSearchParams(location.search);
  const client_id = (sp.get("client_id") || "").trim();
  const redirect_uri = (sp.get("redirect_uri") || "").trim();
  if (!client_id || !redirect_uri) return null;
  return {
    client_id,
    redirect_uri,
    response_type: (sp.get("response_type") || "code").trim(),
    code_challenge: (sp.get("code_challenge") || "").trim(),
    code_challenge_method: (sp.get("code_challenge_method") || "S256").trim(),
    state: sp.get("state") || "",
    scope: sp.get("scope") || "mcp",
    resource: sp.get("resource") || "",
  };
}

function renderOAuthStatusCard(title, message, { isError = false, showActions = false } = {}) {
  $("auth").hidden = false;
  $("dashboard").hidden = true;
  $("auth").innerHTML = `
    <div class="auth-container">
      <div class="card-title" style="margin-bottom:10px;color:${isError ? "var(--red)" : "var(--accent)"}">
        ${isError ? icon("alert") : icon("spinner")} ${escapeHtml(title)}
      </div>
      <p class="hint" style="margin:0;line-height:1.6">${escapeHtml(message)}</p>
      ${showActions ? `
        <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap">
          ${oauthContext.params?.redirect_uri ? `
            <button class="ghost" id="oauth-deny-err" style="flex:1">Ilovaga qaytish</button>
          ` : ""}
          <button class="primary" id="oauth-go-home" style="flex:1">Bosh sahifaga o'tish</button>
        </div>
      ` : ""}
    </div>
  `;
  $("oauth-deny-err")?.addEventListener("click", () => {
    try {
      const target = buildOAuthRedirectUrl(oauthContext.params.redirect_uri, {
        error: "access_denied",
        state: oauthContext.params.state,
      });
      location.replace(target);
    } catch {
      location.href = "/";
    }
  });
  $("oauth-go-home")?.addEventListener("click", () => {
    location.href = "/";
  });
}

async function verifyOAuthRequest() {
  if (!isOAuthRoute()) return false;
  oauthContext.active = true;
  const params = getOAuthParams();
  oauthContext.params = params;
  if (!params) {
    oauthContext.status = "error";
    oauthContext.error = "OAuth parametrlari yetishmayapti (client_id yoki redirect_uri yo'q).";
    return false;
  }
  if (params.response_type !== "code" || params.code_challenge_method !== "S256" || !params.code_challenge) {
    oauthContext.status = "error";
    oauthContext.error = "Noto'g'ri OAuth parametrlari (response_type=code va PKCE S256 majburiy).";
    return false;
  }
  try {
    const res = await api(
      `/api/oauth/client?client_id=${encodeURIComponent(params.client_id)}&redirect_uri=${encodeURIComponent(params.redirect_uri)}`
    );
    if (!res.valid) {
      oauthContext.status = "error";
      oauthContext.error = res.error_description || res.error || "OAuth client tasdiqlanmadi.";
      return false;
    }
    oauthContext.clientName = res.client_name || "AI Ilova";
    oauthContext.status = "ready";
    return true;
  } catch (err) {
    oauthContext.status = "error";
    oauthContext.error = err.message || "OAuth clientni tekshirib bo'lmadi.";
    return false;
  }
}

async function maybeCompleteOAuth() {
  if (!isOAuthRoute()) return false;
  if (oauthContext.status === "error") {
    renderOAuthStatusCard("OAuth ulanish xatosi", oauthContext.error, { isError: true, showActions: true });
    return true;
  }
  const oauth = oauthContext.params || getOAuthParams();
  if (!oauth || !state.username || !state.password) return false;

  oauthContext.status = "approving";
  renderOAuthStatusCard(
    `${oauthContext.clientName || "AI ilova"} bilan ulanmoqda...`,
    `@${state.username} hisobi orqali OAuth 2.1 ruxsati berilmoqda va ilovaga qaytarilmoqda.`
  );

  const ttlEl = $("oauth-ttl");
  const ttlSeconds = ttlEl ? Number(ttlEl.value) : 86400;
  const res = await api("/api/oauth/authorize-approve", {
    method: "POST",
    body: JSON.stringify({
      username: state.username,
      password: state.password,
      ttl_seconds: ttlSeconds,
      ...oauth,
    }),
  });
  const targetUrl =
    res.redirectUrl ||
    (res.code ? buildOAuthRedirectUrl(oauth.redirect_uri, { code: res.code, state: oauth.state }) : "");
  if (targetUrl) {
    renderOAuthStatusCard("Muvaffaqiyatli ulandi!", "Ilovaga qaytarilmoqda...");
    location.replace(targetUrl);
    return true;
  }
  throw new Error("OAuth ruxsat kodi olinmadi.");
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function logout() {
  state.account = null;
  state.password = "";
  state.accountId = "";
  state.username = "";
  state.mcpKey = "";
  state.oauthTokens = [];
  clearSession();
  if ($("top-actions")) $("top-actions").innerHTML = "";
  $("hero-section")?.classList.remove("hidden-on-dash");
  if ($("dashboard")) {
    $("dashboard").hidden = true;
    $("dashboard").innerHTML = "";
  }
  if ($("auth")) $("auth").hidden = false;
  renderAuth();
}

function closeModal() {
  document.querySelectorAll(".modal-backdrop").forEach((el) => el.remove());
}

function openModal(title, bodyHtml, isLarge = false) {
  closeModal();
  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `
    <div class="modal ${isLarge ? "modal-lg" : ""}" role="dialog" aria-modal="true">
      <div class="modal-head">
        <div class="modal-title">${escapeHtml(title)}</div>
        <button type="button" class="secondary small" id="modal-close-x" aria-label="Yopish">${icon("x")}</button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
    </div>
  `;
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.body.appendChild(backdrop);
  $("modal-close-x")?.addEventListener("click", closeModal);
}

async function doLogin() {
  const username = ($("login-user")?.value || "").trim();
  const password = $("login-pass")?.value || "";
  if (!username || !password) return toast("Username va parolni kiriting", "err");
  const btn = $("login");
  if (btn) btn.disabled = true;
  try {
    const res = await api("/api/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
    state.accountId = res.accountId;
    state.username = res.username || username;
    state.password = password;
    state.mcpKey = res.mcpKey || "";
    saveSession();
    if (isOAuthRoute()) {
      await maybeCompleteOAuth();
      return;
    }
    await loadAccount();
    toast("Muvaffaqiyatli kirdingiz", "ok");
  } catch (err) {
    toast(err.message || "Kirishda xatolik", "err");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function registerAccount() {
  const username = ($("reg-user")?.value || "").trim();
  const password = $("reg-pass")?.value || "";
  if (!username || !password) return toast("Username va parolni kiriting", "err");
  const btn = $("create");
  if (btn) btn.disabled = true;
  try {
    const res = await api("/api/register", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
    state.accountId = res.accountId;
    state.username = res.username || username;
    state.password = password;
    state.mcpKey = res.mcpKey || "";
    saveSession();
    if (isOAuthRoute()) {
      await maybeCompleteOAuth();
      return;
    }
    await loadAccount();
    toast("Yangi hisob yaratildi", "ok");
  } catch (err) {
    toast(err.message || "Ro'yxatdan o'tishda xatolik", "err");
  } finally {
    if (btn) btn.disabled = false;
  }
}

function renderOAuthAuthorize() {
  if (oauthContext.status === "error") {
    renderOAuthStatusCard("OAuth ulanish xatosi", oauthContext.error, { isError: true, showActions: true });
    return;
  }
  $("auth").hidden = false;
  $("dashboard").hidden = true;
  $("hero-section")?.classList.remove("hidden-on-dash");
  $("auth").innerHTML = `
    <div class="auth-container">
      <div class="card-title" style="margin-bottom:10px;color:var(--emerald)">
        ${icon("link")} OAuth 2.1 Ruxsatni Tasdiqlash
      </div>
      <p class="hint" style="margin:0 0 14px;line-height:1.6">
        <strong>${escapeHtml(oauthContext.clientName || "AI ilova")}</strong> sizning <strong>@${escapeHtml(state.username)}</strong> MCP Hub hisobingizdagi toollarga ulanish uchun ruxsat so'ramoqda.
      </p>
      <label for="oauth-ttl">Token amal qilish muddati</label>
      <select id="oauth-ttl" style="margin-bottom:16px">
        <option value="86400" selected>1 kun (24 soat)</option>
        <option value="604800">7 kun</option>
        <option value="2592000">30 kun</option>
        <option value="3600">1 soat</option>
      </select>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button type="button" class="secondary" id="oauth-deny-btn" style="flex:1">Rad etish</button>
        <button type="button" class="primary" id="oauth-approve-btn" style="flex:1">${icon("check")} Approve</button>
      </div>
    </div>
  `;
  $("oauth-deny-btn")?.addEventListener("click", () => {
    if (!oauthContext.params?.redirect_uri) return;
    location.replace(buildOAuthRedirectUrl(oauthContext.params.redirect_uri, {
      error: "access_denied",
      state: oauthContext.params.state,
    }));
  });
  $("oauth-approve-btn")?.addEventListener("click", async () => {
    try {
      await maybeCompleteOAuth();
    } catch (err) {
      renderOAuthStatusCard("OAuth xatosi", err.message || "Ruxsat berilmadi", { isError: true, showActions: true });
    }
  });
}

function clearSession() {
  ["hub_accountId","hub_password","hub_mcpKey","hub_username"].forEach(k => localStorage.removeItem(k));
}

function mcpUrl() {
  return `${location.origin}/mcp/`;
}

async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Xato ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

async function authApi(path, options = {}) {
  let body = {};
  if (options.body) { try { body = JSON.parse(options.body); } catch {} }
  body._password = state.password;
  body.password = state.password;
  const headers = { ...(options.headers || {}) };
  if (state.password) {
    headers.Authorization = `Bearer ${state.password}`;
  }
  return api(path, { ...options, headers, body: JSON.stringify(body) });
}

function renderTopActions() {
  $("top-actions").innerHTML = `
    <span class="user-badge">${icon("user")} @${escapeHtml(state.username)}</span>
    <button class="ghost" id="logout" style="padding:6px 12px;font-size:12.5px">
      ${icon("logout")} Chiqish
    </button>
  `;
  $("logout").onclick = () => {
    state.account = null; state.password = ""; state.accountId = "";
    state.username = ""; state.mcpKey = "";
    clearSession();
    $("top-actions").innerHTML = "";
    $("hero-section")?.classList.remove("hidden-on-dash");
    renderAuth();
  };
}

function renderAuth() {
  if (isOAuthRoute() && oauthContext.status === "error") {
    renderOAuthStatusCard("OAuth ulanish xatosi", oauthContext.error, { isError: true, showActions: true });
    return;
  }
  $("auth").hidden = false;
  $("dashboard").hidden = true;
  $("hero-section")?.classList.remove("hidden-on-dash");
  const oauthBanner = isOAuthRoute() && oauthContext.status === "ready" ? `
    <div style="margin-bottom:16px;padding:12px 14px;border-radius:0px;background:var(--accent-dim);border:1px solid rgba(16,185,129,0.32);font-size:13px;line-height:1.5">
      <div style="font-weight:700;color:var(--accent);display:flex;align-items:center;gap:6px;margin-bottom:4px">
        ${icon("link")} OAuth 2.1 Ruxsat So'rovi
      </div>
      <div><strong>${escapeHtml(oauthContext.clientName)}</strong> ilovasi MCP Hub hisobingizga ulanmoqchi. Davom etish uchun hisobingizga kiring yoki yangi hisob oching.</div>
      <div style="margin-top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <select id="oauth-ttl" style="flex:1;min-width:150px;padding:6px 10px;font-size:12px">
          <option value="86400" selected>Token muddati: 1 kun</option>
          <option value="604800">Token muddati: 7 kun</option>
          <option value="2592000">Token muddati: 30 kun</option>
          <option value="3600">Token muddati: 1 soat</option>
        </select>
        <button type="button" class="ghost" id="oauth-deny-btn" style="padding:6px 12px;font-size:12px">Rad etish</button>
      </div>
    </div>
  ` : "";

  $("auth").innerHTML = `
    <div class="auth-container">
      ${oauthBanner}
      <div class="auth-tabs">
        <button class="auth-tab-btn ${state.authTab === 'login' ? 'active' : ''}" id="tab-login-btn">
          ${icon("user")} Kirish
        </button>
        <button class="auth-tab-btn ${state.authTab === 'register' ? 'active' : ''}" id="tab-register-btn">
          ${icon("plus")} Ro'yxatdan o'tish
        </button>
      </div>

      <div id="auth-login-panel" style="${state.authTab === 'login' ? '' : 'display:none;'}">
        <label>Username</label>
        <div class="input-with-icon">
          <span class="input-icon">${icon("user")}</span>
          <input id="login-user" value="${escapeHtml(state.username)}" placeholder="username" autocomplete="username" />
        </div>

        <label>Parol</label>
        <div class="input-with-icon">
          <span class="input-icon">${icon("key")}</span>
          <input id="login-pass" type="password" value="${escapeHtml(state.password)}" placeholder="••••••••" autocomplete="current-password" />
        </div>

        <div style="margin-top:20px">
          <button class="primary" id="login" style="width:100%;padding:11px">
            Kirish ${icon("play")}
          </button>
        </div>
      </div>

      <div id="auth-register-panel" style="${state.authTab === 'register' ? '' : 'display:none;'}">
        <label>Username tanlang</label>
        <div class="input-with-icon">
          <span class="input-icon">${icon("user")}</span>
          <input id="reg-user" placeholder="masalan: ali_dev" autocomplete="username" />
        </div>

        <label>Parol o'rnating</label>
        <div class="input-with-icon">
          <span class="input-icon">${icon("key")}</span>
          <input id="reg-pass" type="password" placeholder="kuchli parol kiriting" autocomplete="new-password" />
        </div>

        <div style="margin-top:20px">
          <button class="ok" id="create" style="width:100%;padding:11px">
            ${icon("plus")} Yangi hisob ochish
          </button>
        </div>
      </div>
    </div>
  `;

  $("tab-login-btn").onclick = () => {
    state.authTab = "login";
    renderAuth();
    $("login-user")?.focus();
  };

  $("tab-register-btn").onclick = () => {
    state.authTab = "register";
    renderAuth();
    $("reg-user")?.focus();
  };

  $("oauth-deny-btn")?.addEventListener("click", () => {
    if (!oauthContext.params?.redirect_uri) return;
    location.replace(buildOAuthRedirectUrl(oauthContext.params.redirect_uri, {
      error: "access_denied",
      state: oauthContext.params.state,
    }));
  });

  $("login")?.addEventListener("click", doLogin);
  $("create")?.addEventListener("click", registerAccount);

  ["login-user","login-pass"].forEach(id => {
    $(id)?.addEventListener("keydown", e => { if (e.key === "Enter") doLogin(); });
  });
  ["reg-user","reg-pass"].forEach(id => {
    $(id)?.addEventListener("keydown", e => { if (e.key === "Enter") registerAccount(); });
  });
}

function setActiveTab(tabId, updateHash = true) {
  if (!VALID_TABS.includes(tabId)) return;
  state.activeTab = tabId;
  if (updateHash && location.hash !== `#${tabId}`) {
    history.replaceState(null, "", `#${tabId}`);
  }
  renderDash();
}

window.addEventListener("hashchange", () => {
  if (!state.account) return;
  const next = parseHashTab();
  if (next !== state.activeTab) {
    state.activeTab = next;
    renderDash();
  }
});

function getHubPublicMcpUrl() {
  return `${location.origin}/mcp/`;
}

function getSampleValueFromSchema(propSchema) {
  if (!propSchema || typeof propSchema !== "object") return "";
  if (propSchema.default !== undefined) return propSchema.default;
  if (Array.isArray(propSchema.enum) && propSchema.enum.length > 0) return propSchema.enum[0];
  const t = Array.isArray(propSchema.type) ? propSchema.type[0] : propSchema.type;
  if (t === "number" || t === "integer") return 0;
  if (t === "boolean") return false;
  if (t === "array") return [];
  if (t === "object") return {};
  return "";
}

function buildSampleArgsFromTool(toolObj) {
  const schema = toolObj?.inputSchema || toolObj?.originalInputSchema || {};
  const props = schema.properties && typeof schema.properties === "object" ? schema.properties : {};
  const required = new Set(Array.isArray(schema.required) ? schema.required : []);
  const sample = {};
  for (const [key, prop] of Object.entries(props)) {
    if (required.has(key) || Object.keys(props).length <= 4) {
      sample[key] = getSampleValueFromSchema(prop);
    }
  }
  return JSON.stringify(sample, null, 2);
}

async function fetchOAuthTokens() {
  if (!state.accountId) return;
  try {
    const data = await authApi(`/api/account/${state.accountId}/oauth-tokens`, {
      method: "POST",
      body: JSON.stringify({ _password: state.password }),
    });
    state.oauthTokens = Array.isArray(data?.tokens) ? data.tokens : [];
    if (state.activeTab === "security") renderDash();
  } catch (err) {
    console.warn("OAuth tokens fetch failed:", err);
  }
}

async function fetchPlaygroundTools(connectorId, forceRefresh = false) {
  if (!connectorId) return;
  if (!forceRefresh && state.playground.toolsByConnector[connectorId]) {
    const cached = state.playground.toolsByConnector[connectorId];
    if (cached.length && !cached.some(t => t.exposedName === state.playground.selectedTool)) {
      state.playground.selectedTool = cached[0].exposedName;
      state.playground.argsJson = buildSampleArgsFromTool(cached[0]);
    }
    return;
  }
  try {
    const data = await authApi(`/api/account/${state.accountId}/connectors/${connectorId}/tools`, {
      method: "POST",
      body: JSON.stringify({ refresh: forceRefresh }),
    });
    const tools = Array.isArray(data?.tools) ? data.tools : [];
    state.playground.toolsByConnector[connectorId] = tools;
    const enabledTools = tools.filter(t => t.exposedName);
    if (enabledTools.length) {
      const keep = enabledTools.find(t => t.exposedName === state.playground.selectedTool) || enabledTools[0];
      state.playground.selectedTool = keep.exposedName;
      state.playground.argsJson = buildSampleArgsFromTool(keep);
    } else {
      state.playground.selectedTool = "";
      state.playground.argsJson = "{}";
    }
  } catch (err) {
    toast(err.message || "Toollar ro'yxatini olishda xatolik", "err");
  }
  if (state.activeTab === "playground") renderDash();
}

function renderDash() {
  const a = state.account;
  const connectors = a.connectors || [];
  const enabledCount = connectors.filter(c => c.enabled !== false).length;
  const activeTab = VALID_TABS.includes(state.activeTab) ? state.activeTab : "connectors";
  const publicMcpUrl = getHubPublicMcpUrl();

  if (!state.playground.connectorId && connectors.length) {
    const firstEnabled = connectors.find(c => c.enabled !== false) || connectors[0];
    state.playground.connectorId = firstEnabled.id;
  }

  $("top-actions").innerHTML = `
    <span class="user-badge" title="Faol foydalanuvchi">${icon("user")} @${escapeHtml(a.username)}</span>
    <button class="secondary small" id="logout">${icon("logout")} Chiqish</button>
  `;
  $("logout").addEventListener("click", logout);

  const tabsMeta = [
    { id: "connectors", label: "Connectors", icon: "link", count: `${enabledCount}/${connectors.length}` },
    { id: "playground", label: "Live Playground / Inspector", icon: "terminal", count: null },
    { id: "endpoints", label: "Endpoints & Clients", icon: "code", count: null },
    { id: "security", label: "OAuth Tokens & Security", icon: "shield", count: state.oauthTokens.length ? String(state.oauthTokens.length) : null },
  ];

  let panelHtml = "";
  if (activeTab === "connectors") panelHtml = renderConnectorsTab(a, connectors, enabledCount);
  else if (activeTab === "playground") panelHtml = renderPlaygroundTab(connectors);
  else if (activeTab === "endpoints") panelHtml = renderEndpointsTab(publicMcpUrl);
  else if (activeTab === "security") panelHtml = renderSecurityTab();

  $("auth").hidden = true;
  $("dashboard").hidden = false;
  $("hero-section")?.classList.add("hidden-on-dash");
  $("dashboard").innerHTML = `

    <div class="workspace-tabs-wrap">
      <div class="workspace-tabs" role="tablist" aria-label="MCP Hub bo'limlari">
        ${tabsMeta.map(t => `
          <button
            type="button"
            class="ws-tab ${activeTab === t.id ? "active" : ""}"
            role="tab"
            id="tab-${t.id}"
            aria-selected="${activeTab === t.id ? "true" : "false"}"
            aria-controls="panel-${t.id}"
            tabindex="${activeTab === t.id ? "0" : "-1"}"
            data-ws-tab="${t.id}"
          >
            ${icon(t.icon)}
            <span>${escapeHtml(t.label)}</span>
            ${t.count !== null ? `<span class="ws-tab-count">${escapeHtml(t.count)}</span>` : ""}
          </button>
        `).join("")}
      </div>
    </div>

    <div class="tab-panel" role="tabpanel" id="panel-${activeTab}" aria-labelledby="tab-${activeTab}">
      ${panelHtml}
    </div>
  `;

  bindWorkspaceTabs();
  if (activeTab === "connectors") bindConnectorsTab(connectors);
  else if (activeTab === "playground") bindPlaygroundTab(connectors);
  else if (activeTab === "endpoints") bindEndpointsTab(publicMcpUrl);
  else if (activeTab === "security") bindSecurityTab();
}

function bindWorkspaceTabs() {
  const tabBtns = Array.from(document.querySelectorAll("[data-ws-tab]"));
  tabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => setActiveTab(btn.dataset.wsTab));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const nextIdx = (idx + dir + tabBtns.length) % tabBtns.length;
        const nextBtn = tabBtns[nextIdx];
        setActiveTab(nextBtn.dataset.wsTab);
        document.getElementById(`tab-${nextBtn.dataset.wsTab}`)?.focus();
      }
    });
  });
}

function renderConnectorsTab(a, connectors, enabledCount) {
  const presets = [
    { name: "LifeMR", prefix: "lifemr", url: "https://lifemr.vercel.app/api/mcp", authType: "oauth" },
    { name: "MRDrive", prefix: "mrdrive", url: "https://mrdrive.vercel.app/api/mcp", authType: "oauth" },
    { name: "ClaudeSkills", prefix: "claudeskills", url: "https://claude-skills-mr.vercel.app/mcp", authType: "oauth" },
    { name: "MRSecret", prefix: "mrsecret", url: "https://mrsecret.vercel.app/api/mcp", authType: "oauth" },
    { name: "CMComputer", prefix: "cmc", url: "https://cmcomputer.vercel.app/mcp", authType: "oauth" },
    { name: "AuxACCloud", prefix: "auxac", url: "https://aux-ac-cloud.vercel.app/mcp", authType: "oauth" },
    { name: "CMMGH", prefix: "cmmgh", url: "https://cmmgh.vercel.app/mcp", authType: "oauth" },
    { name: "CommandHistory", prefix: "cmhistory", url: "https://command-history.vercel.app/api/mcp", authType: "oauth" },
    { name: "SayDo", prefix: "saydo", url: "https://saydo-relay.vercel.app/api/mcp", authType: "oauth" },
  ];

  const listHtml = connectors.length
    ? connectors.map(c => {
        const isBearer = c.authType === "bearer" || (c.authType === "header" && String(c.authHeader || "").toLowerCase() === "authorization");
        const isHeader = c.authType === "header" && !isBearer;
        const supportsOAuth = !isBearer && !isHeader && /^https?:\/\//i.test(String(c.url || ""));
        const oauthReady = Boolean(c.oauthConnected || c.oauth?.connected);
        let authBadge = "";
        if (supportsOAuth) {
          authBadge = oauthReady
            ? `<span class="badge on">OAuth ✓</span>`
            : `<span class="badge warn">OAuth Ulanmagan</span>`;
        } else if (isBearer) {
          authBadge = `<span class="badge cyan">Bearer Token</span>`;
        } else if (isHeader) {
          authBadge = `<span class="badge cyan">${escapeHtml(c.authHeader || "Custom Header")}</span>`;
        }

        const isLegacyNgrok = /ngrok-free\.dev|ngrok\.io|ngrok-free\.app/i.test(String(c.url || ""));
        const overrideCount = Object.keys(c.toolOverrides || {}).length;
        const customCount = Array.isArray(c.customTools) ? c.customTools.length : 0;

        return `
          <div class="connector-item ${c.enabled !== false ? "active" : ""}">
            <div class="connector-row-1">
              <div class="connector-meta-left">
                <span class="connector-title">${escapeHtml(c.name)}</span>
                <span class="prefix-tag">${escapeHtml(c.prefix)}__*</span>
                <span class="badge ${c.enabled !== false ? "on" : "off"}">${c.enabled !== false ? "Faol" : "O'chiq"}</span>
                ${authBadge}
                ${overrideCount ? `<span class="badge cyan">${overrideCount} override</span>` : ""}
                ${customCount ? `<span class="badge custom">+${customCount} custom</span>` : ""}
              </div>
              <div class="connector-actions">
                ${supportsOAuth ? `<button class="${oauthReady ? "secondary" : "primary"} small" data-oauth="${escapeHtml(c.id)}">${icon("key")} ${oauthReady ? "Qayta ulash" : "OAuth Ulash"}</button>` : ""}
                <button class="secondary small" data-test="${escapeHtml(c.id)}">${icon("play")} Test</button>
                <button class="secondary small" data-inspect="${escapeHtml(c.id)}" title="Playground da ochish">${icon("terminal")} Inspect</button>
                <button class="secondary small" data-tools="${escapeHtml(c.id)}">${icon("tools")} Toollar</button>
                <button class="secondary small" data-edit="${escapeHtml(c.id)}">${icon("edit")} Tahrirlash</button>
                <button class="secondary small" data-toggle="${escapeHtml(c.id)}">${icon("power")} ${c.enabled !== false ? "O'chirish" : "Yoqish"}</button>
                <button class="danger small" data-del="${escapeHtml(c.id)}" title="O'chirish">${icon("trash")}</button>
              </div>
            </div>
            <div class="connector-row-2">
              <div class="connector-url">${escapeHtml(c.url)}</div>
              ${isLegacyNgrok ? `<button type="button" class="warn small" data-fix-ngrok="${escapeHtml(c.id)}">${icon("refresh")} Vercel URL ga yangilash</button>` : ""}
            </div>
            <pre class="connector-result" id="res-${escapeHtml(c.id)}"></pre>
          </div>
        `;
      }).join("")
    : `<div class="empty-state">Hozircha ulangan connector yo'q. Pastdagi forma yoki tezkor shablonlar orqali birinchi MCP serveringizni qo'shing.</div>`;

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${icon("link")} Ulangan MCP Connectorlar (${enabledCount}/${connectors.length})</div>
        <button class="secondary small" id="refresh-account-btn">${icon("refresh")} Yangilash</button>
      </div>
      <div class="meta-row" style="margin-top:0;margin-bottom:16px">
        <div class="meta-item">Foydalanuvchi<span class="val">${escapeHtml(a.username)}</span></div>
        <div class="meta-item">Saqlash<span class="val">${escapeHtml(a.storage || "memory")}</span></div>
        <div class="meta-item">Xavfsizlik<span class="val" style="color:var(--emerald)">OAuth 2.1 + PKCE</span></div>
      </div>
      <div class="connector-list">${listHtml}</div>
    </div>

    <div class="card section-gap">
      <div class="card-header">
        <div class="card-title">${icon("plus")} Yangi MCP Connector Qo'shish</div>
      </div>
      <div class="toolbar-row" style="margin-bottom:14px">
        <div class="filter-pills">
          ${presets.map((p, idx) => `
            <button type="button" class="pill-btn" data-preset="${idx}">+ ${escapeHtml(p.name)}</button>
          `).join("")}
        </div>
      </div>
      <div class="grid-3">
        <div>
          <label for="c-name">Connector Nomi</label>
          <input id="c-name" placeholder="Masalan: LifeMR" />
        </div>
        <div>
          <label for="c-prefix">Tool Prefiksi</label>
          <input id="c-prefix" placeholder="Masalan: lifemr" />
        </div>
        <div>
          <label for="c-url">MCP Server URL (toza public URL)</label>
          <input id="c-url" placeholder="https://lifemr.vercel.app/api/mcp" />
        </div>
      </div>
      <div class="grid-3" style="margin-top:12px">
        <div>
          <label for="c-auth">Autentifikatsiya Turi</label>
          <select id="c-auth">
            <option value="oauth" selected>OAuth 2.1 + PKCE (Dynamic Client)</option>
            <option value="none">Yo'q (Public / OAuth Discovery)</option>
            <option value="bearer">Bearer Token</option>
            <option value="header">Maxsus HTTP Header</option>
          </select>
        </div>
        <div id="c-header-wrap" style="display:none">
          <label for="c-header">Header Nomi</label>
          <input id="c-header" placeholder="X-API-Key" />
        </div>
        <div id="c-val-wrap" style="display:none">
          <label for="c-val">Token / Secret Qiymati</label>
          <input id="c-val" type="password" placeholder="••••••••••••" />
        </div>
      </div>
      <div style="margin-top:16px;display:flex;justify-content:flex-end">
        <button class="primary" id="add-connector">${icon("plus")} Connector Qo'shish</button>
      </div>
    </div>
  `;
}

function bindConnectorsTab(connectors) {
  const presets = [
    { name: "LifeMR", prefix: "lifemr", url: "https://lifemr.vercel.app/api/mcp", authType: "oauth" },
    { name: "MRDrive", prefix: "mrdrive", url: "https://mrdrive.vercel.app/api/mcp", authType: "oauth" },
    { name: "ClaudeSkills", prefix: "claudeskills", url: "https://claude-skills-mr.vercel.app/mcp", authType: "oauth" },
    { name: "MRSecret", prefix: "mrsecret", url: "https://mrsecret.vercel.app/api/mcp", authType: "oauth" },
    { name: "CMComputer", prefix: "cmc", url: "https://cmcomputer.vercel.app/mcp", authType: "oauth" },
    { name: "AuxACCloud", prefix: "auxac", url: "https://aux-ac-cloud.vercel.app/mcp", authType: "oauth" },
    { name: "CMMGH", prefix: "cmmgh", url: "https://cmmgh.vercel.app/mcp", authType: "oauth" },
    { name: "CommandHistory", prefix: "cmhistory", url: "https://command-history.vercel.app/api/mcp", authType: "oauth" },
    { name: "SayDo", prefix: "saydo", url: "https://saydo-relay.vercel.app/api/mcp", authType: "oauth" },
  ];

  $("refresh-account-btn")?.addEventListener("click", () => loadAccount().then(() => toast("Ma'lumotlar yangilandi", "ok")));

  document.querySelectorAll("[data-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      const p = presets[Number(btn.dataset.preset)];
      if (!p) return;
      $("c-name").value = p.name;
      $("c-prefix").value = p.prefix;
      $("c-url").value = p.url;
      $("c-auth").value = p.authType;
      $("c-auth").dispatchEvent(new Event("change"));
      toast(`${p.name} shabloni to'ldirildi`, "ok");
    });
  });

  $("c-auth")?.addEventListener("change", () => {
    const t = $("c-auth").value;
    $("c-header-wrap").style.display = t === "header" ? "" : "none";
    $("c-val-wrap").style.display = (t === "bearer" || t === "header") ? "" : "none";
  });

  $("add-connector")?.addEventListener("click", async () => {
    const name = $("c-name").value.trim();
    const prefix = $("c-prefix").value.trim();
    const url = $("c-url").value.trim();
    const authType = $("c-auth").value;
    const authHeader = $("c-header")?.value.trim() || "";
    const authValue = $("c-val")?.value.trim() || "";
    if (!name || !prefix || !url) return toast("Nom, prefiks va URL majburiy", "err");
    if (/[?&](token|k|MCP_AUTH_TOKEN)=/i.test(url)) {
      return toast("URL oxiriga ?token= yoki ?k= qo'shmang, toza public URL kiriting", "err");
    }
    try {
      await authApi(`/api/account/${state.accountId}/connectors`, {
        method: "POST",
        body: JSON.stringify({ name, prefix, url, authType, authHeader, authValue }),
      });
      toast(`${name} qo'shildi`, "ok");
      await loadAccount();
    } catch (err) {
      toast(err.message || "Connector qo'shishda xatolik", "err");
    }
  });

  document.querySelectorAll("[data-oauth]").forEach(btn => {
    btn.addEventListener("click", () => startConnectorOAuth(btn.dataset.oauth));
  });

  document.querySelectorAll("[data-fix-ngrok]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.fixNgrok;
      const c = connectors.find(x => x.id === id);
      if (!c) return;
      const nextUrl = "https://cmcomputer.vercel.app/mcp";
      try {
        await authApi(`/api/account/${state.accountId}/connectors/${id}`, {
          method: "PUT",
          body: JSON.stringify({ url: nextUrl, authType: "oauth" }),
        });
        toast(`${c.name} URL manzili ${nextUrl} ga yangilandi`, "ok");
        await loadAccount();
      } catch (err) {
        toast(err.message || "URL yangilanmadi", "err");
      }
    });
  });

  document.querySelectorAll("[data-inspect]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.playground.connectorId = btn.dataset.inspect;
      state.playground.selectedTool = "";
      state.playground.lastRequest = null;
      state.playground.lastResponse = null;
      setActiveTab("playground");
      fetchPlaygroundTools(btn.dataset.inspect, false);
    });
  });

  document.querySelectorAll("[data-test]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.test;
      const out = $(`res-${id}`);
      const origHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `${icon("spinner")} Tekshirilmoqda...`;
      if (out) {
        out.className = "connector-result visible";
        out.textContent = "Ulanish va tools/list tekshirilmoqda...";
      }
      const t0 = performance.now();
      try {
        const res = await authApi(`/api/account/${state.accountId}/connectors/${id}/test`, {
          method: "POST",
          body: "{}",
        });
        const ms = Math.round(performance.now() - t0);
        if (out) {
          out.className = `connector-result visible ${res.ok ? "" : "err"}`;
          out.textContent = JSON.stringify({ latencyMs: ms, ...res }, null, 2);
        }
        toast(res.ok ? `Muvaffaqiyatli (${res.count || 0} ta tool, ${ms}ms)` : (res.error || "Test xatosi"), res.ok ? "ok" : "err");
      } catch (err) {
        if (out) {
          out.className = "connector-result visible err";
          out.textContent = err.message || "Ulanish xatosi";
        }
        toast(err.message || "Test xatosi", "err");
      } finally {
        btn.disabled = false;
        btn.innerHTML = origHtml;
      }
    });
  });

  document.querySelectorAll("[data-tools]").forEach(btn => {
    btn.addEventListener("click", () => {
      const c = connectors.find(x => x.id === btn.dataset.tools);
      if (c) openToolsEditor(c);
    });
  });

  document.querySelectorAll("[data-edit]").forEach(btn => {
    btn.addEventListener("click", () => {
      const c = connectors.find(x => x.id === btn.dataset.edit);
      if (c) openConnectorEditor(c);
    });
  });

  document.querySelectorAll("[data-toggle]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const c = connectors.find(x => x.id === btn.dataset.toggle);
      if (!c) return;
      try {
        await authApi(`/api/account/${state.accountId}/connectors/${c.id}`, {
          method: "PUT",
          body: JSON.stringify({ enabled: c.enabled === false }),
        });
        toast(c.enabled === false ? "Connector yoqildi" : "Connector o'chirildi", "ok");
        await loadAccount();
      } catch (err) {
        toast(err.message || "Holatni o'zgartirib bo'lmadi", "err");
      }
    });
  });

  document.querySelectorAll("[data-del]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const c = connectors.find(x => x.id === btn.dataset.del);
      if (!c || !confirm(`"${c.name}" connectorini o'chirishni tasdiqlaysizmi?`)) return;
      try {
        await authApi(`/api/account/${state.accountId}/connectors/${c.id}`, { method: "DELETE" });
        toast("Connector o'chirildi", "ok");
        await loadAccount();
      } catch (err) {
        toast(err.message || "O'chirishda xatolik", "err");
      }
    });
  });
}

function renderPlaygroundTab(connectors) {
  const pg = state.playground;
  const activeConn = connectors.find(c => c.id === pg.connectorId) || connectors[0] || null;
  if (activeConn && pg.connectorId !== activeConn.id) {
    pg.connectorId = activeConn.id;
  }
  const tools = activeConn ? (pg.toolsByConnector[activeConn.id] || []).filter(t => t.exposedName) : [];
  const selectedToolObj = tools.find(t => t.exposedName === pg.selectedTool) || tools[0] || null;

  return `
    <div class="playground-grid">
      <div class="card">
        <div class="card-header">
          <div class="card-title">${icon("terminal")} Live JSON-RPC Inspector</div>
          <button class="secondary small" id="pg-refresh-tools" ${!activeConn ? "disabled" : ""}>${icon("refresh")} Toollarni yuklash</button>
        </div>

        ${!connectors.length ? `<div class="empty-state">Avval Connectors bo'limida kamida bitta MCP connector qo'shing.</div>` : `
          <div class="grid-2">
            <div>
              <label for="pg-connector">MCP Connector</label>
              <select id="pg-connector">
                ${connectors.map(c => `
                  <option value="${escapeHtml(c.id)}" ${activeConn?.id === c.id ? "selected" : ""}>
                    ${escapeHtml(c.name)} (${escapeHtml(c.prefix)})
                  </option>
                `).join("")}
              </select>
            </div>
            <div>
              <label for="pg-tool">Tool (${tools.length} ta)</label>
              <select id="pg-tool" ${!tools.length ? "disabled" : ""}>
                ${tools.length
                  ? tools.map(t => `<option value="${escapeHtml(t.exposedName)}" ${selectedToolObj?.exposedName === t.exposedName ? "selected" : ""}>${escapeHtml(t.exposedName)}</option>`).join("")
                  : `<option value="">Toollar ro'yxati yuklanmoqda...</option>`
                }
              </select>
            </div>
          </div>

          ${selectedToolObj ? `
            <p class="hint" style="margin-top:10px;margin-bottom:0">
              <strong style="color:var(--text)">${escapeHtml(selectedToolObj.exposedName)}</strong>
              ${selectedToolObj.description ? ` &mdash; ${escapeHtml(selectedToolObj.description)}` : ""}
            </p>
          ` : ""}

          <div style="margin-top:14px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <label for="pg-args" style="margin:0">Arguments (JSON Object)</label>
              <button type="button" class="secondary small" id="pg-sample-args" ${!selectedToolObj ? "disabled" : ""}>Namuna JSON</button>
            </div>
            <textarea id="pg-args" class="mono" style="min-height:150px">${escapeHtml(pg.argsJson || "{}")}</textarea>
          </div>

          <div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end">
            <button class="primary" id="pg-run" ${pg.running || !selectedToolObj ? "disabled" : ""}>
              ${pg.running ? `${icon("spinner")} Bajarilmoqda...` : `${icon("play")} Run tools/call`}
            </button>
          </div>
        `}
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">${icon("code")} JSON-RPC Request &amp; Response</div>
          <div style="display:flex;gap:8px;align-items:center">
            ${pg.lastStatus !== null ? `<span class="badge ${pg.lastOk ? "on" : "off"}">HTTP ${pg.lastStatus}</span>` : ""}
            ${pg.lastLatencyMs !== null ? `<span class="badge cyan">${pg.lastLatencyMs} ms</span>` : ""}
          </div>
        </div>

        <div class="code-panel" style="margin-bottom:14px">
          <div class="code-panel-head">
            <span>JSON-RPC 2.0 Request Payload</span>
            <button type="button" class="secondary small" id="pg-copy-req">${icon("copy")} Nusxa</button>
          </div>
          <pre id="pg-req-out">${escapeHtml(pg.lastRequest ? JSON.stringify(pg.lastRequest, null, 2) : JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            method: "tools/call",
            params: {
              name: selectedToolObj?.exposedName || "connector__tool_name",
              arguments: {}
            }
          }, null, 2))}</pre>
        </div>

        <div class="code-panel">
          <div class="code-panel-head">
            <span>JSON-RPC 2.0 Response Payload</span>
            <button type="button" class="secondary small" id="pg-copy-res">${icon("copy")} Nusxa</button>
          </div>
          <pre id="pg-res-out" style="${pg.lastOk === false ? "color:#fca5a5" : ""}">${escapeHtml(pg.lastResponse ? JSON.stringify(pg.lastResponse, null, 2) : "// Natijani ko'rish uchun 'Run tools/call' tugmasini bosing")}</pre>
        </div>
      </div>
    </div>
  `;
}

function bindPlaygroundTab(connectors) {
  const pg = state.playground;
  if (pg.connectorId && !pg.toolsByConnector[pg.connectorId] && connectors.length) {
    fetchPlaygroundTools(pg.connectorId, false);
  }

  $("pg-connector")?.addEventListener("change", () => {
    pg.connectorId = $("pg-connector").value;
    pg.selectedTool = "";
    pg.lastRequest = null;
    pg.lastResponse = null;
    pg.lastStatus = null;
    pg.lastLatencyMs = null;
    fetchPlaygroundTools(pg.connectorId, false);
    renderDash();
  });

  $("pg-refresh-tools")?.addEventListener("click", () => {
    if (pg.connectorId) fetchPlaygroundTools(pg.connectorId, true);
  });

  $("pg-tool")?.addEventListener("change", () => {
    pg.selectedTool = $("pg-tool").value;
    const tools = pg.toolsByConnector[pg.connectorId] || [];
    const obj = tools.find(t => t.exposedName === pg.selectedTool);
    if (obj) pg.argsJson = buildSampleArgsFromTool(obj);
    renderDash();
  });

  $("pg-args")?.addEventListener("input", () => {
    pg.argsJson = $("pg-args").value;
  });

  $("pg-sample-args")?.addEventListener("click", () => {
    const tools = pg.toolsByConnector[pg.connectorId] || [];
    const obj = tools.find(t => t.exposedName === pg.selectedTool);
    if (obj) {
      pg.argsJson = buildSampleArgsFromTool(obj);
      renderDash();
    }
  });

  $("pg-copy-req")?.addEventListener("click", () => copyText($("pg-req-out")?.textContent || "", "Request nusxalandi"));
  $("pg-copy-res")?.addEventListener("click", () => copyText($("pg-res-out")?.textContent || "", "Response nusxalandi"));

  $("pg-run")?.addEventListener("click", async () => {
    const connId = pg.connectorId;
    const toolName = pg.selectedTool;
    if (!connId || !toolName) return;
    let parsedArgs = {};
    try {
      const raw = ($("pg-args")?.value || "{}").trim();
      parsedArgs = raw ? JSON.parse(raw) : {};
      if (!parsedArgs || typeof parsedArgs !== "object" || Array.isArray(parsedArgs)) {
        throw new Error("Arguments JSON object ({...}) bo'lishi kerak");
      }
      pg.argsJson = JSON.stringify(parsedArgs, null, 2);
    } catch (err) {
      return toast(`JSON xatosi: ${err.message}`, "err");
    }

    const tools = pg.toolsByConnector[connId] || [];
    const toolObj = tools.find(t => t.exposedName === toolName);
    const upstreamToolName = toolObj?.name || toolName;

    pg.running = true;
    pg.lastRequest = {
      jsonrpc: "2.0",
      id: Date.now(),
      method: "tools/call",
      params: { name: toolName, arguments: parsedArgs },
    };
    renderDash();

    const t0 = performance.now();
    try {
      const res = await fetch(`/api/account/${state.accountId}/connectors/${connId}/tools/call`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Hub-Password": state.password,
        },
        body: JSON.stringify({ tool: upstreamToolName, arguments: parsedArgs }),
      });
      const data = await res.json().catch(() => ({}));
      pg.lastLatencyMs = Math.round(performance.now() - t0);
      pg.lastStatus = res.status;
      pg.lastOk = Boolean(res.ok && data.ok);
      pg.lastResponse = data.ok
        ? { jsonrpc: "2.0", id: pg.lastRequest.id, result: data.result }
        : { jsonrpc: "2.0", id: pg.lastRequest.id, error: { code: -32000, message: data.error || "Tool call failed" } };
      toast(pg.lastOk ? `Tool bajarildi (${pg.lastLatencyMs} ms)` : (data.error || "Xatolik"), pg.lastOk ? "ok" : "err");
    } catch (err) {
      pg.lastLatencyMs = Math.round(performance.now() - t0);
      pg.lastStatus = 500;
      pg.lastOk = false;
      pg.lastResponse = { jsonrpc: "2.0", id: pg.lastRequest.id, error: { code: -32603, message: err.message } };
      toast(err.message || "Tarmoq xatosi", "err");
    } finally {
      pg.running = false;
      renderDash();
    }
  });
}

function renderEndpointsTab(publicMcpUrl) {
  const origin = location.origin;
  const activeClient = state.endpointClientTab || "claude";

  const clientConfigs = {
    claude: {
      title: "Claude Desktop (claude_desktop_config.json)",
      code: JSON.stringify({
        mcpServers: {
          "mcp-hub": {
            command: "npx",
            args: ["-y", "mcp-remote", publicMcpUrl]
          }
        }
      }, null, 2),
    },
    cursor: {
      title: "Cursor (.cursor/mcp.json)",
      code: JSON.stringify({
        mcpServers: {
          "mcp-hub": {
            url: publicMcpUrl
          }
        }
      }, null, 2),
    },
    vscode: {
      title: "VS Code (.vscode/mcp.json)",
      code: JSON.stringify({
        servers: {
          "mcp-hub": {
            type: "http",
            url: publicMcpUrl
          }
        }
      }, null, 2),
    },
    chatgpt: {
      title: "ChatGPT / Remote MCP OAuth Connector",
      code: JSON.stringify({
        name: "MCP Hub",
        mcp_server_url: publicMcpUrl,
        authentication: "OAuth 2.1 + PKCE (Dynamic Client Registration)",
        authorization_server_metadata: `${origin}/.well-known/oauth-authorization-server`,
        protected_resource_metadata: `${origin}/.well-known/oauth-protected-resource/mcp`
      }, null, 2),
    },
  };

  const discoveryEndpoints = [
    { label: "Protected Resource Metadata (RFC 9728)", url: `${origin}/.well-known/oauth-protected-resource/mcp` },
    { label: "Authorization Server Metadata (RFC 8414)", url: `${origin}/.well-known/oauth-authorization-server` },
    { label: "Dynamic Client Registration (RFC 7591)", url: `${origin}/api/oauth/register` },
    { label: "OAuth 2.1 Authorization Endpoint (PKCE S256)", url: `${origin}/oauth/authorize` },
    { label: "OAuth 2.1 Token Endpoint", url: `${origin}/api/oauth/token` },
    { label: "OAuth 2.1 Token Revocation (RFC 7009)", url: `${origin}/api/oauth/revoke` },
  ];

  const curlSnippet = `# 1. Dynamic Client Registration (client_name ixtiyoriy)
curl -s -X POST "${origin}/api/oauth/register" \\
  -H "Content-Type: application/json" \\
  -d '{"redirect_uris":["http://127.0.0.1:8765/callback"]}'

# 2. MCP JSON-RPC initialize (OAuth Bearer token bilan)
curl -s -X POST "${publicMcpUrl}" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer <ACCESS_TOKEN>" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"1.0"}}}'`;

  const currentCfg = clientConfigs[activeClient] || clientConfigs.claude;

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${icon("link")} Yagona Public MCP Endpoint (Toza URL)</div>
        <span class="badge on">Query Token Yo'q &bull; OAuth 2.1</span>
      </div>
      <p class="hint" style="margin-top:0">
        Barcha MCP klientlar (Claude, Cursor, VS Code, ChatGPT) uchun bitta toza endpoint ishlatiladi. URL oxiriga hech qanday <code>?token=</code> yoki <code>?k=</code> qo'shilmaydi.
      </p>
      <div class="urlbox">
        <input id="hub-public-url" readonly value="${escapeHtml(publicMcpUrl)}" />
        <button class="primary" id="copy-public-url">${icon("copy")} URL Nusxalash</button>
      </div>
    </div>

    <div class="endpoints-grid section-gap">
      <div class="card">
        <div class="card-header">
          <div class="card-title">${icon("code")} AI Client Konfiguratsiyasi</div>
        </div>
        <div class="filter-pills" style="margin-bottom:14px">
          <button type="button" class="pill-btn ${activeClient === "claude" ? "active" : ""}" data-client-tab="claude">Claude Desktop</button>
          <button type="button" class="pill-btn ${activeClient === "cursor" ? "active" : ""}" data-client-tab="cursor">Cursor</button>
          <button type="button" class="pill-btn ${activeClient === "vscode" ? "active" : ""}" data-client-tab="vscode">VS Code</button>
          <button type="button" class="pill-btn ${activeClient === "chatgpt" ? "active" : ""}" data-client-tab="chatgpt">ChatGPT</button>
        </div>
        <div class="code-panel">
          <div class="code-panel-head">
            <span>${escapeHtml(currentCfg.title)}</span>
            <button type="button" class="secondary small" id="copy-client-cfg">${icon("copy")} Nusxa</button>
          </div>
          <pre id="client-cfg-code">${escapeHtml(currentCfg.code)}</pre>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">${icon("shield")} OAuth 2.1 Discovery Endpoints</div>
        </div>
        <div>
          ${discoveryEndpoints.map((d, i) => `
            <div class="discovery-row">
              <div class="discovery-info">
                <div class="discovery-label">${escapeHtml(d.label)}</div>
                <div class="discovery-url">${escapeHtml(d.url)}</div>
              </div>
              <button type="button" class="secondary small" data-copy-url="${i}">${icon("copy")} Nusxa</button>
            </div>
          `).join("")}
        </div>
      </div>
    </div>

    <div class="card section-gap">
      <div class="card-header">
        <div class="card-title">${icon("terminal")} Tayyor cURL Misollari</div>
        <button type="button" class="secondary small" id="copy-curl-btn">${icon("copy")} cURL Nusxalash</button>
      </div>
      <div class="code-panel">
        <pre id="curl-snippet-code">${escapeHtml(curlSnippet)}</pre>
      </div>
    </div>
  `;
}

function bindEndpointsTab(publicMcpUrl) {
  const origin = location.origin;
  const discoveryUrls = [
    `${origin}/.well-known/oauth-protected-resource/mcp`,
    `${origin}/.well-known/oauth-authorization-server`,
    `${origin}/api/oauth/register`,
    `${origin}/oauth/authorize`,
    `${origin}/api/oauth/token`,
    `${origin}/api/oauth/revoke`,
  ];

  $("copy-public-url")?.addEventListener("click", () => copyText(publicMcpUrl, "Public MCP URL nusxalandi"));
  $("copy-client-cfg")?.addEventListener("click", () => copyText($("client-cfg-code")?.textContent || "", "Konfiguratsiya nusxalandi"));
  $("copy-curl-btn")?.addEventListener("click", () => copyText($("curl-snippet-code")?.textContent || "", "cURL nusxalandi"));

  document.querySelectorAll("[data-client-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.endpointClientTab = btn.dataset.clientTab;
      renderDash();
    });
  });

  document.querySelectorAll("[data-copy-url]").forEach(btn => {
    btn.addEventListener("click", () => {
      const u = discoveryUrls[Number(btn.dataset.copyUrl)];
      if (u) copyText(u, "Endpoint URL nusxalandi");
    });
  });
}

function renderSecurityTab() {
  const tokens = state.oauthTokens || [];
  const rowsHtml = tokens.length
    ? tokens.map(t => {
        const created = t.createdAt ? new Date(t.createdAt).toLocaleString() : "Noma'lum";
        const expires = t.expiresAt ? new Date(t.expiresAt).toLocaleString() : "Cheksiz";
        return `
          <div class="connector-item active">
            <div class="connector-header">
              <div>
                <div class="connector-name">
                  <span>${escapeHtml(t.clientName || "MCP Client")}</span>
                  <span class="badge on">Faol Token</span>
                  <span class="prefix-tag">${escapeHtml(t.scopes || "mcp:tools")}</span>
                </div>
                <div class="connector-url">
                  Yaratilgan: ${escapeHtml(created)} &bull; Tugash vaqti: ${escapeHtml(expires)}
                </div>
              </div>
              <div class="connector-actions">
                <button class="danger small" data-revoke-token="${escapeHtml(t.tokenId)}">${icon("trash")} Revoke</button>
              </div>
            </div>
          </div>
        `;
      }).join("")
    : `<div class="empty-state">Hozircha faol OAuth 2.1 tokenlar yo'q. Tashqi AI ilova (Claude, Cursor, ChatGPT) OAuth orqali ulanganda shu yerda ko'rinadi.</div>`;

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${icon("shield")} Ulangan Tashqi AI Ilovalar &amp; OAuth 2.1 Tokenlar (${tokens.length})</div>
        <button class="secondary small" id="refresh-tokens-btn">${icon("refresh")} Yangilash</button>
      </div>
      <p class="hint" style="margin-top:0">
        Har bir token PKCE (S256) bilan berilgan. Istalgan ilovaning kirish huquqini 1-klik <strong>Revoke</strong> orqali darhol bekor qilishingiz mumkin.
      </p>
      <div class="connector-list">${rowsHtml}</div>
    </div>
  `;
}

function bindSecurityTab() {
  $("refresh-tokens-btn")?.addEventListener("click", () => fetchOAuthTokens().then(() => toast("Tokenlar yangilandi", "ok")));
  document.querySelectorAll("[data-revoke-token]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const tokenId = btn.dataset.revokeToken;
      if (!tokenId || !confirm("Ushbu OAuth tokenni bekor qilishni tasdiqlaysizmi?")) return;
      try {
        await authApi(`/api/account/${state.accountId}/oauth-tokens/${encodeURIComponent(tokenId)}`, {
          method: "DELETE",
          body: JSON.stringify({ _password: state.password }),
        });
        toast("OAuth token bekor qilindi", "ok");
        await fetchOAuthTokens();
      } catch (err) {
        toast(err.message || "Tokenni bekor qilishda xatolik", "err");
      }
    });
  });
}

function openConnectorEditor(c) {
  openModal(`${c.name} — Tahrirlash`, `
    <div class="grid-2">
      <div><label>Nomi</label><input id="ed-name" value="${escapeHtml(c.name)}" /></div>
      <div><label>Prefiks</label><input id="ed-prefix" value="${escapeHtml(c.prefix)}" /></div>
    </div>
    <div style="margin-top:12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
        <label style="margin:0">MCP URL (toza public URL)</label>
        ${/ngrok-free\.dev|ngrok\.io|ngrok-free\.app/i.test(String(c.url || "")) ? `<button type="button" class="warn small" id="ed-fix-ngrok">${icon("refresh")} https://cmcomputer.vercel.app/mcp qo'yish</button>` : ""}
      </div>
      <input id="ed-url" value="${escapeHtml(c.url)}" />
    </div>
    <div class="grid-2" style="margin-top:12px">
      <div>
        <label>Auth turi</label>
        <select id="ed-auth">
          <option value="none" ${c.authType === "none" ? "selected" : ""}>Yo'q (Public / OAuth Discovery)</option>
          <option value="oauth" ${c.authType === "oauth" ? "selected" : ""}>OAuth 2.1 + PKCE</option>
          <option value="bearer" ${c.authType === "bearer" ? "selected" : ""}>Bearer Token</option>
          <option value="header" ${c.authType === "header" ? "selected" : ""}>Maxsus Header</option>
        </select>
      </div>
      <div id="ed-header-wrap" style="${c.authType === "header" ? "" : "display:none"}">
        <label>Header nomi</label>
        <input id="ed-header" value="${escapeHtml(c.authHeader || "")}" placeholder="X-API-Key" />
      </div>
    </div>
    <div id="ed-val-wrap" style="margin-top:12px;${(c.authType === "bearer" || c.authType === "header") ? "" : "display:none"}">
      <label>Yangi Token / Secret (bo'sh qoldirilsa eskisi saqlanadi)</label>
      <input id="ed-val" type="password" placeholder="••••••••" />
    </div>
    <div style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
      <button class="secondary" id="ed-cancel">${icon("x")} Bekor qilish</button>
      <button class="primary" id="ed-save">${icon("save")} Saqlash</button>
    </div>
  `);

  $("ed-auth").addEventListener("change", () => {
    const t = $("ed-auth").value;
    $("ed-header-wrap").style.display = t === "header" ? "" : "none";
    $("ed-val-wrap").style.display = (t === "bearer" || t === "header") ? "" : "none";
  });

  $("ed-fix-ngrok")?.addEventListener("click", () => {
    $("ed-url").value = "https://cmcomputer.vercel.app/mcp";
    $("ed-auth").value = "oauth";
    $("ed-auth").dispatchEvent(new Event("change"));
    toast("CMComputer Vercel URL qo'yildi", "ok");
  });
  $("ed-cancel").addEventListener("click", closeModal);
  $("ed-save").addEventListener("click", async () => {
    const url = $("ed-url").value.trim();
    if (/[?&](token|k|MCP_AUTH_TOKEN)=/i.test(url)) {
      return toast("URL oxiriga ?token= yoki ?k= qo'shmang", "err");
    }
    const body = {
      name: $("ed-name").value.trim(),
      prefix: $("ed-prefix").value.trim(),
      url,
      authType: $("ed-auth").value,
      authHeader: $("ed-header").value.trim(),
    };
    const v = $("ed-val").value;
    if (v) body.authValue = v;
    try {
      await authApi(`/api/account/${state.accountId}/connectors/${c.id}`, {
        method: "PUT",
        body: JSON.stringify(body),
      });
      closeModal();
      toast("Saqlandi", "ok");
      await loadAccount();
    } catch (e) {
      toast(e.message, "err");
    }
  });
}

async function openToolsEditor(c) {
  openModal(`${c.name} — Toollarni Boshqarish`, `
    <div id="tools-view">
      <p class="hint" style="display:flex;align-items:center;gap:8px;margin-top:0">
        ${icon("spinner")} Serverdan toollar ro'yxati yuklanmoqda...
      </p>
    </div>
  `, true);

  let prefix = c.prefix;
  let tools = [];
  let search = "";
  let filter = "all";

  async function refresh() {
    const data = await authApi(`/api/account/${state.accountId}/connectors/${c.id}/tools`, {
      method: "POST",
      body: "{}",
    });
    prefix = data.prefix || c.prefix;
    tools = data.tools || [];
    state.playground.toolsByConnector[c.id] = tools;
    return data.warning || null;
  }

  function render() {
    const view = $("tools-view");
    if (!view) return;
    const modCount = tools.filter(t => t.override).length;
    const customCount = tools.filter(t => t.isCustom).length;
    const offCount = tools.filter(t => t.override?.enabled === false).length;

    const q = search.trim().toLowerCase();
    const filtered = tools.filter(t => {
      if (filter === "modified" && !t.override) return false;
      if (filter === "custom" && !t.isCustom) return false;
      if (filter === "disabled" && t.override?.enabled !== false) return false;
      if (!q) return true;
      const hay = `${t.name} ${t.exposedName || ""} ${t.override?.name || ""} ${t.description || ""} ${t.override?.description || ""}`.toLowerCase();
      return hay.includes(q);
    });

    view.innerHTML = `
      <div class="toolbar-row">
        <div class="filter-pills">
          <button class="pill-btn ${filter === "all" ? "active" : ""}" data-f="all">Barchasi (${tools.length})</button>
          <button class="pill-btn ${filter === "modified" ? "active" : ""}" data-f="modified">Tahrirlangan (${modCount})</button>
          <button class="pill-btn ${filter === "custom" ? "active" : ""}" data-f="custom">Custom (${customCount})</button>
          <button class="pill-btn ${filter === "disabled" ? "active" : ""}" data-f="disabled">O'chiq (${offCount})</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <div class="search-box">
            ${icon("search")}
            <input id="t-search" placeholder="Tool qidirish..." value="${escapeHtml(search)}" />
          </div>
          <button class="secondary small" id="t-refresh">${icon("refresh")} Yangilash</button>
          <button class="primary small" id="t-add-custom">${icon("plus")} Custom Tool</button>
        </div>
      </div>

      <div id="t-warn" class="hint" style="color:var(--amber);margin-top:0;margin-bottom:10px;display:none"></div>

      <div class="tool-list">
        ${filtered.length
          ? filtered.map(t => toolCardHtml(t, prefix)).join("")
          : `<div class="empty-state">Hech qanday mos tool topilmadi.</div>`
        }
      </div>
    `;

    view.querySelectorAll("[data-f]").forEach(b => b.addEventListener("click", () => {
      filter = b.dataset.f;
      render();
    }));

    const sEl = $("t-search");
    sEl?.addEventListener("input", () => {
      search = sEl.value;
      const pos = sEl.selectionStart;
      render();
      const nextEl = $("t-search");
      if (nextEl) {
        nextEl.focus();
        nextEl.setSelectionRange(pos, pos);
      }
    });

    $("t-refresh")?.addEventListener("click", async () => {
      const btn = $("t-refresh");
      btn.disabled = true;
      try {
        const w = await refresh();
        render();
        if (w) {
          $("t-warn").textContent = `Ogohlantirish: ${w}`;
          $("t-warn").style.display = "block";
        }
        toast("Toollar ro'yxati yangilandi", "ok");
      } catch (e) {
        toast(e.message, "err");
      }
    });

    $("t-add-custom")?.addEventListener("click", () => {
      openSingleToolEditor(c, null, prefix, async () => {
        await refresh();
        render();
        await loadAccount();
      });
    });

    view.querySelectorAll("[data-tedit]").forEach(b => b.addEventListener("click", () => {
      const t = tools.find(x => x.name === b.dataset.tedit);
      if (t) {
        openSingleToolEditor(c, t, prefix, async () => {
          await refresh();
          render();
          await loadAccount();
        });
      }
    }));

    view.querySelectorAll("[data-ttoggle]").forEach(b => b.addEventListener("click", async () => {
      const t = tools.find(x => x.name === b.dataset.ttoggle);
      if (!t) return;
      const nextEnabled = t.override?.enabled === false;
      const override = { ...(t.override || {}), enabled: nextEnabled };
      try {
        await authApi(`/api/account/${state.accountId}/connectors/${c.id}/tools`, {
          method: "PUT",
          body: JSON.stringify({ tool: t.name, override }),
        });
        await refresh();
        render();
        await loadAccount();
      } catch (e) {
        toast(e.message, "err");
      }
    }));

    view.querySelectorAll("[data-treset]").forEach(b => b.addEventListener("click", async () => {
      const name = b.dataset.treset;
      const t = tools.find(x => x.name === name);
      if (t?.isCustom && !confirm(`"${name}" custom toolini o'chirishni tasdiqlaysizmi?`)) return;
      try {
        await authApi(`/api/account/${state.accountId}/connectors/${c.id}/tools`, {
          method: "DELETE",
          body: JSON.stringify({ tool: name }),
        });
        toast(t?.isCustom ? "Custom tool o'chirildi" : "Asl holiga qaytarildi", "ok");
        await refresh();
        render();
        await loadAccount();
      } catch (e) {
        toast(e.message, "err");
      }
    }));
  }

  try {
    const w = await refresh();
    render();
    if (w && $("t-warn")) {
      $("t-warn").textContent = `Ogohlantirish: ${w}`;
      $("t-warn").style.display = "block";
    }
  } catch (e) {
    if ($("tools-view")) {
      $("tools-view").innerHTML = `<p class="hint" style="color:var(--rose)">Xatolik: ${escapeHtml(e.message)}</p>`;
    }
  }
}

function toolCardHtml(t, prefix) {
  const ov = t.override || null;
  const off = ov?.enabled === false;
  const desc = ov?.description ?? t.description ?? "";
  const schema = ov?.inputSchema || t.inputSchema || { properties: {} };
  const props = schema.properties || {};
  const reqSet = new Set(Array.isArray(schema.required) ? schema.required : []);
  const propKeys = Object.keys(props);
  const exposed = t.exposedName || (ov?.exactName && ov?.name ? ov.name : `${prefix}__${ov?.name || t.name}`);

  return `
    <div class="tool-card ${off ? "disabled" : ""}">
      <div class="tool-card-top">
        <div class="tool-titles">
          <div class="tool-exposed-name">
            <code>${escapeHtml(exposed)}</code>
            ${t.isCustom ? `<span class="badge custom">Custom</span>` : ""}
            ${ov && !t.isCustom ? `<span class="badge cyan">Tahrirlangan</span>` : ""}
            ${ov?.exactName ? `<span class="badge exact">Exact Name</span>` : ""}
            ${off ? `<span class="badge off">O'chiq</span>` : ""}
          </div>
          ${exposed !== t.name ? `<div class="hint" style="font-size:0.75rem;margin-top:2px">Asl server nomi: <code>${escapeHtml(t.name)}</code></div>` : ""}
        </div>
        <div class="connector-actions">
          <button class="secondary small" data-tedit="${escapeHtml(t.name)}">${icon("edit")} Tahrirlash</button>
          <button class="secondary small" data-ttoggle="${escapeHtml(t.name)}">${icon("power")} ${off ? "Yoqish" : "O'chirish"}</button>
          ${ov ? `<button class="danger small" data-treset="${escapeHtml(t.name)}" title="${t.isCustom ? "O'chirish" : "Asl holiga qaytarish"}">${icon("trash")}</button>` : ""}
        </div>
      </div>

      ${desc ? `<div class="tool-card-desc">${escapeHtml(desc)}</div>` : `<div class="tool-card-desc" style="font-style:italic;opacity:0.6">Tavsif berilmagan</div>`}

      ${propKeys.length ? `
        <div class="tool-card-params">
          ${propKeys.map(k => {
            const p = props[k] || {};
            const isReq = reqSet.has(k);
            return `<span class="param-pill ${isReq ? "req" : ""}">${escapeHtml(k)}${isReq ? "*" : ""}: ${escapeHtml(p.type || "any")}</span>`;
          }).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

function openSingleToolEditor(c, t, prefix, onSaved) {
  const isNewCustom = !t;
  const ov = t?.override || {};
  const initName = isNewCustom ? "" : (ov.name || t.name);
  const initExact = Boolean(ov.exactName);
  const initDesc = isNewCustom ? "" : (ov.description ?? t.description ?? "");
  const initEnabled = ov.enabled !== false;
  const baseSchema = isNewCustom
    ? { type: "object", properties: {}, required: [] }
    : (ov.inputSchema || t.inputSchema || { type: "object", properties: {}, required: [] });

  let params = Object.entries(baseSchema.properties || {}).map(([name, val]) => ({
    name,
    type: val?.type || "string",
    description: val?.description || "",
    required: Array.isArray(baseSchema.required) && baseSchema.required.includes(name),
    extra: Object.fromEntries(Object.entries(val || {}).filter(([k]) => !["type", "description"].includes(k))),
  }));

  let mode = "visual";

  openModal(isNewCustom ? "Yangi Custom Tool Yaratish" : `${t.name} — Tahrirlash`, `
    <div id="ste-root">
      ${isNewCustom ? `
        <div style="margin-bottom:14px">
          <label>Backend Serverdagi Tool Nomi (Asl nom)</label>
          <input id="ste-orig-name" placeholder="masalan: get_weather" />
        </div>
      ` : `
        <div class="hint" style="margin-top:0;margin-bottom:12px">
          Asl server nomi: <code>${escapeHtml(t.name)}</code>
        </div>
      `}

      <div class="grid-2">
        <div>
          <label>AI ga Ko'rinadigan Nomi</label>
          <input id="ste-name" value="${escapeHtml(initName)}" placeholder="masalan: search_docs" />
        </div>
        <div style="display:flex;flex-direction:column;justify-content:flex-end">
          <label class="check-row" style="margin-bottom:10px">
            <input type="checkbox" id="ste-exact" ${initExact ? "checked" : ""} />
            <span>Prefikssiz ishlatish (Exact name)</span>
          </label>
        </div>
      </div>

      <div id="ste-preview" class="hint" style="margin-top:6px;margin-bottom:12px"></div>

      <div>
        <label>Tavsif (Description)</label>
        <textarea id="ste-desc" placeholder="AI ushbu toolni qachon va qanday ishlatishini tushuntiring...">${escapeHtml(initDesc)}</textarea>
      </div>

      <div style="margin-top:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <label style="margin:0">Parametrlar (Input Schema)</label>
          <div class="editor-tabs" style="margin:0">
            <button type="button" class="editor-tab-btn active" id="ste-tab-vis">Visual</button>
            <button type="button" class="editor-tab-btn" id="ste-tab-json">Raw JSON</button>
          </div>
        </div>

        <div id="ste-vis-box">
          <div id="ste-params-list"></div>
          <button type="button" class="secondary small" id="ste-add-param" style="margin-top:8px">${icon("plus")} Parametr Qo'shish</button>
        </div>

        <div id="ste-json-box" style="display:none">
          <textarea id="ste-raw-json" class="mono" style="min-height:170px"></textarea>
        </div>
      </div>

      <label class="check-row" style="margin-top:16px">
        <input type="checkbox" id="ste-enabled" ${initEnabled ? "checked" : ""} />
        <span>Tool faol (AI ro'yxatida ko'rinsin)</span>
      </label>

      <div style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="secondary" id="ste-cancel">${icon("x")} Bekor qilish</button>
        <button type="button" class="primary" id="ste-save">${icon("save")} Saqlash</button>
      </div>
    </div>
  `, true);

  function updatePreview() {
    const rawName = ($("ste-name").value || (isNewCustom ? $("ste-orig-name")?.value : t.name) || "tool").trim();
    const exact = $("ste-exact").checked;
    const exposed = exact ? rawName : `${prefix}__${rawName}`;
    $("ste-preview").innerHTML = `AI ko'radigan yakuniy nom: <code style="color:var(--emerald)">${escapeHtml(exposed)}</code>`;
  }

  function buildSchemaFromParams() {
    const properties = {};
    const required = [];
    for (const p of params) {
      const n = p.name.trim();
      if (!n) continue;
      const obj = { ...(p.extra || {}), type: p.type || "string" };
      if (p.description.trim()) obj.description = p.description.trim();
      properties[n] = obj;
      if (p.required) required.push(n);
    }
    const schema = { ...baseSchema, type: "object", properties };
    if (required.length) schema.required = required;
    else delete schema.required;
    return schema;
  }

  function renderParams() {
    const list = $("ste-params-list");
    if (!list) return;
    if (!params.length) {
      list.innerHTML = `<div class="hint" style="margin:6px 0">Parametrlar yo'q. Qo'shish uchun tugmani bosing.</div>`;
      return;
    }
    list.innerHTML = params.map((p, idx) => `
      <div class="param-row">
        <input placeholder="param_nomi" value="${escapeHtml(p.name)}" data-pname="${idx}" />
        <select data-ptype="${idx}">
          ${["string", "number", "integer", "boolean", "array", "object"].map(tp =>
            `<option value="${tp}" ${p.type === tp ? "selected" : ""}>${tp}</option>`
          ).join("")}
        </select>
        <input placeholder="Parametr tavsifi" value="${escapeHtml(p.description)}" data-pdesc="${idx}" />
        <label class="check-row" style="margin:0;white-space:nowrap;font-size:0.78rem">
          <input type="checkbox" ${p.required ? "checked" : ""} data-preq="${idx}" /> Majburiy
        </label>
        <button type="button" class="param-del-btn" data-pdel="${idx}" title="O'chirish">${icon("trash")}</button>
      </div>
    `).join("");

    list.querySelectorAll("[data-pname]").forEach(el => el.addEventListener("input", () => { params[el.dataset.pname].name = el.value; }));
    list.querySelectorAll("[data-ptype]").forEach(el => el.addEventListener("change", () => { params[el.dataset.ptype].type = el.value; }));
    list.querySelectorAll("[data-pdesc]").forEach(el => el.addEventListener("input", () => { params[el.dataset.pdesc].description = el.value; }));
    list.querySelectorAll("[data-preq]").forEach(el => el.addEventListener("change", () => { params[el.dataset.preq].required = el.checked; }));
    list.querySelectorAll("[data-pdel]").forEach(el => el.addEventListener("click", () => {
      params.splice(Number(el.dataset.pdel), 1);
      renderParams();
    }));
  }

  $("ste-name").addEventListener("input", updatePreview);
  $("ste-exact").addEventListener("change", updatePreview);
  if (isNewCustom) $("ste-orig-name").addEventListener("input", updatePreview);

  $("ste-add-param").addEventListener("click", () => {
    params.push({ name: "", type: "string", description: "", required: false, extra: {} });
    renderParams();
  });

  $("ste-tab-vis").addEventListener("click", () => {
    if (mode === "visual") return;
    try {
      const parsed = JSON.parse($("ste-raw-json").value || "{}");
      const reqs = new Set(Array.isArray(parsed.required) ? parsed.required : []);
      params = Object.entries(parsed.properties || {}).map(([name, val]) => ({
        name,
        type: val?.type || "string",
        description: val?.description || "",
        required: reqs.has(name),
        extra: Object.fromEntries(Object.entries(val || {}).filter(([k]) => !["type", "description"].includes(k))),
      }));
      mode = "visual";
      $("ste-tab-vis").classList.add("active");
      $("ste-tab-json").classList.remove("active");
      $("ste-vis-box").style.display = "block";
      $("ste-json-box").style.display = "none";
      renderParams();
    } catch (e) {
      toast("JSON sintaksisi xato: " + e.message, "err");
    }
  });

  $("ste-tab-json").addEventListener("click", () => {
    if (mode === "json") return;
    $("ste-raw-json").value = JSON.stringify(buildSchemaFromParams(), null, 2);
    mode = "json";
    $("ste-tab-json").classList.add("active");
    $("ste-tab-vis").classList.remove("active");
    $("ste-vis-box").style.display = "none";
    $("ste-json-box").style.display = "block";
  });

  $("ste-cancel").addEventListener("click", closeModal);
  $("ste-save").addEventListener("click", async () => {
    const toolKey = isNewCustom ? $("ste-orig-name").value.trim() : t.name;
    if (!toolKey) return toast("Asl tool nomi majburiy", "err");

    let finalSchema;
    if (mode === "json") {
      try {
        finalSchema = JSON.parse($("ste-raw-json").value || "{}");
      } catch (e) {
        return toast("JSON sintaksisi xato: " + e.message, "err");
      }
    } else {
      finalSchema = buildSchemaFromParams();
    }

    const override = {
      name: $("ste-name").value.trim() || toolKey,
      exactName: $("ste-exact").checked,
      description: $("ste-desc").value,
      enabled: $("ste-enabled").checked,
      inputSchema: finalSchema,
    };

    try {
      await authApi(`/api/account/${state.accountId}/connectors/${c.id}/tools`, {
        method: "PUT",
        body: JSON.stringify({ tool: toolKey, override }),
      });
      toast("Tool saqlandi", "ok");
      await onSaved();
    } catch (e) {
      toast(e.message, "err");
    }
  });

  renderParams();
  updatePreview();
}

const styleEl = document.createElement("style");
styleEl.textContent = `@keyframes spin { 100% { transform: rotate(360deg); } } .spin { animation: spin 1s linear infinite; }`;
document.head.appendChild(styleEl);

async function loadAccount() {
  if (!state.accountId) {
    renderAuth();
    return;
  }
  try {
    state.account = await authApi(`/api/account/${state.accountId}`, {
      method: "POST",
      body: JSON.stringify({ _password: state.password }),
    });
    if (state.account.mcpKey) {
      state.mcpKey = state.account.mcpKey;
      localStorage.setItem("hub_mcpKey", state.mcpKey);
    }
    if (state.account.username) {
      state.username = state.account.username;
      localStorage.setItem("hub_username", state.username);
    }
    if (isOAuthRoute()) {
      renderOAuthAuthorize();
      return;
    }
    renderDash();
    fetchOAuthTokens();
  } catch {
    logout();
  }
}

(async function boot() {
  if (isOAuthRoute()) {
    await verifyOAuthRequest();
  }
  await loadAccount();
})();
