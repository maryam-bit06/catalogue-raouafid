document.addEventListener("DOMContentLoaded", async () => {
  mountAdminLayout("categories", "Gestion des catégories");
  document.getElementById("ic-plus").innerHTML = AICONS.plus;
  document.getElementById("ic-search").innerHTML = AICONS.search;

  const body = document.getElementById("categories-body");
  const resultsInfo = document.getElementById("results-info");
  let allCategories = [];
  let productCounts = {};
  let query = "";

  document.getElementById("add-category-btn").addEventListener("click", () => openCategoryForm());

  let searchTimer;
  document.getElementById("search-input").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { query = e.target.value.trim().toLowerCase(); render(); }, 300);
  });

  body.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit]");
    const delBtn = e.target.closest("[data-del]");
    if (editBtn) openCategoryForm(editBtn.dataset.edit);
    if (delBtn) onDelete(delBtn.dataset.del, delBtn.dataset.name);
  });

  function render(){
    const items = allCategories.filter(c => c.name.toLowerCase().includes(query));
    resultsInfo.textContent = `${items.length} catégorie(s)`;
    body.innerHTML = items.length ? items.map(c => `
      <tr>
        <td>#${c.id}</td>
        <td><div class="row-thumb">${AdminAPI.imageUrl(c.image) ? `<img src="${AdminAPI.imageUrl(c.image)}" alt="">` : AICONS.folder}</div></td>
        <td><strong>${escapeHtml(c.name)}</strong></td>
        <td style="max-width:280px;color:var(--grey-500);">${escapeHtml((c.description || "—").slice(0,80))}</td>
        <td><span class="badge">${productCounts[c.id] || 0}</span></td>
        <td class="actions-cell">
          <button class="btn btn--ghost btn--icon" data-edit="${c.id}" title="Modifier">${AICONS.edit}</button>
          <button class="btn btn--danger btn--icon" data-del="${c.id}" data-name="${escapeHtml(c.name)}" title="Supprimer">${AICONS.trash}</button>
        </td>
      </tr>`).join("")
      : `<tr><td colspan="6"><div class="state-box">${AICONS.folder}<strong>Aucune catégorie trouvée</strong></div></td></tr>`;
  }

  async function load(){
    body.innerHTML = `<tr><td colspan="6"><div class="skeleton" style="height:48px;"></div></td></tr>`;
    try{
      const [cats, products] = await Promise.all([AdminAPI.getCategories(), AdminAPI.getAllProducts()]);
      allCategories = cats;
      productCounts = {};
      products.forEach(p => { productCounts[p.categoryId] = (productCounts[p.categoryId] || 0) + 1; });
      render();
    }catch(e){
      body.innerHTML = `<tr><td colspan="6"><div class="state-box">${AICONS.alert}<strong>Backend injoignable</strong>Vérifiez que l'API tourne sur ${APP_CONFIG.API_BASE_URL}</div></td></tr>`;
    }
  }

  function onDelete(id, name){
    const count = productCounts[id] || 0;
    const extra = count > 0
      ? ` Attention : ${count} produit(s) sont rattachés à cette catégorie et seront aussi supprimés (comportement de votre backend actuel : suppression en cascade).`
      : "";
    confirmAction("Supprimer cette catégorie ?", `"${name}" sera définitivement supprimée.${extra}`, async () => {
      try{
        await AdminAPI.deleteCategory(id);
        toast("Catégorie supprimée");
        load();
      }catch(e){
        toast(e.message || "Suppression impossible", "error");
      }
    });
  }

  let currentImageFileName = null;

  async function openCategoryForm(id){
    const isEdit = !!id;
    let category = { name:"", description:"", image:"" };
    if (isEdit){
      try{ category = await AdminAPI.getCategory(id); }
      catch(e){ toast("Impossible de charger cette catégorie", "error"); return; }
    }
    currentImageFileName = category.image || null;

    const overlay = document.createElement("div");
    overlay.className = "modal-overlay open";
    overlay.innerHTML = `
      <div class="modal">
        <button class="modal__close" data-close>${AICONS.close}</button>
        <h3>${isEdit ? "Modifier la catégorie" : "Ajouter une catégorie"}</h3>
        <div id="form-alert"></div>
        <form id="category-form">
          <div class="field">
            <label>Image de la catégorie</label>
            <div class="upload-box">
              <div class="upload-preview" id="img-preview">
                ${AdminAPI.imageUrl(category.image) ? `<img src="${AdminAPI.imageUrl(category.image)}" alt="">` : AICONS.folder}
              </div>
              <div>
                <input type="file" id="f-image" accept="image/*">
                <small>JPG/PNG, sera envoyée via /api/files/upload</small>
              </div>
            </div>
          </div>
          <div class="field">
            <label for="f-name">Nom de la catégorie</label>
            <input type="text" id="f-name" required minlength="3" maxlength="100" value="${escapeHtml(category.name)}">
          </div>
          <div class="field">
            <label for="f-desc">Description</label>
            <textarea id="f-desc" rows="4" maxlength="500">${escapeHtml(category.description || "")}</textarea>
          </div>
          <div class="modal__actions">
            <button type="button" class="btn btn--ghost" data-close>Annuler</button>
            <button type="submit" class="btn btn--primary" id="submit-btn">${isEdit ? "Enregistrer" : "Ajouter la catégorie"}</button>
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
        preview.innerHTML = AICONS.folder;
      }
    });

    document.getElementById("category-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = document.getElementById("submit-btn");
      btn.disabled = true; btn.textContent = "Enregistrement...";

      const dto = {
        name: document.getElementById("f-name").value.trim(),
        description: document.getElementById("f-desc").value.trim(),
        image: currentImageFileName || ""
      };

      try{
        if (isEdit) await AdminAPI.updateCategory(id, dto);
        else await AdminAPI.createCategory(dto);
        toast(isEdit ? "Catégorie modifiée" : "Catégorie ajoutée");
        overlay.remove();
        load();
      }catch(err){
        document.getElementById("form-alert").innerHTML = `<div class="alert alert--error">${escapeHtml(err.message || "Erreur lors de l'enregistrement.")}</div>`;
        btn.disabled = false; btn.textContent = isEdit ? "Enregistrer" : "Ajouter la catégorie";
      }
    });
  }

  load();
});
