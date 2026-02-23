const form = document.getElementById('libro-form');
const listaLibros = document.getElementById('lista-libros');
const modal = document.getElementById('editModal');

document.addEventListener('DOMContentLoaded', obtenerLibros);

// Obtener libros
async function obtenerLibros() {
    const res = await fetch('/api/libros');
    const libros = await res.json();
    renderizarLibros(libros);
}

// Dibujar libros en pantalla
function renderizarLibros(libros) {
    listaLibros.innerHTML = '';
    libros.forEach(libro => {
        const div = document.createElement('div');
        div.className = 'libro-card';
        div.innerHTML = `
            <div class="libro-info">
                <strong>${libro.titulo}</strong> <br> <small>${libro.autor}</small>
            </div>
            <div>
                <button class="btn-editar" onclick="abrirModal(${libro.id}, '${libro.titulo}', '${libro.autor}')">Editar</button>
                <button class="btn-borrar" onclick="eliminarLibro(${libro.id})">Eliminar</button>
            </div>
        `;
        listaLibros.appendChild(div);
    });
}

// Agregar libro
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = document.getElementById('titulo').value;
    const autor = document.getElementById('autor').value;

    await fetch('/api/libros', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, autor })
    });
    form.reset();
    obtenerLibros();
});

// Eliminar libro
async function eliminarLibro(id) {
    await fetch(`/api/libros/${id}`, { method: 'DELETE' });
    obtenerLibros();
}

// Lógica del Modal (Editar)
function abrirModal(id, titulo, autor) {
    document.getElementById('edit-id').value = id;
    document.getElementById('edit-titulo').value = titulo;
    document.getElementById('edit-autor').value = autor;
    modal.style.display = 'flex';
}

function cerrarModal() {
    modal.style.display = 'none';
}

async function guardarCambios() {
    const id = document.getElementById('edit-id').value;
    const titulo = document.getElementById('edit-titulo').value;
    const autor = document.getElementById('edit-autor').value;

    await fetch(`/api/libros/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, autor })
    });
    cerrarModal();
    obtenerLibros();
}