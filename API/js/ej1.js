//buscamos el parrafo con id mensaje
const mensaje = document.getElementById("mensaje");

// pedimos la ubi al navegador
// mostrarUbicacion -> función que se ejecuta si el usuario acepta compartir su ubicación
// mostrarError -> función que se ejecuta si el usuario no acepta compartir su ubicación
navigator.geolocation.getCurrentPosition(mostrarUbicacion, mostrarError);

// hacemos las funciones
function mostrarUbicacion(posicion) {
    // guardamos la latitud 
    const latitud = posicion.coords.latitude;

    if (latitud > 0) {
        document.body.style.backgroundColor = "blue"; // hemisferio norte
        mensaje.textContent = "Estás en el hemisferio norte";
    } else if (latitud < 0) {
        document.body.style.backgroundColor = "green"; // hemisferio sur
        mensaje.textContent = "Estás en el hemisferio sur";
    } else {
        document.body.style.backgroundColor = "yellow"; // ecuador
        mensaje.textContent = "Estás en el ecuador";
    }
    console.log(posicion);
}

function mostrarError(error) {
    mensaje.textContent = "No se pudo obtener tu ubicación";
    console.log(error);
}