//buscamos botón en el DOM
const boton = document.getElementById("boton");

// añadimos un evento al botón para mostrar la noti
boton.addEventListener("click", function() {
    // pedimos permiso para mostrar notificaciones
    Notification.requestPermission().then(function(permiso) {
        console.log(permiso);
        if (permiso === "granted") {
            new Notification ("Hola, esther", {
                body: "Esta noti es una prueba",
                icon: "../imagenes/campana.png"
            });
        } else {
            console.log("No tenemos permiso para mostrar notificaciones");
        }
    });

});
