/* ==========================================================================
   CONFIGURACIÓN DEL NEGOCIO - Terra Mercado Natural
   Datos generales de la tienda. Los precios están en data/productos.js
   ========================================================================== */

const CONFIG = {
  nombre: "Terra Mercado Natural",

  // WhatsApp que recibe los pedidos: código de país + código de área + número,
  // todo junto y sin "+", espacios ni guiones. (Argentina celular: 549 + área + número)
  whatsapp: "5492915725531",
  whatsappVisible: "291 572-5531",

  // Datos que se muestran arriba de la tienda
  datos: [
    { titulo: "Dirección",     texto: "Av. Fundador Casey 373, Pueblo San José" },
    { titulo: "Horario",       texto: "Lunes 16:30 a 20:30 hs. Martes a sábados, 9:00 a 12:00 y 16:30 a 20:30 hs" },
    { titulo: "Compra mínima", texto: "250 grs por producto" },
    { titulo: "Envío",         texto: "$5.000 en compras superiores a $30.000" },
  ],

  // Textos informativos
  avisoStock:
    "Los productos están sujetos a disponibilidad de stock al momento de realizar el pedido. " +
    "Si algún artículo no está disponible, te avisamos por WhatsApp.",
  avisoPedido:
    "Los precios pueden cambiar y el stock se confirma por WhatsApp. " +
    "El envío es de $5.000 en compras superiores a $30.000.",

  // Si es false, el mensaje de WhatsApp lleva solo producto y cantidad (sin importes ni total),
  // así el cliente no puede alterar precios en el mensaje. Vos calculás el total con tu lista.
  // Si es true, el mensaje incluye precios por línea y "Total estimado".
  mostrarPreciosEnMensaje: false,

  // Cantidades: los productos por kilo se piden de a 250 g (máximo 20 kg); el resto por unidad (máximo 99).
  pasoGramos: 250,
  maxGramos: 20000,
  maxUnidades: 99,
};
