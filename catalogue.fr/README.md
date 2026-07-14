# RAOUAFID AL KHEIR — Frontend catalogue (refonte)

Nouveau frontend statique (HTML/CSS/JS pur, sans framework) connecté à votre
backend Spring Boot **existant, non modifié**.

## Important — ce qui a été trouvé dans votre .zip

Le fichier `catalogue__2_.zip` que vous avez fourni ne contenait que le
**backend Spring Boot** (`src/main/java/...`). Les dossiers
`src/main/resources/static` et `templates` étaient vides : il n'y avait pas
d'ancien frontend à refondre dans cette archive. J'ai donc créé un frontend
entièrement neuf, qui consomme vos routes API telles qu'elles existent :

- `GET /api/categories`
- `GET /api/categories/{id}`
- `GET /api/products`
- `GET /api/products/{id}`
- `GET /api/products/search?name=`
- `GET /api/products/category/{categoryId}`
- `GET /api/products/pagination?page&size&sort&direction`

Aucune route, aucun contrôleur, aucune entité côté Java n'a été touché.

## Fichiers

```
index.html          → page d'accueil (hero, catégories, produits en vedette, nouveautés)
catalogue.html       → catalogue complet : recherche, filtre catégorie, pagination
contact.html          → coordonnées officielles + formulaire de demande de devis
assets/css/style.css  → design (palette jaune / blanc / noir)
assets/js/config.js   → URL de l'API à modifier si besoin (une seule ligne)
assets/js/api.js       → tous les appels vers votre backend
assets/js/icons.js     → icônes de secours par catégorie (voir plus bas)
assets/js/partials.js  → header / footer / carte produit / fenêtre produit
assets/js/main.js      → logique page d'accueil
assets/js/catalogue.js → logique page catalogue
```

## Mise en route

1. Démarrez votre backend Spring Boot (`http://localhost:8080` par défaut).
2. Ouvrez `assets/js/config.js` et ajustez `API_BASE_URL` si votre API tourne
   ailleurs qu'en local.
3. Servez ce dossier avec n'importe quel serveur statique (ou copiez ces
   fichiers dans `src/main/resources/static` de votre projet Spring Boot pour
   qu'il soit servi directement par le backend sur le même port).

## À propos des images produits

Aucune route ni configuration de votre backend n'a été modifiée. Vos images
sont actuellement enregistrées dans le dossier `uploads/` par
`FileStorageService`, mais **aucun contrôleur ne les expose encore en HTTP**
(pas de `addResourceHandler` pour `/uploads/**`). Si les photos ne s'affichent
pas :

- Ajoutez, côté backend, une classe de configuration qui expose ce dossier
  (exemple donné en commentaire dans `assets/js/config.js`) — c'est un ajout,
  pas une modification de ce qui existe déjà.
- Le frontend reconstruit déjà l'URL de chaque image via
  `API_BASE_URL + "/uploads/" + image`.

Tant qu'un produit ou une catégorie n'a pas encore de vraie photo en base, le
site affiche une icône de catégorie propre plutôt qu'une image inventée —
je n'ai pas recréé de fausses photos "produit" à partir de votre image de
référence (une planche générique), pour ne pas afficher de faux visuels dans
votre catalogue final.

## Ce qui a été volontairement exclu (comme demandé)

Aucun prix, aucune promotion, aucun panier, aucun paiement. Chaque fiche
produit propose uniquement "Demander un devis" (email pré-rempli) et
"Appeler".

## Espace Admin (`/admin`)

Un dashboard complet, connecté à vos routes existantes :

```
admin/login.html       → connexion (POST /api/auth/login)
admin/register.html    → création de compte admin (POST /api/auth/register)
admin/index.html       → tableau de bord (statistiques, derniers produits)
admin/products.html    → CRUD produits + upload d'image
admin/categories.html  → CRUD catégories + upload d'image
```

- **Ajout/modification** : le formulaire envoie d'abord l'image choisie vers
  `POST /api/files/upload`, récupère le `fileName` renvoyé, puis l'inclut
  dans le `ProductDTO`/`CategoryDTO` envoyé en `POST`/`PUT`.
- **Suppression** : confirmation avant `DELETE`.
- **Recherche / filtre / pagination** : utilisent respectivement
  `/api/products/search`, `/api/products/category/{id}` et
  `/api/products/pagination`.
- **Authentification** : le token JWT renvoyé par `/api/auth/login` est
  stocké côté navigateur et envoyé en `Authorization: Bearer ...` sur
  chaque `POST`/`PUT`/`DELETE`, conformément à votre `SecurityConfig`
  (`hasRole("ADMIN")`). Une session expirée (401/403) renvoie
  automatiquement vers l'écran de connexion.

**Modules visibles mais désactivés dans le menu** : Galerie, Fournisseurs,
Attributs, Utilisateurs. Ils apparaissent dans la sidebar (comme sur votre
capture) mais restent grisés avec la mention "Bientôt", car **aucune route
API correspondante n'existe dans le backend fourni** (pas de
`FournisseurController`, `AttributController`, etc.). Je n'ai pas inventé de
faux endpoints : dès que vous ajoutez ces contrôleurs côté backend, ces
pages peuvent être branchées de la même manière que Produits/Catégories.

Un lien discret "Espace admin" a été ajouté en bas du footer du site public.
