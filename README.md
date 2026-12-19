# Gastronomía · Sistema VB (demo de Vincular Business)

Demo genérica para restaurantes, parrillas, cafeterías, bares, pizzerías, food trucks, cadenas y dark kitchens, armada sobre la misma aplicación de la demo de pizzería (capa `pizza` del Sistema VB) con la marca **Mi Pizzería**.

**Demo en línea:** https://raveholding.github.io/VB-Demo-Gastronomia/

- Carta pública (retiro y delivery): `/`
- Carta de una mesa (QR o tag NFC): `/?mesa=I4`
- Acceso del equipo: `/#acceso` · ADMIN 1234 · Supervisor 1111 · Caja 0000 · Mozo 2222 · Moza 3333 · Barra 4444 · Cocina 5555 · Cadete 8888

Incluye salón y barra con mapa de mesas, mozo, comandas (Mesa → Mozo → Caja → Cocina → Listo → Servido), cocina, delivery y PedidosYa simulado, fermentación, fichas técnicas con descuento de insumos, Club de clientes, caja, RRHH y el diseño para celular (barra inferior por perfil).

**Es una demo:** carta, precios, personal y ventas son de ejemplo y se guardan sólo en el navegador. Los mensajes de WhatsApp van a Vincular Business.

## Rubros (V27.36)
La misma demo armada para 8 tipos de negocio, cada uno en su carpeta, con su carta, fichas técnicas, logo y colores:

| Rubro | Dirección |
| --- | --- |
| Restaurante | `/` |
| Parrilla y bodegón | `/parrilla/` |
| Cafetería | `/cafeteria/` |
| Bar y cervecería | `/bar/` |
| Pizzería y delivery | `/pizzeria/` |
| Food truck y ferias | `/foodtruck/` |
| Cadena multisucursal | `/cadena/` (3 sucursales con consolidado de cajas) |
| Dark kitchen | `/darkkitchen/` (3 marcas, sin salón) |

También funciona `/?rubro=bar` (salta a la carpeta). Cada rubro guarda sus datos de ejemplo por separado en el navegador.
La carta de cada rubro está en `fuente/capa-pizzeria/p11d-gr-datos.js`; ilustraciones y selector en `p11e-gr-ui.js`; carpetas y logos en `tools/vb_rubros.py`.

## V27.46 · cobros, legales de la web y venta fraccionada (30/11/2026)
- **Vender fraccionado:** en Vender, cada renglón tiene «✂️ Fraccionar»: ¼, ½, ¾, otra fracción, por importe ($) o unidades sueltas del envase (cigarrillos, huevos, caramelos); el precio y el stock se descuentan en proporción.
- **Aviso de transferencias:** cuando una venta o cobro entra por transferencia o QR, el sistema confirma **por voz** y con **notificación** que la plata ya impactó (botón «💸 Cobros» con el historial, voz y notificaciones activables y «Simular transferencia»). En la demo la acreditación es simulada; en el sistema del cliente se conecta con su cuenta de Mercado Pago u otra billetera.
- **Pie de la web:** razón social, CUIT, condición frente al IVA, domicilio y contacto, con el **QR de Data Fiscal (F. 960/D de ARCA)** y el **botón de arrepentimiento** (Res. 424/2020): sin registrarse, entrega un código de identificación al instante y el pedido aparece en «💸 Cobros → Arrepentimientos». Los datos fiscales son de ejemplo.
- Módulo común en `tools/vb_comercio.js` con la configuración `tools/vb_comercio_cfg.js`; se aplica con `python3 tools/vb_comercio.py index.html` (incluido en el armado).

## V27.45 · estética Vincular Business (29/11/2026)
- **Barra lateral nueva** en secciones claras con íconos de color: Resumen · Salón y cocina (en dark kitchen, «Cocina») · Delivery y reparto · Ventas y caja · Productos y stock (con Fichas técnicas) · Clientes y fidelidad · Equipo · Carta y web · Sistema. Sin duplicados.
- **«¿Qué querés hacer?»** arriba del Resumen: Vender, Salón, Comandas, Cocina, Delivery, Caja, Stock e insumos y Club.
- **Datos completos:** 5 semanas de ventas, ventas de hoy desde la apertura y **un cierre de caja sellado por día** (medios de pago, retiros, pagos a proveedor y diferencias de arqueo).
- Finanzas y Contabilidad no se muestran (se habilitan sólo si el cliente las pide).
- Capa en `fuente/p11v-cfg.js` (secciones y botones de gastronomía) + `fuente/p11v-vbnuevo.js` (común a las demos).

