/**
 * CONFIGURATION DU SITE
 * ----------------------------------------------------------------
 * Le seul fichier à modifier si l'adresse de votre backend change.
 * Ne touche à aucune route ni logique de votre API Spring Boot.
 */
const APP_CONFIG = {
  // Adresse de base de votre API Spring Boot (sans slash final)
  API_BASE_URL: "http://localhost:8080",

  // Chemin utilisé pour reconstituer l'URL des images stockées
  // par FileStorageService (dossier "uploads"). Si vos images ne
  // s'affichent pas, il faut exposer ce dossier côté backend, ex :
  //
  //   @Configuration
  //   public class WebConfig implements WebMvcConfigurer {
  //       public void addResourceHandlers(ResourceHandlerRegistry registry) {
  //           registry.addResourceHandler("/uploads/**")
  //                   .addResourceLocations("file:uploads/");
  //       }
  //   }
  //
  // (Fichier à ajouter, aucune route existante n'est modifiée.)
  UPLOADS_PATH: "/uploads/",

  // Coordonnées officielles de l'entreprise
  COMPANY: {
    name: "RAOUAFID AL KHEIR",
    tagline: "Matériaux de construction",
    address: "Av Hassan II, ES SEMARA, Maroc",
    phone: "+212 528 899 824",
    phoneHref: "tel:+212528899824",
    email: "ste.raouafid@gmail.com",
    whatsapp: "https://wa.me/212528899824"
  }
};
