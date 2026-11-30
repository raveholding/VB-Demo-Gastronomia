/* V27.45 · Gastronomía: secciones, íconos y botones grandes de la estética Vincular Business (ver p11v-vbnuevo.js) */
window.VBN_CFG={
 sec:['Resumen','Salón y cocina','Delivery','Ventas y caja','Productos y stock','Clientes','Equipo','Menú y web','Sistema','Otros'],
 of:{dpsalon:'Salón y cocina',dpmozo:'Salón y cocina',dpcomandas:'Salón y cocina',dpcocina:'Salón y cocina',dpferm:'Salón y cocina',dpvoz:'Salón y cocina',
  dpdelivery:'Delivery',reparto:'Delivery',copiloto:'Delivery',pedidos:'Delivery',
  dpfichas:'Productos y stock'},
 emo:{dpsalon:'🍽️',dpmozo:'🤵',dpcomandas:'🧾',dpcocina:'👨‍🍳',dpferm:'🍞',dpvoz:'🎙️',dpdelivery:'🛵',dpfichas:'📋',inventario:'🥫'},
 names:{'Salón y cocina':()=>{try{return GRX.salon===false?'Cocina':'Salón y cocina';}catch(e){return '';}},'Delivery':'Delivery y reparto','Clientes':'Clientes y fidelidad','Menú y web':'Carta y web'},
 navAfter:[['dpfichas','inventario']],
 qa:()=>{const V=vbnVis,s=typeof openSess==='function'?openSess():null;let salon=true;try{salon=GRX.salon!==false;}catch(e){}
  return [V('vender')&&['vender','🛒','Vender','Cobrar en el mostrador','pri'],
   salon&&V('dpsalon')&&['dpsalon','🍽️','Salón','Mesas libres y ocupadas'],
   V('dpcomandas')&&['dpcomandas','🧾','Comandas','Del pedido a la mesa'],
   V('dpcocina')&&['dpcocina','👨‍🍳','Cocina','Qué preparar ahora'],
   V('dpdelivery')&&['dpdelivery','🛵','Delivery','Web, WhatsApp y PedidosYa'],
   V('caja')&&(s?['caja','💵','Caja abierta','Ingresos, egresos y ventas']:['caja','💵','Abrir caja','Con el efectivo inicial','warn']),
   V('inventario')&&['inventario','🥫','Stock e insumos','Lo que falta comprar'],
   V('clientes')&&['clientes','⭐','Club de clientes','Sellos, cupones y cumpleaños']];}
};
