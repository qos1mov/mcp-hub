const $ = (id) => document.getElementById(id);

const I18N = {
  en: {
    heroTitle: `Unify every MCP server behind <span class="text-accent">one secure URL</span>.`,
    heroSub: "Universal multi-tenant MCP gateway for Claude Desktop, Cursor, VS Code, and ChatGPT. Connect upstream servers from the global directory, customize tool schemas, inspect live JSON-RPC traffic, and encrypt credentials at rest.",
    signIn: "Sign In",
    signUp: "Create Account",
    username: "Username",
    password: "Password",
    chooseUsername: "Choose a username",
    choosePassword: "Create a strong password (min 8 chars)",
    usernamePlaceholder: "e.g. alex_dev",
    passwordPlaceholder: "••••••••",
    signInBtn: "Sign In",
    createAccountBtn: "Create Workspace",
    signOut: "Sign Out",
    tabConnectors: "Connectors",
    tabDirectory: "MCP Directory",
    tabPlayground: "Live Playground",
    tabEndpoints: "Endpoints & Clients",
    tabSecurity: "Security & Audit",
    connectedServers: "Connected MCP Servers",
    refresh: "Refresh",
    exportJson: "Export JSON",
    importJson: "Import JSON",
    userLabel: "Workspace",
    storageLabel: "Storage",
    securityLabel: "Security",
    encryptionLabel: "Secrets",
    active: "Active",
    disabled: "Disabled",
    oauthUnlinked: "OAuth Not Connected",
    oauthConnect: "Connect OAuth",
    oauthReconnect: "Reconnect",
    testBtn: "Test",
    inspectBtn: "Inspect",
    toolsBtn: "Tools",
    editBtn: "Edit",
    disableBtn: "Disable",
    enableBtn: "Enable",
    noConnectors: "No MCP connectors configured yet. Pick a server from the MCP Directory tab or add any Streamable HTTP / SSE MCP server below.",
    addConnectorTitle: "Add Custom MCP Connector",
    connectorName: "Connector Name",
    toolPrefix: "Tool Prefix",
    serverUrl: "MCP Server URL (clean public HTTPS URL)",
    authType: "Authentication Type",
    authOAuth: "OAuth 2.1 + PKCE (Dynamic Client Registration)",
    authNone: "None (Public / Auto OAuth Discovery)",
    authBearer: "Bearer Token",
    authHeader: "Custom HTTP Header",
    headerName: "Header Name",
    secretValue: "Token / API Key (Encrypted AES-256-GCM)",
    addConnectorBtn: "Add Connector",
    directoryTitle: "Global MCP Server Directory",
    directorySub: "One-click templates for official & popular remote MCP servers worldwide, or connect any custom Streamable HTTP endpoint.",
    searchDirectory: "Search servers...",
    allCategories: "All",
    useTemplate: "Configure",
    docsLink: "Docs",
    playgroundTitle: "Live JSON-RPC 2.0 Inspector",
    loadTools: "Fetch Tools",
    connectorLabel: "MCP Connector",
    toolLabel: "Tool",
    argsLabel: "Arguments (JSON Object)",
    sampleArgs: "Sample JSON",
    runToolCall: "Run tools/call",
    running: "Executing...",
    payloadTitle: "JSON-RPC Request & Response",
    copy: "Copy",
    publicEndpointTitle: "Unified Public MCP Endpoint",
    publicEndpointSub: "Use this single clean endpoint across Claude Desktop, Cursor, VS Code, and ChatGPT. No secret query parameters (?token=) are ever needed—authentication uses standard OAuth 2.1 + PKCE.",
    copyUrl: "Copy URL",
    clientConfigTitle: "AI Client Configuration",
    discoveryTitle: "OAuth 2.1 Discovery Endpoints",
    curlTitle: "cURL Quickstart",
    copyCurl: "Copy cURL",
    oauthTokensTitle: "Authorized AI Clients & OAuth 2.1 Tokens",
    oauthTokensSub: "Every token is bound with PKCE (S256). Revoke access for any client immediately with one click.",
    noTokens: "No active OAuth 2.1 tokens yet. Connect Claude, Cursor, VS Code, or ChatGPT to this gateway to see active sessions here.",
    auditLogTitle: "Security & Execution Audit Log",
    auditLogSub: "Recent tool invocations, OAuth authorizations, and configuration changes in your workspace.",
    noAuditLogs: "No audit events recorded yet.",
    importModalTitle: "Import Portable Workspace Configuration",
    importModalHint: "Paste a previously exported MCP Hub JSON configuration. Existing prefixes are skipped automatically.",
    importSubmit: "Import Connectors",
    cancel: "Cancel",
    save: "Save",
    copied: "Copied to clipboard",
    copyFailed: "Failed to copy",
    oauthRequestTitle: "OAuth 2.1 Authorization Request",
    approve: "Approve",
    deny: "Deny",
    tokenLifetime: "Token Lifetime",
  },
  uz: {
    heroTitle: `Barcha MCP serverlarni <span class="text-accent">bitta xavfsiz URL</span> orqali boshqaring.`,
    heroSub: "Claude Desktop, Cursor, VS Code va ChatGPT uchun global multi-tenant MCP gateway. Global katalogdan serverlarni ulang, tool sxemalarini tahrirlang, jonli JSON-RPC so'rovlarini sinang va kalitlarni shifrlangan holda saqlang.",
    signIn: "Kirish",
    signUp: "Ro'yxatdan o'tish",
    username: "Username",
    password: "Parol",
    chooseUsername: "Username tanlang",
    choosePassword: "Kuchli parol o'rnating (kamida 8 belgi)",
    usernamePlaceholder: "masalan: alex_dev",
    passwordPlaceholder: "••••••••",
    signInBtn: "Kirish",
    createAccountBtn: "Hisob yaratish",
    signOut: "Chiqish",
    tabConnectors: "Connectorlar",
    tabDirectory: "MCP Katalog",
    tabPlayground: "Live Playground",
    tabEndpoints: "Endpoints & Clients",
    tabSecurity: "Xavfsizlik & Audit",
    connectedServers: "Ulangan MCP Connectorlar",
    refresh: "Yangilash",
    exportJson: "Export JSON",
    importJson: "Import JSON",
    userLabel: "Foydalanuvchi",
    storageLabel: "Saqlash",
    securityLabel: "Xavfsizlik",
    encryptionLabel: "Shifrlash",
    active: "Faol",
    disabled: "O'chiq",
    oauthUnlinked: "OAuth Ulanmagan",
    oauthConnect: "OAuth Ulash",
    oauthReconnect: "Qayta ulash",
    testBtn: "Test",
    inspectBtn: "Inspect",
    toolsBtn: "Toollar",
    editBtn: "Tahrirlash",
    disableBtn: "O'chirish",
    enableBtn: "Yoqish",
    noConnectors: "Hozircha ulangan connector yo'q. MCP Katalog bo'limidan tayyor server tanlang yoki pastdagi forma orqali istalgan MCP serverni ulang.",
    addConnectorTitle: "Yangi MCP Connector Qo'shish",
    connectorName: "Connector Nomi",
    toolPrefix: "Tool Prefiksi",
    serverUrl: "MCP Server URL (toza public HTTPS URL)",
    authType: "Autentifikatsiya Turi",
    authOAuth: "OAuth 2.1 + PKCE (Dynamic Client Registration)",
    authNone: "Yo'q (Public / Avto OAuth Discovery)",
    authBearer: "Bearer Token",
    authHeader: "Maxsus HTTP Header",
    headerName: "Header Nomi",
    secretValue: "Token / API Key (AES-256-GCM shifrlanadi)",
    addConnectorBtn: "Connector Qo'shish",
    directoryTitle: "Global MCP Serverlar Katalogi",
    directorySub: "Dunyo bo'ylab mashhur rasmiy MCP serverlar uchun 1-klik shablonlar yoki istalgan maxsus Streamable HTTP server.",
    searchDirectory: "Server qidirish...",
    allCategories: "Barchasi",
    useTemplate: "Ulash",
    docsLink: "Hujjat",
    playgroundTitle: "Live JSON-RPC 2.0 Inspector",
    loadTools: "Toollarni yuklash",
    connectorLabel: "MCP Connector",
    toolLabel: "Tool",
    argsLabel: "Arguments (JSON Object)",
    sampleArgs: "Namuna JSON",
    runToolCall: "Run tools/call",
    running: "Bajarilmoqda...",
    payloadTitle: "JSON-RPC Request & Response",
    copy: "Nusxa",
    publicEndpointTitle: "Yagona Public MCP Endpoint",
    publicEndpointSub: "Claude Desktop, Cursor, VS Code va ChatGPT uchun yagona toza endpoint. URL oxiriga ?token= qo'shish shart emas — OAuth 2.1 + PKCE ishlatiladi.",
    copyUrl: "URL Nusxalash",
    clientConfigTitle: "AI Client Konfiguratsiyasi",
    discoveryTitle: "OAuth 2.1 Discovery Endpoints",
    curlTitle: "cURL Misollar",
    copyCurl: "cURL Nusxalash",
    oauthTokensTitle: "Ulangan AI Ilovalar & OAuth 2.1 Tokenlar",
    oauthTokensSub: "Har bir token PKCE (S256) bilan himoyalangan. Istalgan ilovaning ruxsatini 1-klik Revoke orqali bekor qiling.",
    noTokens: "Hozircha faol OAuth 2.1 tokenlar yo'q. Claude, Cursor, VS Code yoki ChatGPT ulanganda shu yerda ko'rinadi.",
    auditLogTitle: "Xavfsizlik va Amallar Audit Jurnali",
    auditLogSub: "So'nggi tool chaqiruvlari, OAuth ruxsatlari va konfiguratsiya o'zgarishlari.",
    noAuditLogs: "Hozircha audit yozuvlari yo'q.",
    importModalTitle: "Konfiguratsiyani Import Qilish (JSON)",
    importModalHint: "Oldin eksport qilingan MCP Hub JSON faylini joylashtiring. Mavjud prefikslar o'tkazib yuboriladi.",
    importSubmit: "Import Qilish",
    cancel: "Bekor qilish",
    save: "Saqlash",
    copied: "Buferga nusxalandi",
    copyFailed: "Nusxalashda xatolik",
    oauthRequestTitle: "OAuth 2.1 Ruxsat So'rovi",
    approve: "Ruxsat berish",
    deny: "Rad etish",
    tokenLifetime: "Token amal qilish muddati",
  },
};

function getLang() {
  const saved = localStorage.getItem("hub_lang");
  return saved === "uz" || saved === "en" ? saved : "en";
}

function t(key) {
  const lang = getLang();
  return I18N[lang]?.[key] || I18N.en[key] || key;
}

function applyLangChrome() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  const ht = $("hero-title");
  const hs = $("hero-sub");
  if (ht) ht.innerHTML = t("heroTitle");
  if (hs) hs.textContent = t("heroSub");
}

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
        openModal("OAuth 2.1 Authorization", `
          <p class="hint" style="margin-top:0">Your browser blocked the popup window. Open the authorization page directly below:</p>
          <div style="margin-top:16px;display:flex;gap:10px;justify-content:flex-end">
            <a class="primary" href="${escapeHtml(data.authorizeUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;padding:10px 18px;border-radius:0px;text-decoration:none;font-weight:600">
              ${icon("link")} Open OAuth Page
            </a>
          </div>
        `);
      }
    }
  } catch (err) {
    toast(err.message || "Failed to start OAuth flow", "err");
  }
}

