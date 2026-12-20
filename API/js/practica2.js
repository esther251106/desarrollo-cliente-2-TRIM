// buscamos elementos
const vistaPrevia = document.getElementById("vistaPrevia");
const iniciar = document.getElementById("iniciar");
const detener = document.getElementById("detener");
const mensaje = document.getElementById("mensaje");
const descargar = document.getElementById("descargar");

let flujo;
let grabador;
let fragmentos = [];
let urlGrabacion;

// Al pulsar, pedimos acceso a la cámara y al micrófono
iniciar.addEventListener("click", async function () {
    iniciar.disabled = true;
    mensaje.textContent = "Solicitando acceso a la cámara y al micrófono...";

    try {
        flujo = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });

        // Mostramos la imagen de la cámara
        vistaPrevia.srcObject = flujo;

        // Preparamos una nueva grabación
        fragmentos = [];
        descargar.hidden = true;

        if (urlGrabacion) {
            URL.revokeObjectURL(urlGrabacion);
            urlGrabacion = null;
        }

        grabador = new MediaRecorder(flujo);

        // Guardamos los fragmentos de la grabación
        grabador.addEventListener("dataavailable", function (evento) {
            if (evento.data.size > 0) {
                fragmentos.push(evento.data);
            }
        });

        // Cuando termina, creamos el archivo para descargar
        grabador.addEventListener("stop", function () {
            const archivo = new Blob(fragmentos, {
                type: grabador.mimeType
            });

            urlGrabacion = URL.createObjectURL(archivo);
            descargar.href = urlGrabacion;
            descargar.download = "grabacion.webm";
            descargar.hidden = false;

            // Apagamos la cámara y el micrófono
            flujo.getTracks().forEach(function (pista) {
                pista.stop();
            });

            vistaPrevia.srcObject = null;
            iniciar.disabled = false;
            detener.disabled = true;
            mensaje.textContent = "Grabación terminada. Ya puedes descargarla.";
        });

        grabador.start();
        detener.disabled = false;
        mensaje.textContent = "Grabando...";
    } catch (error) {
        if (flujo) {
            flujo.getTracks().forEach(function (pista) {
                pista.stop();
            });
            vistaPrevia.srcObject = null;
        }

        iniciar.disabled = false;
        mensaje.textContent = "No se ha podido iniciar la captura. Revisa los permisos de cámara y micrófono.";
        console.error(error);
    }
});

// Al pulsar, detenemos la grabación
detener.addEventListener("click", function () {
    if (grabador && grabador.state !== "inactive") {
        detener.disabled = true;
        grabador.stop();
    }
});