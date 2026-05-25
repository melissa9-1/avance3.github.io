// 1. Conectar con la memoria unificada del navegador ('carritoEirian')
let carrito = JSON.parse(localStorage.getItem('carritoEirian')) || [];

// 2. Capturar los elementos clave de tu HTML
const contenedorProductos = document.getElementById('contenedor-productos-carrito');
const txtSubtotal = document.getElementById('resumen-subtotal');
const txtIgv = document.getElementById('resumen-igv');
// Buscamos el span del total que está dentro de la clase .monto-total
const txtTotal = document.querySelector('.monto-total span') || document.getElementById('resumen-total');
const contadorNav = document.getElementById('contador-global-carrito');

// 3. Función principal para dibujar los productos o mantener el estado vacío
function renderizarPaginaCarrito() {
    // Sincronizar la burbuja de la barra de navegación superior
    if (contadorNav) {
        const totalArticulos = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        contadorNav.textContent = totalArticulos;
    }

    if (!contenedorProductos) return; // Freno de seguridad por si el contenedor no existe

    // CASO A: Si el carrito no tiene productos, mostramos tu diseño original con borde punteado
    if (carrito.length === 0) {
        contenedorProductos.innerHTML = `
            <div class="caja-blanca-carrito">
                <div class="contenedor-vacio-punteado">
                    <div class="icono-cesta-wrapper">
                        <i class="fa-solid fa-basket-shopping icono-cesta"></i>
                    </div>
                    <p class="texto-vacio">Tu carrito está vacío. ¡Explora nuestras flores!</p>
                    <a href="catalogo.html" class="btn-ir-catalogo">IR AL CATÁLOGO</a>
                </div>
            </div>
        `;
        if(txtSubtotal) txtSubtotal.textContent = "S/ 0.00";
        if(txtIgv) txtIgv.textContent = "S/ 0.00";
        if(txtTotal) txtTotal.textContent = "S/ 0.00";
        return;
    }

    // CASO B: Si el carrito tiene productos, los listamos de forma elegante
    contenedorProductos.innerHTML = "";
    let subtotalAcumulado = 0;

    carrito.forEach((producto, indice) => {
        const costoItem = producto.precio * producto.cantidad;
        subtotalAcumulado += costoItem;

        // Inyectamos cada producto adaptando tus estilos visuales de la tienda
        contenedorProductos.innerHTML += `
            <div class="fila-producto-carrito" style="display: flex; align-items: center; justify-content: space-between; padding: 20px; margin-bottom: 15px; background: #ffffff; border: 1px solid #eef0f2; border-radius: 8px;">
                <div style="display: flex; align-items: center; gap: 20px;">
                    <img src="${producto.imagen}" alt="${producto.nombre}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 6px; border: 1px solid #f0f0f0;">
                    <div>
                        <h3 style="margin: 0 0 5px 0; font-family: 'Playfair Display', serif; color: #2b2b2b; font-size: 1.2rem;">${producto.nombre}</h3>
                        <p style="margin: 0; color: #888888; font-size: 0.95rem;">Precio unitario: S/ ${producto.precio.toFixed(2)}</p>
                    </div>
                </div>
                
                <div style="display: flex; align-items: center; gap: 30px;">
                    <div style="display: flex; align-items: center; border: 1px solid #dddddd; border-radius: 4px; background: #fafafa;">
                        <button onclick="cambiarCantidad(${indice}, -1)" style="background: none; border: none; padding: 6px 12px; cursor: pointer; font-weight: bold; font-size: 1.1rem; color: #555;">-</button>
                        <span style="padding: 0 8px; font-weight: bold; min-width: 20px; text-align: center;">${producto.cantidad}</span>
                        <button onclick="cambiarCantidad(${indice}, 1)" style="background: none; border: none; padding: 6px 12px; cursor: pointer; font-weight: bold; font-size: 1.1rem; color: #555;">+</button>
                    </div>
                    
                    <span style="font-weight: 600; color: #c5a059; min-width: 90px; text-align: right; font-size: 1.1rem;">S/ ${costoItem.toFixed(2)}</span>
                    
                    <button onclick="eliminarItem(${indice})" style="background: none; border: none; color: #ff5252; cursor: pointer; font-size: 1.2rem; padding: 5px;" title="Eliminar del carrito">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </div>
        `;
    });

    // 4. Desglose matemático del Resumen Financiero de la derecha
    // Asumiendo que tus precios de catálogo ya incluyen impuestos (precio de venta al público)
    const precioBaseNeto = subtotalAcumulado / 1.18; 
    const impuestoCalculado = subtotalAcumulado - precioBaseNeto;

    // Actualizamos los textos del panel lateral respetando tu estructura de moneda
    if(txtSubtotal) txtSubtotal.textContent = `S/ ${precioBaseNeto.toFixed(2)}`;
    if(txtIgv) txtIgv.textContent = `S/ ${impuestoCalculado.toFixed(2)}`;
    if(txtTotal) txtTotal.textContent = `S/ ${subtotalAcumulado.toFixed(2)}`;
}

// 5. Función para los controladores de incremento y decremento (+ / -)
window.cambiarCantidad = function(index, cambio) {
    carrito[index].cantidad += cambio;

    // Si el cliente disminuye la cantidad a 0, removemos la fila por completo
    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }

    localStorage.setItem('carritoEirian', JSON.stringify(carrito));
    renderizarPaginaCarrito(); // Re-renderizado inmediato de la interfaz
};

// 6. Función directa para el botón de eliminación manual (Tacho de basura)
window.eliminarItem = function(index) {
    carrito.splice(index, 1);
    localStorage.setItem('carritoEirian', JSON.stringify(carrito));
    renderizarPaginaCarrito();
};

// 7. Arrancar el procesamiento automático apenas el usuario entre a la página de carrito
document.addEventListener('DOMContentLoaded', renderizarPaginaCarrito);