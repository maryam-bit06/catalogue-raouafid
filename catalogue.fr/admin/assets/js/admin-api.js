/**
 * COUCHE API — ESPACE ADMIN
 * ----------------------------------------------------------------
 * Utilise exactement les routes existantes de votre backend :
 *   POST /api/auth/login
 *   POST /api/auth/register
 *   GET/POST/PUT/DELETE /api/categories(/{id})
 *   GET/POST/PUT/DELETE /api/products(/{id})
 *   GET  /api/products/pagination?page&size&sort&direction
 *   POST /api/files/upload   (multipart, champ "file")
 *
 * Les opérations POST/PUT/DELETE sur produits & catégories exigent un
 * admin connecté (ROLE_ADMIN), comme défini dans votre SecurityConfig.
 * Le token JWT renvoyé par /api/auth/login est donc joint automatiquement.
 */
const TOKEN_KEY = "raouafid_admin_token";
const ADMIN_KEY = "raouafid_admin_profile";

const AdminAPI = {
  base: APP_CONFIG.API_BASE_URL,

  getToken(){ return localStorage.getItem(TOKEN_KEY); },
  setSession(token, profile){
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(ADMIN_KEY, JSON.stringify(profile));
  },
  getProfile(){
    try{ return JSON.parse(localStorage.getItem(ADMIN_KEY)) || null; }catch(e){ return null; }
  },
  clearSession(){
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ADMIN_KEY);
  },
  isLoggedIn(){ return !!this.getToken(); },

  _authHeaders(json = true){
    const h = {};
    if (json) h["Content-Type"] = "application/json";
    const t = this.getToken();
    if (t) h["Authorization"] = "Bearer " + t;
    return h;
  },

  async _handle(res){
    if (res.status === 401 || res.status === 403){
      AdminAPI.clearSession();
      window.location.href = "login.html?expired=1";
      throw new Error("Session expirée");
    }
    const text = await res.text();
    let data = null;
    try{ data = text ? JSON.parse(text) : null; }catch(e){ data = text; }

    if (!res.ok){
      if (data && typeof data === "object"){
        if (data.message) throw new Error(data.message);
        const fieldErrors = Object.values(data).filter(v => typeof v === "string");
        if (fieldErrors.length) throw new Error(fieldErrors.join(" — "));
      }
      throw new Error("Erreur inattendue (" + res.status + ")");
    }
    return data;
  },

  /* ---------- Auth ---------- */
  async login(email, password){
    const res = await fetch(this.base + "/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await this._handle(res);
    this.setSession(data.token, { fullName: data.fullName, email: data.email });
    return data;
  },
  async register(fullName, email, password){
    const res = await fetch(this.base + "/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, password })
    });
    return this._handle(res);
  },
  logout(){ this.clearSession(); window.location.href = "login.html"; },

  /* ---------- Catégories ---------- */
  getCategories(){
    return fetch(this.base + "/api/categories").then(r => this._handle(r));
  },
  getCategory(id){
    return fetch(this.base + `/api/categories/${id}`).then(r => this._handle(r));
  },
  createCategory(dto){
    return fetch(this.base + "/api/categories", {
      method: "POST", headers: this._authHeaders(), body: JSON.stringify(dto)
    }).then(r => this._handle(r));
  },
  updateCategory(id, dto){
    return fetch(this.base + `/api/categories/${id}`, {
      method: "PUT", headers: this._authHeaders(), body: JSON.stringify(dto)
    }).then(r => this._handle(r));
  },
  deleteCategory(id){
    return fetch(this.base + `/api/categories/${id}`, {
      method: "DELETE", headers: this._authHeaders()
    }).then(r => this._handle(r));
  },

  /* ---------- Produits ---------- */
  getAllProducts(){
    return fetch(this.base + "/api/products").then(r => this._handle(r));
  },
  searchProducts(name){
    return fetch(this.base + `/api/products/search?name=${encodeURIComponent(name)}`).then(r => this._handle(r));
  },
  getProductsByCategory(categoryId){
    return fetch(this.base + `/api/products/category/${categoryId}`).then(r => this._handle(r));
  },
  getProduct(id){
    return fetch(this.base + `/api/products/${id}`).then(r => this._handle(r));
  },
  getProductsPage(page = 0, size = 8, sort = "id", direction = "desc"){
    return fetch(this.base + `/api/products/pagination?page=${page}&size=${size}&sort=${sort}&direction=${direction}`)
      .then(r => this._handle(r));
  },
  createProduct(dto){
    return fetch(this.base + "/api/products", {
      method: "POST", headers: this._authHeaders(), body: JSON.stringify(dto)
    }).then(r => this._handle(r));
  },
  updateProduct(id, dto){
    return fetch(this.base + `/api/products/${id}`, {
      method: "PUT", headers: this._authHeaders(), body: JSON.stringify(dto)
    }).then(r => this._handle(r));
  },
  deleteProduct(id){
    return fetch(this.base + `/api/products/${id}`, {
      method: "DELETE", headers: this._authHeaders()
    }).then(r => this._handle(r));
  },

  /* ---------- Upload de fichiers ---------- */
  uploadFile(file){
    const form = new FormData();
    form.append("file", file);
    return fetch(this.base + "/api/files/upload", {
      method: "POST",
      headers: this._authHeaders(false), // pas de Content-Type : le navigateur fixe le boundary multipart
      body: form
    }).then(r => this._handle(r));
  },

  imageUrl(image){
    if (!image) return null;
    if (/^https?:\/\//i.test(image)) return image;
    return this.base + APP_CONFIG.UPLOADS_PATH + image;
  }
};

/** Protège une page : redirige vers login.html si non connecté */
function requireAdminAuth(){
  if (!AdminAPI.isLoggedIn()){
    window.location.href = "login.html";
  }
}
