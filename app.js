const state = {
  search: "",
  category: "Todos",
  plan: "todos", // "todos" | "mensual" (1 mes) | "largo" (más de 1 mes)
  cart: [], // [{ nombre, cantidad }]
};

const MAX_CANTIDAD = 20;
const CART_KEY = "cybershop-carrito";
const CART_DIAS = 7; // el carrito guardado se borra solo después de 7 días

const PLANES = {
  todos: { titulo: "🔥 Catálogo de productos", texto: "Los mejores precios." },
  mensual: { titulo: "📅 Servicios individuales", texto: "Todo lo que se vende por 1 mes." },
  largo: { titulo: "💎 Descuentos por más de 1 mes", texto: "Planes de varios meses, anuales y licencias permanentes." },
};

const $ = (selector) => document.querySelector(selector);

function getConfig() {
  return window.CONFIG || {
    whatsappNumber: "573505267000",
    logoUrl: "logo-cybershop.png",
    logosStripUrl: "logos-cybershop-transparente.png",
    mensajeBase: "Hola, estoy interesado en comprar este combo:",
  };
}

function getProducts() {
  return Array.isArray(window.productos) ? window.productos : [];
}

function formatCOP(value) {
  const number = Number(value || 0);
  return `$${number.toLocaleString("es-CO")}`;
}

function normalizar(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function escapeHtml(texto) {
  return String(texto ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );
}

function buscarProducto(nombre) {
  return getProducts().find((item) => item.nombre === nombre);
}

// Duración en meses: usa `meses` o `permanente` si el producto los trae;
// si no, la saca del nombre ("3 Meses", "1 Año"). Sin dato = 1 mes.
function mesesProducto(producto) {
  if (producto.permanente) return Infinity;
  if (Number(producto.meses) > 0) return Number(producto.meses);
  const nombre = normalizar(producto.nombre);
  const meses = nombre.match(/(\d+)\s*mes/);
  if (meses) return Number(meses[1]);
  const anios = nombre.match(/(\d+)\s*ano/);
  if (anios) return Number(anios[1]) * 12;
  return 1;
}

function whatsappUrl(mensaje) {
  const config = getConfig();
  const phone = config.whatsappNumber || "";
  return `https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`;
}

function cantidadEnCarrito(nombre) {
  const item = state.cart.find((linea) => linea.nombre === nombre);
  return item ? item.cantidad : 0;
}

// El carrito se guarda en el navegador para que no se pierda al recargar o volver.
function guardarCarrito() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify({ guardado: Date.now(), items: state.cart }));
  } catch (error) {
    // Navegación privada o sin espacio: el carrito sigue funcionando en memoria.
  }
}

function cargarCarrito() {
  try {
    const data = JSON.parse(localStorage.getItem(CART_KEY) || "null");
    if (!data || !Array.isArray(data.items)) return [];
    if (Date.now() - Number(data.guardado || 0) > CART_DIAS * 24 * 60 * 60 * 1000) return [];
    return data.items
      .filter((item) => item && buscarProducto(item.nombre) && Number(item.cantidad) > 0)
      .map((item) => ({
        nombre: item.nombre,
        cantidad: Math.min(MAX_CANTIDAD, Math.floor(Number(item.cantidad))),
      }));
  } catch (error) {
    return [];
  }
}

function cartLineas() {
  return state.cart
    .map((item) => ({ producto: buscarProducto(item.nombre), cantidad: item.cantidad }))
    .filter((linea) => linea.producto);
}

function cartUnidades() {
  return state.cart.reduce((total, item) => total + item.cantidad, 0);
}

// El combo cuenta unidades: 2 pantallas de Netflix ya activan el precio combo.
function isComboActivo() {
  return cartUnidades() > 1;
}

function precioAplicado(producto) {
  if (producto.esOferta) {
    return Number(producto.precio);
  }
  return isComboActivo() && producto.precioCombo
    ? Number(producto.precioCombo)
    : Number(producto.precio);
}

function cartSubtotalNormal() {
  return cartLineas().reduce(
    (total, { producto, cantidad }) => total + Number(producto.precio || 0) * cantidad,
    0
  );
}