const ICONS = {
  mcpLogo: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"><path d="M15.688 2.343a2.588 2.588 0 00-3.61 0l-9.626 9.44a.863.863 0 01-1.203 0 .823.823 0 010-1.18l9.626-9.44a4.313 4.313 0 016.016 0 4.116 4.116 0 011.204 3.54 4.3 4.3 0 013.609 1.18l.05.05a4.115 4.115 0 010 5.9l-8.706 8.537a.274.274 0 000 .393l1.788 1.754a.823.823 0 010 1.18.863.863 0 01-1.203 0l-1.788-1.753a1.92 1.92 0 010-2.754l8.706-8.538a2.47 2.47 0 000-3.54l-.05-.049a2.588 2.588 0 00-3.607-.003l-7.172 7.034-.002.002-.098.097a.863.863 0 01-1.204 0 .823.823 0 010-1.18l7.273-7.133a2.47 2.47 0 00-.003-3.537z"></path><path d="M14.485 4.703a.823.823 0 000-1.18.863.863 0 00-1.204 0l-7.119 6.982a4.115 4.115 0 000 5.9 4.314 4.314 0 006.016 0l7.12-6.982a.823.823 0 000-1.18.863.863 0 00-1.204 0l-7.119 6.982a2.588 2.588 0 01-3.61 0 2.47 2.47 0 010-3.54l7.12-6.982z"></path></svg>`,

  check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  edit: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>`,
  tools: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  play: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  refresh: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
  save: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  alert: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  search: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  power: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>`,
  user: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  key: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-1.5 1.5L14 9l-3 3-2 2-3 3 2 2 3-3 2-2 3.5-3.5a5.5 5.5 0 1 0-7.78-7.78z"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>`,
  logout: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  link: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  code: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  terminal: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  shield: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  grid: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  download: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  upload: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  spinner: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" class="spin"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>`,
};

function icon(name) {
  return ICONS[name] || "";
}

const VALID_TABS = ["connectors", "directory", "playground", "endpoints", "security"];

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
  catalogAll: [],
  catalog: [],
  catalogTotal: 0,
  catalogTotalAll: 0,
  catalogVisibleLimit: 96,
  catalogCategories: {},
  catalogLiveExtra: [],
  catalogLoading: false,
  catalogCategory: "all",
  catalogSearch: "",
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

async function copyText(text, label = t("copied")) {
  try {
    await navigator.clipboard.writeText(text);
    toast(label, "ok");
  } catch {
    toast(t("copyFailed"), "err");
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
            <button class="ghost" id="oauth-deny-err" style="flex:1">Return to Client</button>
          ` : ""}
          <button class="primary" id="oauth-go-home" style="flex:1">Go to Dashboard</button>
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
    oauthContext.error = "Missing required OAuth parameters (client_id or redirect_uri).";
    return false;
  }
  if (params.response_type !== "code" || params.code_challenge_method !== "S256" || !params.code_challenge) {
    oauthContext.status = "error";
    oauthContext.error = "Invalid OAuth parameters (response_type=code and PKCE S256 are required).";
    return false;
  }
  try {
    const res = await api(
      `/api/oauth/client?client_id=${encodeURIComponent(params.client_id)}&redirect_uri=${encodeURIComponent(params.redirect_uri)}`
    );
    if (!res.valid) {
      oauthContext.status = "error";
      oauthContext.error = res.error_description || res.error || "OAuth client validation failed.";
      return false;
    }
    oauthContext.clientName = res.client_name || "AI Application";
    oauthContext.status = "ready";
    return true;
  } catch (err) {
    oauthContext.status = "error";
    oauthContext.error = err.message || "Unable to verify OAuth client.";
    return false;
  }
}

async function maybeCompleteOAuth() {
  if (!isOAuthRoute()) return false;
  if (oauthContext.status === "error") {
    renderOAuthStatusCard("OAuth Connection Error", oauthContext.error, { isError: true, showActions: true });
    return true;
  }
  const oauth = oauthContext.params || getOAuthParams();
  if (!oauth || !state.username || !state.password) return false;

  oauthContext.status = "approving";
  renderOAuthStatusCard(
    `Connecting ${oauthContext.clientName || "AI Client"}...`,
    `Issuing OAuth 2.1 authorization code for @${state.username} and redirecting back to client.`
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
    renderOAuthStatusCard("Authorized!", "Redirecting back to application...");
    location.replace(targetUrl);
    return true;
  }
  throw new Error("Authorization code was not returned.");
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
        <button type="button" class="secondary small" id="modal-close-x" aria-label="Close">${icon("x")}</button>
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
  if (!username || !password) return toast("Username and password are required", "err");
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
    toast("Signed in successfully", "ok");
  } catch (err) {
    toast(err.message || "Sign in failed", "err");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function registerAccount() {
  const username = ($("reg-user")?.value || "").trim();
  const password = $("reg-pass")?.value || "";
  if (!username || !password) return toast("Username and password are required", "err");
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
    toast("Workspace created", "ok");
  } catch (err) {
    toast(err.message || "Registration failed", "err");
  } finally {
    if (btn) btn.disabled = false;
  }
}

function renderOAuthAuthorize() {
  if (oauthContext.status === "error") {
    renderOAuthStatusCard("OAuth Connection Error", oauthContext.error, { isError: true, showActions: true });
    return;
  }
  $("auth").hidden = false;
  $("dashboard").hidden = true;
  $("hero-section")?.classList.remove("hidden-on-dash");
  $("auth").innerHTML = `
    <div class="auth-container">
      <div class="card-title" style="margin-bottom:10px;color:var(--accent)">
        ${icon("link")} ${escapeHtml(t("oauthRequestTitle"))}
      </div>
      <p class="hint" style="margin:0 0 14px;line-height:1.6">
        <strong>${escapeHtml(oauthContext.clientName || "AI Application")}</strong> is requesting access to your <strong>@${escapeHtml(state.username)}</strong> MCP Hub workspace tools.
      </p>
      <label for="oauth-ttl">${escapeHtml(t("tokenLifetime"))}</label>
      <select id="oauth-ttl" style="margin-bottom:16px">
        <option value="86400" selected>24 hours (1 day)</option>
        <option value="604800">7 days</option>
        <option value="2592000">30 days</option>
        <option value="3600">1 hour</option>
      </select>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button type="button" class="secondary" id="oauth-deny-btn" style="flex:1">${escapeHtml(t("deny"))}</button>
        <button type="button" class="primary" id="oauth-approve-btn" style="flex:1">${icon("check")} ${escapeHtml(t("approve"))}</button>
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
      renderOAuthStatusCard("OAuth Error", err.message || "Authorization failed", { isError: true, showActions: true });
    }
  });
}

function clearSession() {
  ["hub_accountId", "hub_password", "hub_mcpKey", "hub_username"].forEach((k) => localStorage.removeItem(k));
}

