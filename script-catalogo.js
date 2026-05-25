// Captura de elementos del DOM
const inputBusqueda = document.getElementById('input-busqueda');
const checkboxes = document.querySelectorAll('.filtro-cat');
const btnLimpiar = document.getElementById('btn-limpiar');
const toggleCategorias = document.getElementById('toggle-categorias');
const listaCategorias = document.getElementById('lista-categorias');
const iconoFlecha = document.getElementById('icono-flecha');
const tarjetas = document.querySelectorAll('.tarjeta-catalogo');

// Función encargada de filtrar las tarjetas visibles
function ejecutarFiltros() {
    const texto = inputBusqueda.value.toLowerCase().trim();
    
    // Obtener las categorías que están seleccionadas (Checked)
    const categoriasSeleccionadas = Array.from(checkboxes)
                                         .filter(chk => chk.checked)
                                         .map(chk => chk.value);

    tarjetas.forEach(tarjeta => {
        const nombreProducto = tarjeta.getAttribute('data-nombre');
        const categoriaProducto = tarjeta.getAttribute('data-categoria');

        // Validaciones
        const cumpleTexto = nombreProducto.includes(texto);
        const cumpleCategoria = categoriasSeleccionadas.length === 0 || categoriasSeleccionadas.includes(categoriaProducto);

        // Si cumple ambas condiciones se muestra, si no, se oculta
        if (cumpleTexto && cumpleCategoria) {
            tarjeta.style.display = "flex";
        } else {
            tarjeta.style.display = "none";
        }
    });
}

// Evento para abrir/cerrar la lista de categorías (Efecto Flecha)
toggleCategorias.addEventListener('click', () => {
    listaCategorias.classList.toggle('oculto');
    if (listaCategorias.classList.contains('oculto')) {
        iconoFlecha.style.transform = 'rotate(180deg)'; // Gira la flecha hacia abajo
    } else {
        iconoFlecha.style.transform = 'rotate(0deg)';   // Regresa a su estado original
    }
});

// Escuchar cambios en tiempo real
inputBusqueda.addEventListener('input', ejecutarFiltros);
checkboxes.forEach(chk => chk.addEventListener('change', ejecutarFiltros));

// Acción del botón Limpiar Filtros
btnLimpiar.addEventListener('click', () => {
    inputBusqueda.value = "";
    checkboxes.forEach(chk => chk.checked = false);
    tarjetas.forEach(tarjeta => tarjeta.style.display = "flex");
});






// 1. Inicializar el carrito buscando 'carritoEirian' (Si está vacío, empieza como un arreglo [])
let carrito = JSON.parse(localStorage.getItem('carritoEirian')) || [];

// 2. Capturar los elementos necesarios de la interfaz
const botonesAgregar = document.querySelectorAll('.tarjeta-catalogo .btn-agregar');
const contadorCarrito = document.getElementById('contador-global-carrito');

// 3. Función unificada para calcular la cantidad real y actualizar la burbuja roja
function actualizarContadorNav() {
    if (contadorCarrito) {
        // Sumamos todas las cantidades de los productos añadidos
        const totalItems = carrito.reduce((acc, producto) => acc + producto.cantidad, 0);
        contadorCarrito.textContent = totalItems;
    }
}

// Ejecutar al cargar la página para que si ya hay elementos guardados no empiece en 0, 
// pero si está limpio, mantenga el 0 del HTML.
actualizarContadorNav();

// 4. Asignar el evento Click a los botones de AGREGAR
botonesAgregar.forEach(boton => {
    boton.addEventListener('click', (e) => {
        // Encontrar la tarjeta contenedor principal (<article>)
        const tarjeta = boton.closest('.tarjeta-catalogo');
        
        // Extraer dinámicamente los datos directamente desde tu HTML
        const nombre = tarjeta.querySelector('h4').textContent.trim();
        const precioTexto = tarjeta.querySelector('.precio').textContent;
        // Limpiamos el formato de moneda (ej: 'S/ 35.00' pasa a ser 35.00)
        const precio = parseFloat(precioTexto.replace(/[^\d.]/g, '')); 
        const imagenSrc = tarjeta.querySelector('img').getAttribute('src');

        // Buscar si el artículo ya está en el arreglo usando el nombre
        const productoExistente = carrito.find(item => item.nombre === nombre);

        if (productoExistente) {
            productoExistente.cantidad += 1; // Si ya existe, suma 1 a la cantidad
        } else {
            // Si es nuevo en el carrito, lo insertamos estructurado
            carrito.push({
                nombre: nombre,
                precio: precio,
                imagen: imagenSrc,
                cantidad: 1
            });
        }

        // Guardar la lista actualizada bajo la clave unificada 'carritoEirian'
        localStorage.setItem('carritoEirian', JSON.stringify(carrito));
        
        // ACTUALIZACIÓN INMEDIATA: Cambia el número del menú en tiempo real
        actualizarContadorNav();

        // --- ANIMACIÓN VISUAL DE ÉXITO EN EL BOTÓN ---
        const textoOriginal = boton.innerHTML;
        boton.innerHTML = '¡AÑADIDO! <i class="fa-solid fa-check"></i>';
        boton.style.backgroundColor = '#74c69d'; // Color verde de confirmación
        
        setTimeout(() => {
            boton.innerHTML = textoOriginal;
            boton.style.backgroundColor = '#000000'; // Retorna a su estilo CSS original
        }, 1200);
    });
});



//boton catalogo
document.addEventListener("DOMContentLoaded", () => {
  const botonWhatsApp = document.querySelector(".whatsapp");

  if (botonWhatsApp) {
    botonWhatsApp.addEventListener("click", () => {
      console.log("Acción registrada: El usuario abrió el chat de WhatsApp.");
    });
  }
});