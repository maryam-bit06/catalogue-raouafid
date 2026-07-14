/**
 * COMPOSANTS PARTAGÉS : topbar, header, nav, footer, carte produit, modal.
 */
const ICONS_UI = {
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.5 2.1L8 9.7a16 16 0 006.3 6.3l1.2-1.2a2 2 0 012.1-.5c.9.3 1.8.5 2.7.6a2 2 0 011.7 2.1z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5s-.6-1.5-.9-2c-.2-.5-.5-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4 0-.1-.2-.2-.4-.3z"/><path d="M12 2a10 10 0 00-8.5 15.3L2 22l4.8-1.5A10 10 0 1012 2z"/></svg>`,
  box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  fb: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 22v-9h3l.5-3.5H13V7c0-1 .3-1.7 1.8-1.7H17V2.1C16.6 2 15.4 2 14 2c-2.9 0-4.9 1.8-4.9 5v2.5H6V13h3v9h4z"/></svg>`,
  ig: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>`
};

function renderTopbar(){
  const c = APP_CONFIG.COMPANY;
  return `
  <div class="topbar">
    <div class="container">
      <div class="topbar__left">Livraison de devis rapide dans tout le Maroc</div>
      <div class="topbar__right">
        <a href="${c.phoneHref}">${ICONS_UI.phone} ${c.phone}</a>
        <a href="mailto:${c.email}">${ICONS_UI.mail} ${c.email}</a>
      </div>
    </div>
  </div>`;
}

function renderHeader(activePage){
  const c = APP_CONFIG.COMPANY;
  const links = [
    ["index.html", "Accueil", "index"],
    ["catalogue.html", "Catalogue", "catalogue"],
    ["contact.html", "Contact", "contact"]
  ];
  const navLinks = links.map(([href,label,key]) =>
    `<a href="${href}" class="${activePage===key ? 'active':''}">${label}</a>`
  ).join("");

  return `
  <header class="header">
    <div class="container header__inner">
      <a href="index.html" class="logo">
        <span class="logo__mark">RA</span>
        <span class="logo__text"><strong>${c.name}</strong><span>${c.tagline}</span></span>
      </a>
      <form class="searchbar" id="global-search-form" role="search">
        <input type="search" id="global-search-input" placeholder="Rechercher un produit... (ciment, carrelage, tubes PVC...)" aria-label="Rechercher un produit">
        <button type="submit" aria-label="Rechercher">${ICONS_UI.search}</button>
      </form>
      <div class="header__actions">
        <a href="contact.html" class="header__action">
          ${ICONS_UI.user}
          <span class="header__action-label">Devis<br><small>Nous contacter</small></span>
        </a>
        <button class="burger" id="burger-btn" aria-label="Ouvrir le menu">${ICONS_UI.menu}</button>
      </div>
    </div>
    <nav class="nav">
      <div class="container nav__inner">
        <a href="catalogue.html" class="nav__catbtn">${ICONS_UI.grid} Toutes les catégories</a>
        <div class="nav__links" id="nav-links">${navLinks}</div>
      </div>
    </nav>
  </header>`;
}

function renderFooter(){
  const c = APP_CONFIG.COMPANY;
  return `
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__about">
        <div class="footer__logo">
          <span class="logo__mark">RA</span>
          <strong>${c.name}</strong>
        </div>
        <p>Votre fournisseur de confiance en matériaux de construction à Es-Semara. Qualité, disponibilité et conseils d'experts pour tous vos chantiers.</p>
        <div class="footer__social" style="margin-top:18px;">
          <a href="${c.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONS_UI.whatsapp}</a>
          <a href="#" aria-label="Facebook">${ICONS_UI.fb}</a>
          <a href="#" aria-label="Instagram">${ICONS_UI.ig}</a>
        </div>
      </div>
      <div>
        <h4>Navigation</h4>
        <ul>
          <li><a href="index.html">Accueil</a></li>
          <li><a href="catalogue.html">Catalogue</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Catégories</h4>
        <ul id="footer-categories">
          <li><a href="catalogue.html">Voir tout le catalogue</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul class="footer__contact">
          <li>${ICONS_UI.pin} ${c.address}</li>
          <li>${ICONS_UI.phone} <a href="${c.phoneHref}">${c.phone}</a></li>
          <li>${ICONS_UI.mail} <a href="mailto:${c.email}">${c.email}</a></li>
        </ul>
      </div>
    </div>
    <div class="container footer__bottom">
      <span>&copy; ${new Date().getFullYear()} ${c.name}. Tous droits réservés.</span>
      <span>Catalogue à titre informatif — contactez-nous pour un devis.</span>
      <a href="admin/login.html" style="opacity:.7;">Espace admin</a>
    </div>
  </footer>`;
}

function mountLayout(activePage){
  document.getElementById("topbar-slot").innerHTML = renderTopbar();
  document.getElementById("header-slot").innerHTML = renderHeader(activePage);
  document.getElementById("footer-slot").innerHTML = renderFooter();

  const form = document.getElementById("global-search-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("global-search-input").value.trim();
    window.location.href = `catalogue.html${q ? "?q=" + encodeURIComponent(q) : ""}`;
  });

  document.getElementById("burger-btn")?.addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("nav__links--open");
    document.getElementById("nav-links").style.display =
      document.getElementById("nav-links").style.display === "flex" ? "none" : "flex";
  });

  fillFooterCategories();
}

async function fillFooterCategories(){
  try{
    const cats = await API.getCategories();
    const el = document.getElementById("footer-categories");
    if (!el) return;
    el.innerHTML = cats.slice(0, 6).map(c =>
      `<li><a href="catalogue.html?cat=${c.id}">${c.name}</a></li>`
    ).join("") + `<li><a href="catalogue.html">Voir tout &rarr;</a></li>`;
  }catch(e){ /* backend indisponible : on garde le lien par défaut */ }
}

/* ---------- Carte produit ---------- */
function productCard(product, categoryName){
  const img = API.imageUrl(product.image);
  const catLabel = categoryName || "";
  return `
  <article class="prod-card reveal" data-id="${product.id}">
    <div class="prod-card__img">
      ${img ? `<img src="${img}" alt="${escapeHtml(product.name)}" loading="lazy">` : iconSvg(catLabel, 46)}
    </div>
    <div class="prod-card__body">
      ${catLabel ? `<span class="prod-card__cat">${escapeHtml(catLabel)}</span>` : ""}
      <h3 class="prod-card__name">${escapeHtml(product.name)}</h3>
      <span class="prod-card__brand">${escapeHtml(product.brand || "")}</span>
      <button class="prod-card__cta" data-open="${product.id}">Voir le produit ${ICONS_UI.arrow}</button>
    </div>
  </article>`;
}

function escapeHtml(str=""){
  return str.replace(/[&<>"']/g, s => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[s]));
}

/* ---------- Modal produit ---------- */
let modalCache = {};
function ensureModal(){
  if (document.getElementById("product-modal")) return;
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.id = "product-modal";
  overlay.innerHTML = `<div class="modal" role="dialog" aria-modal="true">
      <button class="modal__close" id="modal-close-btn" aria-label="Fermer">${ICONS_UI.close}</button>
      <div class="modal__img" id="modal-img"></div>
      <div class="modal__body" id="modal-body"></div>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
  document.getElementById("modal-close-btn").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
}
function closeModal(){ document.getElementById("product-modal")?.classList.remove("open"); }

