const express = require('express');
const app = express();

const frases = [
  'Aprender a programar es abrir puertas a nuevas ideas.',
  'Cada día es una nueva oportunidad para mejorar.',
  'La práctica constante convierte lo difícil en fácil.',
  'Programar es pensar, resolver y crear algo nuevo.',
  'El código bien escrito se entiende y se mantiene mejor.'
];

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/frase', (req, res) => {
  const indice = Math.floor(Math.random() * frases.length);
  res.json({ frase: frases[indice] });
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
