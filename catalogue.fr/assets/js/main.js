document.addEventListener("DOMContentLoaded", async () => {
  mountLayout("index");
  ensureModal();

  let categories = [];
  let categoriesById = {};

  // ----- Catégories populaires -----
  try{
    categories = await API.getCategories();
    categoriesById = Object.fromEntries(categories.map(c => [c.id, c]));
    window.__categoriesById = categoriesById;

    const grid = document.getElementById("categories-grid");
    const shown = categories.slice(0, 8);
    grid.innerHTML = shown.map(cat => {
      const img = API.imageUrl(cat.image);
      return `
      <a href="catalogue.html?cat=${cat.id}" class="cat-card reveal">
        <div class="cat-card__img">
          ${img ? `<img src="${img}" alt="${escapeHtml(cat.name)}" loading="lazy">` : iconSvg(cat.name, 40)}
        </div>
        <span class="cat-card__name">${escapeHtml(cat.name)}</span>
      </a>`;
    }).join("");
    if (!shown.length){
      grid.innerHTML = `<div class="state-box" style="grid-column:1/-1;">${ICONS_UI.box}<strong>Aucune catégorie pour le moment</strong>Ajoutez vos catégories depuis le tableau de bord admin.</div>`;
    }
  }catch(e){
    document.getElementById("categories-grid").innerHTML =
      `<div class="state-box" style="grid-column:1/-1;">${ICONS_UI.box}<strong>Backend injoignable</strong>Vérifiez que l'API tourne sur ${APP_CONFIG.API_BASE_URL}</div>`;
  }

  // ----- Produits en vedette (les plus récents) -----
  try{
    const page = await API.getProductsPage(0, 8, "id", "desc");
    const items = page.content || [];
    document.getElementById("featured-grid").innerHTML = items.length
      ? items.map(p => productCard(p, categoriesById[p.categoryId]?.name)).join("")
      : `<div class="state-box" style="grid-column:1/-1;">${ICONS_UI.box}<strong>Aucun produit pour le moment</strong>Ajoutez vos produits depuis le tableau de bord admin.</div>`;
  }catch(e){
    document.getElementById("featured-grid").innerHTML =
      `<div class="state-box" style="grid-column:1/-1;">${ICONS_UI.box}<strong>Backend injoignable</strong></div>`;
  }

  // ----- Nouveautés -----
  try{
    const page = await API.getProductsPage(1, 4, "id", "desc");
    const items = page.content && page.content.length ? page.content : (await API.getProductsPage(0, 4, "id", "asc")).content;
    document.getElementById("new-grid").innerHTML = items.length
      ? items.map(p => productCard(p, categoriesById[p.categoryId]?.name)).join("")
      : `<div class="state-box" style="grid-column:1/-1;">${ICONS_UI.box}<strong>Rien de nouveau pour l'instant</strong></div>`;
  }catch(e){
    document.getElementById("new-grid").innerHTML =
      `<div class="state-box" style="grid-column:1/-1;">${ICONS_UI.box}<strong>Backend injoignable</strong></div>`;
  }

  initReveal();
});
