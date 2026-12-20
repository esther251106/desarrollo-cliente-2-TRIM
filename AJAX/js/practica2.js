// dirección API
const API = "https://dummyjson.com/products/";

//buscamos los datos en el HTML
const id = document.getElementById("productoId");
const botonPeticion = document.getElementById("boton-peticion");
const resultado = document.getElementById("resultado");
const resultadoPost = document.getElementById("resultado-post");
const resultadoStatus = document.getElementById("resultado-status");

//funcion que se realiza al hacer click en el boton
// ESTA ES LA PETICIÓN GET, 
// ESPERO EL CLIC
//OBTENGO EL ID DEL PRODUCTO Y LO CONCATENO A LA URL DE LA API
// COMPROBACIONES, SI DA ERROR PASA AL CATCH
botonPeticion.addEventListener("click", function () {
    // realizamos la petición a la API
    fetch(API + id.value)
        //comprobaciones, si da error pasa al catch
        .then((response) => {
            if (response.ok) {
                resultadoStatus.textContent = `200`;
                return response.json();
            }
            throw new Error(`${response.status}`);
        })

        //recibimos los datos en formato JSON y los mostramos en la consola
        // PETICIÓN GET, SE ENVÍA EL TÍTULO DEL PRODUCTO Y SE MUESTRA EN EL HTML
        .then((datos) => {
            // buscamos los datos q nos pide
            const productoId = datos.id;
            const productoTitle = datos.title;
            const productoPrice = datos.price;

            resultado.textContent = `ID: ${productoId}, Título: ${productoTitle}, Precio: ${productoPrice}`;

            //para la petición POST, se envía el título del producto y se muestra en el HTML
            return fetch("https://httpbin.org/post", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: productoId,
                    title: productoTitle,
                    price: productoPrice
                })
            });
        })
        .then((response) => {
            if (response.ok) {
                return response.json();
            }
            throw new Error(`${response.status}`);
        })
        .then((datos) => {
            resultadoPost.textContent = `Título devuelto por el Post: ${datos.json.title}`;
            resultadoStatus.textContent = `200`;
        })

        // si se produce un error en la petición se captura y se muestra en la consola
        .catch((error) => {
            resultadoStatus.textContent = `Error de la petición: ${error.message}`;
        });
});