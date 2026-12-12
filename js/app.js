/* ==========================================================================
   LÓGICA DE LA TIENDA - Terra Mercado Natural
   No hace falta tocar este archivo para actualizar precios o datos:
   usar data/productos.js (precios) y js/config.js (datos del negocio).
   ========================================================================== */

(function () {
  "use strict";

  const CART_KEY = "terra-cart-v2";

  /* ------------------------------------------------------------------
     1. Utilidades
     ------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);

  const money = (n) => "$" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  const escapeHtml = (s) =>
    String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));

  // Para búsqueda: minúsculas y sin tildes
  const normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const slug = (s) => normalize(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  /* ------------------------------------------------------------------
     2. Catálogo: se arma a partir de PRODUCTOS (data/productos.js)
        Cada producto recibe un id estable (según su nombre y unidad),
        así el carrito guardado no se descuadra si se agregan productos.
     ------------------------------------------------------------------ */
  const ITEMS = {};   // id -> producto
  const CATS = [];    // categorías con sus productos

  PRODUCTOS.forEach((c, ci) => {
    const cat = { id: "c" + ci, nombre: c.categoria, items: [] };
    c.items.forEach((p) => {
      let id = slug(p.nombre + " " + p.unidad), n = 2;
      while (ITEMS[id]) id = slug(p.nombre + " " + p.unidad) + "-" + n++;
      const item = {
        id,
        cat: cat.id,
        nombre: p.nombre,
        unidad: p.unidad,
        precio: Number(p.precio) || 0,
        porKilo: p.unidad === "kg",
        variedad: !!p.variedad,
        sinStock: !!p.sinStock,
        sinTacc: !!c.sinTacc || /sin tacc|sin gluten/i.test(p.nombre),
      };
      cat.items.push(item);
      ITEMS[id] = item;
    });
    CATS.push(cat);
  });

  /* ------------------------------------------------------------------
     3. Carrito (se guarda en el navegador del cliente)
        cart = { idProducto: cantidad }  -> gramos si es por kilo, unidades si no
     ------------------------------------------------------------------ */
  let cart = {};

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      Object.keys(saved).forEach((id) => {
        if (ITEMS[id] && !ITEMS[id].sinStock && saved[id] > 0) cart[id] = saved[id];
      });
    } catch (e) { /* sin almacenamiento: el carrito vive solo en esta visita */ }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  }

  const stepOf = (it) => (it.porKilo ? CONFIG.pasoGramos : 1);
  const maxOf = (it) => (it.porKilo ? CONFIG.maxGramos : CONFIG.maxUnidades);

  function qtyLabel(it, q) {
    if (!it.porKilo) return q + " u.";
    return q < 1000 ? q + " g" : String(q / 1000).replace(".", ",") + " kg";
  }
  const lineTotal = (it, q) => (it.porKilo ? (it.precio * q) / 1000 : it.precio * q);

  function totals() {
    const ids = Object.keys(cart);
    return { n: ids.length, total: ids.reduce((t, id) => t + lineTotal(ITEMS[id], cart[id]), 0) };
  }

  function changeQty(id, direction) {
    const it = ITEMS[id];
    const q = (cart[id] || 0) + direction * stepOf(it);
    if (q <= 0) delete cart[id];
    else cart[id] = Math.min(q, maxOf(it));
    saveCart();
    refreshControl(id);
    refreshCartBar();
    if (!$("overlay").hidden) renderOrderLines();
  }

  /* ------------------------------------------------------------------
     4. Pantalla principal: datos, categorías y lista de productos
     ------------------------------------------------------------------ */
  let activeCat = "all";

  function renderHeader() {
    $("facts").innerHTML = CONFIG.datos
      .map((d) => "<div><dt>" + escapeHtml(d.titulo) + "</dt><dd>" + escapeHtml(d.texto) + "</dd></div>")
      .join("");
    $("footer").textContent = CONFIG.avisoStock;
    $("avisoPedido").textContent = CONFIG.avisoPedido;
    $("waNum").textContent = "WhatsApp " + CONFIG.whatsappVisible;
    document.title = CONFIG.nombre;
  }

  function renderChips() {
    let h = '<button class="chip" type="button" data-cat="all" aria-pressed="true">Todo</button>';
    CATS.forEach((c) => {
      h += '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="false">' + escapeHtml(c.nombre) + "</button>";
    });
    $("chips").innerHTML = h;
  }

  function controlHtml(it) {
    if (it.sinStock) return '<span class="tag out">Sin stock</span>';
    const q = cart[it.id];
    if (!q) return '<button class="add" type="button" data-act="add" data-id="' + it.id + '">Agregar</button>';
    return '<span class="step">' +
      '<button type="button" data-act="dec" data-id="' + it.id + '" aria-label="Quitar">−</button>' +
      "<output>" + qtyLabel(it, q) + "</output>" +
      '<button type="button" data-act="inc" data-id="' + it.id + '" aria-label="Sumar">+</button></span>';
  }

  function renderList() {
    let h = "";
    CATS.forEach((c) => {
      h += '<section class="cat" id="' + c.id + '"><h2>' + escapeHtml(c.nombre) +
           "<small>" + c.items.length + " productos</small></h2><div class=\"card\">";
      c.items.forEach((it) => {
        const price = it.precio
          ? money(it.precio) + (it.porKilo ? " <small>/ kg</small>" : "")
          : "<small>Consultar</small>";
        const meta = it.porKilo ? "Por peso, desde " + CONFIG.pasoGramos + " g" : escapeHtml(it.unidad);
        h += '<div class="item' + (it.sinStock ? " is-out" : "") + '" data-item="' + it.id +
             '" data-s="' + escapeHtml(normalize(it.nombre + " " + c.nombre)) + '">' +
             '<div class="name">' + escapeHtml(it.nombre) + "</div>" +
             '<div class="price">' + price + "</div>" +
             '<div class="meta"><span>' + meta + "</span>" + (it.sinTacc ? '<span class="tag">Sin TACC</span>' : "") + "</div>" +
             '<div class="ctl" data-ctl="' + it.id + '">' + controlHtml(it) + "</div></div>";
      });
      h += "</div></section>";
    });
    $("list").innerHTML = h;
  }

  function applyFilter() {
    const q = normalize($("q").value.trim());
    let anyVisible = false;
    CATS.forEach((c) => {
      const section = $(c.id);
      let shown = 0;
      section.querySelectorAll(".item").forEach((el) => {
        const ok = (!q || el.getAttribute("data-s").indexOf(q) > -1) && (activeCat === "all" || activeCat === c.id);
        el.hidden = !ok;
        if (ok) shown++;
      });
      section.hidden = shown === 0;
      if (shown) anyVisible = true;
    });
    $("none").hidden = anyVisible;
  }

  function refreshControl(id) {
    const el = document.querySelector('[data-ctl="' + id + '"]');
    if (el) el.innerHTML = controlHtml(ITEMS[id]);
  }

  function refreshCartBar() {
    const s = totals();
    $("cartbar").hidden = s.n === 0;
    $("cnt").textContent = "Ver pedido (" + s.n + (s.n === 1 ? " producto)" : " productos)");
    $("tot").textContent = money(s.total);
  }

  /* ------------------------------------------------------------------
     5. Hoja "Tu pedido" y mensaje de WhatsApp
     ------------------------------------------------------------------ */
  function renderOrderLines() {
    const ids = Object.keys(cart);
    let h = ids.length ? "" : '<p class="empty">Todavía no agregaste productos.</p>';
    ids.forEach((id) => {
      const it = ITEMS[id], q = cart[id];
      h += '<div class="line"><div class="name">' + escapeHtml(it.nombre) +
           '<div class="meta">' + (it.porKilo ? "Por kg" : escapeHtml(it.unidad)) +
           (it.variedad ? " · indicá la variedad en aclaraciones" : "") + "</div></div>" +
           '<div class="sum">' + (it.precio ? money(lineTotal(it, q)) : "A consultar") + "</div>" +
           '<div class="ctl" style="grid-column:1/-1;justify-self:start"><span class="step">' +
           '<button type="button" data-act="dec" data-id="' + id + '" aria-label="Quitar">−</button>' +
           "<output>" + qtyLabel(it, q) + "</output>" +
           '<button type="button" data-act="inc" data-id="' + id + '" aria-label="Sumar">+</button></span></div></div>';
    });
    $("lines").innerHTML = h;
    $("sheettot").textContent = money(totals().total);
    updateSendLink();
  }

  function buildMessage() {
    const withPrices = CONFIG.mostrarPreciosEnMensaje;
    const lines = ["Hola " + CONFIG.nombre.split(" ")[0] + "! Quiero hacer este pedido:", ""];

    Object.keys(cart).forEach((id) => {
      const it = ITEMS[id], q = cart[id];
      let row = "- " + it.nombre + (it.porKilo ? "" : " (" + it.unidad + ")") + " x " + qtyLabel(it, q);
      if (withPrices) row += " = " + (it.precio ? money(lineTotal(it, q)) : "precio a confirmar");
      if (it.variedad) row += " [variedad a confirmar]";
      lines.push(row);
    });

    if (withPrices) lines.push("", "Total estimado: " + money(totals().total));

    const mode = document.querySelector('input[name="mode"]:checked').value;
    const addr = $("addr").value.trim();
    lines.push(mode === "envio"
      ? "Entrega: envío a domicilio" + (addr ? " - " + addr : "")
      : "Entrega: retiro en el local");

    if ($("name").value.trim()) lines.push("Nombre: " + $("name").value.trim());
    if ($("notes").value.trim()) lines.push("Aclaraciones: " + $("notes").value.trim());
    return lines.join("\n");
  }

  function updateSendLink() {
    const empty = Object.keys(cart).length === 0;
    const a = $("send");
    a.setAttribute("aria-disabled", empty ? "true" : "false");
    a.href = empty ? "#" : "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(buildMessage());
  }

  function openOrder()  { renderOrderLines(); $("overlay").hidden = false; }
  function closeOrder() { $("overlay").hidden = true; }

  function clearOrder() {
    const ids = Object.keys(cart);
    cart = {};
    saveCart();
    ids.forEach(refreshControl);
    refreshCartBar();
    renderOrderLines();
    closeOrder();
  }

  function copyOrder() {
    const msg = $("msg");
    const fail = () => { msg.textContent = "No se pudo copiar automáticamente. Usá el botón de WhatsApp."; };
    try {
      navigator.clipboard.writeText(buildMessage()).then(() => { msg.textContent = "Pedido copiado."; }, fail);
    } catch (e) { fail(); }
  }

  /* ------------------------------------------------------------------
     6. Eventos
     ------------------------------------------------------------------ */
  function bindEvents() {
    // Botones agregar / sumar / quitar y chips de categoría
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-act]");
      if (btn) {
        changeQty(btn.getAttribute("data-id"), btn.getAttribute("data-act") === "dec" ? -1 : 1);
        return;
      }
      const chip = e.target.closest("[data-cat]");
      if (chip) {
        activeCat = chip.getAttribute("data-cat");
        document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
        applyFilter();
        window.scrollTo({ top: 0 });
      }
    });

    $("q").addEventListener("input", applyFilter);

    $("open").addEventListener("click", openOrder);
    $("close").addEventListener("click", closeOrder);
    $("overlay").addEventListener("click", (e) => { if (e.target === $("overlay")) closeOrder(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeOrder(); });

    ["name", "addr", "notes"].forEach((id) => $(id).addEventListener("input", updateSendLink));
    document.querySelectorAll('input[name="mode"]').forEach((r) => {
      r.addEventListener("change", () => {
        $("addrwrap").hidden = r.value !== "envio" || !r.checked;
        updateSendLink();
      });
    });

    $("clear").addEventListener("click", clearOrder);
    $("copy").addEventListener("click", copyOrder);
    $("send").addEventListener("click", (e) => {
      if ($("send").getAttribute("aria-disabled") === "true") e.preventDefault();
    });
  }

  /* ------------------------------------------------------------------
     7. Inicio
     ------------------------------------------------------------------ */
  loadCart();
  renderHeader();
  renderChips();
  renderList();
  refreshCartBar();
  applyFilter();
  bindEvents();
})();
