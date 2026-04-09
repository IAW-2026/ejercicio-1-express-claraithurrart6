const express = require('express');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public'));

// Ruta raíz - Página principal
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Ruta /contacto - Formulario de contacto
app.get('/contacto', (req, res) => {
  res.sendFile(__dirname + '/public/contacto.html');
});

// Ruta POST /enviar-contacto - Procesar formulario de contacto
app.post('/enviar-contacto', (req, res) => {
  const { nombre, email, mensaje } = req.body;
  
  // Log en consola
  console.log('Nuevo mensaje de contacto:');
  console.log(`Nombre: ${nombre}`);
  console.log(`Email: ${email}`);
  console.log(`Mensaje: ${mensaje}`);
  
  // Responder con HTML mostrando los datos enviados
   res.send(`
    <main class="container">
            <head>
              <meta charset="UTF-8">
              <title>Mensaje enviado</title>
              <link rel="stylesheet" href="/styles.css">
            </head>
            <body>
            <h1>¡Gracias por tu mensaje!</h1>
            <p>Hemos recibido la siguiente información:</p>
            
            <div class="card">
                <h2>Datos Recibidos</h2>
                <p><strong>Nombre:</strong> ${nombre}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Mensaje:</strong></p>
                <p style="white-space: pre-wrap; background: #f5f5f5; padding: 12px; border-radius: 8px;">${mensaje}</p>
            </div>
            
            <p><a href="/contacto">Enviar otro mensaje</a> | <a href="/">Volver al inicio</a></p>
        </main>
        </body>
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
