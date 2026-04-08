const express = require('express');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos desde la carpeta 'public' para que el navegador pueda acceder a CSS, imágenes y otros recursos
app.use(express.static('public'));
// no necesito enviar los archivos  desde el servidor,ahora el navegador los puede cargar directamente desde la carpeta public gracias a express.static. 



// Ruta raíz - Página principal
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Ruta /acerca - Información sobre el sitio
app.get('/acerca', (req, res) => {
  res.sendFile(__dirname + '/public/acerca.html');
});

// Ruta /contacto - Formulario o datos de contacto
app.get('/contacto', (req, res) => {
  res.sendFile(__dirname + '/public/contacto.html');
});

// Ruta para manejar el envío del formulario de contacto
app.post('/enviar-contacto', (req, res) => {
  const { nombre, email, mensaje } = req.body;
  console.log('Nuevo mensaje de contacto:');
  console.log(`Nombre: ${nombre}`);
  console.log(`Email: ${email}`);
  console.log(`Mensaje: ${mensaje}`);
  
  res.sendFile(__dirname + '/public/gracias.html');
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
