// dirección API
const API = "https://reqres.in/api/users/error";

//buscamos la lista del HTML
const listaUsuarios = document.getElementById("lista-usuarios");

// realizamos la petición a la API
fetch(API)
    .then((response) => {
        if (response.ok) {
            return response.json();
        }
        throw new Error(`Error HTTP: ${response.status}`);
    })
    .then((datos) => {
        //recorremos el array de usuarios
        datos.data.forEach(usuario => {
            //creamos un elemento li para cada usuario
            const elemento = document.createElement("li");
            //añadimos nomnre y email al elemento li
            elemento.textContent = `${usuario.first_name} - ${usuario.email}`;
            // introducimos el elemento a la lista
            listaUsuarios.appendChild(elemento);
            
        });
    }) 
    // si se produce un error en la petición se captura y se muestra en la consola
    .catch((error) => {
        //creamos elemento p para mostrar el mensaje de error en la página
        const mensajeError = document.createElement("p");
        // añadimos el mensaje de error al p
        mensajeError.textContent = `Se ha producido un error: ${error.message}`;
        // añadimos el p al body
        document.getElementById("lista-usuarios").appendChild(mensajeError);
    })