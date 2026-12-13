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

// CARRUSEL

const carousel = document.querySelector(`.ProjectCarousel`)
const slide = carousel.querySelectorAll(`.Project-slide`)
const buttonLeft = carousel.querySelector(`.button-left`)
const buttonRight = carousel.querySelector(`.button-right`)

let slideActive = 0

console.log(slide)
console.log(buttonLeft)
console.log(buttonRight)

slide[0].classList.add(`isActive`)

buttonLeft.addEventListener(`click`, (e) => {
    console.log(`buttonLeft`)

})

buttonRight.addEventListener(`click`, (e) => {
    console.log(`buttonRight`)
})