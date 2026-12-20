// buscamos el vídeo
const video = document.getElementById("video");
// buscamos la duración
const duracion = document.getElementById("duracion");

video.addEventListener("click", function ()  {
    if(video.paused) {
        video.play();
    } else {
        video.pause();
    }
});

//clic derecho
video.addEventListener("contextmenu", function(evento) {
    //evitamos q se abra el menú habitual del navegador
    evento.preventDefault();
    let min = Math.floor(video.duration / 60);
    let seg = Math.floor(video.duration % 60);

    //mostramos la duracion 
    duracion.textContent = "El video dura: " + min + " minutos y " + seg + " segundos";
});