async function openProductModal(id, categoriesById){
  ensureModal();
  const overlay = document.getElementById("product-modal");
  overlay.classList.add("open");
  document.getElementById("modal-img").innerHTML = `<div class="skeleton" style="width:100%;height:100%;"></div>`;
  document.getElementById("modal-body").innerHTML = `<div class="skeleton" style="height:20px;width:60%;margin-bottom:12px;"></div>`;

  try{
    const p = modalCache[id] || await API.getProduct(id);
    modalCache[id] = p;
    const catName = categoriesById?.[p.categoryId]?.name || "";
    const img = API.imageUrl(p.image);
    const c = APP_CONFIG.COMPANY;
    const subject = encodeURIComponent(`Demande de devis — ${p.name}`);
    const body = encodeURIComponent(`Bonjour,\n\nJe souhaite obtenir un devis pour le produit suivant :\n- Produit : ${p.name}\n- Référence / marque : ${p.brand || "-"}\n\nMerci de me recontacter.\n`);

    document.getElementById("modal-img").innerHTML = img
      ? `<img src="${img}" alt="${escapeHtml(p.name)}">`
      : iconSvg(catName, 70);

    document.getElementById("modal-body").innerHTML = `
      ${catName ? `<span class="modal__cat">${escapeHtml(catName)}</span>` : ""}
      <h3>${escapeHtml(p.name)}</h3>
      <div class="modal__brand">Marque / réf. : ${escapeHtml(p.brand || "—")}</div>
      <p class="modal__desc">${escapeHtml(p.description || "Contactez-nous pour plus de détails techniques sur ce produit.")}</p>
      <div class="modal__actions">
        <a class="btn btn--primary" href="mailto:${c.email}?subject=${subject}&body=${body}">${ICONS_UI.mail} Demander un devis</a>
        <a class="btn btn--ghost" href="${c.phoneHref}">${ICONS_UI.phone} Appeler</a>
      </div>`;
  }catch(err){
    document.getElementById("modal-body").innerHTML = `<p class="modal__desc">Impossible de charger ce produit pour le moment.</p>`;
  }
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open]");
  if (btn) openProductModal(btn.dataset.open, window.__categoriesById);
});

/* ---------- Reveal on scroll ---------- */
function initReveal(){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}
