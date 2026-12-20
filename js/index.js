(() => {

    // MENÚ HAMBURGUESA (móvil)

    const header = document.querySelector(`.Header`)
    const menuButton = header.querySelector(`.Header-menu`)
    const menuLinks = header.querySelectorAll(`.Header-nav .Header-link`)

    // Cierra el menú y deja los aria como al principio
    const menuClose = () => {
        header.classList.remove(`isActive`)
        menuButton.setAttribute(`aria-expanded`, `false`)
        menuButton.setAttribute(`aria-label`, `Abrir menú`)
    }

    // Abre o cierra el menú al pulsar la hamburguesa
    const handleMenuClick = () => {

        const isOpen = header.classList.toggle(`isActive`)

        menuButton.setAttribute(`aria-expanded`, isOpen)

        if( isOpen ){
            menuButton.setAttribute(`aria-label`, `Cerrar menú`)
        } else {
            menuButton.setAttribute(`aria-label`, `Abrir menú`)
        }

    }

    // Al elegir un enlace, se cierra el menú
    const handleMenuLinkClick = () => {
        menuClose()
    }

    menuButton.addEventListener(`click`, handleMenuClick)

    menuLinks.forEach((menuLink) => {
        menuLink.addEventListener(`click`, handleMenuLinkClick)
    })


    // CARRUSEL

    const carousel = document.querySelector(`.ProjectCarousel`)

    // En los html de project no hay carrusel y daba error, con esto lo soluciono
    if( carousel ){

        let slideActive = 0

        const slides = carousel.querySelectorAll(`.ProjectCarousel-slide`)
        const slideImgs = carousel.querySelectorAll(`.ProjectCarousel-img`)
        const slideInfos = carousel.querySelectorAll(`.ProjectCarousel-info`)
        const buttonLeft = carousel.querySelector(`.button-left`)
        const buttonRight = carousel.querySelector(`.button-right`)

        const pageActual = carousel.querySelector(`.button-page-actual`)

        // Activa la slide actual (imagen y texto) y actualiza el contador
        const slideVisible = () => {
            slides.forEach((slide, i) => {
                slide.classList.remove(`isActive`)
                slideImgs[i].classList.remove(`isActive`)
                slideInfos[i].classList.remove(`isActive`)
            })
            slides[slideActive].classList.add(`isActive`)
            slideImgs[slideActive].classList.add(`isActive`)
            slideInfos[slideActive].classList.add(`isActive`)

            // Paginación automática: se pasa a string para añadir un 0 delante (01, 02, 03)
            pageActual.textContent = String(slideActive + 1).padStart(2, `0`)
        }

        // Siguiente slide; desde la última vuelve a la primera
        const handleNextClick = () => {

            slideActive++

            if( slideActive >= slides.length ){
                slideActive = 0
            }

            slideVisible()

        }

        // Slide anterior; desde la primera salta a la última
        const handlePrevClick = () => {

            slideActive--

            if( slideActive < 0 ){
                slideActive = slides.length - 1
            }

            slideVisible()

        }

        // Al volver desde un proyecto (index.html#id-del-proyecto) se abre su slide.
        // Se hace antes del primer pintado para que la view transition
        // lleve la imagen a su slide visible y no haya salto.
        const slideFromHash = [...slides].findIndex((slide) => `#${slide.id}` === location.hash)

        if( slideFromHash !== -1 ){
            slideActive = slideFromHash
            slideVisible()
        }

        buttonRight.addEventListener(`click`, handleNextClick)
        buttonLeft.addEventListener(`click`, handlePrevClick)

    }


    // COPIAR EMAIL

    const botonCopiar = document.querySelector(`.Contact-emailButton`)

    // En los html de project no hay botón de copiar contacto y daba error, con esto lo soluciono
    if( botonCopiar ){

        // El email se lee del HTML
        const emailText = document.querySelector(`.Contact-emailText`)
        const textoOriginal = botonCopiar.textContent

        // Vuelve al texto original a los 2,5 segundos
        const restaurarTexto = () => {
            botonCopiar.textContent = textoOriginal
        }

        // Copia el email y avisa en el propio botón
        const copyEmail = () => {
            navigator.clipboard.writeText(emailText.textContent.trim())
                .then(() => {
                    botonCopiar.textContent = `Copiado!`
                })
                .catch(() => {
                    botonCopiar.textContent = `Error al copiar`
                })
                .finally(() => {
                    setTimeout(restaurarTexto, 2500)
                })
        }

        botonCopiar.addEventListener(`click`, copyEmail)

    }


    // FORMULARIO DE CONTACTO

    const form = document.querySelector(`.ContactForm`)

    // En los html de project no hay formulario
    if( form ){

        const nameInput = form.querySelector(`#name`)
        const emailInput = form.querySelector(`#email`)
        const messageInput = form.querySelector(`#message`)
        const formMessage = form.querySelector(`.ContactForm-message`)

        // Escribe el aviso debajo del botón; en rojo si es un error
        const showMessage = (text, isError) => {
            formMessage.textContent = text
            formMessage.classList.toggle(`isError`, isError)
        }

        // Comprueba los campos y envía sin recargar la página
        const handleFormSubmit = (e) => {

            e.preventDefault()

            const name = nameInput.value.trim()
            const email = emailInput.value.trim()
            const message = messageInput.value.trim()

            if( name === `` || email === `` || message === `` ){
                showMessage(`Rellena nombre, email y mensaje.`, true)
                return
            }

            if( !emailInput.checkValidity() ){
                showMessage(`Escribe un email válido.`, true)
                return
            }

            showMessage(`Enviando…`, false)

            // Envío a Formspree sin recargar la página
            fetch(form.action, {
                method: `POST`,
                body: new FormData(form),
                headers: { Accept: `application/json` }
            })
                .then((response) => {
                    if( !response.ok ){
                        throw new Error()
                    }
                    showMessage(`¡Mensaje enviado! Te responderé pronto.`, false)
                    form.reset()
                })
                .catch(() => {
                    showMessage(`No se ha podido enviar. Prueba otra vez o escríbeme al email.`, true)
                })

        }

        form.addEventListener(`submit`, handleFormSubmit)

    }


    // VÍDEOS (se pausan cuando no están en pantalla)

    const videos = document.querySelectorAll(`video.Services-img, video.InspoPanel-projectArt`)

    // En los html de project no hay vídeos
    if( videos.length > 0 ){

        const reduceMotion = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches

        // Con "reducir movimiento" activado los vídeos se quedan parados
        if( reduceMotion ){

            videos.forEach((video) => {
                video.removeAttribute(`autoplay`)
                video.pause()
            })

        } else {

            // Reproduce el vídeo al entrar en pantalla y lo pausa al salir
            const handleVideoVisibility = (entries) => {
                entries.forEach((entry) => {
                    if( entry.isIntersecting ){
                        // Si el navegador bloquea el play, el vídeo se queda parado sin dar error
                        entry.target.play().catch(() => {})
                    } else {
                        entry.target.pause()
                    }
                })
            }

            const videoObserver = new IntersectionObserver(handleVideoVisibility, { threshold: 0.1 })

            videos.forEach((video) => {
                videoObserver.observe(video)
            })

        }

    }


    // RELOJ DEL FOOTER (hora local de Madrid)

    const footerClock = document.querySelector(`.Footer-local`)

    // En los html de project no hay reloj
    if( footerClock ){

        // Siempre la hora de Madrid, aunque quien visite la web esté en otro país
        const madridTime = new Intl.DateTimeFormat(`es-ES`, {
            timeZone: `Europe/Madrid`,
            hour: `2-digit`,
            minute: `2-digit`
        })

        // Escribe "Madrid · HH:MM"
        const updateClock = () => {
            footerClock.textContent = `Madrid · ${madridTime.format(new Date())}`
        }

        updateClock()

        // Se comprueba cada segundo para que el minuto cambie a tiempo
        setInterval(updateClock, 1000)

    }

})()