function cartTotalAplicado() {
  return cartLineas().reduce(
    (total, { producto, cantidad }) => total + precioAplicado(producto) * cantidad,
    0
  );
}

function cartDescuento() {
  return Math.max(cartSubtotalNormal() - cartTotalAplicado(), 0);
}

function emojiProducto(nombre) {
  const texto = normalizar(nombre);
  if (texto.includes("netflix")) return "🎬";
  if (texto.includes("disney")) return "✨";
  if (texto.includes("amazon") || texto.includes("prime")) return "📦";
  if (texto.includes("hbo") || texto.includes("max")) return "💜";
  if (texto.includes("iptv")) return "📺";
  if (texto.includes("plex")) return "🍿";
  if (texto.includes("crunchy")) return "🍥";
  if (texto.includes("paramount")) return "⛰️";
  if (texto.includes("vix")) return "🔥";
  if (texto.includes("spotify")) return "🎧";
  if (texto.includes("youtube")) return "▶️";
  if (texto.includes("deezer")) return "🎵";
  if (texto.includes("canva")) return "🎨";
  if (texto.includes("xbox")) return "🎮";
  if (texto.includes("capcut")) return "✂️";
  if (texto.includes("office")) return "💼";
  if (texto.includes("windows")) return "🪟";
  if (texto.includes("mcafee") || texto.includes("antivirus")) return "🛡️";
  if (texto.includes("directv")) return "📡";
  if (texto.includes("picsart")) return "📸";
  if (texto.includes("eleven")) return "🎙️";
  if (texto.includes("n8n")) return "⚙️";
  if (texto.includes("discord")) return "💬";
  if (texto.includes("duolingo")) return "🦉";
  if (texto.includes("ilovepdf") || texto.includes("pdf")) return "📄";
  if (texto.includes("flow")) return "🎥";
  if (
    texto.includes("muse") ||
    texto.includes("chat") ||
    texto.includes("gpt") ||
    texto.includes("perplexity") ||
    texto.includes("gemini") ||
    texto.includes("ia")
  ) {
    return "🤖";
  }
  return "⚡";
}

function setBrandAssets() {
  const config = getConfig();
  const logo = $("#brandLogo");
  const strip = $("#logosStrip");
  const topWhatsapp = $("#topWhatsapp");
  const year = $("#year");
  if (logo && config.logoUrl) logo.src = config.logoUrl;
  if (strip && config.logosStripUrl) strip.src = config.logosStripUrl;
  if (topWhatsapp) {
    topWhatsapp.href = whatsappUrl(
      "👋 Hola, quiero información sobre los combos y promociones de CyberShop."
    );
  }
  if (year) year.textContent = new Date().getFullYear();
}

function buildCategories() {
  const select = $("#categorySelect");
  const pills = $("#categoryPills");
  const productos = getProducts();
  const setCategorias = new Set(productos.map((item) => item.categoria).filter(Boolean));
  const categorias = ["Todos", ...Array.from(setCategorias)];
  if (select) {
    select.innerHTML = categorias
      .map((cat) => `<option value="${cat}">${cat}</option>`)
      .join("");
  }
  if (pills) {
    pills.innerHTML = categorias
      .map(
        (cat) => `
        <button
          class="cat-pill ${cat === state.category ? "active" : ""}"
          type="button"
          data-cat="${cat}"
        >
          ${cat}
        </button>
      `
      )
      .join("");
    pills.querySelectorAll(".cat-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.category = pill.dataset.cat;
        if (select) select.value = state.category;
        updatePillsUI();
        renderProductos();
      });
    });
  }
}

function updatePillsUI() {
  document.querySelectorAll(".cat-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.cat === state.category);
  });
}

function coincidePlan(producto) {
  if (state.plan === "todos") return true;
  const meses = mesesProducto(producto);
  return state.plan === "mensual" ? meses <= 1 : meses > 1;
}

function filtrarProductos(productos) {
  const q = normalizar(state.search);
  return productos.filter((item) => {
    const matchCat =
      state.category === "Todos" || item.categoria === state.category;
    const matchSearch =
      !q ||
      normalizar(item.nombre).includes(q) ||
      normalizar(item.categoria).includes(q);
    return matchCat && matchSearch && coincidePlan(item);
  });
}