## Cómo se compila
```
sh tools/build.sh
```
`fuente/` es la fuente del Sistema VB con la capa de pizzería; `tools/vb_gastro.py` cambia sólo la presentación (nombre, contacto, correos, claves de almacenamiento) para que no se mezcle con la demo del cliente.

Desarrollado por **VINCULAR BUSINESS** · Celular (387) 4484132 · https://www.vincularbusiness.com.ar/ · vincularbusiness@gmail.com · *“Tu idea, en buenas manos.”*

## V27.47 · Escanear con el celular y sin control de edad
- **📷 Escanear** (botón flotante en el panel, en celular y tablet): lee códigos de barras (EAN, Code 128, etc.) y QR con la cámara y escribe el código en el campo que estabas usando (Vender, stock, ticket, patente, DNI, socio, cliente…) y lo confirma con Enter. Si no hay campo elegido usa el buscador de la pantalla. Linterna si el equipo la tiene y carga manual de respaldo. En Chrome/Android usa el lector del navegador; en iPhone carga un lector alternativo.
- **Sin verificación de edad ni horario de venta de alcohol** en la tienda online de las demos (queda solo en AlmacenRAVE). Se aplica en el armado (`vb_comercio.py`); para conservarla: `VB_EDAD=1`. La leyenda legal «Prohibida su venta a menores de 18 años» se mantiene donde hay bebidas alcohólicas (Ley 24.788).

## V27.49 · Botones flotantes ordenados
- Escanear 📷, Cobros 💸, «Cómo probar la demo» 💡 y el Asistente van en **una sola columna** abajo a la derecha, por encima de la barra inferior del celular y de la barra «Ver ticket y cobrar».
- En el celular son botones redondos de 44 px; se esconden mientras se desplaza la pantalla y mientras hay un diálogo abierto, y la página deja espacio abajo para que nada quede tapado. En compu el escáner aparece sólo en equipos táctiles.

## V27.49 · Vender más limpio
- **Renglón compacto:** nombre, cantidad con − y +, precio e importe en una línea; la categoría del renglón se oculta.
- **Fraccionar** aparece sólo en el renglón que estás editando, detrás del botón ✂️ (abierto si el renglón ya está fraccionado).
- **Compu:** el ticket es una columna fija; si hay muchos renglones se desplazan ellos y el **Total y «Cobrar» quedan siempre a la vista**.
- **Más acciones** (presupuesto, envío, ingreso y egreso de efectivo, pantalla del cliente, tickets en espera) plegadas debajo de «Cobrar».
- **Celular:** teclas F1–F12 y rubros en una fila deslizable, sin el texto de ayuda ni los avisos de impresora y lector, y barra «Ver ticket y cobrar» con el total.

## V27.49 · Mismo orden en todas las demos
- Al entrar al panel se abre **Resumen con «¿Qué querés hacer?»** (también en Centro de Salud y Gimnasio, que abrían en su tablero; el tablero sigue primero en su sección).
- El menú usa los mismos nombres: la web pública se llama **Tienda online**, **Carta online** (gastronomía), **Turnero online** (spa y salud) o **Web del gimnasio**; «Launch pad» pasa a **Primeros pasos**; la sección de clientes es **Clientes y fidelidad**; en Salud, **Gestión de caja** va primero en «Ventas y caja».

## V27.49 · Caja del día con movimiento y listas cómodas en el celular
- En la demo, la **caja abierta arranca a la mañana** y las ventas de ejemplo de hoy quedan dentro del turno, con un ingreso y un egreso de ejemplo: «Gestión de caja» muestra ventas, ticket promedio y efectivo esperado en lugar de ceros. Se hace una sola vez por juego de datos de ejemplo y nunca toca ventas reales.
- En el celular, las pestañas de categorías (Stock, Precios…) van en una fila deslizable en lugar de ocupar media pantalla.

