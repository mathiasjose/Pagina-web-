// 1. Tu lista de productos (puedes agregar 100 si quieres aquí)
const productos = [
    {
        nombre: 'Pantalla Android 9"',
        descripcion: 'Sistema multimedia con GPS y Bluetooth.',
        precio: 90.00,
        imagen: '../img/productos/pantalla-9pulgadas.png'
    },
    {
        nombre: 'Juegos de luz led h4',
        descripcion: 'Iluminación de alto rendimiento.',
        precio: 35.00,
        imagen: '../img/productos/luces-led.jpg'
    },
    {
        nombre: 'Cámara de Retroceso',
        descripcion: 'Sensor con líneas de guía dinámicas.',
        precio: 10.00,
        imagen: '../img/productos/camara-retro.jpg'
    }
];

// 2. Función para mostrar los productos
const contenedor = document.getElementById('contenedor-productos');

productos.forEach(producto => {
    // Creamos el diseño que ya tenías en HTML pero de forma automática
    const tarjeta = `
        <article class="producto-card">
            <div class="producto-imagen">
                <img src="${producto.imagen}" alt="${producto.nombre}">
            </div>
            <div class="producto-info">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <span class="precio">$${producto.precio.toFixed(2)}</span>
                <button class="btn-comprar">CONSULTAR POR WHATSAPP</button>
            </div>
        </article>
    `;
    contenedor.innerHTML += tarjeta;
});
