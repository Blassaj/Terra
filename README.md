# Terra Mercado Natural – Tienda online

Tienda estática (HTML + CSS + JS, sin servidor). El cliente arma el pedido y lo envía por WhatsApp.

## Estructura

```
terra-mercado/
├── index.html           Estructura de la página
├── css/styles.css       Diseño (colores, tipografías, layout)
├── js/
│   ├── config.js        Datos del negocio: WhatsApp, dirección, horarios, avisos
│   └── app.js           Lógica de la tienda (carrito, búsqueda, mensaje)
├── data/
│   └── productos.js     ★ LISTA DE PRECIOS (lo único que se toca para actualizar)
└── img/logo.png         Logo
```

## Cómo actualizar precios (desde GitHub, sin instalar nada)

1. Entrá al repositorio y abrí `data/productos.js`.
2. Tocá el ícono del **lápiz** (Edit this file) arriba a la derecha.
3. Cambiá el número de `precio` del producto. Usá **Ctrl+F** para buscarlo por nombre.
   ```js
   { nombre: "Arroz negro", unidad: "kg", precio: 13000 },
   ```
   El precio va sin puntos ni signo `$`. Si ponés `0`, se muestra "Consultar".
4. Tocá **Commit changes…** y confirmá. En 1 o 2 minutos la tienda ya muestra el cambio.

## Otras tareas comunes (todas en `data/productos.js`)

| Qué querés hacer | Cómo |
|---|---|
| Marcar un producto sin stock | Agregá `sinStock: true` → `{ nombre: "Lenteja", unidad: "kg", precio: 4400, sinStock: true },` |
| Volver a habilitarlo | Borrá `, sinStock: true` |
| Agregar un producto | Copiá una línea completa, pegala dentro de la categoría y cambiá los datos |
| Quitar un producto | Borrá la línea completa |
| Pedir que el cliente aclare variedad/sabor | Agregá `variedad: true` |
| Agregar una categoría nueva | Copiá un bloque `{ categoria: "...", items: [ ... ] },` completo |

**Unidad:** `"kg"` = se vende por peso (de a 250 g). Cualquier otro texto (`"200 grs"`, `"unidad"`, `"1 litro"`) = se vende por unidad.

**Ojo con la sintaxis:** no borres comas, comillas ni llaves. Cada producto termina en `,`.
Si algo se rompe, GitHub guarda el historial: en el archivo, tocá **History** y volvés a la versión anterior.

## Cambiar datos del negocio (`js/config.js`)

- Número de WhatsApp que recibe los pedidos (`whatsapp`: código de país + área + número, sin `+` ni espacios).
- Dirección, horarios, compra mínima y envío (`datos`).
- Textos de aviso de stock y de precios.
- `mostrarPreciosEnMensaje`:
  - `false` (actual): el mensaje de WhatsApp lleva solo producto y cantidad. El cliente ve el total estimado en pantalla, pero no viaja en el mensaje, así no se puede alterar. Vos calculás el total con tu lista.
  - `true`: el mensaje incluye precio por producto y "Total estimado".

## Publicar en GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch: `main` / carpeta `/ (root)` → Save.
