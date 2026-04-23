/* ============================================
   HELADOS QUÉ RICOS - JavaScript
   ============================================
   JavaScript le da VIDA al sitio.
   Si HTML es el esqueleto y CSS es la ropa,
   JavaScript son los músculos: hace que las cosas se MUEVAN.
*/

/* --- Menú hamburguesa (para celular) ---
   Cuando alguien toca las 3 rayitas, esto muestra u oculta el menú.

   ¿Qué hace este código paso a paso?
   1. Busca el botón hamburguesa en la página (por su id "menu-btn")
   2. Busca el menú de navegación (por su id "nav")
   3. Cuando alguien hace clic en el botón:
      - Si el menú está cerrado → lo abre (agrega la clase "activo")
      - Si el menú está abierto → lo cierra (quita la clase "activo")
*/
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('activo');
});

/* --- Cerrar menú al hacer clic en un enlace ---
   En celular, cuando tocas "Nosotros" o "Menú",
   el menú se cierra automáticamente para que veas la sección.
*/
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('activo');
    });
});

/* --- Header cambia de estilo al hacer scroll ---
   Cuando bajas la página, el header se hace un poco más compacto.
   Esto es un detalle profesional que tienen los sitios top.
*/
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.padding = '8px 0';
    } else {
        header.style.padding = '15px 0';
    }
});

/* --- Filtro de sabores ---
   Cuando haces clic en "Clásicos", "Especiales" o "Tropicales",
   solo muestra las tarjetas de esa categoría.

   ¿Cómo funciona?
   1. Cada tarjeta tiene un atributo data-categoria="clasico" (o especial, tropical)
   2. Cada botón de filtro tiene un atributo data-filtro="clasico"
   3. Al hacer clic en un botón:
      - Se revisan TODAS las tarjetas
      - Si la categoría de la tarjeta coincide con el filtro → se muestra
      - Si no coincide → se esconde
      - Si el filtro es "todos" → se muestran todas
*/
const filtroBtns = document.querySelectorAll('.filtro-btn');
const menuCards = document.querySelectorAll('.menu-card');

filtroBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 1. Quitar la clase "activo" de todos los botones
        filtroBtns.forEach(b => b.classList.remove('activo'));
        // 2. Agregar "activo" solo al botón que se hizo clic
        btn.classList.add('activo');

        // 3. Obtener qué filtro se seleccionó
        const filtro = btn.getAttribute('data-filtro');

        // 4. Recorrer cada tarjeta y decidir si mostrarla o esconderla
        menuCards.forEach(card => {
            const categoria = card.getAttribute('data-categoria');
            if (filtro === 'todos' || categoria === filtro) {
                card.classList.remove('oculta');
            } else {
                card.classList.add('oculta');
            }
        });
    });
});

/* --- Carrusel de testimonios ---
   Las opiniones de clientes se muestran una a la vez.
   Las flechas permiten avanzar o retroceder.

   ¿Cómo funciona?
   1. Todas las tarjetas están en fila dentro del carrusel
   2. Solo se ve una (las demás están escondidas por overflow: hidden)
   3. Al hacer clic en la flecha derecha → desplaza al siguiente
   4. Al hacer clic en la flecha izquierda → vuelve al anterior
   5. Si llegas al final, vuelve al primero (ciclo infinito)
*/
const carrusel = document.getElementById('carrusel');
const btnPrev = document.getElementById('carrusel-prev');
const btnNext = document.getElementById('carrusel-next');
let testimonioActual = 0;
const totalTestimonios = document.querySelectorAll('.testimonio-card').length;

function moverCarrusel() {
    // Mueve el carrusel desplazando el scroll horizontal
    const ancho = carrusel.offsetWidth;
    carrusel.scrollTo({ left: ancho * testimonioActual, behavior: 'smooth' });
}

btnNext.addEventListener('click', () => {
    testimonioActual = (testimonioActual + 1) % totalTestimonios;
    moverCarrusel();
});

btnPrev.addEventListener('click', () => {
    testimonioActual = (testimonioActual - 1 + totalTestimonios) % totalTestimonios;
    moverCarrusel();
});

// Auto-avance: cambia de testimonio cada 5 segundos
setInterval(() => {
    testimonioActual = (testimonioActual + 1) % totalTestimonios;
    moverCarrusel();
}, 5000);

/* --- Animaciones al hacer scroll ---
   Hace que las secciones "aparezcan" suavemente cuando
   el usuario baja la página.

   IntersectionObserver es como un "vigía" que observa cuándo
   un elemento entra en la pantalla visible. Cuando lo detecta,
   le agrega la clase "visible" que activa la animación CSS.
*/
const elementosAnimar = document.querySelectorAll('.aparecer');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Si el elemento ya es visible en pantalla...
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    // threshold: 0.1 = se activa cuando el 10% del elemento es visible
    threshold: 0.1
});

// Observar cada sección que tenga la clase "aparecer"
elementosAnimar.forEach(el => observer.observe(el));
