

//boton catalogo
document.addEventListener("DOMContentLoaded", () => {
  const botonWhatsApp = document.querySelector(".whatsapp");

  if (botonWhatsApp) {
    botonWhatsApp.addEventListener("click", () => {
      console.log("Acción registrada: El usuario abrió el chat de WhatsApp.");
    });
  }
});

// Función que se activa al poner el mouse encima (Muestra la foto de portada)
function cambiarImagen() {
    const img = document.getElementById("imagen");
    img.src = "img/fon4.jpg"; 
}

// Función que se activa al retirar el mouse (Vuelve a tu ramo de cumpleaños)
function volverImagen() {
    const img = document.getElementById("imagen");
    img.src = "img/eterno3.jpg"; // Debe coincidir exactamente con tu HTML
}