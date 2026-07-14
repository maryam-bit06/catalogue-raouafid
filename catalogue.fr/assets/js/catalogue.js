document.addEventListener("DOMContentLoaded", async () => {
  mountLayout("catalogue");
  ensureModal();

  const PAGE_SIZE = 12;
  const params = new URLSearchParams(window.location.search);

  const state = {
    categories: [],
    categoriesById: {},
    activeCategory: params.get("cat") || "all",
    query: params.get("q") || "",
    page: 0
  };

  const grid = document.getElementById("products-grid");
  const pagination = document.getElementById("pagination");
  const resultsCount = document.getElementById("results-count");
  const searchInput = document.getElementById("catalogue-search");
  const filtersList = document.getElementById("filters-list");

  searchInput.value = state.query;

  // ----- Charger les catégories pour les filtres -----
  try{
    state.categories = await API.getCategories();
    state.categoriesById = Object.fromEntries(state.categories.map(c => [c.id, c]));
    window.__categoriesById = state.categoriesById;

    filtersList.innerHTML = `<button class="filters__item ${state.activeCategory === "all" ? "active":""}" data-cat="all">${ICONS_UI.grid} Toutes les catégories</button>` +
      state.categories.map(c => `
        <button class="filters__item ${String(state.activeCategory) === String(c.id) ? "active":""}" data-cat="${c.id}">
          ${iconSvg(c.name, 18)} ${escapeHtml(c.name)}
        </button>`).join("");
  }catch(e){
    filtersList.innerHTML = `<div class="state-box">${ICONS_UI.box}<strong>Catégories indisponibles</strong></div>`;
  }

  filtersList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.activeCategory = btn.dataset.cat;
    state.page = 0;
    [...filtersList.children].forEach(b => b.classList.toggle("active", b === btn));
    syncUrl();
    load();
  });

  document.getElementById("reset-filters").addEventListener("click", () => {
    state.activeCategory = "all";
    state.query = "";
    state.page = 0;
    searchInput.value = "";
    [...filtersList.children].forEach(b => b.classList.toggle("active", b.dataset.cat === "all"));
    syncUrl();
    load();
  });

  let searchTimer;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = searchInput.value.trim();
      state.page = 0;
      syncUrl();
      load();
    }, 350);
  });

  function syncUrl(){
    const p = new URLSearchParams();
    if (state.activeCategory !== "all") p.set("cat", state.activeCategory);
    if (state.query) p.set("q", state.query);
    history.replaceState(null, "", `catalogue.html${p.toString() ? "?" + p.toString() : ""}`);
  }

  function renderGrid(items){
    grid.innerHTML = items.length
      ? items.map(p => productCard(p, state.categoriesById[p.categoryId]?.name)).join("")
      : `<div class="state-box" style="grid-column:1/-1;">
           ${ICONS_UI.search}
           <strong>Aucun produit trouvé</strong>
           Essayez un autre mot-clé ou une autre catégorie.
         </div>`;
    initReveal();
  }

  function renderPagination(totalPages, currentPage){
    if (!totalPages || totalPages <= 1){ pagination.innerHTML = ""; return; }
    let html = `<button ${currentPage===0?"disabled":""} data-page="${currentPage-1}">‹</button>`;
    for (let i=0; i<totalPages; i++){
      if (totalPages > 7 && Math.abs(i-currentPage) > 2 && i !== 0 && i !== totalPages-1){
        if (i === currentPage-3 || i === currentPage+3) html += `<span style="padding:0 4px;">…</span>`;
        continue;
      }
      html += `<button class="${i===currentPage?"active":""}" data-page="${i}">${i+1}</button>`;
    }
    html += `<button ${currentPage>=totalPages-1?"disabled":""} data-page="${currentPage+1}">›</button>`;
    pagination.innerHTML = html;
  }

  pagination.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-page]");
    if (!btn || btn.disabled) return;
    state.page = parseInt(btn.dataset.page, 10);
    load();
    window.scrollTo({ top: document.querySelector(".catalogue").offsetTop - 110, behavior: "smooth" });
  });

  function paginateClientSide(items){
    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    state.page = Math.min(state.page, totalPages - 1);
    const start = state.page * PAGE_SIZE;
    renderGrid(items.slice(start, start + PAGE_SIZE));
    renderPagination(totalPages, state.page);
  }

  async function load(){
    grid.innerHTML = Array.from({length:6}).map(()=>`<div class="skeleton" style="height:280px;"></div>`).join("");
    pagination.innerHTML = "";
    resultsCount.textContent = "Chargement...";

    try{
      // 1) Recherche texte : prioritaire (l'API /search ne pagine pas, on pagine côté client)
      if (state.query){
        let items = await API.searchProducts(state.query);
        if (state.activeCategory !== "all"){
          items = items.filter(p => String(p.categoryId) === String(state.activeCategory));
        }
        resultsCount.textContent = `${items.length} résultat(s) pour "${state.query}"`;
        paginateClientSide(items);
        return;
      }

      // 2) Filtre par catégorie (l'API ne pagine pas cette route, on pagine côté client)
      if (state.activeCategory !== "all"){
        const items = await API.getProductsByCategory(state.activeCategory);
        resultsCount.textContent = `${items.length} produit(s)`;
        paginateClientSide(items);
        return;
      }

      // 3) Vue par défaut : pagination serveur
      const pageData = await API.getProductsPage(state.page, PAGE_SIZE, "id", "desc");
      const items = pageData.content || [];
      const totalElements = pageData.totalElements ?? items.length;
      const totalPages = pageData.totalPages ?? 1;
      resultsCount.textContent = `${totalElements} produit(s) au catalogue`;
      renderGrid(items);
      renderPagination(totalPages, state.page);

    }catch(e){
      grid.innerHTML = `<div class="state-box" style="grid-column:1/-1;">${ICONS_UI.box}<strong>Backend injoignable</strong>Vérifiez que l'API tourne sur ${APP_CONFIG.API_BASE_URL}</div>`;
      resultsCount.textContent = "";
    }
  }

  load();
});
