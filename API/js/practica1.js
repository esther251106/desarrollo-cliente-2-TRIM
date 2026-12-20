// buscamos el contador
const contador = document.getElementById("contador");
// creamos variable para guardar los segundos
let contadorSeg = Number(contador.textContent);


//creamos funcion para recibir el tiempo q pasa
function timeout(ms) {
    // Creamos y devolvemos una promesa: un obj que representa
    // un resultado que llegará más adelante.
    //  resolve es una función que usamos para indicar que la espera ha terminado.
    return new Promise(function (resolve) {
        setTimeout(resolve, ms);
    });
}

//hacemos la cuenta atras
// async usa "await" dentro de la funcion, "await" espera a q se resuelva
// la promesa antes d continuar a la siguiente línea
async function cuentaAtras() {
    // Repetimos mientras queden segundos
    while (contadorSeg > 0) {
        // Esperamos un segundo
        await timeout(1000);

        // Restamos un segundo
        contadorSeg--;

        // Actualizamos el número que aparece en la página
        contador.textContent = contadorSeg;
    }
    // pedimos permiso para mostrar notificaciones
    Notification.requestPermission().then(function (permiso) {
        console.log(permiso);
        if (permiso === "granted") {
            //guardamos la noti en una variable
            const noti = new Notification("Hola, esther", {
                body: "Nuevo vídeo por ver",
                icon: "../imagenes/campana.png"
            });

            //detectamos cuando el usu hace click en ella
            noti.addEventListener("click", function() {
                window.location.href = "video.html";
            })
        } else {
            console.log("No tenemos permiso para mostrar notificaciones");
        }
    });
}

// Iniciamos la cuenta atrás
cuentaAtras();