function updatePlanUI() {
  document.querySelectorAll(".plan-pill").forEach((pill) => {
    const activo = pill.dataset.plan === state.plan;
    pill.classList.toggle("active", activo);
    pill.setAttribute("aria-pressed", activo ? "true" : "false");
  });
  const plan = PLANES[state.plan] || PLANES.todos;
  const titulo = $("#catalogTitle");
  const texto = $("#catalogSubtitle");
  if (titulo) titulo.textContent = plan.titulo;
  if (texto) texto.textContent = plan.texto;
}

function stepperHtml(nombre, cantidad, extraClass = "") {
  const n = escapeHtml(nombre);
  return `
    <div class="qty-stepper ${extraClass}" role="group" aria-label="Cantidad de ${n}">
      <button type="button" data-action="dec" data-product="${n}" aria-label="Quitar uno">−</button>
      <span>${cantidad}</span>
      <button
        type="button"
        data-action="inc"
        data-product="${n}"
        aria-label="Agregar uno"
        ${cantidad >= MAX_CANTIDAD ? "disabled" : ""}
      >+</button>
    </div>
  `;
}

// "Equivale a $X/mes · Ahorras X%" para planes de varios meses.
function infoPlanHtml(producto) {
  if (producto.permanente) {
    return `<p class="plan-info">Pago único · sin mensualidad</p>`;
  }
  const meses = mesesProducto(producto);
  if (!(meses > 1)) return "";
  const precio = Number(producto.precio);
  const porMes = Math.round(precio / meses);
  const anterior = Number(producto.precioAnterior || 0);
  const ahorro = anterior > precio ? Math.round((1 - precio / anterior) * 100) : 0;
  return `
    <p class="plan-info">
      <span>Equivale a <b>${formatCOP(porMes)}/mes</b></span>
      ${ahorro > 0 ? `<span class="ahorro">Ahorras ${ahorro}%</span>` : ""}
    </p>
  `;
}

function accionTarjetaHtml(producto) {
  const cantidad = cantidadEnCarrito(producto.nombre);
  if (!cantidad) {
    return `
      <button class="buy-btn" type="button" data-action="add" data-product="${escapeHtml(producto.nombre)}">
        Agregar
      </button>
    `;
  }
  return stepperHtml(producto.nombre, cantidad);
}

// Refresca solo el botón / selector de cada tarjeta (sin recargar los logos).
function actualizarAccionesTarjetas() {
  document.querySelectorAll(".product-card").forEach((card) => {
    const producto = buscarProducto(card.dataset.product);
    const accion = card.querySelector(".card-action");
    if (!producto || !accion) return;
    accion.innerHTML = accionTarjetaHtml(producto);
    card.classList.toggle("in-cart", cantidadEnCarrito(producto.nombre) > 0);
  });
}

function tarjetaProducto(producto) {
  const card = document.createElement("article");
  const enCarrito = cantidadEnCarrito(producto.nombre) > 0;
  card.className = `product-card ${producto.destacado ? "featured" : ""} ${enCarrito ? "in-cart" : ""}`;
  card.dataset.product = producto.nombre;

  const badges = [];
  if (producto.destacado) {
    badges.push(`<span class="badge hot">Oferta</span>`);
  }
  if (producto.stockLimitado) {
    badges.push(`<span class="badge stock">Limitado</span>`);
  }
  if (producto.precioCombo && producto.precioCombo < producto.precio && !producto.esOferta) {
    badges.push(`<span class="badge combo">Combo</span>`);
  }

  const logo = producto.logo || "./logo-cybershop.png";

  card.innerHTML = `
    <div class="image-wrap">
      <img
        class="product-logo-img"
        src="${logo}"
        alt="${producto.nombre}"
        loading="lazy"
        onerror="this.onerror=null; this.src='./logo-cybershop.png';"
      >
      <div class="badges">${badges.join("")}</div>
    </div>

    <div class="product-body">
      <span class="category">${producto.categoria}</span>
      <h3>${producto.nombre}</h3>
      ${infoPlanHtml(producto)}

      <div class="price-row">
        <div class="price-info">
          ${
            producto.precioAnterior
              ? `<small class="before">Antes ${formatCOP(producto.precioAnterior)}</small>`
              : ""
          }
          <strong>${formatCOP(producto.precio)}</strong>
          ${
            producto.precioCombo && producto.precioCombo < producto.precio && !producto.esOferta
              ? `<small class="combo-price">Combo: ${formatCOP(producto.precioCombo)}</small>`
              : ""
          }
        </div>
        <div class="card-action">${accionTarjetaHtml(producto)}</div>
      </div>
    </div>
  `;

  return card;
}

