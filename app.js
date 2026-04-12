const express = require('express');
const app = express();

const productos = [
  { id: 1, nombre: 'Camiseta', descripcion: 'Camiseta cómoda de algodón.', precio: 19.99 },
  { id: 2, nombre: 'Libreta de notas', descripcion: 'Libreta A5 con hojas rayadas.', precio: 7.5 },
  { id: 3, nombre: 'Mochila', descripcion: 'Mochila resistente para uso diario.', precio: 39.99 },
  { id: 4, nombre: 'Auriculares', descripcion: 'Auriculares con sonido estéreo.', precio: 24.99 }
];

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// API de productos
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

// Middleware básico para manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '¡Algo salió mal!' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});

