// dirección API
const API = "https://randomuser.me/api/";

//buscamos los datos en el HTML
const imagen = document.getElementById("imagen-usuario");
const nombre = document.getElementById("nombre-usuario");
const email = document.getElementById("email-usuario");
const direccion = document.getElementById("direccion-usuario");
const estado = document.getElementById("estado-usuario");

// realizamos la petición a la API
fetch(API)
    //comprobaciones, si da error pasa al catch
    .then((response) => {
        if (response.ok) {
            return response.json();
        }
        throw new Error(`Error HTTP: ${response.status}`);
    })

    //recibimos los datos en formato JSON y los mostramos en la consola
    .then((datos) => {
        //recorremos el array de usuarios y mostramos los datos en el HTML
        const usuario = datos.results[0];
        //asignamos los datos del usuario a los elementos del HTML
        imagen.src = usuario.picture.large;
        nombre.textContent = `${usuario.name.first} ${usuario.name.last}`;
        email.textContent = `Email: ${usuario.email}`;
        direccion.textContent = `Dirección: ${usuario.location.street}, ${usuario.location.city}, ${usuario.location.state}`;
        estado.textContent = `Estado: ${usuario.location.state}`;            
    }) 

    // si se produce un error en la petición se captura y se muestra en la consola
    .catch((error) => {
        //creamos elemento p para mostrar el mensaje de error en la página
        const mensajeError = document.createElement("p");
        // añadimos el mensaje de error al p
        mensajeError.textContent = `Se ha producido un error: ${error.message}`;
        // añadimos el p al body
        document.getElementById("estado-usuario").appendChild(mensajeError);
    })