//buscamos el vídeo y desplegable en el DOM
const video = document.getElementById("video");
const velocidad = document.getElementById("velocidad");

// añadimos un evento al desplegable para cambiar la velocidad del vídeo
velocidad.addEventListener("change", function () {
    //playbackRate -> propiedad que controla la velocidad de reproducción del vídeo
    //parseFloat -> convierte de txt a nº
    //velocidad.value obtiene el valor seleccionado (1.5)
    video.playbackRate = parseFloat(velocidad.value); 
    
});