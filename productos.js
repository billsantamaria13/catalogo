window.CONFIG = {
  tienda: "CyberShop",
  whatsappNumber: "573505267000",
  logoUrl: "logo-cybershop.png",
  logosStripUrl: "logos-cybershop-transparente.png",
  mensajeBase: "Hola, estoy interesado en comprar este combo:",
  // Tu llave Bre-B (celular, cédula, correo o alfanumérica). Si la dejas vacía,
  // la web dice que la llave se envía por WhatsApp al confirmar el pedido.
  llaveBreB: "",
};

// ==============================
// 🖼️ SLIDER DE PROMOCIONES (arriba de la página)
// imagen:      1600 × 600 px (computador)
// imagenMovil: 1080 × 1080 px (celular, opcional; misma medida de un post de Instagram)
// JPG o WebP de máximo 300 KB. Plantillas con la zona segura en /slides/plantillas/
//
// Botón del slide (elige una acción o ninguna):
//   producto: "Netflix 3 Meses"   → lo agrega al carrito (nombre exacto)
//   filtro: "mensual" | "largo"   → muestra 1 mes o más de 1 mes
//   categoria: "IA"               → filtra por categoría
//   enlace: "https://..."         → abre un enlace
//   boton: "Texto del botón"      → opcional
// Para quitar el slider deja la lista vacía: window.slides = [];
// ==============================

window.slides = [
  {
    imagen: "./slides/promo-3-meses-1600x600.jpg",
    imagenMovil: "./slides/promo-3-meses-1080x1080.jpg",
    alt: "Planes de 3 meses desde $15.000",
    filtro: "largo",
    boton: "Ver planes"
  },
  {
    imagen: "./slides/promo-netflix-1600x600.jpg",
    imagenMovil: "./slides/promo-netflix-1080x1080.jpg",
    alt: "Netflix 3 meses a $39.000, antes $45.000",
    producto: "Netflix 3 Meses",
    boton: "Agregar al carrito"
  },
  {
    imagen: "./slides/promo-combo-1600x600.jpg",
    imagenMovil: "./slides/promo-combo-1080x1080.jpg",
    alt: "Arma tu combo con 2 o más productos y paga con Bre-B",
    filtro: "mensual",
    boton: "Ver servicios"
  }
];