function renderProductos() {
  const grid = $("#productsGrid");
  const offersGrid = $("#offersGrid");
  const offersSection = $("#offersSection");
  const productos = getProducts();

  if (!grid) return;

  const filtrados = filtrarProductos(productos);

  grid.innerHTML = "";
  if (offersGrid) offersGrid.innerHTML = "";
  if (offersSection) offersSection.style.display = "none";

  if (!productos.length) {
    grid.innerHTML = `<p class="empty">No se cargó la lista de productos. Revisa productos.js.</p>`;
    return;
  }

  if (filtrados.length === 0) {
    grid.innerHTML = `<p class="empty">No encontramos productos con ese filtro.</p>`;
  } else {
    filtrados.forEach((producto) => grid.appendChild(tarjetaProducto(producto)));
  }
}

function animarCarrito() {
  const cartFloat = $("#cartFloat");
  if (!cartFloat) return;
  cartFloat.classList.remove("pop");
  void cartFloat.offsetWidth; // force reflow
  cartFloat.classList.add("pop");
}

function setCantidad(nombre, cantidad) {
  if (!buscarProducto(nombre)) return;
  const nueva = Math.max(0, Math.min(MAX_CANTIDAD, cantidad));
  const anterior = cantidadEnCarrito(nombre);
  if (nueva === anterior) return;

  if (nueva === 0) {
    state.cart = state.cart.filter((item) => item.nombre !== nombre);
  } else if (anterior === 0) {
    state.cart.push({ nombre, cantidad: nueva });
  } else {
    state.cart.find((item) => item.nombre === nombre).cantidad = nueva;
  }

  if (nueva > anterior) animarCarrito();
  guardarCarrito();
  actualizarAccionesTarjetas();
  renderCart();
  // NOTE: Cart does NOT auto-open. User clicks cart button to open.
}

// Un solo listener para los botones Agregar / + / − / ✕ (tarjetas y carrito).
function manejarAccionCantidad(event) {
  const boton = event.target.closest("[data-action]");
  if (!boton || boton.disabled) return;
  const nombre = boton.dataset.product;
  const accion = boton.dataset.action;
  const actual = cantidadEnCarrito(nombre);
  const contenedor = boton.closest(".product-card, .cart-items");

  if (accion === "add" || accion === "inc") setCantidad(nombre, actual + 1);
  else if (accion === "dec") setCantidad(nombre, actual - 1);
  else if (accion === "remove") setCantidad(nombre, 0);
  else return;

  // Mantener el foco en el mismo control para quien navega con teclado.
  if (contenedor && document.body.contains(contenedor)) {
    const n = CSS.escape(nombre);
    const destino =
      contenedor.querySelector(`[data-action="${accion === "add" ? "inc" : accion}"][data-product="${n}"]`) ||
      contenedor.querySelector(`[data-product="${n}"]`);
    destino?.focus();
  }
}

function clearCart() {
  state.cart = [];
  guardarCarrito();
  actualizarAccionesTarjetas();
  renderCart();
}

