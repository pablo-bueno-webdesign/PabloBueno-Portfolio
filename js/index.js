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