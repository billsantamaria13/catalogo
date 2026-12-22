# CyberShop catálogo con carrito temporal

Reemplaza en GitHub estos archivos:

- index.html
- app.js
- productos.js
- styles.css
- README.md
- CNAME

No borres:

- /logos
- /slides
- logo-cybershop.png
- logos-cybershop-transparente.png
- og-image.jpg
- favicon.png

## Regla de descuento

En `productos.js`, cada producto tiene:

```js
precio: 15000,
precioCombo: 12000,
```

Si el carrito tiene 1 producto, usa `precio`.

Si el carrito tiene 2 o más productos, usa `precioCombo`.

Se cuentan unidades: 2 pantallas del mismo producto (con el selector − / +) también activan el precio combo.

Los productos con `esOferta: true` siempre cobran `precio`.

## Cantidad (− / +)

Al tocar **Agregar**, el botón se convierte en un selector `− 1 +` para pedir varias unidades del mismo producto (máximo 20). El carrito también tiene el selector, y el mensaje de WhatsApp muestra `x2`, el precio por unidad y el total.

## Filtro por duración

Los botones **Servicios individuales (1 mes)** y **Descuentos (más de 1 mes)** filtran por duración. La duración se saca del nombre (`3 Meses`, `12 Meses`, `1 Año`); si el nombre no la dice, cuenta como 1 mes. Para forzarla agrega en `productos.js`:

```js
meses: 6,          // duración en meses
permanente: true,  // licencia sin vencimiento (sale en "más de 1 mes")
```

## Slider de promociones

Se configura en `productos.js` → `window.slides`. Cada slide lleva:

| Campo | Medida / uso |
|---|---|
| `imagen` | **1600 × 600 px** (computador) |
| `imagenMovil` | **1080 × 1080 px** (celular, opcional; misma medida de un post de Instagram) |
| `alt` | Texto de la promo (para Google y lectores de pantalla) |
| `producto` / `filtro` / `categoria` / `enlace` | Acción del botón (una o ninguna) |
| `boton` | Texto del botón (opcional) |

- Formato JPG o WebP, máximo 300 KB por imagen.
- Plantillas con la zona segura y la esquina del botón: `slides/plantillas/`.
- La versión cuadrada solo se usa en celular si **todos** los slides la tienen.
- Cambia solo cada 5 segundos, se pausa con el mouse encima y se puede deslizar con el dedo.
- Para quitarlo: `window.slides = [];`

## Carrito guardado

El carrito se guarda en el navegador del cliente: si recarga o vuelve más tarde, sigue ahí (se borra solo a los 7 días).

## Precio por mes y ahorro

En los planes de más de 1 mes la tarjeta muestra "Equivale a $X/mes" y, si el producto tiene `precioAnterior`, "Ahorras X%". Las licencias con `permanente: true` muestran "Pago único".

## Bre-B

En `productos.js` → `llaveBreB: ""`. Si pones tu llave, aparece en la sección de pago con un botón para copiarla; si la dejas vacía, la web dice que la llave se envía por WhatsApp.

## Vista previa al compartir el link

`og-image.jpg` (1200 × 630 px) es la imagen que muestran WhatsApp, Facebook y Telegram al compartir el link. WhatsApp guarda la vista previa en caché, así que el cambio puede tardar en verse en chats donde el link ya se compartió.

## WhatsApp

Cambia en `productos.js`:

```js
whatsappNumber: "57TU_NUMERO_AQUI",
```

por tu número real.