function buildWhatsappMessage() {
  const config = getConfig();
  const comboActivo = isComboActivo();
  const subtotal = cartSubtotalNormal();
  const descuento = cartDescuento();
  const total = cartTotalAplicado();

  if (!state.cart.length) {
    return "👋 Hola, quiero información sobre los combos y promociones de CyberShop.";
  }

  const lineas = cartLineas().map(({ producto, cantidad }) => {
    const normal = Number(producto.precio);
    const unitario = precioAplicado(producto);
    const emoji = emojiProducto(producto.nombre);
    const titulo = cantidad > 1 ? `${producto.nombre} x${cantidad}` : producto.nombre;
    const detalles = [];
    if (cantidad > 1) detalles.push(`${formatCOP(unitario)} c/u`);
    if (comboActivo && unitario < normal) detalles.push(`antes ${formatCOP(normal * cantidad)}`);
    const extra = detalles.length ? ` (${detalles.join(", ")})` : "";
    return `${emoji} ${titulo}: ${formatCOP(unitario * cantidad)}${extra}`;
  });

  return `👋 ${config.mensajeBase}\n\n${lineas.join("\n")}\n\n💳 Subtotal normal: ${formatCOP(subtotal)}\n🏷️ Descuento aplicado: ${formatCOP(descuento)}\n💰 Total a pagar: ${formatCOP(total)}\n\n🏦 Medio de pago: Bre-B`;
}

function renderCart() {
  const cartCount = $("#cartCount");
  const cartItems = $("#cartItems");
  const cartSubtotal = $("#cartSubtotal");
  const cartDiscount = $("#cartDiscount");
  const cartTotal = $("#cartTotal");
  const cartWhatsapp = $("#cartWhatsapp");
  const cartMode = $("#cartMode");

  if (cartCount) cartCount.textContent = cartUnidades();

  if (cartMode) {
    cartMode.textContent = isComboActivo()
      ? "🔥 Precio combo activado por 2 o más productos"
      : "💡 Agrega otro producto (o súbele la cantidad) para activar precio combo";
  }

  if (cartItems) {
    if (!state.cart.length) {
      cartItems.innerHTML = `<p class="cart-empty">Tu carrito está vacío.</p>`;
    } else {
      cartItems.innerHTML = cartLineas()
        .map(({ producto, cantidad }) => {
          const unitario = precioAplicado(producto);
          const normal = Number(producto.precio);
          const tieneDescuento = isComboActivo() && unitario < normal;
          const nombre = escapeHtml(producto.nombre);
          const detalle = [
            cantidad > 1 ? `${formatCOP(unitario)} c/u` : "",
            tieneDescuento ? `Combo · antes ${formatCOP(normal * cantidad)}` : "",
          ]
            .filter(Boolean)
            .join(" · ");
          return `
            <div class="cart-item">
              <img
                src="${escapeHtml(producto.logo || "./logo-cybershop.png")}"
                alt="${nombre}"
                onerror="this.onerror=null; this.src='./logo-cybershop.png';"
              >
              <div class="cart-item-info">
                <strong>${emojiProducto(producto.nombre)} ${nombre}</strong>
                <div class="cart-item-row">
                  <small>
                    ${formatCOP(unitario * cantidad)}
                    ${detalle ? `<em>${detalle}</em>` : ""}
                  </small>
                  ${stepperHtml(producto.nombre, cantidad, "small")}
                </div>
              </div>
              <button
                type="button"
                class="remove-cart-item"
                data-action="remove"
                data-product="${nombre}"
                title="Eliminar producto"
                aria-label="Eliminar ${nombre}"
              >
                ✕
              </button>
            </div>
          `;
        })
        .join("");
    }
  }

  if (cartSubtotal) cartSubtotal.textContent = formatCOP(cartSubtotalNormal());
  if (cartDiscount) {
    const descuento = cartDescuento();
    cartDiscount.textContent = descuento > 0 ? `-${formatCOP(descuento)}` : `$0`;
  }
  if (cartTotal) cartTotal.textContent = formatCOP(cartTotalAplicado());

  if (cartWhatsapp) {
    cartWhatsapp.href = whatsappUrl(buildWhatsappMessage());
    cartWhatsapp.classList.toggle("disabled", state.cart.length === 0);
  }
}

function openCart() {
  $("#cartDrawer")?.classList.add("is-open");
  $("#cartOverlay")?.classList.add("is-open");
}

function closeCart() {
  $("#cartDrawer")?.classList.remove("is-open");
  $("#cartOverlay")?.classList.remove("is-open");
}

