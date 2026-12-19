// MENÚ HAMBURGUESA (móvil)

const header = document.querySelector(`.Header`)
const menuButton = header.querySelector(`.Header-menu`)
const menuLink = header.querySelectorAll(`.Header-nav .Header-link`)

const menuClose = () => {
    header.classList.remove(`isActive`)
    menuButton.setAttribute(`aria-expanded`, `false`)
    menuButton.setAttribute(`aria-label`, `Abrir menú`)
}

menuButton.addEventListener(`click`, (e) => {

    const isOpen = header.classList.toggle(`isActive`)

    menuButton.setAttribute(`aria-expanded`, isOpen)

    if( isOpen ){
        menuButton.setAttribute(`aria-label`, `Cerrar menú`)
    } else {
        menuButton.setAttribute(`aria-label`, `Abrir menú`)
    }

})

/* Al elegir un enlace, se cierra el menú */
menuLink.forEach((v , i) => {
    menuLink[i].addEventListener(`click`, (e) => {

        menuClose()

    })
})


// CARRUSEL

const carousel = document.querySelector(`.ProjectCarousel`)

/* En los html de project no hay carrusel y daba error, con esto lo soluciono */
if( carousel ){

    let slideActive = 0

    const slide = carousel.querySelectorAll(`.ProjectCarousel-slide`)
    const slideImg = carousel.querySelectorAll(`.ProjectCarousel-img`)
    const slideInfo = carousel.querySelectorAll(`.ProjectCarousel-info`)
    const buttonLeft = carousel.querySelector(`.button-left`)
    const buttonRight = carousel.querySelector(`.button-right`)

    const pageActual = carousel.querySelector(`.button-page-actual`)
    const pageMax = carousel.querySelector(`.button-page-max`)

    const slideVisible = () => {
        slide.forEach((v , i) => {
            slide[i].classList.remove(`isActive`)
            slideImg[i].classList.remove(`isActive`)
            slideInfo[i].classList.remove(`isActive`)
        })
        slide[slideActive].classList.add(`isActive`)
        slideImg[slideActive].classList.add(`isActive`)
        slideInfo[slideActive].classList.add(`isActive`)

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

}


// COPIAR EMAIL

const botonCopiar = document.querySelector(`.Contact-emailButton`)

/* En los html de project no hay botón de copiar contacto y daba error, con esto lo soluciono */
if( botonCopiar ){

    const email = `pbjpablo.1998@gmail.com`

    botonCopiar.addEventListener(`click`, (e) => {
        navigator.clipboard.writeText(email)
        botonCopiar.innerHTML = `Copiado!`
    })

}