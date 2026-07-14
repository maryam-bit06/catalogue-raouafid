document.addEventListener("DOMContentLoaded", async () => {
  mountAdminLayout("products", "Gestion des produits");
  document.getElementById("ic-plus").innerHTML = AICONS.plus;
  document.getElementById("ic-search").innerHTML = AICONS.search;

  const PAGE_SIZE = 8;
  const state = { categories: [], categoriesById: {}, query: "", categoryId: "all", page: 0 };

  const body = document.getElementById("products-body");
  const pagination = document.getElementById("pagination");
  const resultsInfo = document.getElementById("results-info");
  const categoryFilter = document.getElementById("category-filter");

  /* ---------- Charger catégories (pour filtre + formulaire) ---------- */
  try{
    state.categories = await AdminAPI.getCategories();
    state.categoriesById = Object.fromEntries(state.categories.map(c => [c.id, c]));
    categoryFilter.innerHTML = `<option value="all">Toutes catégories</option>` +
      state.categories.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join("");
  }catch(e){
    toast("Impossible de charger les catégories", "error");
  }

  categoryFilter.addEventListener("change", () => {
    state.categoryId = categoryFilter.value;
    state.page = 0;
    load();
  });

  let searchTimer;
  document.getElementById("search-input").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = e.target.value.trim();
      state.page = 0;
      load();
    }, 350);
  });

  document.getElementById("add-product-btn").addEventListener("click", () => openProductForm());

  body.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit]");
    const delBtn = e.target.closest("[data-del]");
    if (editBtn) openProductForm(editBtn.dataset.edit);
    if (delBtn) onDelete(delBtn.dataset.del, delBtn.dataset.name);
  });

  function renderRows(items){
    body.innerHTML = items.length ? items.map(p => `
      <tr>
        <td>#${p.id}</td>
        <td><div class="row-thumb">${AdminAPI.imageUrl(p.image) ? `<img src="${AdminAPI.imageUrl(p.image)}" alt="">` : AICONS.image}</div></td>
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.brand || "—")}</td>
        <td><span class="badge">${escapeHtml(state.categoriesById[p.categoryId]?.name || "—")}</span></td>
        <td class="actions-cell">
          <button class="btn btn--ghost btn--icon" data-edit="${p.id}" title="Modifier">${AICONS.edit}</button>
          <button class="btn btn--danger btn--icon" data-del="${p.id}" data-name="${escapeHtml(p.name)}" title="Supprimer">${AICONS.trash}</button>
        </td>
      </tr>`).join("")
      : `<tr><td colspan="6"><div class="state-box">${AICONS.box}<strong>Aucun produit trouvé</strong>Modifiez vos filtres ou ajoutez un produit.</div></td></tr>`;
  }

  function renderPagination(totalPages, currentPage){
    if (!totalPages || totalPages <= 1){ pagination.innerHTML = ""; return; }
    let html = `<button ${currentPage===0?"disabled":""} data-page="${currentPage-1}">‹</button>`;
    for (let i=0;i<totalPages;i++){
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
  });

  async function load(){
    body.innerHTML = `<tr><td colspan="6"><div class="skeleton" style="height:48px;"></div></td></tr>`;
    resultsInfo.textContent = "Chargement...";
    pagination.innerHTML = "";

    try{
      // Recherche texte (route /search, pagination faite côté client)
      if (state.query){
        let items = await AdminAPI.searchProducts(state.query);
        if (state.categoryId !== "all") items = items.filter(p => String(p.categoryId) === String(state.categoryId));
        resultsInfo.textContent = `${items.length} produit(s) trouvé(s)`;
        const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
        state.page = Math.min(state.page, totalPages - 1);
        renderRows(items.slice(state.page*PAGE_SIZE, state.page*PAGE_SIZE + PAGE_SIZE));
        renderPagination(totalPages, state.page);
        return;
      }

      // Filtre catégorie (route /category/{id}, pas de pagination serveur)
      if (state.categoryId !== "all"){
        const items = await AdminAPI.getProductsByCategory(state.categoryId);
        resultsInfo.textContent = `${items.length} produit(s) dans cette catégorie`;
        const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
        state.page = Math.min(state.page, totalPages - 1);
        renderRows(items.slice(state.page*PAGE_SIZE, state.page*PAGE_SIZE + PAGE_SIZE));
        renderPagination(totalPages, state.page);
        return;
      }

      // Vue par défaut : pagination serveur réelle
      const pageData = await AdminAPI.getProductsPage(state.page, PAGE_SIZE, "id", "desc");
      const items = pageData.content || [];
      resultsInfo.textContent = `${pageData.totalElements ?? items.length} produit(s) au total`;
      renderRows(items);
      renderPagination(pageData.totalPages ?? 1, state.page);

    }catch(e){
      body.innerHTML = `<tr><td colspan="6"><div class="state-box">${AICONS.alert}<strong>Backend injoignable</strong>Vérifiez que l'API tourne sur ${APP_CONFIG.API_BASE_URL}</div></td></tr>`;
      resultsInfo.textContent = "";
    }
  }

  /* ---------- Suppression ---------- */
  function onDelete(id, name){
    confirmAction("Supprimer ce produit ?", `"${name}" sera définitivement supprimé du catalogue.`, async () => {
      try{
        await AdminAPI.deleteProduct(id);
        toast("Produit supprimé");
        load();
      }catch(e){
        toast(e.message || "Suppression impossible", "error");
      }
    });
  }

  /* ---------- Formulaire ajout / édition ---------- */
  let currentImageFileName = null;

  async function openProductForm(id){
    const isEdit = !!id;
    let product = { name:"", brand:"", description:"", image:"", categoryId: state.categories[0]?.id || "" };
    if (isEdit){
      try{ product = await AdminAPI.getProduct(id); }
      catch(e){ toast("Impossible de charger ce produit", "error"); return; }
    }
    currentImageFileName = product.image || null;

    const overlay = document.createElement("div");
    overlay.className = "modal-overlay open";
    overlay.innerHTML = `
      <div class="modal">
        <button class="modal__close" data-close>${AICONS.close}</button>
        <h3>${isEdit ? "Modifier le produit" : "Ajouter un produit"}</h3>
        <div id="form-alert"></div>
        <form id="product-form">
          <div class="field">
            <label>Photo du produit</label>
            <div class="upload-box">
              <div class="upload-preview" id="img-preview">
                ${AdminAPI.imageUrl(product.image) ? `<img src="${AdminAPI.imageUrl(product.image)}" alt="">` : AICONS.image}
              </div>
              <div>
                <input type="file" id="f-image" accept="image/*">
                <small>JPG/PNG, sera envoyée via /api/files/upload</small>
              </div>
            </div>
          </div>
          <div class="field">
            <label for="f-name">Nom du produit</label>
            <input type="text" id="f-name" required minlength="3" maxlength="100" value="${escapeHtml(product.name)}">
          </div>
          <div class="field-row">
            <div class="field">
              <label for="f-brand">Marque</label>
              <input type="text" id="f-brand" required minlength="2" maxlength="50" value="${escapeHtml(product.brand || "")}">
            </div>
            <div class="field">
              <label for="f-category">Catégorie</label>
              <select id="f-category" required>
                ${state.categories.map(c => `<option value="${c.id}" ${String(c.id)===String(product.categoryId)?"selected":""}>${escapeHtml(c.name)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="field">
            <label for="f-desc">Description</label>
            <textarea id="f-desc" rows="4" maxlength="1000">${escapeHtml(product.description || "")}</textarea>
          </div>
          <div class="modal__actions">
            <button type="button" class="btn btn--ghost" data-close>Annuler</button>
            <button type="submit" class="btn btn--primary" id="submit-btn">${isEdit ? "Enregistrer" : "Ajouter le produit"}</button>
          </div>
        </form>
      </div>`;
    document.body.appendChild(overlay);

    overlay.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => overlay.remove()));
    overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });

    document.getElementById("f-image").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const preview = document.getElementById("img-preview");
      preview.innerHTML = `<div class="skeleton" style="width:100%;height:100%;"></div>`;
      try{
        const res = await AdminAPI.uploadFile(file);
        currentImageFileName = res.fileName;
        preview.innerHTML = `<img src="${AdminAPI.imageUrl(currentImageFileName)}" alt="">`;
        toast("Image envoyée");
      }catch(err){
        toast(err.message || "Échec de l'envoi de l'image", "error");
        preview.innerHTML = AICONS.image;
      }
    });

    document.getElementById("product-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = document.getElementById("submit-btn");
      btn.disabled = true; btn.textContent = "Enregistrement...";

      const dto = {
        name: document.getElementById("f-name").value.trim(),
        brand: document.getElementById("f-brand").value.trim(),
        description: document.getElementById("f-desc").value.trim(),
        image: currentImageFileName || "",
        categoryId: parseInt(document.getElementById("f-category").value, 10)
      };

      try{
        if (isEdit) await AdminAPI.updateProduct(id, dto);
        else await AdminAPI.createProduct(dto);
        toast(isEdit ? "Produit modifié" : "Produit ajouté");
        overlay.remove();
        load();
      }catch(err){
        document.getElementById("form-alert").innerHTML = `<div class="alert alert--error">${escapeHtml(err.message || "Erreur lors de l'enregistrement.")}</div>`;
        btn.disabled = false; btn.textContent = isEdit ? "Enregistrer" : "Ajouter le produit";
      }
    });
  }

  load();
});
