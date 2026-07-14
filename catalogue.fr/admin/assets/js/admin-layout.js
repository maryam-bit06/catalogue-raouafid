/**
 * Sidebar / topbar communs à toutes les pages admin, + petits utilitaires
 * (toasts, confirmation, échappement HTML).
 */
const AICONS = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>`,
  box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>`,
  image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 21v-7M4 10V3M12 21v-11M12 6V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg>`
};

function escapeHtml(str = ""){
  return String(str).replace(/[&<>"']/g, s => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[s]));
}

const NAV_ITEMS = [
  { key:"dashboard", href:"index.html",      label:"Tableau de bord", icon:"dashboard", enabled:true },
  { key:"products",  href:"products.html",   label:"Produits",        icon:"box",       enabled:true },
  { key:"categories",href:"categories.html", label:"Catégories",      icon:"folder",    enabled:true }
];

function renderSidebar(activeKey){
  const links = NAV_ITEMS.map(item => {
    if (!item.enabled){
      return `<button class="sidebar__link disabled" title="Nécessite un endpoint backend qui n'existe pas encore dans l'API (aucune route /api/${item.key})" disabled>
        ${AICONS[item.icon]}<span>${item.label}</span><span class="sidebar__badge">Bientôt</span>
      </button>`;
    }
    return `<a href="${item.href}" class="sidebar__link ${item.key===activeKey?'active':''}">
      ${AICONS[item.icon]}<span>${item.label}</span>
    </a>`;
  }).join("");

  return `
  <aside class="sidebar" id="sidebar">
    <div class="sidebar__brand">
      <span class="mark">RA</span>
      <div><strong>RAOUAFID AL KHEIR</strong><span>Espace Admin</span></div>
    </div>
    <nav class="sidebar__nav">${links}</nav>
    <button class="sidebar__logout" id="logout-btn">${AICONS.logout} Déconnexion</button>
  </aside>`;
}

function renderTopbar(title){
  const profile = AdminAPI.getProfile() || { fullName: "Admin", email: "" };
  const initials = (profile.fullName || "A").split(" ").map(s => s[0]).slice(0,2).join("").toUpperCase();
  return `
  <div class="topbar">
    <div style="display:flex;align-items:center;gap:12px;">
      <button class="mobile-toggle" id="mobile-toggle">${AICONS.menu}</button>
      <h1>${title}</h1>
    </div>
    <div class="topbar__right">
      <div class="admin-avatar">${initials}</div>
      <div>
        <div class="admin-name">${escapeHtml(profile.fullName)}</div>
        <div class="admin-role">${escapeHtml(profile.email || "")}</div>
      </div>
    </div>
  </div>`;
}

function mountAdminLayout(activeKey, title){
  requireAdminAuth();
  document.getElementById("app").insertAdjacentHTML("afterbegin",
    renderSidebar(activeKey));
  document.getElementById("topbar-slot").innerHTML = renderTopbar(title);

  document.getElementById("logout-btn").addEventListener("click", () => {
    confirmAction("Se déconnecter ?", "Vous devrez vous reconnecter pour accéder au tableau de bord.", () => AdminAPI.logout());
  });
  document.getElementById("mobile-toggle")?.addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
}

/* ---------- Toasts ---------- */
function toast(message, type = "success"){
  let stack = document.querySelector(".toast-stack");
  if (!stack){
    stack = document.createElement("div");
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }
  const el = document.createElement("div");
  el.className = `toast toast--${type}`;
  el.innerHTML = `${type === "error" ? AICONS.alert : AICONS.check}<span>${escapeHtml(message)}</span>`;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

/* ---------- Confirmation générique ---------- */
function confirmAction(title, message, onConfirm){
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay open";
  overlay.innerHTML = `
    <div class="modal" style="max-width:400px;">
      <h3>${escapeHtml(title)}</h3>
      <p style="font-size:13.5px;color:var(--grey-700);margin:0 0 20px;">${escapeHtml(message)}</p>
      <div class="modal__actions">
        <button class="btn btn--ghost" data-cancel>Annuler</button>
        <button class="btn btn--danger" data-confirm>Confirmer</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  overlay.querySelector("[data-cancel]").addEventListener("click", () => overlay.remove());
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });
  overlay.querySelector("[data-confirm]").addEventListener("click", () => { overlay.remove(); onConfirm(); });
}
