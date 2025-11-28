document.addEventListener('DOMContentLoaded', () => {
    
    // ==============================================
    // INICIALIZACIÓN DE AOS (ANIMATE ON SCROLL)
    // ==============================================
    // Esto habilita las animaciones data-aos en el HTML.
    AOS.init({
        once: true, // Las animaciones solo se ejecutan una vez al hacer scroll
        duration: 800, // Duración de la animación
        easing: 'ease-in-out' // Tipo de easing para suavidad
    });

    // ==============================================
    // 1. MANEJO DEL MENÚ RESPONSIVE
    // ==============================================
    const menuIcon = document.getElementById('menu-icon');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle para abrir/cerrar el menú
    menuIcon.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Cambiar el ícono de hamburguesa a X y viceversa
        const icon = menuIcon.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Cerrar el menú al hacer clic en un enlace (en móvil)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            // Restablecer el ícono
            const icon = menuIcon.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // ==============================================
    // 2. MANEJO DEL FORMULARIO DE CONTACTO 
    //    (Lógica de simulación eliminada. Formsubmit lo maneja.)
    // ==============================================
    // El formulario ahora es funcional usando el atributo 'action' del HTML.

});