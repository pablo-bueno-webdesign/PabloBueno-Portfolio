// MENÚ HAMBURGUESA (móvil)
// Al pulsar el botón añadimos/quitamos la clase .is-open en el header;
// el CSS se encarga de mostrar el menú y de convertir las 2 líneas en una X.

const header = document.querySelector('.Header');
const menuButton = document.querySelector('.Header-menu');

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

// Lazy load de vídeos: los <video> no admiten loading="lazy",
// así que asignamos el src (guardado en data-src) cuando se acercan al viewport.
const lazyVideos = document.querySelectorAll('video[data-src]');

const videoObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const video = entry.target;
        video.src = video.dataset.src;
        video.removeAttribute('data-src');
        video.play().catch(() => {});
        observer.unobserve(video);
    });
}, { rootMargin: '200px 0px' });

lazyVideos.forEach((video) => videoObserver.observe(video));
