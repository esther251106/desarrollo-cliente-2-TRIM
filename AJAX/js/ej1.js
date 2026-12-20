// creamos una constante con la URL de la API para guardar la dirección del servidor
const API = "https://reqres.in/api/users?page=1";

// utilizamos fetch() para realizar la petición a la API
fetch(API)
    // response -> contiene la respuesta HTTP del servidor
    .then((response) => {
        // response.ok ->  comprueba si la respuesta tiene un estado HTTP exitoso (200-299)
        if (response.ok) {
            // response.json() -> convierte la respuesta en formato JSON a un objeto de JavaScript
            return response.json();
        }
        // genera un error si la respuesta no es exitosa
        throw new Error(`Error HTTP: ${response.status}`);
    })
    // recibimos los datos en formato JSON y los mostramos en la consola
    .then((data) => {
        console.log("Datos recibidos: ",data);
    }) 
    // si se produce un error en la petición se captura y se muestra en la consola
    .catch((error) => {
        console.error('Error en la petición:', error);
    })