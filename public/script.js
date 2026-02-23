const form = document.getElementById('libro-form');
const listaLibros = document.getElementById('lista-libros');

document.addEventListener('DOMContentLoaded', obtenerLibros);

async function obtenerLibros() {
    const res = await fetch('/api/libros');
    const libros = await res.json();
    renderizarLibros(libros);
}

function renderizarLibros(libros) {
    listaLibros.innerHTML = '';
    libros.forEach(libro => {
        const div = document.createElement('div');
        div.className = 'libro-card'; // Clase para el diseño de tarjeta
        div.innerHTML = `
            <div class="libro-info">
                <b>${libro.titulo}</b> <span> - ${libro.autor}</span>
            </div>
            <button class="btn-borrar" onclick="eliminarLibro(${libro.id})">Eliminar</button>
        `;
        listaLibros.appendChild(div);
    });
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = document.getElementById('titulo').value;
    const autor = document.getElementById('autor').value;

    const res = await fetch('/api/libros', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, autor })
    });

    if (res.ok) {
        form.reset();
        obtenerLibros();
    }
});

async function eliminarLibro(id) {
    const res = await fetch(`/api/libros/${id}`, { method: 'DELETE' });
    if (res.ok) obtenerLibros();
}