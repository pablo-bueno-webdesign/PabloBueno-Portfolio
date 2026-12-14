// CARRUSEL

let slideActive = 0

const carousel = document.querySelector(`.ProjectCarousel`)
const slide = carousel.querySelectorAll(`.Project-slide`)
const buttonLeft = carousel.querySelector(`.button-left`)
const buttonRight = carousel.querySelector(`.button-right`)

const slideVisible = () => {
    slide.forEach((v , i) => {
        slide[i].classList.remove(`isActive`)
    })
    slide[slideActive].classList.add(`isActive`)
}

buttonRight.addEventListener(`click`, (e) => {

    slideActive++

    if( slideActive > 2 ){
        slideActive = 0
    }

    slideVisible()
})

buttonLeft.addEventListener(`click`, (e) => {

    slideActive--

    if( slideActive < 0 ){
        slideActive = 2
    }

    slideVisible()
})