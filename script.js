document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('containerProducts');
    const inputBusqueda = document.getElementById('inputBusqueda');
    let todosLosPersonajes = [];

    // URL de la API//
    const url = 'https://hp-api.onrender.com/api/characters';

    // Dibujar las tarjetas//
    function renderizar(lista) {
        contenedor.innerHTML = '';
        lista.forEach(p => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <img src="${p.image || 'https://via.placeholder.com/200x300?text=No+Photo'}" alt="${p.name}">
                <div class="info">
                    <h3>${p.name}</h3>
                    <p><strong>Casa:</strong> ${p.house || 'Sin casa'}</p>
                    <div class="precio">${p.patronus ? '🪄 ' + p.patronus : 'Mago'}</div>
                </div>
            `;
            contenedor.appendChild(card);
        });
    }

    // Traer datos de la API//
    console.log("Intentando conectar con el Ministerio de Magia...");
    fetch(url)
        .then(response => response.json())
        .then(data => {
            // Guardamos solo los primeros 20 para que cargue rápido y tengan foto
            todosLosPersonajes = data.filter(p => p.image !== "").slice(0, 24);
            console.log("¡Datos recibidos!", todosLosPersonajes);
            renderizar(todosLosPersonajes);
        })
        .catch(err => {
            console.error("Error mufa:", err);
            contenedor.innerHTML = "<p>Hubo un error al cargar los datos.</p>";
        });

    // Buscador instantneo//
    inputBusqueda.addEventListener('keyup', () => {
        const busqueda = inputBusqueda.value.toLowerCase();
        const filtrados = todosLosPersonajes.filter(p => 
            p.name.toLowerCase().includes(busqueda)
        );
        renderizar(filtrados);
    });
});