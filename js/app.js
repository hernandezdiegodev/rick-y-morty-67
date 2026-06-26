document.addEventListener('DOMContentLoaded', () => {
        cargarPersonajes();
    });

    function cargarPersonajes() {
        const ListaProductos = document.getElementById('ListaProductos');

        fetch('https://rickandmortyapi.com/api/character')
        .then(respuesta => respuesta.json())
        .then(datos => {
            ListaProductos.innerHTML = '';

            datos.results.forEach(personaje => {
                const tarjetaProducto = document.createElement('div');

                tarjetaProducto.innerHTML = `
                    <img src="${personaje.image}" alt="${personaje.name}">
                    <div>
                        <h3>${personaje.name}</h3>
                        <p>Status: ${personaje.status}</p>
                        <p>Species: ${personaje.species}</p>
                        <p>Gender: ${personaje.gender}</p>
                        <p>Origin: ${personaje.origin.name}</p>
                    </div>
                `;

                ListaProductos.appendChild(tarjetaProducto);
            });
        })
        .catch(error => console.log('No se pudieron cargar los personajes'));
    }