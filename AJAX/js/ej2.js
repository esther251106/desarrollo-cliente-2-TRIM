// dirección API
const API = "https://reqres.in/api/users?page=1";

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
        console.error('Error en la petición:', error);
    })