function bindEvents() {
  const searchInput = $("#searchInput");
  const categorySelect = $("#categorySelect");
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      state.search = event.target.value;
      renderProductos();
    });
  }
  if (categorySelect) {
    categorySelect.addEventListener("change", (event) => {
      state.category = event.target.value;
      updatePillsUI();
      renderProductos();
    });
  }
  document.querySelectorAll(".plan-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.plan = pill.dataset.plan;
      updatePlanUI();
      renderProductos();
    });
  });
  $("#productsGrid")?.addEventListener("click", manejarAccionCantidad);
  $("#offersGrid")?.addEventListener("click", manejarAccionCantidad);
  $("#cartItems")?.addEventListener("click", manejarAccionCantidad);
  $("#cartFloat")?.addEventListener("click", openCart);
  $("#closeCart")?.addEventListener("click", closeCart);
  $("#cartOverlay")?.addEventListener("click", closeCart);
  $("#clearCart")?.addEventListener("click", clearCart);
}

// ==============================
// Slider de promociones (se configura en productos.js → window.slides)
// ==============================
function textoBotonSlide(slide) {
  if (slide.boton) return slide.boton;
  if (slide.producto) return "Agregar al carrito";
  if (slide.filtro || slide.categoria) return "Ver productos";
  if (slide.enlace) return "Ver más";
  return "";
}

function aplicarAccionSlide(slide, boton) {
  if (slide.producto) {
    const producto = buscarProducto(slide.producto);
    if (!producto) return;
    setCantidad(producto.nombre, cantidadEnCarrito(producto.nombre) + 1);
    if (boton) {
      const texto = boton.textContent;
      boton.textContent = "✓ Agregado";
      boton.disabled = true;
      setTimeout(() => {
        boton.textContent = texto;
        boton.disabled = false;
      }, 1400);
    }
    return;
  }

  if (slide.filtro || slide.categoria) {
    state.plan = PLANES[slide.filtro] ? slide.filtro : "todos";
    state.category = slide.categoria || "Todos";
    state.search = "";
    const select = $("#categorySelect");
    const search = $("#searchInput");
    if (select) select.value = state.category;
    if (search) search.value = "";
    updatePillsUI();
    updatePlanUI();
    renderProductos();
    $(".plan-filter")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (slide.enlace) {
    if (slide.enlace.startsWith("#")) {
      document.querySelector(slide.enlace)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(slide.enlace, "_blank", "noopener");
    }
  }
}

function buildSlider() {
  const root = $("#promoSlider");
  const track = $("#sliderTrack");
  const dots = $("#sliderDots");
  const prev = $("#sliderPrev");
  const next = $("#sliderNext");
  const slides = (Array.isArray(window.slides) ? window.slides : []).filter(
    (slide) => slide && slide.imagen
  );
  if (!root || !track || !dots || !slides.length) return;

  // Solo se usa la versión cuadrada en celular si TODOS los slides la tienen,
  // así el slider no cambia de alto entre uno y otro.
  const cuadradoMovil = slides.every((slide) => slide.imagenMovil);
  root.hidden = false;
  root.classList.toggle("movil-cuadrado", cuadradoMovil);

  track.innerHTML = slides
    .map((slide, i) => {
      const texto = textoBotonSlide(slide);
      return `
        <div class="slide" role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${slides.length}">
          <picture>
            ${
              cuadradoMovil
                ? `<source media="(max-width: 600px)" srcset="${escapeHtml(slide.imagenMovil)}">`
                : ""
            }
            <img
              src="${escapeHtml(slide.imagen)}"
              alt="${escapeHtml(slide.alt || "")}"
              width="1600"
              height="600"
              draggable="false"
              ${i === 0 ? 'fetchpriority="high"' : ""}
            >
          </picture>
          ${texto ? `<button class="slide-cta" type="button" data-slide="${i}">${escapeHtml(texto)}</button>` : ""}
        </div>
      `;
    })
    .join("");

  const total = slides.length;
  const varias = total > 1;
  dots.innerHTML = slides
    .map(
      (_, i) =>
        `<button type="button" class="slider-dot" data-index="${i}" aria-label="Ver promoción ${i + 1}"></button>`
    )
    .join("");
  dots.hidden = !varias;
  if (prev) prev.hidden = !varias;
  if (next) next.hidden = !varias;

  let actual = 0;
  let pausado = false;
  let reanudarEn = 0;

  const marcar = () => {
    dots.querySelectorAll(".slider-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === actual);
      dot.setAttribute("aria-current", i === actual ? "true" : "false");
    });
  };
  const irA = (indice) => {
    actual = (indice + total) % total;
    track.scrollTo({ left: actual * track.clientWidth, behavior: "smooth" });
    marcar();
  };
  const esperar = () => {
    reanudarEn = Date.now() + 8000;
  };
  marcar();

  let scrollTimer;
  track.addEventListener(
    "scroll",
    () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const indice = Math.round(track.scrollLeft / track.clientWidth);
        if (indice !== actual && indice >= 0 && indice < total) {
          actual = indice;
          marcar();
        }
      }, 90);
    },
    { passive: true }
  );

  prev?.addEventListener("click", () => {
    esperar();
    irA(actual - 1);
  });
  next?.addEventListener("click", () => {
    esperar();
    irA(actual + 1);
  });
  dots.addEventListener("click", (event) => {
    const dot = event.target.closest(".slider-dot");
    if (!dot) return;
    esperar();
    irA(Number(dot.dataset.index));
  });
  track.addEventListener("click", (event) => {
    const boton = event.target.closest(".slide-cta");
    if (!boton) return;
    aplicarAccionSlide(slides[Number(boton.dataset.slide)], boton);
  });

  // Pausa con el mouse encima o con foco dentro; al deslizar con el dedo espera 8 s.
  root.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") pausado = true;
  });
  root.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") pausado = false;
  });
  root.addEventListener("focusin", () => (pausado = true));
  root.addEventListener("focusout", () => (pausado = false));
  track.addEventListener("touchstart", esperar, { passive: true });

  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (varias && !sinMovimiento) {
    setInterval(() => {
      if (pausado || document.hidden || Date.now() < reanudarEn) return;
      irA(actual + 1);
    }, 5000);
  }
}

