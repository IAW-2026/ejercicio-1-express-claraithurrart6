document.getElementById('cambiarColor').addEventListener('click', function() {
    const colores = ['#f0f0f0', '#ffeaa7', '#fab1a0', '#a29bfe', '#fd79a8'];
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.backgroundColor = colorAleatorio;
});