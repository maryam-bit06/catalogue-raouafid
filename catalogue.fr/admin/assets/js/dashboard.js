document.addEventListener("DOMContentLoaded", async () => {
  mountAdminLayout("dashboard", "Tableau de bord");

  document.getElementById("ic-1").innerHTML = AICONS.box;
  document.getElementById("ic-2").innerHTML = AICONS.folder;
  document.getElementById("ic-3").innerHTML = AICONS.truck;
  document.getElementById("ic-4").innerHTML = AICONS.users;

  let categories = [];
  let categoriesById = {};

  try{
    categories = await AdminAPI.getCategories();
    categoriesById = Object.fromEntries(categories.map(c => [c.id, c]));
    document.getElementById("stat-categories").textContent = categories.length;
  }catch(e){
    document.getElementById("stat-categories").textContent = "—";
  }

  try{
    const page = await AdminAPI.getProductsPage(0, 6, "id", "desc");
    const items = page.content || [];
    document.getElementById("stat-products").textContent = page.totalElements ?? items.length;

    document.getElementById("recent-products-body").innerHTML = items.length
      ? items.map(p => `
        <tr>
          <td><div class="row-thumb">${AdminAPI.imageUrl(p.image) ? `<img src="${AdminAPI.imageUrl(p.image)}" alt="">` : AICONS.image}</div></td>
          <td>${escapeHtml(p.name)}</td>
          <td>${escapeHtml(p.brand || "—")}</td>
          <td><span class="badge">${escapeHtml(categoriesById[p.categoryId]?.name || "—")}</span></td>
        </tr>`).join("")
      : `<tr><td colspan="4"><div class="state-box">${AICONS.box}<strong>Aucun produit</strong>Ajoutez votre premier produit.</div></td></tr>`;

    // Répartition par catégorie (à partir de tous les produits)
    const all = await AdminAPI.getAllProducts();
    const counts = {};
    all.forEach(p => { counts[p.categoryId] = (counts[p.categoryId] || 0) + 1; });
    document.getElementById("category-breakdown").innerHTML = categories.length ? `
      <table>
        <thead><tr><th>Catégorie</th><th>Nombre de produits</th></tr></thead>
        <tbody>
          ${categories.map(c => `<tr><td>${escapeHtml(c.name)}</td><td><span class="badge">${counts[c.id] || 0}</span></td></tr>`).join("")}
        </tbody>
      </table>` : `<div class="state-box">${AICONS.folder}<strong>Aucune catégorie</strong></div>`;

  }catch(e){
    document.getElementById("stat-products").textContent = "—";
    document.getElementById("recent-products-body").innerHTML =
      `<tr><td colspan="4"><div class="state-box">${AICONS.alert}<strong>Backend injoignable</strong>Vérifiez que l'API tourne sur ${APP_CONFIG.API_BASE_URL}</div></td></tr>`;
  }
});