// ==============================
// Medio de pago: Bre-B
// ==============================
function setupPago() {
  const llave = String(getConfig().llaveBreB || "").trim();
  const caja = $("#brebLlave");
  if (!llave || !caja) return;
  const valor = $("#brebLlaveValor");
  const texto = $("#brebTexto");
  const copiar = $("#brebCopiar");
  if (valor) valor.textContent = llave;
  if (texto) {
    texto.textContent =
      "Transferencia inmediata desde la app de tu banco o billetera digital, a cualquier hora. Paga a nuestra llave y envía el comprobante por WhatsApp.";
  }
  caja.hidden = false;
  copiar?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(llave);
      copiar.textContent = "¡Copiada!";
    } catch (error) {
      copiar.textContent = "Cópiala manual";
    }
    setTimeout(() => (copiar.textContent = "Copiar"), 1800);
  });
}

function buildChristmas() {
  const snow = document.getElementById("snow");
  if (snow) {
    const n = window.innerWidth < 600 ? 28 : 55;
    const chars = ["❄", "❅", "❆", "•"];
    for (let i = 0; i < n; i++) {
      const f = document.createElement("span");
      f.className = "snowflake";
      f.textContent = chars[i % chars.length];
      f.style.left = Math.random() * 100 + "vw";
      f.style.fontSize = 8 + Math.random() * 14 + "px";
      f.style.opacity = 0.4 + Math.random() * 0.5;
      f.style.animationDuration = 9 + Math.random() * 12 + "s, " + (2 + Math.random() * 3) + "s";
      f.style.animationDelay = -Math.random() * 15 + "s, " + -Math.random() * 3 + "s";
      snow.appendChild(f);
    }
  }
  const lights = document.getElementById("xmasLights");
  if (lights) {
    const count = Math.max(10, Math.floor(window.innerWidth / 48));
    for (let i = 0; i < count; i++) lights.appendChild(document.createElement("i"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  buildChristmas();
  setBrandAssets();
  setupPago();
  state.cart = cargarCarrito();
  buildCategories();
  bindEvents();
  updatePlanUI();
  buildSlider();
  renderProductos();
  renderCart();
});
