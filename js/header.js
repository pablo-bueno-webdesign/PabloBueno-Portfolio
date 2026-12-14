// MENÚ HAMBURGUESA (móvil)

const header = document.querySelector('.Header');
const menuButton = document.querySelector('.Header-menu');

if (header && menuButton) {
    menuButton.addEventListener('click', () => {
        const isOpen = header.classList.toggle('isActive');
        menuButton.setAttribute('aria-expanded', isOpen);
        menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    // Al elegir un enlace, cerramos el menú
    document.querySelectorAll('.Header-nav .Header-link').forEach((link) => {
        link.addEventListener('click', () => {
            header.classList.remove('isActive');
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.setAttribute('aria-label', 'Abrir menú');
        });
    });
}
