// dirección API
const API = "https://reqres.in/api/users";

// realizamos la petición a la API
fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: "John Doe", job: "Developer" })
})
    .then ((response) => {
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return response.json();
    })
    .then((datos) => console.log('Respuesta:', datos))
    .catch((error) => console.error('Error:', error));
   