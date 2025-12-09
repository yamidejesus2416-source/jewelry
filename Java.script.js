/* ------------------- CARRUSEL ------------------- */
const imagenes = [
    "joya1.png",
    "joya2.png",
    "joya3.jpg",
    "joya4.png",
    "joya5.png",
    "joya6.jpg",
    "joya7.png",
    "joya8.jpg",
    "joya9.png",
    "joya10.jpg"
];

let index = 0;
const slide = document.getElementById("slide");

setInterval(() => {
    index = (index + 1) % imagenes.length;
    slide.src = imagenes[index];
}, 4000);


/* ============================
      FUNCIÓN CREAR PRODUCTO
   ============================ */
function crearProducto(nombre, precio, img, contenedorID) {
    const zona = document.getElementById(contenedorID);
    zona.innerHTML += `
        <div class="producto">
            <img src="${img}">
            <h4>${nombre}</h4>
            <p>$${precio} MXN</p>
            <button onclick="agregarAlCarrito('${nombre}', ${precio}, '${img}')">Agregar al Carrito</button>
        </div>`;
}


/* ============================
      PRODUCTOS REALES
   ============================ */

/* ANILLOS */
const anillos = [
    { nombre: "Anillo Oro", precio: 450, img: "D:/robet222/anillos/2.jpg" },
    { nombre: "Anillo Plata", precio: 480, img: "img/anillos/anillo2.jpg" },
    { nombre: "Anillo Corazón", precio: 520, img: "img/anillos/anillo3.jpg" },
    { nombre: "Anillo Doble", precio: 580, img: "img/anillos/anillo4.jpg" },
    { nombre: "Anillo Diamante", precio: 650, img: "img/anillos/anillo5.jpg" }
];

/* DIJES */
const dijes = [
    { nombre: "Dije Corazón", precio: 250, img: "img/dijes/dije1.jpg" },
    { nombre: "Dije Luna", precio: 270, img: "img/dijes/dije2.jpg" },
    { nombre: "Dije Cruz", precio: 300, img: "img/dijes/dije3.jpg" },
    { nombre: "Dije Ángel", precio: 280, img: "img/dijes/dije4.jpg" },
    { nombre: "Dije Oro", precio: 330, img: "img/dijes/dije5.jpg" }
];

/* COLLARES */
const collares = [
    { nombre: "Collar Fino", precio: 500, img: "img/collares/collar1.jpg" },
    { nombre: "Collar Perla", precio: 650, img: "img/collares/collar2.jpg" },
    { nombre: "Collar Dorado", precio: 700, img: "img/collares/collar3.jpg" }
];

/* CADENAS */
const cadenas = [
    { nombre: "Cadena Acero", precio: 450, img: "img/cadenas/cadena1.jpg" },
    { nombre: "Cadena Oro", precio: 900, img: "img/cadenas/cadena2.jpg" },
    { nombre: "Cadena Plata", precio: 550, img: "img/cadenas/cadena3.jpg" }
];

/* PULSERAS */
const pulseras = [
    { nombre: "Pulsera Negra", precio: 250, img: "img/pulseras/pulsera1.jpg" },
    { nombre: "Pulsera Dorada", precio: 320, img: "img/pulseras/pulsera2.jpg" },
    { nombre: "Pulsera Roja", precio: 280, img: "img/pulseras/pulsera3.jpg" }
];

/* ARETES */
const aretes = [
    { nombre: "Aretes Luna", precio: 180, img: "img/aretes/arete1.jpg" },
    { nombre: "Aretes Estrella", precio: 190, img: "img/aretes/arete2.jpg" },
    { nombre: "Aretes Perla", precio: 220, img: "img/aretes/arete3.jpg" }
];

/* PENDIENTES */
const pendientes = [
    { nombre: "Pendiente Rosa", precio: 220, img: "img/pendientes/pendiente1.jpg" },
    { nombre: "Pendiente Azul", precio: 230, img: "img/pendientes/pendiente2.jpg" },
    { nombre: "Pendiente Blanco", precio: 250, img: "img/pendientes/pendiente3.jpg" }
];

/* RELOJES */
const relojes = [
    { nombre: "Reloj Casio", precio: 1500, img: "D:/robet222/relojes/1.jpg" },
    { nombre: "Reloj Fossil", precio: 2100, img: "img/relojes/reloj2.jpg" },
    { nombre: "Reloj Citizen", precio: 3200, img: "img/relojes/reloj3.jpg" }
];


/* ============================
      RENDERIZACIÓN
   ============================ */

anillos.forEach(p => crearProducto(p.nombre, p.precio, p.img, "cat-anillos"));
dijes.forEach(p => crearProducto(p.nombre, p.precio, p.img, "cat-dijes"));
collares.forEach(p => crearProducto(p.nombre, p.precio, p.img, "cat-collares"));
cadenas.forEach(p => crearProducto(p.nombre, p.precio, p.img, "cat-cadenas"));
pulseras.forEach(p => crearProducto(p.nombre, p.precio, p.img, "cat-pulseras"));
aretes.forEach(p => crearProducto(p.nombre, p.precio, p.img, "cat-aretes"));
pendientes.forEach(p => crearProducto(p.nombre, p.precio, p.img, "cat-pendientes"));
relojes.forEach(p => crearProducto(p.nombre, p.precio, p.img, "cat-relojes"));
