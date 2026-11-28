
// CATÁLOGO DE SOLUCIONES
var soluciones = [
    { nombre: "Gestión de inventarios",
      descripcion: "Control de materias primas, herramientas y repuestos en tiempo real." },

    { nombre: "Alertas de stock",
      descripcion: "Avisos automáticos cuando un producto está por agotarse." },

    { nombre: "Control de producción",
      descripcion: "Seguimiento de órdenes de producción y productividad." },

    { nombre: "Mantenimiento industrial",
      descripcion: "Programación y registro de mantenimientos de maquinaria." },

    { nombre: "Control de consumos",
      descripcion: "Monitoreo de energía, agua y combustible." },

    { nombre: "Reportes e indicadores",
      descripcion: "Gráficos y datos para tomar mejores decisiones." },

    { nombre: "Gestión logística",
      descripcion: "Organización de pedidos, despachos y movimientos de productos." }
];

var catalogo = document.getElementById("catalogo");

for (var i = 0; i < soluciones.length; i++) {

    catalogo.innerHTML +=
        '<div class="tarjeta">' +
        '<h3>' + soluciones[i].nombre + '</h3>' +
        '<p>' + soluciones[i].descripcion + '</p>' +
        '</div>';

}
