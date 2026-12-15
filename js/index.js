// CARRUSEL

let slideActive = 0

const carousel = document.querySelector(`.ProjectCarousel`)
const slide = carousel.querySelectorAll(`.Project-slide`)
const buttonLeft = carousel.querySelector(`.button-left`)
const buttonRight = carousel.querySelector(`.button-right`)

const pageActual = carousel.querySelector(`.button-page-actual`)
const pageMax = carousel.querySelector(`.button-page-max`)

const slideVisible = () => {
    slide.forEach((v , i) => {
        slide[i].classList.remove(`isActive`)
    })
    slide[slideActive].classList.add(`isActive`)

    /* Paginación automatica - Se añade un string para  */
    pageActual.innerHTML = String(slideActive + 1).padStart(2, `0`)
}

buttonRight.addEventListener(`click`, (e) => {

    slideActive++

    if( slideActive >= slide.length ){
        slideActive = 0
    }

    slideVisible()

    
})

buttonLeft.addEventListener(`click`, (e) => {

    slideActive--

    if( slideActive < 0 ){
        slideActive = slide.length - 1
    }

    slideVisible()

})