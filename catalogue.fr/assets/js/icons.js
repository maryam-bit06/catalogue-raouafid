/**
 * ICÔNES DE CATÉGORIES (fallback)
 * ----------------------------------------------------------------
 * Utilisées uniquement quand une catégorie/produit n'a pas encore
 * de vraie photo en base (champ "image" vide). Dès qu'une image est
 * uploadée via votre panneau admin, elle est utilisée à sa place.
 */
const ICON_LIB = {
  ciment: `<path d="M6 4h12v3l2 2v11H4V9l2-2V4z"/><path d="M6 4h12M9 12h6M9 15h6M9 18h6"/>`,
  briques: `<rect x="3" y="6" width="8" height="5"/><rect x="13" y="6" width="8" height="5"/><rect x="3" y="13" width="8" height="5"/><rect x="13" y="13" width="8" height="5"/>`,
  parpaings: `<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M9 8v8M15 8v8"/>`,
  sable: `<path d="M4 19c2-6 4-6 6-2s4-4 6 0 4-3 4-3"/><path d="M3 19h18"/>`,
  gravier: `<circle cx="7" cy="14" r="2"/><circle cx="13" cy="10" r="2.4"/><circle cx="18" cy="15" r="1.8"/><circle cx="10" cy="17" r="1.6"/>`,
  fer: `<path d="M4 20l16-16M8 20l4-4M16 8l4-4"/>`,
  fil: `<path d="M3 12c3-4 6 4 9 0s6-4 9 0"/>`,
  tubes: `<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M4 8v10M10 8v10M14 8v10M20 8v10"/>`,
  profiles: `<path d="M4 4h6v6H4zM4 4v16M14 4h6v16h-6V4z"/>`,
  carrelage: `<rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/>`,
  peinture: `<path d="M6 3h9v6l-2 2v8a2 2 0 01-4 0v-8L7 9z"/><path d="M6 3v4h9V3"/>`,
  plomberie: `<path d="M6 4v6a4 4 0 004 4h4a4 4 0 004-4V4M6 4H4M6 4h4M18 4h2M18 4h-4"/><path d="M12 14v6"/>`,
  electricite: `<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>`,
  isolation: `<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M3 14h18"/>`,
  outils: `<path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2-2z"/>`,
  bois: `<rect x="3" y="5" width="18" height="4" rx="1"/><rect x="3" y="11" width="18" height="4" rx="1"/><rect x="3" y="17" width="12" height="4" rx="1"/>`,
  portes: `<rect x="6" y="3" width="12" height="18" rx="1"/><circle cx="15" cy="12" r="1"/>`,
  fenetres: `<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 4v16M4 12h16"/>`,
  serrures: `<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>`,
  charnieres: `<rect x="3" y="4" width="6" height="16" rx="1"/><rect x="15" y="4" width="6" height="16" rx="1"/><circle cx="12" cy="8" r="1.5"/><circle cx="12" cy="16" r="1.5"/>`,
  poignees: `<path d="M6 4v16M6 4h6a4 4 0 010 8H6"/>`,
  toles: `<path d="M3 8l3-3 3 3 3-3 3 3 3-3 3 3v10l-3 3-3-3-3 3-3-3-3 3-3-3z"/>`,
  panneaux: `<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M3 14h18"/>`,
  tuiles: `<path d="M3 20c1.5-3 3-3 4.5 0s3-3 4.5 0 3-3 4.5 0 3-3 4.5 0"/><path d="M3 14c1.5-3 3-3 4.5 0s3-3 4.5 0 3-3 4.5 0 3-3 4.5 0"/>`,
  structures: `<path d="M4 20V8l8-4 8 4v12M4 20h16M8 20v-8M16 20v-8M4 8l8 4 8-4"/>`,
  accessoires: `<circle cx="8" cy="8" r="3"/><circle cx="16" cy="16" r="3"/><path d="M10.5 10.5l3 3"/>`,
  aluminium: `<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M4 12h16"/>`,
  default: `<rect x="3" y="7" width="18" height="13" rx="1"/><path d="M3 7l9-4 9 4M8 11v5M16 11v5"/>`
};

/** Trouve la clé d'icône la plus proche du nom de catégorie */
function getIconKey(categoryName = "") {
  const n = categoryName
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const map = [
    ["ciment", "ciment"],
    ["brique", "briques"],
    ["parpaing", "parpaings"],
    ["sable", "sable"],
    ["gravier", "gravier"],
    ["fer", "fer"],
    ["fil de fer", "fil"],
    ["tube", "tubes"],
    ["pvc", "tubes"],
    ["profile", "profiles"],
    ["carrelage", "carrelage"],
    ["peinture", "peinture"],
    ["plomberie", "plomberie"],
    ["electricite", "electricite"],
    ["isolation", "isolation"],
    ["outil", "outils"],
    ["bois", "bois"],
    ["porte", "portes"],
    ["fenetre", "fenetres"],
    ["serrure", "serrures"],
    ["charniere", "charnieres"],
    ["poignee", "poignees"],
    ["tole", "toles"],
    ["panneau", "panneaux"],
    ["tuile", "tuiles"],
    ["structure", "structures"],
    ["accessoire", "accessoires"],
    ["aluminium", "aluminium"]
  ];

  for (const [needle, key] of map) {
    if (n.includes(needle)) return key;
  }
  return "default";
}

function iconSvg(categoryName, size = 32) {
  const key = getIconKey(categoryName);
  const path = ICON_LIB[key] || ICON_LIB.default;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
}