## V27.49 · Productos sin foto con ícono
- En Vender, los productos que no tienen foto muestran un **ícono del producto sobre un color suave** (🧉 yerba, 🍷 vino, ⌚ reloj, 🧢 gorra…) en lugar del carrito gris. Si no hay ícono para ese producto, va la inicial. Es sólo visual: no cambia los datos.

## V27.50 · Rediseño de pantallas (30/11/2026)
- Mismo rediseño que Almacén RAVE en todas las pantallas: Inventario de a 60 y en tarjetas en el celular, Caja con botones grandes arriba, Mermas, toda tabla que no entra pasa a tarjetas, ayudas largas plegadas en «ℹ️ Ayuda», notas técnicas fuera de la vista del dueño y sin marcas «[VERIFICAR]».
- Sin notificaciones push ni avisos del navegador (no se pide permiso).
- Se agrega con `python3 tools/vb_diseno.py index.html` (después de `vb_post.py`); el código está en `tools/vb_diseno.js`.

## V27.59 · Fotos en el ticket y Apariencia (01/12/2026)
- En Vender, cada línea del ticket muestra la foto del producto (o su inicial si todavía no tiene foto).
- Configuración → Apariencia: Claro / Oscuro / Sistema con interruptores y «Tamaño de letra» Pequeña / Mediana / Grande (se guarda en cada equipo).

## V27.60 · Demos iguales (01/12/2026)
- Vender más visual (V27.39 de Almacén RAVE): «⚡ Más vendidos» arriba, tarjetas con foto o ícono y precio grande, ticket fijo y barra inferior en el celular.
- El ticket usa el mismo ícono del producto cuando no tiene foto.

## V27.64 · estética final de Vincular Business (06/12/2026)
- Diseño negro y naranja como el Punto de Venta gratis y AlmacenRAVE; Configuración con secciones a la izquierda y filas con interruptores.
- **Funciones que se prenden y apagan** (Configuración → Funciones): cobros digitales, recargos y descuentos por medio de pago, fiado y cuenta corriente y huella.
- Plan VB Crecer; el asistente de voz e IA queda para VB Total.
- Se aplica con `python3 <AlmacenRAVE>/tools/demos/vb_final.py mayorista index.html` (idempotente).
- **Preguntas al pedir:** al cargar un bife pregunta el punto (vuelta y vuelta, jugoso, a punto, bien cocido); también hamburguesas, cocción de la pizza, leche del café y hielo de los tragos. Queda en la comanda y también en la carta del cliente. Se apaga en Funciones. Gastronomía: `VBF_EXTRA=<AlmacenRAVE>/tools/demos/vb_gastro_opciones.js` en cada index.html.

## V27.67 · frente de la carta según el tipo de negocio (06/12/2026)
- En la computadora, arriba de la carta: portada para cada tipo (restaurante, parrilla, pizzería, bar, café, cadena, dark kitchen y food truck) con horario, «Ver la carta», WhatsApp y los más pedidos (abren el plato). En el celular, la carta de siempre.
- Se aplica con `VBF_EXTRA=<AlmacenRAVE>/tools/demos/vb_gastro_opciones.js:<AlmacenRAVE>/tools/demos/vb_gastro_frente.js`.

## V27.74 · listas nuevas, Vender con cantidad y acceso por el logo (19/12/2026)
- **Listas** con el diseño nuevo de Vincular Business: «Filtrar», «Columnas» y «Fecha» al lado del buscador, paginado abajo (filas por página), columnas que se ocultan y se recuerdan, iniciales del nombre y botón de WhatsApp.
- **Vender:** se elige el artículo, el cursor pasa a la cantidad y con Enter vuelve a «Buscar». Con el lector de código suma 1 y sigue.
- **Periféricos y ticket:** «¿Qué querés configurar?» baja hasta la sección elegida e interruptores con su forma (balanza).
- **Para entrar al sistema:** doble clic en el logo de la web o «Acceso del equipo»; lo indica una franja chica abajo en la web (se puede cerrar). Sin claves: se elige el usuario.
- **Sin Centro Inteligente** en la demo (es del plan Pro y Total). «Menú y web» con Menú público y Legal.
- Se aplica sobre el `index.html` publicado con `python3 tools/vb_v2.py index.html` (kit en `tools/vb2_kit.js`, armado desde la fuente de AlmacenRAVE).