window.productos = [

  // ==============================
  // 🎬 PELÍCULAS / SERIES
  // ==============================

  {
    nombre: "Netflix 3 Meses",
    categoria: "Películas/Series",
    precio: 39000,
    precioCombo: 39000,
    precioAnterior: 45000,
    logo: "./logos/Netflix.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Netflix",
    categoria: "Películas/Series",
    precio: 15000,
    precioCombo: 12000,
    logo: "./logos/Netflix.png"
  },

  {
    nombre: "Netflix Privado",
    categoria: "Películas/Series",
    precio: 21900,
    precioCombo: 20900,
    logo: "./logos/Netflix.png"
  },

  {
    nombre: "Netflix Internacional",
    categoria: "Películas/Series",
    precio: 19000,
    precioCombo: 17000,
    logo: "./logos/Netflix.png"
  },

  {
    nombre: "Disney 3 Meses",
    categoria: "Películas/Series",
    precio: 36000,
    precioCombo: 36000,
    precioAnterior: 42000,
    logo: "./logos/Disney.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Disney + Star ESPN",
    categoria: "Películas/Series",
    precio: 14000,
    precioCombo: 12000,
    logo: "./logos/Disney.png"
  },

  {
    nombre: "Amazon 3 Meses",
    categoria: "Películas/Series",
    precio: 20000,
    precioCombo: 20000,
    precioAnterior: 27000,
    logo: "./logos/Amazon.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Amazon Prime Video 6 Meses",
    categoria: "Películas/Series",
    precio: 35000,
    precioCombo: 35000,
    precioAnterior: 48000,
    logo: "./logos/Amazon.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Amazon Prime Video",
    categoria: "Películas/Series",
    precio: 9000,
    precioCombo: 7000,
    logo: "./logos/Amazon.png"
  },

  {
    nombre: "HBO MAX 3 Meses",
    categoria: "Películas/Series",
    precio: 25000,
    precioCombo: 25000,
    precioAnterior: 35000,
    logo: "./logos/HBO.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "HBO MAX",
    categoria: "Películas/Series",
    precio: 10000,
    precioCombo: 9000,
    logo: "./logos/HBO.png"
  },

  {
    nombre: "Paramount",
    categoria: "Películas/Series",
    precio: 15000,
    precioCombo: 13000,
    logo: "./logos/Paramount.png"
  },

  {
    nombre: "Crunchyroll 3 Meses",
    categoria: "Películas/Series",
    precio: 24000,
    precioCombo: 24000,
    precioAnterior: 27000,
    logo: "./logos/Crunchyr.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Crunchyroll",
    categoria: "Películas/Series",
    precio: 9000,
    precioCombo: 7000,
    logo: "./logos/Crunchyr.png"
  },

  {
    nombre: "Plex",
    categoria: "Películas/Series",
    precio: 15000,
    precioCombo: 12000,
    logo: "./logos/Plex.png"
  },

  {
    nombre: "Vix 3 Meses",
    categoria: "Películas/Series",
    precio: 15000,
    precioCombo: 15000,
    precioAnterior: 24000,
    logo: "./logos/Vix.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Vix",
    categoria: "Películas/Series",
    precio: 9000,
    precioCombo: 7000,
    logo: "./logos/Vix.png"
  },

  {
    nombre: "IPTV Canales Deportivos 3 Meses",
    categoria: "Películas/Series",
    precio: 30000,
    precioCombo: 30000,
    precioAnterior: 45000,
    logo: "./logos/IPTV.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "IPTV Win+ 3000 Canales",
    categoria: "Películas/Series",
    precio: 15000,
    precioCombo: 12000,
    logo: "./logos/IPTV.png"
  },

  {
    nombre: "DirecTV GO 1 Mes",
    categoria: "Películas/Series",
    precio: 35000,
    precioCombo: 35000,
    logo: "./logos/DirecTV.png"
  },

  // ==============================
  // 🎵 MÚSICA
  // ==============================

  {
    nombre: "Spotify 3 Meses",
    categoria: "Música",
    precio: 35000,
    precioCombo: 35000,
    precioAnterior: 38000,
    logo: "./logos/Spotify.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Spotify 1 Mes",
    categoria: "Música",
    precio: 12000,
    precioCombo: 10000,
    logo: "./logos/Spotify.png"
  },

  {
    nombre: "Youtube 3 Meses",
    categoria: "Música",
    precio: 35000,
    precioCombo: 35000,
    precioAnterior: 38000,
    logo: "./logos/Youtube.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Youtube 1 Mes",
    categoria: "Música",
    precio: 12000,
    precioCombo: 10000,
    logo: "./logos/Youtube.png"
  },

  {
    nombre: "Deezer 1 Mes",
    categoria: "Música",
    precio: 10000,
    precioCombo: 8000,
    logo: "./logos/Deezer.png"
  },

  // ==============================
  // 🤖 IA
  // ==============================

  {
    nombre: "Google Gemini AI Pro 3 Meses",
    categoria: "IA",
    precio: 80000,
    precioCombo: 80000,
    precioAnterior: 90000,
    logo: "./logos/Gemini.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Gemini AI Pro con VEO 1 Mes",
    categoria: "IA",
    precio: 40000,
    precioCombo: 30000,
    logo: "./logos/Gemini.png"
  },

  {
    nombre: "Chat GPT Plus 1 Mes",
    categoria: "IA",
    precio: 35000,
    precioCombo: 30000,
    logo: "./logos/GPT.png"
  },

  {
    nombre: "Perplexity AI Pro 1 Mes",
    categoria: "IA",
    precio: 30000,
    precioCombo: 25000,
    logo: "./logos/Perplexity.png"
  },

  {
    nombre: "Google Flow 45.000 Créditos 1 Mes",
    categoria: "IA",
    precio: 40000,
    precioCombo: 40000,
    logo: "./logos/Flow.png"
  },

  {
    nombre: "ElevenReader 1 Mes",
    categoria: "IA",
    precio: 12000,
    precioCombo: 12000,
    logo: "./logos/ElevenReader.png"
  },

  {
    nombre: "Muse AI 1B Tokens",
    categoria: "IA",
    precio: 20000,
    precioCombo: 20000,
    logo: "./logos/MuseAI.png"
  },

  // ==============================
  // 🛠️ HERRAMIENTAS
  // ==============================

  {
    nombre: "Office 365 12 Meses",
    categoria: "Herramientas",
    precio: 90000,
    precioCombo: 90000,
    precioAnterior: 120000,
    logo: "./logos/office.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Office 365 1 Mes",
    categoria: "Herramientas",
    precio: 12000,
    precioCombo: 10000,
    logo: "./logos/office.png"
  },

  {
    nombre: "CapCut Pro 3 Meses",
    categoria: "Herramientas",
    precio: 60000,
    precioCombo: 60000,
    precioAnterior: 75000,
    logo: "./logos/Capcut.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "CapCut Pro 1 Mes",
    categoria: "Herramientas",
    precio: 25000,
    precioCombo: 20000,
    logo: "./logos/Capcut.png"
  },

  {
    nombre: "Canva Pro 3 Meses",
    categoria: "Herramientas",
    precio: 24000,
    precioCombo: 24000,
    precioAnterior: 30000,
    logo: "./logos/Canva.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Canva Pro 1 Mes",
    categoria: "Herramientas",
    precio: 10000,
    precioCombo: 8000,
    logo: "./logos/Canva.png"
  },

  {
    nombre: "Picsart Pro 1 Mes",
    categoria: "Herramientas",
    precio: 20000,
    precioCombo: 20000,
    logo: "./logos/Picsart.png"
  },

  {
    nombre: "iLovePDF 12 Meses",
    categoria: "Herramientas",
    precio: 30000,
    precioCombo: 30000,
    logo: "./logos/iLovePDF.png"
  },

  {
    nombre: "Super Duolingo 12 Meses",
    categoria: "Herramientas",
    precio: 90000,
    precioCombo: 90000,
    logo: "./logos/Duolingo.png"
  },

  {
    nombre: "n8n Starter 12 Meses",
    categoria: "Herramientas",
    precio: 300000,
    precioCombo: 300000,
    logo: "./logos/n8n.png"
  },

  // ==============================
  // 🔑 LICENCIAS
  // `permanente: true` = licencia sin vencimiento (sale en "más de 1 mes")
  // ==============================

  {
    nombre: "Windows 10/11 Pro Original",
    categoria: "Licencias",
    precio: 50000,
    precioCombo: 50000,
    logo: "./logos/Windows.png",
    permanente: true
  },

  {
    nombre: "Office Pro Plus 2021 Original",
    categoria: "Licencias",
    precio: 50000,
    precioCombo: 50000,
    logo: "./logos/office.png",
    permanente: true
  },

  {
    nombre: "Antivirus McAfee Total Protection 1 Año",
    categoria: "Licencias",
    precio: 75000,
    precioCombo: 75000,
    logo: "./logos/McAfee.png"
  },

  {
    nombre: "Office 365 Empresarial 12 Meses · 5 Licencias",
    categoria: "Licencias",
    precio: 300000,
    precioCombo: 300000,
    logo: "./logos/office.png"
  },

  {
    nombre: "Office 365 Empresarial 12 Meses · 10 Licencias",
    categoria: "Licencias",
    precio: 500000,
    precioCombo: 500000,
    logo: "./logos/office.png"
  },

  // ==============================
  // 🎮 GAMING
  // ==============================

  {
    nombre: "Xbox Game Pass Ultimate 2 Meses",
    categoria: "Gaming",
    precio: 55000,
    precioCombo: 55000,
    precioAnterior: 70000,
    logo: "./logos/Xbox.png",
    destacado: true,
    esOferta: true
  },

  {
    nombre: "Xbox Game Pass Ultimate 1 Mes",
    categoria: "Gaming",
    precio: 35000,
    precioCombo: 30000,
    logo: "./logos/Xbox.png"
  },

  {
    nombre: "Discord Nitro 1 Mes",
    categoria: "Gaming",
    precio: 12000,
    precioCombo: 12000,
    logo: "./logos/Discord.png"
  }

];
