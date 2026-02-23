const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000; 

app.use(express.json());
app.use(express.static('public'));

//BASE DE DATOS (en memoria)
let libro = [
    {id: 1, titulo: 'El Gran Gatsby', autor: 'F. Scott Fitzgerald'},
    {id: 2, titulo: 'Cien Años de Soledad', autor: 'Gabriel García Márquez'},
    {id: 3, titulo: 'Matar a un Ruiseñor', autor: 'Harper Lee'}
];

// Operación GET: Obtener todos los libros
app.get('/api/libros', (req, res) => {
    res.json(libro);
});


// Operación POST: Agregar un nuevo libro
app.post('/api/libros', (req, res) => {
    const nuevoLibro = {
        id: libro.length + 1,
        titulo: req.body.titulo,
        autor: req.body.autor
    };
    libro.push(nuevoLibro);
    res.status(201).json(nuevoLibro);
});

// Operación PUT: Actualizar un libro existente
app.put('/api/libros/:id', (req, res) => {
    const libroId = parseInt(req.params.id);
    const libroIndex = libro.findIndex(b => b.id === libroId);

    if (libroIndex !== -1) {
        libro[libroIndex].titulo = req.body.titulo || libro[libroIndex].titulo;
        libro[libroIndex].autor = req.body.autor || libro[libroIndex].autor;
        res.json(libro[libroIndex]);
    }else {
        res.status(404).json({ message: 'Libro no encontrado' });
        }
});

// Operación DELETE: Eliminar un libro
app.delete('/api/libros/:id', (req, res) => {
    const libroId = parseInt(req.params.id);
    const index = libro.findIndex(b => b.id === libroId);

    if (index !== -1) {
        libro.splice(index, 1);
        res.json({ message: 'Libro eliminado' });
    } else {
        res.status(404).json({ message: 'Libro no encontrado' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

