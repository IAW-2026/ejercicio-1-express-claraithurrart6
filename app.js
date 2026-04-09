const express = require('express');
const app = express();

let contador = 0; 

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta raíz - Página principal
app.get('/', (req, res) => {
  //res.sendFile(__dirname + '/public/index.html');
  //mostrar en el navegador la cantidad de veces que se ha accedido a la página
  contador++;
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Página Principal</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <nav>
        <a href="/">Inicio</a>
        <a href="/contacto">Contacto</a>
        <a href="/encuesta">Encuesta</a>
      </nav>
      <main class="container">
        <h1>Página Principal</h1>
        <p>Esta es la página de inicio de nuestro sitio web.</p>
        <p>Explora las otras secciones usando el menú de navegación.</p>
        <div class="card">
          <h2>Contador de Visitas</h2>
          <p style="font-size: 20px; font-weight: bold; color: #3498db;">
            Visitas: ${contador}
          </p>
        </div>
    </body>
    </html>
  `);
});

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public'));

// Ruta /contacto - Formulario de contacto
app.get('/contacto', (req, res) => {
  res.sendFile(__dirname + '/public/contacto.html');
});

// Ruta /encuesta - Formulario de encuesta simple
app.get('/encuesta', (req, res) => {
  res.sendFile(__dirname + '/public/encuesta.html');
});

// Procesar envío de la encuesta
app.post('/enviar-encuesta', (req, res) => {
  const { lenguaje } = req.body;
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Resultado encuesta</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <nav>
        <a href="/">Inicio</a>
        <a href="/contacto">Contacto</a>
        <a href="/encuesta">Encuesta</a>
      </nav>
      <main class="container">
        <h1>Gracias por tu respuesta</h1>
        <p>Elegiste: <strong>${lenguaje}</strong></p>
        <p><a href="/encuesta">Volver a la encuesta</a></p>
      </main>
    </body>
    </html>
  `);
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