async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Error ${res.status}`);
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

function renderAuth() {
  applyLangChrome();
  if (isOAuthRoute() && oauthContext.status === "error") {
    renderOAuthStatusCard("OAuth Connection Error", oauthContext.error, { isError: true, showActions: true });
    return;
  }
  $("auth").hidden = false;
  $("dashboard").hidden = true;
  $("hero-section")?.classList.remove("hidden-on-dash");
  const oauthBanner = isOAuthRoute() && oauthContext.status === "ready" ? `
    <div style="margin-bottom:16px;padding:12px 14px;border-radius:0px;background:var(--accent-dim);border:1px solid rgba(16,185,129,0.32);font-size:13px;line-height:1.5">
      <div style="font-weight:700;color:var(--accent);display:flex;align-items:center;gap:6px;margin-bottom:4px">
        ${icon("link")} ${escapeHtml(t("oauthRequestTitle"))}
      </div>
      <div><strong>${escapeHtml(oauthContext.clientName)}</strong> wants to connect to your MCP Hub account. Sign in or create a workspace to continue.</div>
      <div style="margin-top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <select id="oauth-ttl" style="flex:1;min-width:150px;padding:6px 10px;font-size:12px">
          <option value="86400" selected>Lifetime: 24 hours</option>
          <option value="604800">Lifetime: 7 days</option>
          <option value="2592000">Lifetime: 30 days</option>
          <option value="3600">Lifetime: 1 hour</option>
        </select>
        <button type="button" class="ghost" id="oauth-deny-btn" style="padding:6px 12px;font-size:12px">${escapeHtml(t("deny"))}</button>
      </div>
    </div>
  ` : "";

  $("auth").innerHTML = `
    <div class="auth-container">
      ${oauthBanner}
      <div class="auth-tabs">
        <button class="auth-tab-btn ${state.authTab === "login" ? "active" : ""}" id="tab-login-btn">
          ${icon("user")} ${escapeHtml(t("signIn"))}
        </button>
        <button class="auth-tab-btn ${state.authTab === "register" ? "active" : ""}" id="tab-register-btn">
          ${icon("plus")} ${escapeHtml(t("signUp"))}
        </button>
      </div>

      <div id="auth-login-panel" style="${state.authTab === "login" ? "" : "display:none;"}">
        <label>${escapeHtml(t("username"))}</label>
        <div class="input-with-icon">
          <span class="input-icon">${icon("user")}</span>
          <input id="login-user" value="${escapeHtml(state.username)}" placeholder="username" autocomplete="username" />
        </div>

        <label>${escapeHtml(t("password"))}</label>
        <div class="input-with-icon">
          <span class="input-icon">${icon("key")}</span>
          <input id="login-pass" type="password" value="${escapeHtml(state.password)}" placeholder="${escapeHtml(t("passwordPlaceholder"))}" autocomplete="current-password" />
        </div>

        <div style="margin-top:20px">
          <button class="primary" id="login" style="width:100%;padding:11px">
            ${escapeHtml(t("signInBtn"))} ${icon("play")}
          </button>
        </div>
      </div>

      <div id="auth-register-panel" style="${state.authTab === "register" ? "" : "display:none;"}">
        <label>${escapeHtml(t("chooseUsername"))}</label>
        <div class="input-with-icon">
          <span class="input-icon">${icon("user")}</span>
          <input id="reg-user" placeholder="${escapeHtml(t("usernamePlaceholder"))}" autocomplete="username" />
        </div>

        <label>${escapeHtml(t("choosePassword"))}</label>
        <div class="input-with-icon">
          <span class="input-icon">${icon("key")}</span>
          <input id="reg-pass" type="password" placeholder="${escapeHtml(t("passwordPlaceholder"))}" autocomplete="new-password" />
        </div>

        <div style="margin-top:20px">
          <button class="ok" id="create" style="width:100%;padding:11px">
            ${icon("plus")} ${escapeHtml(t("createAccountBtn"))}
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

  ["login-user", "login-pass"].forEach((id) => {
    $(id)?.addEventListener("keydown", (e) => { if (e.key === "Enter") doLogin(); });
  });
  ["reg-user", "reg-pass"].forEach((id) => {
    $(id)?.addEventListener("keydown", (e) => { if (e.key === "Enter") registerAccount(); });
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
  const tVal = Array.isArray(propSchema.type) ? propSchema.type[0] : propSchema.type;
  if (tVal === "number" || tVal === "integer") return 0;
  if (tVal === "boolean") return false;
  if (tVal === "array") return [];
  if (tVal === "object") return {};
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

const SEARCH_SYNONYMS = {
  ai: ["llm", "agent", "anthropic", "claude", "openai", "gpt", "gemini", "model", "inference", "rag"],
  claude: ["anthropic", "mcp", "modelcontextprotocol", "sonnet", "opus"],
  anthropic: ["claude", "mcp", "modelcontextprotocol"],
  openai: ["chatgpt", "gpt", "whisper", "dalle", "llm"],
  chatgpt: ["openai", "gpt", "llm"],
  db: ["database", "postgres", "postgresql", "mysql", "sqlite", "supabase", "neon", "mongo", "mongodb", "redis", "sql", "prisma", "turso", "bigquery", "snowflake"],
  database: ["postgres", "postgresql", "mysql", "sqlite", "supabase", "neon", "mongo", "mongodb", "redis", "sql", "prisma"],
  sql: ["postgres", "postgresql", "mysql", "sqlite", "supabase", "neon", "database", "query"],
  git: ["github", "gitlab", "bitbucket", "repo", "repository", "pr", "pull"],
  github: ["git", "repo", "repository", "actions", "copilot"],
  pay: ["stripe", "paypal", "square", "payment", "billing", "invoice", "checkout", "shopify"],
  payment: ["stripe", "paypal", "square", "billing", "invoice", "checkout", "shopify"],
  cloud: ["aws", "azure", "gcp", "cloudflare", "vercel", "netlify", "docker", "kubernetes", "k8s", "terraform"],
  docs: ["documentation", "context7", "deepwiki", "wiki", "notion", "confluence"],
  search: ["web", "fetch", "scrape", "crawl", "exa", "tavily", "firecrawl", "browser", "playwright", "puppeteer"],
  browser: ["playwright", "puppeteer", "scrape", "crawl", "web"],
  mail: ["email", "gmail", "resend", "sendgrid", "smtp", "inbox"],
  email: ["gmail", "mail", "resend", "sendgrid", "smtp", "inbox"],
  chat: ["slack", "discord", "telegram", "intercom", "zendesk", "whatsapp", "twilio"],
  design: ["figma", "ui", "ux", "canva", "sketch"],
  task: ["linear", "jira", "asana", "trello", "notion", "clickup", "todo"],
  monitor: ["sentry", "datadog", "grafana", "prometheus", "logs", "observability"],
  security: ["auth", "oauth", "vault", "secret", "sentry", "firewall", "compliance"],
};

function editDistanceBounded(a, b, maxDist = 2) {
  const al = a.length;
  const bl = b.length;
  if (Math.abs(al - bl) > maxDist) return maxDist + 1;
  const prev = new Array(bl + 1);
  const curr = new Array(bl + 1);
  for (let j = 0; j <= bl; j++) prev[j] = j;
  for (let i = 1; i <= al; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= bl; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
    for (let j = 0; j <= bl; j++) prev[j] = curr[j];
  }
  return prev[bl];
}

function hydrateLocalCatalogBundle() {
  if (state.catalogAll.length) return;
  const bundle = window.__MCP_CATALOG_BUNDLE__;
  if (!bundle || !Array.isArray(bundle.rows)) return;
  state.catalogAll = bundle.rows.map((r, idx) => {
    const nameLow = String(r[2] || "").toLowerCase();
    const prefixLow = String(r[3] || "").toLowerCase();
    const hay = `${r[2]} ${r[1]} ${r[3]} ${r[4]} ${r[8]} ${r[5]}`.toLowerCase();
    const words = `${nameLow} ${prefixLow}`.split(/[^a-z0-9]+/).filter((w) => w.length >= 3);
    return {
      id: r[0],
      registryName: r[1],
      name: r[2],
      prefix: r[3],
      category: r[4],
      url: r[5],
      authType: r[6],
      authHeader: r[7],
      description: r[8],
      docsUrl: r[9],
      logoUrl: r[10],
      official: Boolean(r[11]),
      rank: idx,
      _hay: hay,
      _nameLow: nameLow,
      _prefixLow: prefixLow,
      _words: words,
    };
  });
  state.catalogTotalAll = state.catalogAll.length;
  if (bundle.categories && typeof bundle.categories === "object") {
    state.catalogCategories = bundle.categories;
  }
  applyLocalCatalogFilter();
}

function smartFilterAndRank(list, rawQuery, category) {
  let base = category && category !== "all" ? list.filter((s) => s.category === category) : list;
  const q = String(rawQuery || "").trim().toLowerCase();
  if (!q) return base;

  const tokens = q.split(/\s+/).filter(Boolean);
  const expandedGroups = tokens.map((tok) => {
    const syns = SEARCH_SYNONYMS[tok] || [];
    return [tok, ...syns];
  });

  const scored = [];
  for (let i = 0; i < base.length; i++) {
    const s = base[i];
    let matchesAllGroups = true;
    let directHits = 0;
    let fuzzyBonus = 0;

    for (let g = 0; g < expandedGroups.length; g++) {
      const group = expandedGroups[g];
      const primaryTok = group[0];
      let groupMatched = false;

      for (let k = 0; k < group.length; k++) {
        if (s._hay.includes(group[k])) {
          groupMatched = true;
          if (k === 0) directHits++;
          break;
        }
      }

      // Adaptive typo tolerance (e.g. "githb" -> "github", "anthrpic" -> "anthropic", "stipe" -> "stripe")
      if (!groupMatched && primaryTok.length >= 4 && Array.isArray(s._words)) {
        const maxErr = primaryTok.length >= 7 ? 2 : 1;
        for (let w = 0; w < s._words.length; w++) {
          const dist = editDistanceBounded(primaryTok, s._words[w], maxErr);
          if (dist <= maxErr) {
            groupMatched = true;
            fuzzyBonus += (maxErr - dist + 1) * 140;
            break;
          }
        }
      }

      if (!groupMatched) {
        matchesAllGroups = false;
        break;
      }
    }
    if (!matchesAllGroups) continue;

    let score = directHits * 350 + fuzzyBonus - s.rank * 0.008;
    if (s._nameLow === q || s._prefixLow === q) score += 6000;
    else if (s._nameLow.startsWith(q) || s._prefixLow.startsWith(q)) score += 3000;
    else if (s._nameLow.includes(q)) score += 1500;
    if (s.official) score += 900;
    scored.push({ s, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((x) => x.s);
}

function applyLocalCatalogFilter() {
  hydrateLocalCatalogBundle();
  const combined = state.catalogLiveExtra.length
    ? [...state.catalogAll, ...state.catalogLiveExtra]
    : state.catalogAll;
  const filtered = smartFilterAndRank(combined, state.catalogSearch, state.catalogCategory);
  state.catalog = filtered;
  state.catalogTotal = filtered.length;
  state.catalogTotalAll = combined.length;
}

let catalogLiveTimer = null;
async function fetchCatalog(opts = {}) {
  if (opts.category !== undefined) state.catalogCategory = opts.category;
  if (opts.q !== undefined) state.catalogSearch = opts.q;
  if (opts.resetLimit !== false) state.catalogVisibleLimit = 96;

  applyLocalCatalogFilter();

  // If bundle wasn't present in window for any reason, fallback to /api/catalog
  if (!state.catalogAll.length) {
    state.catalogLoading = true;
    try {
      const data = await api("/api/catalog?limit=200");
      if (Array.isArray(data?.servers)) {
        state.catalogAll = data.servers.map((s, idx) => ({
          ...s,
          rank: idx,
          _hay: `${s.name} ${s.registryName || ""} ${s.prefix} ${s.category} ${s.description} ${s.url}`.toLowerCase(),
          _nameLow: String(s.name || "").toLowerCase(),
          _prefixLow: String(s.prefix || "").toLowerCase(),
        }));
        if (data.categories) state.catalogCategories = data.categories;
        applyLocalCatalogFilter();
      }
    } catch (err) {
      console.warn("Catalog fallback fetch failed:", err);
    } finally {
      state.catalogLoading = false;
    }
  }

  // Also query live upstream MCP Registry in background when user types a specific search with few local hits
  const q = state.catalogSearch.trim();
  if (q.length >= 2) {
    clearTimeout(catalogLiveTimer);
    catalogLiveTimer = setTimeout(async () => {
      try {
        const data = await api(`/api/catalog?q=${encodeURIComponent(q)}&limit=50`);
        if (Array.isArray(data?.servers) && data.servers.length) {
          const existingUrls = new Set(state.catalogAll.map((x) => String(x.url || "").toLowerCase()));
          const existingExtra = new Set(state.catalogLiveExtra.map((x) => String(x.url || "").toLowerCase()));
          let added = 0;
          for (const s of data.servers) {
            const u = String(s.url || "").toLowerCase();
            if (!u || existingUrls.has(u) || existingExtra.has(u)) continue;
            existingExtra.add(u);
            state.catalogLiveExtra.push({
              ...s,
              rank: state.catalogAll.length + state.catalogLiveExtra.length,
              _hay: `${s.name} ${s.registryName || ""} ${s.prefix} ${s.category} ${s.description} ${s.url}`.toLowerCase(),
              _nameLow: String(s.name || "").toLowerCase(),
              _prefixLow: String(s.prefix || "").toLowerCase(),
            });
            added++;
          }
          if (added > 0) {
            applyLocalCatalogFilter();
            if (state.activeTab === "directory" && state.account) renderDirectoryGridOnly();
          }
        }
      } catch {}
    }, 180);
  }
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
    if (cached.length && !cached.some((x) => x.exposedName === state.playground.selectedTool)) {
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
    const enabledTools = tools.filter((x) => x.exposedName);
    if (enabledTools.length) {
      const keep = enabledTools.find((x) => x.exposedName === state.playground.selectedTool) || enabledTools[0];
      state.playground.selectedTool = keep.exposedName;
      state.playground.argsJson = buildSampleArgsFromTool(keep);
    } else {
      state.playground.selectedTool = "";
      state.playground.argsJson = "{}";
    }
  } catch (err) {
    toast(err.message || "Failed to fetch tools", "err");
  }
  if (state.activeTab === "playground") renderDash();
}

function renderDash() {
  applyLangChrome();
  const a = state.account;
  const connectors = a.connectors || [];
  const enabledCount = connectors.filter((c) => c.enabled !== false).length;
  const activeTab = VALID_TABS.includes(state.activeTab) ? state.activeTab : "connectors";
  const publicMcpUrl = getHubPublicMcpUrl();

  if (!state.playground.connectorId && connectors.length) {
    const firstEnabled = connectors.find((c) => c.enabled !== false) || connectors[0];
    state.playground.connectorId = firstEnabled.id;
  }

  $("top-actions").innerHTML = `
    <span class="user-badge" title="Active workspace">${icon("user")} @${escapeHtml(a.username)}</span>
    <button class="secondary small" id="logout">${icon("logout")} ${escapeHtml(t("signOut"))}</button>
  `;
  $("logout").addEventListener("click", logout);

  const tabsMeta = [
    { id: "connectors", label: t("tabConnectors"), icon: "link", count: `${enabledCount}/${connectors.length}` },
    { id: "directory", label: t("tabDirectory"), icon: "grid", count: (state.catalogTotalAll || state.catalog.length) ? `${(state.catalogTotalAll || state.catalog.length).toLocaleString()}+` : null },
    { id: "playground", label: t("tabPlayground"), icon: "terminal", count: null },
    { id: "endpoints", label: t("tabEndpoints"), icon: "code", count: null },
    { id: "security", label: t("tabSecurity"), icon: "shield", count: state.oauthTokens.length ? String(state.oauthTokens.length) : null },
  ];

  let panelHtml = "";
  if (activeTab === "connectors") panelHtml = renderConnectorsTab(a, connectors, enabledCount);
  else if (activeTab === "directory") panelHtml = renderDirectoryTab(connectors);
  else if (activeTab === "playground") panelHtml = renderPlaygroundTab(connectors);
  else if (activeTab === "endpoints") panelHtml = renderEndpointsTab(publicMcpUrl);
  else if (activeTab === "security") panelHtml = renderSecurityTab(a);

  $("auth").hidden = true;
  $("dashboard").hidden = false;
  $("hero-section")?.classList.add("hidden-on-dash");
  $("dashboard").innerHTML = `
    <div class="workspace-tabs-wrap">
      <div class="workspace-tabs" role="tablist" aria-label="MCP Hub navigation">
        ${tabsMeta.map((tab) => `
          <button
            type="button"
            class="ws-tab ${activeTab === tab.id ? "active" : ""}"
            role="tab"
            id="tab-${tab.id}"
            aria-selected="${activeTab === tab.id ? "true" : "false"}"
            aria-controls="panel-${tab.id}"
            tabindex="${activeTab === tab.id ? "0" : "-1"}"
            data-ws-tab="${tab.id}"
          >
            ${icon(tab.icon)}
            <span>${escapeHtml(tab.label)}</span>
            ${tab.count !== null ? `<span class="ws-tab-count">${escapeHtml(tab.count)}</span>` : ""}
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
  else if (activeTab === "directory") bindDirectoryTab();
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
  const quickTemplates = (state.catalog.length ? state.catalog : [
    { id: "github", name: "GitHub Official MCP", prefix: "github", url: "https://api.githubcopilot.com/mcp/", authType: "oauth" },
    { id: "linear", name: "Linear", prefix: "linear", url: "https://mcp.linear.app/mcp", authType: "oauth" },
    { id: "notion", name: "Notion", prefix: "notion", url: "https://mcp.notion.com/mcp", authType: "oauth" },
    { id: "stripe", name: "Stripe", prefix: "stripe", url: "https://mcp.stripe.com", authType: "oauth" },
    { id: "cloudflare", name: "Cloudflare", prefix: "cf", url: "https://docs.mcp.cloudflare.com/mcp", authType: "oauth" },
    { id: "context7", name: "Context7 Docs", prefix: "context7", url: "https://mcp.context7.com/mcp", authType: "none" },
  ]).slice(0, 8);

  const listHtml = connectors.length
    ? connectors.map((c) => {
        const isBearer = c.authType === "bearer" || (c.authType === "header" && String(c.authHeader || "").toLowerCase() === "authorization");
        const isHeader = c.authType === "header" && !isBearer;
        const supportsOAuth = !isBearer && !isHeader && /^https?:\/\//i.test(String(c.url || ""));
        const oauthReady = Boolean(c.oauthConnected || c.oauth?.connected);
        let authBadge = "";
        if (supportsOAuth) {
          authBadge = oauthReady
            ? `<span class="badge on">OAuth ✓</span>`
            : `<span class="badge warn">${escapeHtml(t("oauthUnlinked"))}</span>`;
        } else if (isBearer) {
          authBadge = `<span class="badge cyan">Bearer Token</span>`;
        } else if (isHeader) {
          authBadge = `<span class="badge cyan">${escapeHtml(c.authHeader || "Custom Header")}</span>`;
        }

        const overrideCount = Object.keys(c.toolOverrides || {}).length;
        const customCount = Array.isArray(c.customTools) ? c.customTools.length : 0;

        return `
          <div class="connector-item ${c.enabled !== false ? "active" : ""}">
            <div class="connector-row-1">
              <div class="connector-meta-left">
                <span class="connector-title">${escapeHtml(c.name)}</span>
                <span class="prefix-tag">${escapeHtml(c.prefix)}__*</span>
                <span class="badge ${c.enabled !== false ? "on" : "off"}">${escapeHtml(c.enabled !== false ? t("active") : t("disabled"))}</span>
                ${authBadge}
                ${overrideCount ? `<span class="badge cyan">${overrideCount} override</span>` : ""}
                ${customCount ? `<span class="badge custom">+${customCount} custom</span>` : ""}
              </div>
              <div class="connector-actions">
                ${supportsOAuth ? `<button class="${oauthReady ? "secondary" : "primary"} small" data-oauth="${escapeHtml(c.id)}">${icon("key")} ${escapeHtml(oauthReady ? t("oauthReconnect") : t("oauthConnect"))}</button>` : ""}
                <button class="secondary small" data-test="${escapeHtml(c.id)}">${icon("play")} ${escapeHtml(t("testBtn"))}</button>
                <button class="secondary small" data-inspect="${escapeHtml(c.id)}" title="Open in Playground">${icon("terminal")} ${escapeHtml(t("inspectBtn"))}</button>
                <button class="secondary small" data-tools="${escapeHtml(c.id)}">${icon("tools")} ${escapeHtml(t("toolsBtn"))}</button>
                <button class="secondary small" data-edit="${escapeHtml(c.id)}">${icon("edit")} ${escapeHtml(t("editBtn"))}</button>
                <button class="secondary small" data-toggle="${escapeHtml(c.id)}">${icon("power")} ${escapeHtml(c.enabled !== false ? t("disableBtn") : t("enableBtn"))}</button>
                <button class="danger small" data-del="${escapeHtml(c.id)}" title="Delete">${icon("trash")}</button>
              </div>
            </div>
            <div class="connector-row-2">
              <div class="connector-url">${escapeHtml(c.url)}</div>
            </div>
            <pre class="connector-result" id="res-${escapeHtml(c.id)}"></pre>
          </div>
        `;
      }).join("")
    : `<div class="empty-state">${escapeHtml(t("noConnectors"))}</div>`;

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${icon("link")} ${escapeHtml(t("connectedServers"))} (${enabledCount}/${connectors.length})</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="secondary small" id="export-config-btn">${icon("download")} ${escapeHtml(t("exportJson"))}</button>
          <button class="secondary small" id="import-config-btn">${icon("upload")} ${escapeHtml(t("importJson"))}</button>
          <button class="secondary small" id="refresh-account-btn">${icon("refresh")} ${escapeHtml(t("refresh"))}</button>
        </div>
      </div>
      <div class="meta-row" style="margin-top:0;margin-bottom:16px">
        <div class="meta-item">${escapeHtml(t("userLabel"))}<span class="val">@${escapeHtml(a.username)}</span></div>
        <div class="meta-item">${escapeHtml(t("storageLabel"))}<span class="val">${escapeHtml(a.storage || "memory")}</span></div>
        <div class="meta-item">${escapeHtml(t("securityLabel"))}<span class="val" style="color:var(--accent)">OAuth 2.1 + PKCE</span></div>
        <div class="meta-item">${escapeHtml(t("encryptionLabel"))}<span class="val" style="color:var(--cyan)">AES-256-GCM</span></div>
      </div>
      <div class="connector-list">${listHtml}</div>
    </div>

    <div class="card section-gap">
      <div class="card-header">
        <div class="card-title">${icon("plus")} ${escapeHtml(t("addConnectorTitle"))}</div>
        <button type="button" class="secondary small" id="browse-dir-btn">${icon("grid")} ${escapeHtml(t("tabDirectory"))}</button>
      </div>
      <div class="toolbar-row" style="margin-bottom:14px">
        <div class="filter-pills">
          ${quickTemplates.map((p, idx) => `
            <button type="button" class="pill-btn" data-preset="${idx}">+ ${escapeHtml(p.name)}</button>
          `).join("")}
        </div>
      </div>
      <div class="grid-3">
        <div>
          <label for="c-name">${escapeHtml(t("connectorName"))}</label>
          <input id="c-name" placeholder="e.g. GitHub" />
        </div>
        <div>
          <label for="c-prefix">${escapeHtml(t("toolPrefix"))}</label>
          <input id="c-prefix" placeholder="e.g. github" />
        </div>
        <div>
          <label for="c-url">${escapeHtml(t("serverUrl"))}</label>
          <input id="c-url" placeholder="https://mcp.example.com/mcp" />
        </div>
      </div>
      <div class="grid-3" style="margin-top:12px">
        <div>
          <label for="c-auth">${escapeHtml(t("authType"))}</label>
          <select id="c-auth">
            <option value="oauth" selected>${escapeHtml(t("authOAuth"))}</option>
            <option value="none">${escapeHtml(t("authNone"))}</option>
            <option value="bearer">${escapeHtml(t("authBearer"))}</option>
            <option value="header">${escapeHtml(t("authHeader"))}</option>
          </select>
        </div>
        <div id="c-header-wrap" style="display:none">
          <label for="c-header">${escapeHtml(t("headerName"))}</label>
          <input id="c-header" placeholder="X-API-Key" />
        </div>
        <div id="c-val-wrap" style="display:none">
          <label for="c-val">${escapeHtml(t("secretValue"))}</label>
          <input id="c-val" type="password" placeholder="••••••••••••" />
        </div>
      </div>
      <div style="margin-top:16px;display:flex;justify-content:flex-end">
        <button class="primary" id="add-connector">${icon("plus")} ${escapeHtml(t("addConnectorBtn"))}</button>
      </div>
    </div>
  `;
}

function bindConnectorsTab(connectors) {
  const quickTemplates = (state.catalog.length ? state.catalog : [
    { id: "github", name: "GitHub Official MCP", prefix: "github", url: "https://api.githubcopilot.com/mcp/", authType: "oauth" },
    { id: "linear", name: "Linear", prefix: "linear", url: "https://mcp.linear.app/mcp", authType: "oauth" },
    { id: "notion", name: "Notion", prefix: "notion", url: "https://mcp.notion.com/mcp", authType: "oauth" },
    { id: "stripe", name: "Stripe", prefix: "stripe", url: "https://mcp.stripe.com", authType: "oauth" },
    { id: "cloudflare", name: "Cloudflare", prefix: "cf", url: "https://docs.mcp.cloudflare.com/mcp", authType: "oauth" },
    { id: "context7", name: "Context7 Docs", prefix: "context7", url: "https://mcp.context7.com/mcp", authType: "none" },
  ]).slice(0, 8);

  $("refresh-account-btn")?.addEventListener("click", () => loadAccount().then(() => toast("Workspace refreshed", "ok")));
  $("browse-dir-btn")?.addEventListener("click", () => setActiveTab("directory"));

  $("export-config-btn")?.addEventListener("click", async () => {
    try {
      const bundle = await authApi(`/api/account/${state.accountId}/export`, {
        method: "POST",
        body: "{}",
      });
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mcp-hub-${state.username || "workspace"}-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast("Workspace exported as JSON", "ok");
    } catch (err) {
      toast(err.message || "Export failed", "err");
    }
  });

  $("import-config-btn")?.addEventListener("click", () => {
    openModal(t("importModalTitle"), `
      <p class="hint" style="margin-top:0">${escapeHtml(t("importModalHint"))}</p>
      <textarea id="import-json-input" class="mono" style="min-height:200px" placeholder='{"connectors":[{"name":"Linear","prefix":"linear","url":"https://mcp.linear.app/mcp","authType":"oauth"}]}'></textarea>
      <div style="margin-top:16px;display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="secondary" id="import-cancel">${escapeHtml(t("cancel"))}</button>
        <button type="button" class="primary" id="import-submit">${icon("upload")} ${escapeHtml(t("importSubmit"))}</button>
      </div>
    `);
    $("import-cancel")?.addEventListener("click", closeModal);
    $("import-submit")?.addEventListener("click", async () => {
      try {
        const parsed = JSON.parse($("import-json-input")?.value || "{}");
        const list = Array.isArray(parsed) ? parsed : parsed.connectors;
        if (!Array.isArray(list) || !list.length) {
          return toast("Valid JSON with a non-empty 'connectors' array is required", "err");
        }
        const res = await authApi(`/api/account/${state.accountId}/import`, {
          method: "POST",
          body: JSON.stringify({ connectors: list }),
        });
        closeModal();
        toast(`Imported ${res.imported} connector(s)`, "ok");
        await loadAccount();
      } catch (err) {
        toast(err.message || "Import failed", "err");
      }
    });
  });

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = quickTemplates[Number(btn.dataset.preset)];
      if (!p) return;
      $("c-name").value = p.name;
      $("c-prefix").value = p.prefix;
      $("c-url").value = p.url;
      $("c-auth").value = p.authType || "oauth";
      $("c-auth").dispatchEvent(new Event("change"));
      toast(`${p.name} template filled`, "ok");
    });
  });

  $("c-auth")?.addEventListener("change", () => {
    const type = $("c-auth").value;
    $("c-header-wrap").style.display = type === "header" ? "" : "none";
    $("c-val-wrap").style.display = (type === "bearer" || type === "header") ? "" : "none";
  });

  $("add-connector")?.addEventListener("click", async () => {
    const name = $("c-name").value.trim();
    const prefix = $("c-prefix").value.trim();
    const url = $("c-url").value.trim();
    const authType = $("c-auth").value;
    const authHeader = $("c-header")?.value.trim() || "";
    const authValue = $("c-val")?.value.trim() || "";
    if (!name || !prefix || !url) return toast("Name, prefix, and URL are required", "err");
    if (/[?&](token|k|MCP_AUTH_TOKEN)=/i.test(url)) {
      return toast("Do not append ?token= or ?k= to the URL; use clean public URLs and OAuth/Headers", "err");
    }
    try {
      await authApi(`/api/account/${state.accountId}/connectors`, {
        method: "POST",
        body: JSON.stringify({ name, prefix, url, authType, authHeader, authValue }),
      });
      toast(`${name} added`, "ok");
      await loadAccount();
    } catch (err) {
      toast(err.message || "Failed to add connector", "err");
    }
  });

  document.querySelectorAll("[data-oauth]").forEach((btn) => {
    btn.addEventListener("click", () => startConnectorOAuth(btn.dataset.oauth));
  });

  document.querySelectorAll("[data-inspect]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.playground.connectorId = btn.dataset.inspect;
      state.playground.selectedTool = "";
      state.playground.lastRequest = null;
      state.playground.lastResponse = null;
      setActiveTab("playground");
      fetchPlaygroundTools(btn.dataset.inspect, false);
    });
  });

  document.querySelectorAll("[data-test]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.test;
      const out = $(`res-${id}`);
      const origHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `${icon("spinner")} Testing...`;
      if (out) {
        out.className = "connector-result visible";
        out.textContent = "Testing connection and tools/list...";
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
        toast(res.ok ? `Connected (${res.count || 0} tools, ${ms}ms)` : (res.error || "Connection test failed"), res.ok ? "ok" : "err");
      } catch (err) {
        if (out) {
          out.className = "connector-result visible err";
          out.textContent = err.message || "Connection error";
        }
        toast(err.message || "Connection test failed", "err");
      } finally {
        btn.disabled = false;
        btn.innerHTML = origHtml;
      }
    });
  });

  document.querySelectorAll("[data-tools]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = connectors.find((x) => x.id === btn.dataset.tools);
      if (c) openToolsEditor(c);
    });
  });

  document.querySelectorAll("[data-edit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = connectors.find((x) => x.id === btn.dataset.edit);
      if (c) openConnectorEditor(c);
    });
  });

  document.querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const c = connectors.find((x) => x.id === btn.dataset.toggle);
      if (!c) return;
      try {
        await authApi(`/api/account/${state.accountId}/connectors/${c.id}`, {
          method: "PUT",
          body: JSON.stringify({ enabled: c.enabled === false }),
        });
        toast(c.enabled === false ? "Connector enabled" : "Connector disabled", "ok");
        await loadAccount();
      } catch (err) {
        toast(err.message || "Failed to update status", "err");
      }
    });
  });

  document.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const c = connectors.find((x) => x.id === btn.dataset.del);
      if (!c || !confirm(`Delete connector "${c.name}"?`)) return;
      try {
        await authApi(`/api/account/${state.accountId}/connectors/${c.id}`, { method: "DELETE" });
        toast("Connector deleted", "ok");
        await loadAccount();
      } catch (err) {
        toast(err.message || "Delete failed", "err");
      }
    });
  });
}

function renderServerLogo(item) {
  const logoUrl = String(item?.logoUrl || "").trim();
  const fallbackSvg = icon("mcpLogo");
  if (!logoUrl) {
    return `<span class="server-logo-box">${fallbackSvg}</span>`;
  }
  return `<span class="server-logo-box"><img src="${escapeHtml(logoUrl)}" alt="" loading="lazy" data-fallback-logo="1" /></span>`;
}

function attachLogoFallbacks(root = document) {
  root.querySelectorAll("img[data-fallback-logo]").forEach((img) => {
    if (img.dataset.boundFallback) return;
    img.dataset.boundFallback = "1";
    img.addEventListener("error", () => {
      const box = img.parentElement;
      if (box) box.innerHTML = icon("mcpLogo");
    });
  });
}

function renderDirectoryCardsHtml(items, connectedPrefixes) {
  if (!items.length) {
    return `<div class="empty-state">${state.catalogLoading ? "Loading MCP servers..." : "No matching MCP servers found. Try another keyword or add any custom MCP URL."}</div>`;
  }
  return items.map((item) => {
    const alreadyAdded = connectedPrefixes.has(item.prefix);
    return `
      <div class="catalog-card">
        <div>
          <div class="catalog-card-head">
            <div class="catalog-title-group">
              ${renderServerLogo(item)}
              <div style="min-width:0;flex:1">
                <div class="catalog-card-title">${escapeHtml(item.name)}</div>
                ${item.registryName ? `<div class="registry-id-tag" title="${escapeHtml(item.registryName)}">${escapeHtml(item.registryName)}</div>` : ""}
              </div>
            </div>
            <span class="badge cyan catalog-cat-badge" title="${escapeHtml(item.category)}">${escapeHtml(item.category)}</span>
          </div>
          <div class="catalog-meta-row">
            ${item.official ? `<span class="official-pill">✓ Official</span>` : `<span class="official-pill" style="color:#38bdf8;border-color:rgba(56,189,248,0.35);background:rgba(56,189,248,0.08)">Registry</span>`}
            <span class="prefix-tag">${escapeHtml(item.prefix)}__*</span>
            ${alreadyAdded ? `<span class="badge on">Added</span>` : ""}
          </div>
          <p class="catalog-card-desc">${escapeHtml(item.description)}</p>
        </div>
        <div class="catalog-card-foot">
          <span class="hint" style="margin:0;font-size:11px">${escapeHtml(String(item.authType || "oauth").toUpperCase())}</span>
          <div style="display:flex;gap:6px">
            ${item.docsUrl ? `<a class="secondary small" href="${escapeHtml(item.docsUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;height:28px;padding:0 9px;border:1px solid #18181b;color:#a1a1aa;text-decoration:none;font-size:12px">${escapeHtml(t("docsLink"))}</a>` : ""}
            <button type="button" class="primary small" data-dir-use="${escapeHtml(item.id)}">${icon("plus")} ${escapeHtml(t("useTemplate"))}</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderDirectoryGridOnly() {
  const grid = $("dir-catalog-grid");
  const statusEl = $("dir-status-bar");
  if (!grid) return;
  const connectors = state.account?.connectors || [];
  const connectedPrefixes = new Set(connectors.map((c) => c.prefix));
  const visibleItems = state.catalog.slice(0, state.catalogVisibleLimit);
  grid.innerHTML = renderDirectoryCardsHtml(visibleItems, connectedPrefixes);
  attachLogoFallbacks(grid);
  bindDirectoryCardButtons();
  if (statusEl) {
    statusEl.innerHTML = `
      <div class="pagination-info">
        Showing <strong>${visibleItems.length.toLocaleString()}</strong> of <strong>${state.catalog.length.toLocaleString()}</strong> matching servers (Sorted by global popularity)
      </div>
      ${visibleItems.length < state.catalog.length ? `<button type="button" class="secondary small" id="dir-show-more">Load More (+${Math.min(150, state.catalog.length - visibleItems.length)})</button>` : ""}
    `;
    $("dir-show-more")?.addEventListener("click", () => {
      state.catalogVisibleLimit += 150;
      renderDirectoryGridOnly();
    });
  }
}

function renderDirectoryTab(connectors) {
  hydrateLocalCatalogBundle();
  const catCounts = state.catalogCategories || {};
  const catKeys = Object.keys(catCounts).length
    ? Object.keys(catCounts)
    : ["all", ...Array.from(new Set(state.catalogAll.map((s) => s.category).filter(Boolean)))];
  const connectedPrefixes = new Set(connectors.map((c) => c.prefix));
  const totalAll = state.catalogTotalAll || state.catalogAll.length;
  const visibleItems = state.catalog.slice(0, state.catalogVisibleLimit);

  return `
    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title">${icon("mcpLogo")} ${escapeHtml(t("directoryTitle"))} <span class="badge on" style="margin-left:6px">${totalAll.toLocaleString()}+ INSTANT REGISTRY</span></div>
          <p class="hint" style="margin-top:4px">Ranked by global popularity — Anthropic, Claude, GitHub, Linear, Notion, Stripe, Cloudflare, Supabase & all ${totalAll.toLocaleString()}+ MCP servers ready in 0ms.</p>
        </div>
      </div>

      <div class="dir-sticky-bar">
        <div class="dir-search-row">
          <div class="dir-search-box">
            ${icon("search")}
            <input id="dir-search" autocomplete="off" spellcheck="false" placeholder="Search ${totalAll.toLocaleString()}+ MCP servers (Anthropic, Claude, GitHub, Postgres, Stripe, AI)..." value="${escapeHtml(state.catalogSearch)}" />
            <button type="button" class="dir-clear-btn" id="dir-clear-search" title="Clear search" style="${state.catalogSearch ? "" : "display:none"}">✕</button>
          </div>
        </div>
        <div class="dir-quick-chips" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:#71717a">
          <span style="font-family:var(--font-mono)">Popular:</span>
          <button type="button" class="pill-btn" data-quick-q="Anthropic" style="height:22px;padding:0 8px;font-size:11px">Anthropic</button><button type="button" class="pill-btn" data-quick-q="Claude" style="height:22px;padding:0 8px;font-size:11px">Claude</button><button type="button" class="pill-btn" data-quick-q="GitHub" style="height:22px;padding:0 8px;font-size:11px">GitHub</button><button type="button" class="pill-btn" data-quick-q="Postgres" style="height:22px;padding:0 8px;font-size:11px">Postgres</button><button type="button" class="pill-btn" data-quick-q="Stripe" style="height:22px;padding:0 8px;font-size:11px">Stripe</button><button type="button" class="pill-btn" data-quick-q="Linear" style="height:22px;padding:0 8px;font-size:11px">Linear</button><button type="button" class="pill-btn" data-quick-q="Notion" style="height:22px;padding:0 8px;font-size:11px">Notion</button><button type="button" class="pill-btn" data-quick-q="Cloudflare" style="height:22px;padding:0 8px;font-size:11px">Cloudflare</button><button type="button" class="pill-btn" data-quick-q="Figma" style="height:22px;padding:0 8px;font-size:11px">Figma</button><button type="button" class="pill-btn" data-quick-q="Slack" style="height:22px;padding:0 8px;font-size:11px">Slack</button><button type="button" class="pill-btn" data-quick-q="Browser" style="height:22px;padding:0 8px;font-size:11px">Browser</button><button type="button" class="pill-btn" data-quick-q="AI" style="height:22px;padding:0 8px;font-size:11px">AI</button>
        </div>
        <div class="dir-pills-scroll">
          ${catKeys.map((cat) => {
            const cnt = catCounts[cat];
            const label = cat === "all" ? t("allCategories") : cat;
            return `
              <button type="button" class="pill-btn ${state.catalogCategory === cat ? "active" : ""}" data-cat="${escapeHtml(cat)}">
                ${escapeHtml(label)}${cnt !== undefined ? ` (${Number(cnt).toLocaleString()})` : ""}
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <div class="catalog-grid" id="dir-catalog-grid">
        ${renderDirectoryCardsHtml(visibleItems, connectedPrefixes)}
      </div>

      <div class="pagination-bar" id="dir-status-bar">
        <div class="pagination-info">
          Showing <strong>${visibleItems.length.toLocaleString()}</strong> of <strong>${state.catalog.length.toLocaleString()}</strong> matching servers (Sorted by global popularity)
        </div>
        ${visibleItems.length < state.catalog.length ? `<button type="button" class="secondary small" id="dir-show-more">Load More (+${Math.min(150, state.catalog.length - visibleItems.length)})</button>` : ""}
      </div>
    </div>
  `;
}

let dirScrollListenerBound = false;
function bindDirectoryCardButtons() {
  document.querySelectorAll("[data-dir-use]").forEach((btn) => {
    if (btn.dataset.boundUse) return;
    btn.dataset.boundUse = "1";
    btn.addEventListener("click", () => {
      const item = state.catalog.find((x) => x.id === btn.dataset.dirUse) || state.catalogAll.find((x) => x.id === btn.dataset.dirUse);
      if (!item) return;
      openModal(`Connect ${item.name}`, `
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          ${renderServerLogo(item)}
          <div>
            <div style="font-weight:700;color:#fff;font-size:15px">${escapeHtml(item.name)}</div>
            <div style="font-size:11px;color:#71717a;font-family:var(--font-mono)">${escapeHtml(item.registryName || item.url)}</div>
          </div>
        </div>
        <p class="hint" style="margin-top:0">${escapeHtml(item.description)}</p>
        <div class="grid-2">
          <div>
            <label>${escapeHtml(t("connectorName"))}</label>
            <input id="dir-c-name" value="${escapeHtml(item.name)}" />
          </div>
          <div>
            <label>${escapeHtml(t("toolPrefix"))}</label>
            <input id="dir-c-prefix" value="${escapeHtml(item.prefix)}" />
          </div>
        </div>
        <div style="margin-top:12px">
          <label>${escapeHtml(t("serverUrl"))}</label>
          <input id="dir-c-url" value="${escapeHtml(item.url)}" placeholder="https://mcp.example.com/mcp" />
        </div>
        <div class="grid-2" style="margin-top:12px">
          <div>
            <label>${escapeHtml(t("authType"))}</label>
            <select id="dir-c-auth">
              <option value="oauth" ${item.authType === "oauth" ? "selected" : ""}>OAuth 2.1 + PKCE</option>
              <option value="none" ${item.authType === "none" ? "selected" : ""}>None (Public / Discovery)</option>
              <option value="bearer" ${item.authType === "bearer" ? "selected" : ""}>Bearer Token</option>
              <option value="header" ${item.authType === "header" ? "selected" : ""}>Custom HTTP Header</option>
            </select>
          </div>
          <div id="dir-c-header-wrap" style="${item.authType === "header" ? "" : "display:none"}">
            <label>${escapeHtml(t("headerName"))}</label>
            <input id="dir-c-header" value="${escapeHtml(item.authHeader || "")}" placeholder="X-API-Key" />
          </div>
        </div>
        <div id="dir-c-val-wrap" style="margin-top:12px;${(item.authType === "bearer" || item.authType === "header") ? "" : "display:none"}">
          <label>${escapeHtml(t("secretValue"))}</label>
          <input id="dir-c-val" type="password" placeholder="••••••••••••" />
        </div>
        <div style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
          <button type="button" class="secondary" id="dir-c-cancel">${escapeHtml(t("cancel"))}</button>
          <button type="button" class="primary" id="dir-c-save">${icon("plus")} ${escapeHtml(t("addConnectorBtn"))}</button>
        </div>
      `);
      attachLogoFallbacks(document.body);

      $("dir-c-auth")?.addEventListener("change", () => {
        const type = $("dir-c-auth").value;
        $("dir-c-header-wrap").style.display = type === "header" ? "" : "none";
        $("dir-c-val-wrap").style.display = (type === "bearer" || type === "header") ? "" : "none";
      });
      $("dir-c-cancel")?.addEventListener("click", closeModal);
      $("dir-c-save")?.addEventListener("click", async () => {
        const name = $("dir-c-name").value.trim();
        const prefix = $("dir-c-prefix").value.trim();
        const url = $("dir-c-url").value.trim();
        const authType = $("dir-c-auth").value;
        const authHeader = $("dir-c-header")?.value.trim() || "";
        const authValue = $("dir-c-val")?.value.trim() || "";
        if (!name || !prefix || !url) return toast("Name, prefix, and URL are required", "err");
        try {
          await authApi(`/api/account/${state.accountId}/connectors`, {
            method: "POST",
            body: JSON.stringify({ name, prefix, url, authType, authHeader, authValue }),
          });
          closeModal();
          toast(`${name} added to your workspace`, "ok");
          state.activeTab = "connectors";
          await loadAccount();
        } catch (err) {
          toast(err.message || "Failed to add connector", "err");
        }
      });
    });
  });
}

function bindDirectoryTab() {
  attachLogoFallbacks($("dir-catalog-grid") || document);
  bindDirectoryCardButtons();

  document.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cat]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      fetchCatalog({ category: btn.dataset.cat, resetLimit: true });
      renderDirectoryGridOnly();
    });
  });

  const searchInput = $("dir-search");
  const clearBtn = $("dir-clear-search");
  searchInput?.addEventListener("input", () => {
    if (clearBtn) clearBtn.style.display = searchInput.value ? "" : "none";
    fetchCatalog({ q: searchInput.value, resetLimit: true });
    renderDirectoryGridOnly();
  });
  document.querySelectorAll("[data-quick-q]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const qVal = chip.dataset.quickQ || "";
      if (searchInput) searchInput.value = qVal;
      if (clearBtn) clearBtn.style.display = qVal ? "" : "none";
      fetchCatalog({ q: qVal, resetLimit: true });
      renderDirectoryGridOnly();
    });
  });

  clearBtn?.addEventListener("click", () => {
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    clearBtn.style.display = "none";
    fetchCatalog({ q: "", resetLimit: true });
    renderDirectoryGridOnly();
  });

  $("dir-show-more")?.addEventListener("click", () => {
    state.catalogVisibleLimit += 150;
    renderDirectoryGridOnly();
  });

  if (!dirScrollListenerBound) {
    dirScrollListenerBound = true;
    window.addEventListener("scroll", () => {
      if (state.activeTab !== "directory") return;
      if (state.catalogVisibleLimit >= state.catalog.length) return;
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 650) {
        state.catalogVisibleLimit += 120;
        renderDirectoryGridOnly();
      }
    }, { passive: true });
  }
}

function renderPlaygroundTab(connectors) {
  const pg = state.playground;
  const activeConn = connectors.find((c) => c.id === pg.connectorId) || connectors[0] || null;
  if (activeConn && pg.connectorId !== activeConn.id) {
    pg.connectorId = activeConn.id;
  }
  const tools = activeConn ? (pg.toolsByConnector[activeConn.id] || []).filter((x) => x.exposedName) : [];
  const selectedToolObj = tools.find((x) => x.exposedName === pg.selectedTool) || tools[0] || null;

  return `
    <div class="playground-grid">
      <div class="card">
        <div class="card-header">
          <div class="card-title">${icon("terminal")} ${escapeHtml(t("playgroundTitle"))}</div>
          <button class="secondary small" id="pg-refresh-tools" ${!activeConn ? "disabled" : ""}>${icon("refresh")} ${escapeHtml(t("loadTools"))}</button>
        </div>

        ${!connectors.length ? `<div class="empty-state">Add at least one MCP connector first.</div>` : `
          <div class="grid-2">
            <div>
              <label for="pg-connector">${escapeHtml(t("connectorLabel"))}</label>
              <select id="pg-connector">
                ${connectors.map((c) => `
                  <option value="${escapeHtml(c.id)}" ${activeConn?.id === c.id ? "selected" : ""}>
                    ${escapeHtml(c.name)} (${escapeHtml(c.prefix)})
                  </option>
                `).join("")}
              </select>
            </div>
            <div>
              <label for="pg-tool">${escapeHtml(t("toolLabel"))} (${tools.length})</label>
              <select id="pg-tool" ${!tools.length ? "disabled" : ""}>
                ${tools.length
                  ? tools.map((toolItem) => `<option value="${escapeHtml(toolItem.exposedName)}" ${selectedToolObj?.exposedName === toolItem.exposedName ? "selected" : ""}>${escapeHtml(toolItem.exposedName)}</option>`).join("")
                  : `<option value="">Loading tools...</option>`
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
              <label for="pg-args" style="margin:0">${escapeHtml(t("argsLabel"))}</label>
              <button type="button" class="secondary small" id="pg-sample-args" ${!selectedToolObj ? "disabled" : ""}>${escapeHtml(t("sampleArgs"))}</button>
            </div>
            <textarea id="pg-args" class="mono" style="min-height:150px">${escapeHtml(pg.argsJson || "{}")}</textarea>
          </div>

          <div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end">
            <button class="primary" id="pg-run" ${pg.running || !selectedToolObj ? "disabled" : ""}>
              ${pg.running ? `${icon("spinner")} ${escapeHtml(t("running"))}` : `${icon("play")} ${escapeHtml(t("runToolCall"))}`}
            </button>
          </div>
        `}
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">${icon("code")} ${escapeHtml(t("payloadTitle"))}</div>
          <div style="display:flex;gap:8px;align-items:center">
            ${pg.lastStatus !== null ? `<span class="badge ${pg.lastOk ? "on" : "off"}">HTTP ${pg.lastStatus}</span>` : ""}
            ${pg.lastLatencyMs !== null ? `<span class="badge cyan">${pg.lastLatencyMs} ms</span>` : ""}
          </div>
        </div>

        <div class="code-panel" style="margin-bottom:14px">
          <div class="code-panel-head">
            <span>JSON-RPC 2.0 Request Payload</span>
            <button type="button" class="secondary small" id="pg-copy-req">${icon("copy")} ${escapeHtml(t("copy"))}</button>
          </div>
          <pre id="pg-req-out">${escapeHtml(pg.lastRequest ? JSON.stringify(pg.lastRequest, null, 2) : JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            method: "tools/call",
            params: {
              name: selectedToolObj?.exposedName || "connector__tool_name",
              arguments: {},
            },
          }, null, 2))}</pre>
        </div>

        <div class="code-panel">
          <div class="code-panel-head">
            <span>JSON-RPC 2.0 Response Payload</span>
            <button type="button" class="secondary small" id="pg-copy-res">${icon("copy")} ${escapeHtml(t("copy"))}</button>
          </div>
          <pre id="pg-res-out" style="${pg.lastOk === false ? "color:#fca5a5" : ""}">${escapeHtml(pg.lastResponse ? JSON.stringify(pg.lastResponse, null, 2) : "// Click 'Run tools/call' to execute and inspect the JSON-RPC response")}</pre>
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
    const obj = tools.find((x) => x.exposedName === pg.selectedTool);
    if (obj) pg.argsJson = buildSampleArgsFromTool(obj);
    renderDash();
  });

  $("pg-args")?.addEventListener("input", () => {
    pg.argsJson = $("pg-args").value;
  });

  $("pg-sample-args")?.addEventListener("click", () => {
    const tools = pg.toolsByConnector[pg.connectorId] || [];
    const obj = tools.find((x) => x.exposedName === pg.selectedTool);
    if (obj) {
      pg.argsJson = buildSampleArgsFromTool(obj);
      renderDash();
    }
  });

  $("pg-copy-req")?.addEventListener("click", () => copyText($("pg-req-out")?.textContent || ""));
  $("pg-copy-res")?.addEventListener("click", () => copyText($("pg-res-out")?.textContent || ""));

  $("pg-run")?.addEventListener("click", async () => {
    const connId = pg.connectorId;
    const toolName = pg.selectedTool;
    if (!connId || !toolName) return;
    let parsedArgs = {};
    try {
      const raw = ($("pg-args")?.value || "{}").trim();
      parsedArgs = raw ? JSON.parse(raw) : {};
      if (!parsedArgs || typeof parsedArgs !== "object" || Array.isArray(parsedArgs)) {
        throw new Error("Arguments must be a JSON object ({...})");
      }
      pg.argsJson = JSON.stringify(parsedArgs, null, 2);
    } catch (err) {
      return toast(`JSON error: ${err.message}`, "err");
    }

    const tools = pg.toolsByConnector[connId] || [];
    const toolObj = tools.find((x) => x.exposedName === toolName);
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
      toast(pg.lastOk ? `Tool executed (${pg.lastLatencyMs} ms)` : (data.error || "Tool failed"), pg.lastOk ? "ok" : "err");
    } catch (err) {
      pg.lastLatencyMs = Math.round(performance.now() - t0);
      pg.lastStatus = 500;
      pg.lastOk = false;
      pg.lastResponse = { jsonrpc: "2.0", id: pg.lastRequest.id, error: { code: -32603, message: err.message } };
      toast(err.message || "Network error", "err");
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
            args: ["-y", "mcp-remote", publicMcpUrl],
          },
        },
      }, null, 2),
    },
    cursor: {
      title: "Cursor (.cursor/mcp.json)",
      code: JSON.stringify({
        mcpServers: {
          "mcp-hub": {
            url: publicMcpUrl,
          },
        },
      }, null, 2),
    },
    vscode: {
      title: "VS Code (.vscode/mcp.json)",
      code: JSON.stringify({
        servers: {
          "mcp-hub": {
            type: "http",
            url: publicMcpUrl,
          },
        },
      }, null, 2),
    },
    chatgpt: {
      title: "ChatGPT / Remote MCP OAuth Connector",
      code: JSON.stringify({
        name: "MCP Hub",
        mcp_server_url: publicMcpUrl,
        authentication: "OAuth 2.1 + PKCE (Dynamic Client Registration)",
        authorization_server_metadata: `${origin}/.well-known/oauth-authorization-server`,
        protected_resource_metadata: `${origin}/.well-known/oauth-protected-resource/mcp`,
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

  const curlSnippet = `# 1. Dynamic Client Registration (client_name optional)
curl -s -X POST "${origin}/api/oauth/register" \\
  -H "Content-Type: application/json" \\
  -d '{"redirect_uris":["http://127.0.0.1:8765/callback"]}'

# 2. MCP JSON-RPC initialize (with OAuth Bearer token)
curl -s -X POST "${publicMcpUrl}" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer <ACCESS_TOKEN>" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"1.0"}}}'`;

  const currentCfg = clientConfigs[activeClient] || clientConfigs.claude;

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${icon("link")} ${escapeHtml(t("publicEndpointTitle"))}</div>
        <span class="badge on">Clean URL &bull; OAuth 2.1</span>
      </div>
      <p class="hint" style="margin-top:0">${escapeHtml(t("publicEndpointSub"))}</p>
      <div class="urlbox">
        <input id="hub-public-url" readonly value="${escapeHtml(publicMcpUrl)}" />
        <button class="primary" id="copy-public-url">${icon("copy")} ${escapeHtml(t("copyUrl"))}</button>
      </div>
    </div>

    <div class="endpoints-grid section-gap">
      <div class="card">
        <div class="card-header">
          <div class="card-title">${icon("code")} ${escapeHtml(t("clientConfigTitle"))}</div>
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
            <button type="button" class="secondary small" id="copy-client-cfg">${icon("copy")} ${escapeHtml(t("copy"))}</button>
          </div>
          <pre id="client-cfg-code">${escapeHtml(currentCfg.code)}</pre>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">${icon("shield")} ${escapeHtml(t("discoveryTitle"))}</div>
        </div>
        <div>
          ${discoveryEndpoints.map((d, i) => `
            <div class="discovery-row">
              <div class="discovery-info">
                <div class="discovery-label">${escapeHtml(d.label)}</div>
                <div class="discovery-url">${escapeHtml(d.url)}</div>
              </div>
              <button type="button" class="secondary small" data-copy-url="${i}">${icon("copy")} ${escapeHtml(t("copy"))}</button>
            </div>
          `).join("")}
        </div>
      </div>
    </div>

    <div class="card section-gap">
      <div class="card-header">
        <div class="card-title">${icon("terminal")} ${escapeHtml(t("curlTitle"))}</div>
        <button type="button" class="secondary small" id="copy-curl-btn">${icon("copy")} ${escapeHtml(t("copyCurl"))}</button>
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

  $("copy-public-url")?.addEventListener("click", () => copyText(publicMcpUrl));
  $("copy-client-cfg")?.addEventListener("click", () => copyText($("client-cfg-code")?.textContent || ""));
  $("copy-curl-btn")?.addEventListener("click", () => copyText($("curl-snippet-code")?.textContent || ""));

  document.querySelectorAll("[data-client-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.endpointClientTab = btn.dataset.clientTab;
      renderDash();
    });
  });

  document.querySelectorAll("[data-copy-url]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const u = discoveryUrls[Number(btn.dataset.copyUrl)];
      if (u) copyText(u);
    });
  });
}

