/**
 * COUCHE API
 * ----------------------------------------------------------------
 * Wrapper autour de fetch(). Utilise EXACTEMENT les routes de votre
 * backend existant. Aucun endpoint n'est inventé ni modifié :
 *
 *   GET  /api/categories
 *   GET  /api/categories/{id}
 *   GET  /api/products
 *   GET  /api/products/{id}
 *   GET  /api/products/search?name=
 *   GET  /api/products/category/{categoryId}
 *   GET  /api/products/brand/{brand}
 *   GET  /api/products/pagination?page&size&sort&direction
 */
const API = {
  base: APP_CONFIG.API_BASE_URL,

  async _get(path) {
    const res = await fetch(this.base + path);
    if (!res.ok) throw new Error(`Erreur API (${res.status}) sur ${path}`);
    return res.json();
  },

  getCategories() {
    return this._get("/api/categories");
  },
  getCategory(id) {
    return this._get(`/api/categories/${id}`);
  },
  getAllProducts() {
    return this._get("/api/products");
  },
  getProduct(id) {
    return this._get(`/api/products/${id}`);
  },
  searchProducts(name) {
    return this._get(`/api/products/search?name=${encodeURIComponent(name)}`);
  },
  getProductsByCategory(categoryId) {
    return this._get(`/api/products/category/${categoryId}`);
  },
  getProductsByBrand(brand) {
    return this._get(`/api/products/brand/${encodeURIComponent(brand)}`);
  },
  getProductsPage(page = 0, size = 12, sort = "id", direction = "desc") {
    return this._get(
      `/api/products/pagination?page=${page}&size=${size}&sort=${sort}&direction=${direction}`
    );
  },

  /** Reconstruit l'URL absolue d'une image renvoyée par le backend */
  imageUrl(image) {
    if (!image) return null;
    if (/^https?:\/\//i.test(image)) return image;
    return this.base + APP_CONFIG.UPLOADS_PATH + image;
  }
};
