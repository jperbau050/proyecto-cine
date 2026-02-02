const contenedor = document.querySelector('.contenedor');
const asientos = document.querySelectorAll('.fila .asiento:not(.ocupado)');
const contador = document.getElementById('numero');
const total = document.getElementById('total');
const peliculaSelect = document.getElementById('pelicula');

// Cargar datos de localStorage al iniciar la aplicación
poblarUI();

let precioTicket = +peliculaSelect.value;

// Función para guardar en LocalStorage los datos de la película
function setPeliculaData(peliculaAsientos, peliculaPrecio) {
    localStorage.setItem('peliculaSeleccionadaIndex', peliculaAsientos);
    localStorage.setItem('peliculaSeleccionadaPrecio', peliculaPrecio);
}

// Actualiza el contador de asientos y el precio total
function actualizarRecuentoAsientos() {
    const asientosSeleccionados = document.querySelectorAll('.fila .asiento.seleccionado');

    const asientosIndex = [...asientosSeleccionados].map(asiento => [...asientos].indexOf(asiento));

    // Guardar array de índices en localStorage
    localStorage.setItem('asientosSeleccionados', JSON.stringify(asientosIndex));

    const cantidadAsientosSeleccionados = asientosSeleccionados.length;

    contador.innerText = cantidadAsientosSeleccionados;
    total.innerText = cantidadAsientosSeleccionados * precioTicket;
}

// Recuperar datos de localStorage para pintar la interfaz al recargar
function poblarUI() {
    const asientosSeleccionados = JSON.parse(localStorage.getItem('asientosSeleccionados'));

    if (asientosSeleccionados !== null && asientosSeleccionados.length > 0) {
        asientos.forEach((asiento, index) => {
            if (asientosSeleccionados.indexOf(index) > -1) {
                asiento.classList.add('seleccionado');
            }
        });
    }

    const peliculaSeleccionadaIndex = localStorage.getItem('peliculaSeleccionadaIndex');
    if (peliculaSeleccionadaIndex !== null) {
        peliculaSelect.selectedIndex = peliculaSeleccionadaIndex;
    }
}

// Evento: Cambio de película
peliculaSelect.addEventListener('change', e => {
    precioTicket = +e.target.value;
    
    // Limpiar asientos seleccionados al cambiar de película
    document.querySelectorAll('.fila .asiento.seleccionado').forEach(asiento => {
        asiento.classList.remove('seleccionado');
    });

    setPeliculaData(e.target.selectedIndex, e.target.value);
    actualizarRecuentoAsientos();
});

// Evento: Clic en asientos
contenedor.addEventListener('click', e => {
    if (
        e.target.classList.contains('asiento') &&
        !e.target.classList.contains('ocupado')
    ) {
        e.target.classList.toggle('seleccionado');
        actualizarRecuentoAsientos();
    }
});

// Inicializar el contador al cargar la página
actualizarRecuentoAsientos();