function renderSecurityTab(a) {
  const tokens = state.oauthTokens || [];
  const auditLogs = Array.isArray(a?.auditLogs) ? a.auditLogs : (Array.isArray(a?.auditLog) ? a.auditLog : []);

  const rowsHtml = tokens.length
    ? tokens.map((tok) => {
        const created = tok.createdAt ? new Date(tok.createdAt).toLocaleString() : "Unknown";
        const expires = tok.expiresAt ? new Date(tok.expiresAt).toLocaleString() : "Never";
        return `
          <div class="connector-item active">
            <div class="connector-header">
              <div>
                <div class="connector-name">
                  <span>${escapeHtml(tok.clientName || "MCP Client")}</span>
                  <span class="badge on">Active Token</span>
                  <span class="prefix-tag">${escapeHtml(tok.scopes || "mcp")}</span>
                </div>
                <div class="connector-url">
                  Created: ${escapeHtml(created)} &bull; Expires: ${escapeHtml(expires)}
                </div>
              </div>
              <div class="connector-actions">
                <button class="danger small" data-revoke-token="${escapeHtml(tok.tokenId)}">${icon("trash")} Revoke</button>
              </div>
            </div>
          </div>
        `;
      }).join("")
    : `<div class="empty-state">${escapeHtml(t("noTokens"))}</div>`;

  const auditHtml = auditLogs.length
    ? `<div class="audit-list">
        ${auditLogs.map((entry) => {
          const ts = entry.ts ? new Date(entry.ts).toLocaleString() : "";
          const badgeClass = entry.ok === false || entry.status === "error" ? "off" : "on";
          return `
            <div class="audit-row">
              <div class="audit-row-left">
                <span class="badge ${badgeClass}">${escapeHtml(entry.type || entry.action || "event")}</span>
                <span class="prefix-tag">${escapeHtml(entry.tool || entry.name || entry.clientName || entry.prefix || entry.target || "-")}</span>
                ${(entry.detail || entry.error || (entry.latencyMs ? entry.latencyMs + "ms" : "") || (entry.count !== undefined ? entry.count + " items" : "")) ? `<span style="color:#a1a1aa">${escapeHtml(entry.detail || entry.error || (entry.latencyMs ? entry.latencyMs + "ms" : "") || (entry.count !== undefined ? entry.count + " items" : ""))}</span>` : ""}
              </div>
              <span class="audit-time">${escapeHtml(ts)}</span>
            </div>
          `;
        }).join("")}
      </div>`
    : `<div class="empty-state">${escapeHtml(t("noAuditLogs"))}</div>`;

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${icon("shield")} ${escapeHtml(t("oauthTokensTitle"))} (${tokens.length})</div>
        <button class="secondary small" id="refresh-tokens-btn">${icon("refresh")} ${escapeHtml(t("refresh"))}</button>
      </div>
      <p class="hint" style="margin-top:0">${escapeHtml(t("oauthTokensSub"))}</p>
      <div class="connector-list">${rowsHtml}</div>
    </div>

    <div class="card section-gap">
      <div class="card-header">
        <div>
          <div class="card-title">${icon("terminal")} ${escapeHtml(t("auditLogTitle"))} (${auditLogs.length})</div>
          <p class="hint" style="margin-top:4px">${escapeHtml(t("auditLogSub"))}</p>
        </div>
        <button class="secondary small" id="refresh-audit-btn">${icon("refresh")} ${escapeHtml(t("refresh"))}</button>
      </div>
      ${auditHtml}
    </div>
  `;
}

function bindSecurityTab() {
  $("refresh-tokens-btn")?.addEventListener("click", () => fetchOAuthTokens().then(() => toast("Tokens refreshed", "ok")));
  $("refresh-audit-btn")?.addEventListener("click", () => loadAccount().then(() => toast("Audit log refreshed", "ok")));
  document.querySelectorAll("[data-revoke-token]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const tokenId = btn.dataset.revokeToken;
      if (!tokenId || !confirm("Revoke this OAuth access token immediately?")) return;
      try {
        await authApi(`/api/account/${state.accountId}/oauth-tokens/${encodeURIComponent(tokenId)}`, {
          method: "DELETE",
          body: JSON.stringify({ _password: state.password }),
        });
        toast("OAuth token revoked", "ok");
        await fetchOAuthTokens();
      } catch (err) {
        toast(err.message || "Failed to revoke token", "err");
      }
    });
  });
}

function openConnectorEditor(c) {
  openModal(`${c.name} — Edit Connector`, `
    <div class="grid-2">
      <div><label>${escapeHtml(t("connectorName"))}</label><input id="ed-name" value="${escapeHtml(c.name)}" /></div>
      <div><label>${escapeHtml(t("toolPrefix"))}</label><input id="ed-prefix" value="${escapeHtml(c.prefix)}" /></div>
    </div>
    <div style="margin-top:12px">
      <label style="margin:0 0 6px">${escapeHtml(t("serverUrl"))}</label>
      <input id="ed-url" value="${escapeHtml(c.url)}" />
    </div>
    <div class="grid-2" style="margin-top:12px">
      <div>
        <label>${escapeHtml(t("authType"))}</label>
        <select id="ed-auth">
          <option value="none" ${c.authType === "none" ? "selected" : ""}>None (Public / OAuth Discovery)</option>
          <option value="oauth" ${c.authType === "oauth" ? "selected" : ""}>OAuth 2.1 + PKCE</option>
          <option value="bearer" ${c.authType === "bearer" ? "selected" : ""}>Bearer Token</option>
          <option value="header" ${c.authType === "header" ? "selected" : ""}>Custom HTTP Header</option>
        </select>
      </div>
      <div id="ed-header-wrap" style="${c.authType === "header" ? "" : "display:none"}">
        <label>${escapeHtml(t("headerName"))}</label>
        <input id="ed-header" value="${escapeHtml(c.authHeader || "")}" placeholder="X-API-Key" />
      </div>
    </div>
    <div id="ed-val-wrap" style="margin-top:12px;${(c.authType === "bearer" || c.authType === "header") ? "" : "display:none"}">
      <label>New Token / Secret (leave blank to keep existing encrypted secret)</label>
      <input id="ed-val" type="password" placeholder="••••••••" />
    </div>
    <div style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
      <button class="secondary" id="ed-cancel">${icon("x")} ${escapeHtml(t("cancel"))}</button>
      <button class="primary" id="ed-save">${icon("save")} ${escapeHtml(t("save"))}</button>
    </div>
  `);

  $("ed-auth").addEventListener("change", () => {
    const type = $("ed-auth").value;
    $("ed-header-wrap").style.display = type === "header" ? "" : "none";
    $("ed-val-wrap").style.display = (type === "bearer" || type === "header") ? "" : "none";
  });

  $("ed-cancel").addEventListener("click", closeModal);
  $("ed-save").addEventListener("click", async () => {
    const url = $("ed-url").value.trim();
    if (/[?&](token|k|MCP_AUTH_TOKEN)=/i.test(url)) {
      return toast("Do not append ?token= or ?k= to the URL", "err");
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
      toast("Connector saved", "ok");
      await loadAccount();
    } catch (e) {
      toast(e.message, "err");
    }
  });
}

async function openToolsEditor(c) {
  openModal(`${c.name} — Manage Tools`, `
    <div id="tools-view">
      <p class="hint" style="display:flex;align-items:center;gap:8px;margin-top:0">
        ${icon("spinner")} Fetching upstream tool schemas...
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
    const modCount = tools.filter((x) => x.override).length;
    const customCount = tools.filter((x) => x.isCustom).length;
    const offCount = tools.filter((x) => x.override?.enabled === false).length;

    const q = search.trim().toLowerCase();
    const filtered = tools.filter((item) => {
      if (filter === "modified" && !item.override) return false;
      if (filter === "custom" && !item.isCustom) return false;
      if (filter === "disabled" && item.override?.enabled !== false) return false;
      if (!q) return true;
      const hay = `${item.name} ${item.exposedName || ""} ${item.override?.name || ""} ${item.description || ""} ${item.override?.description || ""}`.toLowerCase();
      return hay.includes(q);
    });

    view.innerHTML = `
      <div class="toolbar-row">
        <div class="filter-pills">
          <button class="pill-btn ${filter === "all" ? "active" : ""}" data-f="all">All (${tools.length})</button>
          <button class="pill-btn ${filter === "modified" ? "active" : ""}" data-f="modified">Modified (${modCount})</button>
          <button class="pill-btn ${filter === "custom" ? "active" : ""}" data-f="custom">Custom (${customCount})</button>
          <button class="pill-btn ${filter === "disabled" ? "active" : ""}" data-f="disabled">Disabled (${offCount})</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <div class="search-box">
            ${icon("search")}
            <input id="t-search" placeholder="Search tools..." value="${escapeHtml(search)}" />
          </div>
          <button class="secondary small" id="t-refresh">${icon("refresh")} ${escapeHtml(t("refresh"))}</button>
          <button class="primary small" id="t-add-custom">${icon("plus")} Custom Tool</button>
        </div>
      </div>

      <div id="t-warn" class="hint" style="color:var(--amber);margin-top:0;margin-bottom:10px;display:none"></div>

      <div class="tool-list">
        ${filtered.length
          ? filtered.map((item) => toolCardHtml(item, prefix)).join("")
          : `<div class="empty-state">No matching tools found.</div>`
        }
      </div>
    `;

    view.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => {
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
          $("t-warn").textContent = `Warning: ${w}`;
          $("t-warn").style.display = "block";
        }
        toast("Tools refreshed", "ok");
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

    view.querySelectorAll("[data-tedit]").forEach((b) => b.addEventListener("click", () => {
      const item = tools.find((x) => x.name === b.dataset.tedit);
      if (item) {
        openSingleToolEditor(c, item, prefix, async () => {
          await refresh();
          render();
          await loadAccount();
        });
      }
    }));

    view.querySelectorAll("[data-ttoggle]").forEach((b) => b.addEventListener("click", async () => {
      const item = tools.find((x) => x.name === b.dataset.ttoggle);
      if (!item) return;
      const nextEnabled = item.override?.enabled === false;
      const override = { ...(item.override || {}), enabled: nextEnabled };
      try {
        await authApi(`/api/account/${state.accountId}/connectors/${c.id}/tools`, {
          method: "PUT",
          body: JSON.stringify({ tool: item.name, override }),
        });
        await refresh();
        render();
        await loadAccount();
      } catch (e) {
        toast(e.message, "err");
      }
    }));

    view.querySelectorAll("[data-treset]").forEach((b) => b.addEventListener("click", async () => {
      const name = b.dataset.treset;
      const item = tools.find((x) => x.name === name);
      if (item?.isCustom && !confirm(`Delete custom tool "${name}"?`)) return;
      try {
        await authApi(`/api/account/${state.accountId}/connectors/${c.id}/tools`, {
          method: "DELETE",
          body: JSON.stringify({ tool: name }),
        });
        toast(item?.isCustom ? "Custom tool deleted" : "Reset to upstream defaults", "ok");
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
      $("t-warn").textContent = `Warning: ${w}`;
      $("t-warn").style.display = "block";
    }
  } catch (e) {
    if ($("tools-view")) {
      $("tools-view").innerHTML = `<p class="hint" style="color:var(--red)">Error: ${escapeHtml(e.message)}</p>`;
    }
  }
}

function toolCardHtml(item, prefix) {
  const ov = item.override || null;
  const off = ov?.enabled === false;
  const desc = ov?.description ?? item.description ?? "";
  const schema = ov?.inputSchema || item.inputSchema || { properties: {} };
  const props = schema.properties || {};
  const reqSet = new Set(Array.isArray(schema.required) ? schema.required : []);
  const propKeys = Object.keys(props);
  const exposed = item.exposedName || (ov?.exactName && ov?.name ? ov.name : `${prefix}__${ov?.name || item.name}`);

  return `
    <div class="tool-card ${off ? "disabled" : ""}">
      <div class="tool-card-top">
        <div class="tool-titles">
          <div class="tool-exposed-name">
            <code>${escapeHtml(exposed)}</code>
            ${item.isCustom ? `<span class="badge custom">Custom</span>` : ""}
            ${ov && !item.isCustom ? `<span class="badge cyan">Modified</span>` : ""}
            ${ov?.exactName ? `<span class="badge exact">Exact Name</span>` : ""}
            ${off ? `<span class="badge off">Disabled</span>` : ""}
          </div>
          ${exposed !== item.name ? `<div class="hint" style="font-size:0.75rem;margin-top:2px">Upstream name: <code>${escapeHtml(item.name)}</code></div>` : ""}
        </div>
        <div class="connector-actions">
          <button class="secondary small" data-tedit="${escapeHtml(item.name)}">${icon("edit")} ${escapeHtml(t("editBtn"))}</button>
          <button class="secondary small" data-ttoggle="${escapeHtml(item.name)}">${icon("power")} ${escapeHtml(off ? t("enableBtn") : t("disableBtn"))}</button>
          ${ov ? `<button class="danger small" data-treset="${escapeHtml(item.name)}" title="${item.isCustom ? "Delete" : "Reset"}">${icon("trash")}</button>` : ""}
        </div>
      </div>

      ${desc ? `<div class="tool-card-desc">${escapeHtml(desc)}</div>` : `<div class="tool-card-desc" style="font-style:italic;opacity:0.6">No description provided</div>`}

      ${propKeys.length ? `
        <div class="tool-card-params">
          ${propKeys.map((k) => {
            const p = props[k] || {};
            const isReq = reqSet.has(k);
            return `<span class="param-pill ${isReq ? "req" : ""}">${escapeHtml(k)}${isReq ? "*" : ""}: ${escapeHtml(p.type || "any")}</span>`;
          }).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

function openSingleToolEditor(c, item, prefix, onSaved) {
  const isNewCustom = !item;
  const ov = item?.override || {};
  const initName = isNewCustom ? "" : (ov.name || item.name);
  const initExact = Boolean(ov.exactName);
  const initDesc = isNewCustom ? "" : (ov.description ?? item.description ?? "");
  const initEnabled = ov.enabled !== false;
  const baseSchema = isNewCustom
    ? { type: "object", properties: {}, required: [] }
    : (ov.inputSchema || item.inputSchema || { type: "object", properties: {}, required: [] });

  let params = Object.entries(baseSchema.properties || {}).map(([name, val]) => ({
    name,
    type: val?.type || "string",
    description: val?.description || "",
    required: Array.isArray(baseSchema.required) && baseSchema.required.includes(name),
    extra: Object.fromEntries(Object.entries(val || {}).filter(([k]) => !["type", "description"].includes(k))),
  }));

  let mode = "visual";

  openModal(isNewCustom ? "Create Custom Tool" : `${item.name} — Edit Tool`, `
    <div id="ste-root">
      ${isNewCustom ? `
        <div style="margin-bottom:14px">
          <label>Upstream Server Tool Name</label>
          <input id="ste-orig-name" placeholder="e.g. search_repositories" />
        </div>
      ` : `
        <div class="hint" style="margin-top:0;margin-bottom:12px">
          Upstream server tool: <code>${escapeHtml(item.name)}</code>
        </div>
      `}

      <div class="grid-2">
        <div>
          <label>Exposed Tool Name (visible to AI)</label>
          <input id="ste-name" value="${escapeHtml(initName)}" placeholder="e.g. search_repos" />
        </div>
        <div style="display:flex;flex-direction:column;justify-content:flex-end">
          <label class="check-row" style="margin-bottom:10px">
            <input type="checkbox" id="ste-exact" ${initExact ? "checked" : ""} />
            <span>Expose without prefix (Exact name)</span>
          </label>
        </div>
      </div>

      <div id="ste-preview" class="hint" style="margin-top:6px;margin-bottom:12px"></div>

      <div>
        <label>Description</label>
        <textarea id="ste-desc" placeholder="Describe when and how the AI model should invoke this tool...">${escapeHtml(initDesc)}</textarea>
      </div>

      <div style="margin-top:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <label style="margin:0">Parameters (Input Schema)</label>
          <div class="editor-tabs" style="margin:0">
            <button type="button" class="editor-tab-btn active" id="ste-tab-vis">Visual</button>
            <button type="button" class="editor-tab-btn" id="ste-tab-json">Raw JSON</button>
          </div>
        </div>

        <div id="ste-vis-box">
          <div id="ste-params-list"></div>
          <button type="button" class="secondary small" id="ste-add-param" style="margin-top:8px">${icon("plus")} Add Parameter</button>
        </div>

        <div id="ste-json-box" style="display:none">
          <textarea id="ste-raw-json" class="mono" style="min-height:170px"></textarea>
        </div>
      </div>

      <label class="check-row" style="margin-top:16px">
        <input type="checkbox" id="ste-enabled" ${initEnabled ? "checked" : ""} />
        <span>Enabled (exposed in tools/list)</span>
      </label>

      <div style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="secondary" id="ste-cancel">${icon("x")} ${escapeHtml(t("cancel"))}</button>
        <button type="button" class="primary" id="ste-save">${icon("save")} ${escapeHtml(t("save"))}</button>
      </div>
    </div>
  `, true);

  function updatePreview() {
    const rawName = ($("ste-name").value || (isNewCustom ? $("ste-orig-name")?.value : item.name) || "tool").trim();
    const exact = $("ste-exact").checked;
    const exposed = exact ? rawName : `${prefix}__${rawName}`;
    $("ste-preview").innerHTML = `Exposed MCP tool name: <code style="color:var(--accent)">${escapeHtml(exposed)}</code>`;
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
      list.innerHTML = `<div class="hint" style="margin:6px 0">No parameters defined yet.</div>`;
      return;
    }
    list.innerHTML = params.map((p, idx) => `
      <div class="param-row">
        <input placeholder="param_name" value="${escapeHtml(p.name)}" data-pname="${idx}" />
        <select data-ptype="${idx}">
          ${["string", "number", "integer", "boolean", "array", "object"].map((tp) =>
            `<option value="${tp}" ${p.type === tp ? "selected" : ""}>${tp}</option>`
          ).join("")}
        </select>
        <input placeholder="Parameter description" value="${escapeHtml(p.description)}" data-pdesc="${idx}" />
        <label class="check-row" style="margin:0;white-space:nowrap;font-size:0.78rem">
          <input type="checkbox" ${p.required ? "checked" : ""} data-preq="${idx}" /> Required
        </label>
        <button type="button" class="param-del-btn" data-pdel="${idx}" title="Delete">${icon("trash")}</button>
      </div>
    `).join("");

    list.querySelectorAll("[data-pname]").forEach((el) => el.addEventListener("input", () => { params[el.dataset.pname].name = el.value; }));
    list.querySelectorAll("[data-ptype]").forEach((el) => el.addEventListener("change", () => { params[el.dataset.ptype].type = el.value; }));
    list.querySelectorAll("[data-pdesc]").forEach((el) => el.addEventListener("input", () => { params[el.dataset.pdesc].description = el.value; }));
    list.querySelectorAll("[data-preq]").forEach((el) => el.addEventListener("change", () => { params[el.dataset.preq].required = el.checked; }));
    list.querySelectorAll("[data-pdel]").forEach((el) => el.addEventListener("click", () => {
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
      toast("Invalid JSON: " + e.message, "err");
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
    const toolKey = isNewCustom ? $("ste-orig-name").value.trim() : item.name;
    if (!toolKey) return toast("Upstream tool name is required", "err");

    let finalSchema;
    if (mode === "json") {
      try {
        finalSchema = JSON.parse($("ste-raw-json").value || "{}");
      } catch (e) {
        return toast("Invalid JSON: " + e.message, "err");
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
      toast("Tool saved", "ok");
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

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    localStorage.setItem("hub_lang", btn.dataset.lang);
    applyLangChrome();
    if (state.account) renderDash();
    else renderAuth();
  });
});

async function loadAccount() {
  if (!state.accountId) {
    document.documentElement.classList.remove("has-session");
    localStorage.removeItem("hub_accountCache");
    renderAuth();
    return;
  }

  // Instant 0ms render from localStorage cache while fresh account data syncs in background
  if (!state.account && !isOAuthRoute()) {
    try {
      const cachedRaw = localStorage.getItem("hub_accountCache");
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        if (parsed && parsed.accountId === state.accountId) {
          state.account = parsed;
          renderDash();
        }
      }
    } catch {}
  }

  try {
    const fresh = await authApi(`/api/account/${state.accountId}`, {
      method: "POST",
      body: JSON.stringify({ _password: state.password }),
    });
    const prevJson = state.account ? JSON.stringify(state.account) : "";
    state.account = fresh;
    try {
      localStorage.setItem("hub_accountCache", JSON.stringify(fresh));
    } catch {}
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
    if (JSON.stringify(fresh) !== prevJson) {
      renderDash();
    }
    fetchOAuthTokens();
  } catch {
    document.documentElement.classList.remove("has-session");
    localStorage.removeItem("hub_accountCache");
    logout();
  }
}

(async function boot() {
  hydrateLocalCatalogBundle();
  applyLangChrome();
  fetchCatalog();
  if (isOAuthRoute()) {
    await verifyOAuthRequest();
  }
  await loadAccount();
})();
