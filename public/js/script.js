// ============================================================
// 1. INICIALIZAR ANIMACIONES AOS
// ============================================================
// Si la librería AOS no carga (CDN caído o bloqueado), el resto del script sigue
// funcionando y se quitan los atributos para que el contenido no quede invisible.
if (window.AOS) {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 120
    });
} else {
    document.querySelectorAll('[data-aos]').forEach(el => el.removeAttribute('data-aos'));
}

// ============================================================
// 2. SISTEMA DE MODO NOCTURNO E INTERCAMBIO DE LOGO
// ============================================================
const themeBtn = document.getElementById('themeBtn');
const body = document.body;
const navLogo = document.getElementById('navLogo');

const logoOriginal = "/img/logo-bn-256.png";
const logoNocturno = "/img/logo-color-256.png";

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        
        const icon = themeBtn.querySelector('i');
        if (isDark) {
            if (icon) icon.classList.replace('fa-moon', 'fa-sun');
            if (navLogo) navLogo.src = logoNocturno;
        } else {
            if (icon) icon.classList.replace('fa-sun', 'fa-moon');
            if (navLogo) navLogo.src = logoOriginal;
        }
        
        try { localStorage.setItem('fumigaTheme', isDark ? 'dark' : 'light'); } catch (e) {}
    });
}

// Persistencia del tema: el script inline al inicio de <body> (Layout.astro) ya puso
// la clase "dark-mode" antes de pintar la página; aquí solo se sincronizan logo e ícono.
if (body.classList.contains('dark-mode')) {
    if (navLogo) navLogo.src = logoNocturno;
    const icon = themeBtn ? themeBtn.querySelector('i') : null;
    if (icon) icon.classList.replace('fa-moon', 'fa-sun');
}

// ============================================================
// 3. MENÚ RESPONSIVE (MOBILE TOGGLE) - CORREGIDO
// ============================================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navContainer = document.getElementById('navContainer');

if (mobileMenuBtn && navContainer) {
    mobileMenuBtn.addEventListener('click', () => {
        navContainer.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navContainer.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });

    // CORRECCIÓN: Ahora cierra el contenedor global al dar clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navContainer.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) icon.classList.replace('fa-times', 'fa-bars');
        });
    });
}

// ============================================================
// 4. EFECTO DE NAVBAR AL HACER SCROLL
// ============================================================
// Solo modifica el estilo cuando cambia el estado (evita recalcular el layout en cada scroll).
(function () {
    const navbar = document.getElementById('mainNav');
    if (!navbar) return;
    let compact = null;
    const update = () => {
        const next = window.scrollY > 80;
        if (next === compact) return;
        compact = next;
        navbar.style.padding = next ? "10px 0" : "18px 0";
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
})();

// ============================================================
// 6. SMOOTH SCROLL PARA ENLACES INTERNOS (EXCLUYE PÁGINAS EXTERNAS)
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        let targetId = this.getAttribute('href');
        
        // Si por alguna razón el href no empieza con # o está vacío, no hace nada
        if (!targetId.startsWith('#')) return;
        
        e.preventDefault();
        
        // Corrección por si acaso queda algún rastro del botón viejo
        if (targetId === '#soluciones') targetId = '#servicios';
        
        const target = document.querySelector(targetId);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 90,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================================
// 7. INTERACCIÓN TOUCH PARA FLIP CARDS EN MÓVIL - ¡UNIFICADO!
// ============================================================
document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', function() {
        this.classList.toggle('flipped');
    });
});
// ============================================================
// 9. FORMULARIO DE COTIZACIÓN - ENVÍO SIMULADO A WHATSAPP CON VALIDACIÓN
// ============================================================
document.addEventListener("DOMContentLoaded", function() {
    const formCotizacion = document.getElementById('formCotizacion');

    if (formCotizacion) {
        formCotizacion.addEventListener('submit', function(event) {
            // Detener el envío por defecto para procesarlo con JS
            event.preventDefault(); 

            // Capturar los valores ingresados por el usuario
            const nombre = document.getElementById('cotizacionNombre').value.trim();
            const telefonoCliente = document.getElementById('cotizacionTel').value.trim();
            const plaga = document.getElementById('cotizacionPlaga').value;
            const comentarios = document.getElementById('cotizacionMensaje').value.trim();

            // Número de WhatsApp de la empresa (Formato internacional sin espacios ni signos +)
            const numeroEmpresa = "523337787896"; 

            // Estructurar el mensaje con saltos de línea legibles
            let mensajeWhatsApp = `¡Hola, Fumigamerica!
`;
            mensajeWhatsApp += `Me gustaría solicitar una *Cotización Sin Compromiso* desde el sitio web.

`;
            mensajeWhatsApp += `*Mis Datos:*
`;
            mensajeWhatsApp += `• *Nombre:* ${nombre}
`;
            mensajeWhatsApp += `• *Teléfono de contacto:* ${telefonoCliente}

`;
            mensajeWhatsApp += `*Detalles del Servicio:*
`;
            mensajeWhatsApp += `• *Tipo de plaga:* ${plaga}
`;

            // Agregar los comentarios/dimensiones solo si el usuario escribió algo
            if (comentarios !== "") {
                mensajeWhatsApp += `• *Información del espacio / Comentarios:* ${comentarios}
`;
            } else {
                mensajeWhatsApp += `• *Información del espacio:* No especificado.
`;
            }

            // Construir la URL final (encodeURIComponent evita que "&", "#" o "?" corten el mensaje)
            const urlFinal = `https://wa.me/${numeroEmpresa}?text=${encodeURIComponent(mensajeWhatsApp)}`;

            // Abrir en una pestaña nueva si es escritorio o directo en la app si es móvil
            window.open(urlFinal, '_blank');
        });
    }
});
// ============================================================
// X. SISTEMA DE ACORDEÓN PARA PREGUNTAS FRECUENTES (FAQ)
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const currentItem = question.parentElement;
            const currentAnswer = currentItem.querySelector('.faq-answer');
            const isActive = currentItem.classList.contains('active');

            // Cierra todos los demás elementos abiertos (opcional, para comportamiento de acordeón único)
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== currentItem) {
                    item.classList.remove('active');
                    item.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Alternar el estado del elemento actual
            if (isActive) {
                currentItem.classList.remove('active');
                currentAnswer.style.maxHeight = null;
            } else {
                currentItem.classList.add('active');
                // Asigna dinámicamente el scrollHeight para que la transición CSS funcione perfectamente
                currentAnswer.style.maxHeight = currentAnswer.scrollHeight + "px";
            }
        });
    });
});
