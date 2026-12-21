/*
 * Descripción: interacciones de la web. Se carga en la portada y en las tres páginas de proyecto;
 *              cada bloque comprueba antes que sus elementos existen en la página.
 * Estructura:
 *      - Menú hamburguesa (móvil)
 *      - Carrusel de proyectos
 *      - Copiar email
 *      - Formulario de contacto
 *      - Reloj del footer
 *      - IntersectionObserver
 */

"use strict";

// Todo dentro de una función que se ejecuta sola, para no dejar variables sueltas en la página
(() => {

    // MENÚ HAMBURGUESA (móvil)

    // Header de la página, que recibe la clase isActive cuando el menú está abierto
    const header = document.querySelector(`.Header`)
    // Botón hamburguesa que abre y cierra el menú
    const menuButton = header.querySelector(`.Header-menu`)
    // Enlaces del menú desplegable
    const menuLinks = header.querySelectorAll(`.Header-nav .Header-link`)

    /**
     * Cierra el menú y deja los aria como al principio
     * @return {undefined}     No tiene return
     */
    const menuClose = () => {
        header.classList.remove(`isActive`)
        menuButton.setAttribute(`aria-expanded`, `false`)
        menuButton.setAttribute(`aria-label`, `Abrir menú`)
    }

    /**
     * Abre o cierra el menú al pulsar la hamburguesa y cambia los aria
     * para que los lectores de pantalla sepan si está abierto
     * @return {undefined}     No tiene return
     */
    const handleMenuClick = () => {

        // true si después del clic el menú queda abierto
        const isOpen = header.classList.toggle(`isActive`)

        menuButton.setAttribute(`aria-expanded`, isOpen)

        if( isOpen ){
            menuButton.setAttribute(`aria-label`, `Cerrar menú`)
        } else {
            menuButton.setAttribute(`aria-label`, `Abrir menú`)
        }

    }

    /**
     * Al elegir un enlace, se cierra el menú para que se vea la sección a la que se va
     * @return {undefined}     No tiene return
     */
    const handleMenuLinkClick = () => {
        menuClose()
    }

    // Clic en el botón hamburguesa: abre o cierra el menú
    menuButton.addEventListener(`click`, handleMenuClick)

    menuLinks.forEach((menuLink) => {
        // Clic en cada enlace del menú: cierra el menú
        menuLink.addEventListener(`click`, handleMenuLinkClick)
    })


    // CARRUSEL

    // Contenedor del carrusel de proyectos
    const carousel = document.querySelector(`.ProjectCarousel`)

    // En los html de project no hay carrusel y daba error, con esto lo soluciono
    if( carousel ){

        // Posición de la slide que se ve ahora (empieza en la primera)
        let slideActive = 0

        // Slides del carrusel, una por proyecto
        const slides = carousel.querySelectorAll(`.ProjectCarousel-slide`)
        // Imagen de cada slide, que se anima por separado
        const slideImgs = carousel.querySelectorAll(`.ProjectCarousel-img`)
        // Caja de texto de cada slide, que entra con retraso
        const slideInfos = carousel.querySelectorAll(`.ProjectCarousel-info`)
        // Flecha izquierda: proyecto anterior
        const buttonLeft = carousel.querySelector(`.button-left`)
        // Flecha derecha: proyecto siguiente
        const buttonRight = carousel.querySelector(`.button-right`)

        // Número de la slide actual en el contador (01, 02, 03)
        const pageActual = carousel.querySelector(`.button-page-actual`)

        /**
         * Activa la slide actual (imagen y texto) y actualiza el contador;
         * antes quita isActive a todas para que solo se vea una
         * @return {undefined}     No tiene return
         */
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

        /**
         * Siguiente slide; desde la última vuelve a la primera para que el carrusel no se acabe
         * @return {undefined}     No tiene return
         */
        const handleNextClick = () => {

            slideActive++

            if( slideActive >= slides.length ){
                slideActive = 0
            }

            slideVisible()

        }

        /**
         * Slide anterior; desde la primera salta a la última
         * @return {undefined}     No tiene return
         */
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
        // Posición de la slide cuyo id coincide con el de la dirección (-1 si no hay ninguna)
        const slideFromHash = [...slides].findIndex((slide) => `#${slide.id}` === location.hash)

        if( slideFromHash !== -1 ){
            slideActive = slideFromHash
            slideVisible()
        }

        // Clic en la flecha derecha del carrusel: pasa a la siguiente slide
        buttonRight.addEventListener(`click`, handleNextClick)
        // Clic en la flecha izquierda del carrusel: vuelve a la slide anterior
        buttonLeft.addEventListener(`click`, handlePrevClick)

    }


    // COPIAR EMAIL

    // Botón "Copiar" que está junto al email
    const botonCopiar = document.querySelector(`.Contact-emailButton`)

    // En los html de project no hay botón de copiar contacto y daba error, con esto lo soluciono
    if( botonCopiar ){

        // El email se lee del HTML
        const emailText = document.querySelector(`.Contact-emailText`)
        // Texto del botón antes de pulsarlo, para poder volver a él
        const textoOriginal = botonCopiar.textContent

        /**
         * Vuelve al texto original a los 2,5 segundos, para que el aviso no se quede para siempre
         * @return {undefined}     No tiene return
         */
        const restaurarTexto = () => {
            botonCopiar.textContent = textoOriginal
        }

        /**
         * Copia el email y avisa en el propio botón, sin abrir ninguna ventana
         * @return {undefined}     No tiene return
         */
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

        // Clic en el botón "Copiar": copia el email al portapapeles
        botonCopiar.addEventListener(`click`, copyEmail)

    }


    // FORMULARIO DE CONTACTO

    // Formulario de contacto
    const form = document.querySelector(`.ContactForm`)

    // En los html de project no hay formulario
    if( form ){

        // Campo del nombre
        const nameInput = form.querySelector(`#name`)
        // Campo del email
        const emailInput = form.querySelector(`#email`)
        // Campo del mensaje
        const messageInput = form.querySelector(`#message`)
        // Texto de aviso debajo del botón (con aria-live para los lectores de pantalla)
        const formMessage = form.querySelector(`.ContactForm-message`)

        /**
         * Escribe el aviso debajo del botón; en rojo si es un error
         * @param  {string}  text      Texto que se muestra
         * @param  {boolean} isError   true si es un error, para pintarlo en color acento
         * @return {undefined}         No tiene return
         */
        const showMessage = (text, isError) => {
            formMessage.textContent = text
            formMessage.classList.toggle(`isError`, isError)
        }

        /**
         * Comprueba los campos y envía sin recargar la página, para que no se pierda la posición del scroll
         * @param  {SubmitEvent} e     Evento de envío del formulario
         * @return {undefined}         No tiene return
         */
        const handleFormSubmit = (e) => {

            e.preventDefault()

            // Valores sin espacios al principio ni al final, para que un campo con solo espacios cuente como vacío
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

            /**
             * Envía el formulario a Formspree sin recargar la página
             * @param  {string}   form.action   URL de Formspree, sale del atributo action del form
             * @param  {Object}   opciones      method POST, body con FormData del formulario y cabecera Accept JSON
             * @return {Promise<Response>}      Respuesta de Formspree; si no es ok se muestra el mensaje de error
             */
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

        // Envío del formulario: valida los campos y lo manda a Formspree
        form.addEventListener(`submit`, handleFormSubmit)

    }


    // RELOJ DEL FOOTER (hora local de Madrid)

    // Texto del footer donde se escribe la hora
    const footerClock = document.querySelector(`.Footer-local`)

    // Solo para el index, en las páginas de proyecto no existe
    if( footerClock ){

        // Siempre la hora de Madrid, aunque quien visite la web esté en otro país
        const madridTime = new Intl.DateTimeFormat(`es-ES`, {
            timeZone: `Europe/Madrid`,
            hour: `2-digit`,
            minute: `2-digit`
        })

        /**
         * Escribe "Madrid · HH:MM"
         * @return {undefined}     No tiene return
         */
        const updateClock = () => {
            footerClock.textContent = `Madrid · ${madridTime.format(new Date())}`
        }

        updateClock()

        // Se comprueba cada segundo para que el minuto cambie a tiempo
        setInterval(updateClock, 1000)

    }

    // INTERSECTION OBSERVER
    // Vigila los vídeos y las imágenes y avisa cuando entran o salen de la pantalla.
    // Hace dos cosas:
    //  1. Vídeos: se reproducen solo mientras se ven, para no gastar batería, CPU ni datos
    //     con vídeos que nadie está mirando (con autoplay empezarían todos a la vez al cargar).
    //  2. Aparición: en los navegadores que no tienen animation-timeline: view() (el CSS
    //     no puede animar con el scroll) las imágenes aparecen con un fundido al entrar.

    // Vídeos de servicios y vídeos e imágenes del panel de inspiración, más la foto de perfil
    const observedItems = document.querySelectorAll(`.Services-img, .InspoPanel-projectArt, .AboutPage-photo`)

    // Se pone if porque en el html de proyectos no se encuentran estos elementos y asi evitamos problemas
    if( observedItems.length > 0 ){

        // true si el usuario tiene activado "reducir movimiento" en su sistema
        const reduceMotion = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches

        // true si el CSS ya anima la aparición con el scroll; entonces el JS no tiene que hacerlo
        const cssReveal = CSS.supports(`animation-timeline: view()`)

        // El fundido lo hace el JS solo si el CSS no puede y no hay "reducir movimiento"
        const jsReveal = !cssReveal && !reduceMotion

        // Con "reducir movimiento" los vídeos se quedan parados desde el principio
        if( reduceMotion ){
            observedItems.forEach((item) => {
                if( item.tagName === `VIDEO` ){
                    item.removeAttribute(`autoplay`)
                    item.pause()
                }
            })
        }

        /**
         * Se ejecuta cada vez que alguno de los elementos vigilados entra o sale de la pantalla
         * @param  {IntersectionObserverEntry[]} entries    Elementos que han cambiado (uno o varios a la vez)
         * @param  {IntersectionObserver}        observer   El propio observador, para dejar de vigilar
         * @return {undefined}                              No tiene return
         */
        const handleVisibility = (entries, observer) => {
            entries.forEach((entry) => {

                // El elemento (vídeo o imagen) que ha cambiado
                const item = entry.target
                // true si es un vídeo
                const isVideo = item.tagName === `VIDEO`

                // 1. Vídeos: play al entrar, pausa al salir (salvo con "reducir movimiento")
                if( isVideo && !reduceMotion ){
                    if( entry.isIntersecting ){
                        // Si el navegador bloquea el play, el vídeo se queda parado sin dar error
                        item.play().catch(() => {})
                    } else {
                        item.pause()
                    }
                }

                // 2. Aparición: al entrar se marca como visible y el CSS hace el fundido
                if( jsReveal && entry.isIntersecting ){
                    item.classList.add(`isVisible`)

                    // Una imagen solo tiene que aparecer una vez: se deja de vigilar.
                    // Los vídeos se siguen vigilando para poder pausarlos al salir.
                    if( !isVideo ){
                        observer.unobserve(item)
                    }
                }

            })
        }

        // Observador: avisa cuando se ve al menos el 10 % del elemento (threshold: 0.1)
        const observer = new IntersectionObserver(handleVisibility, { threshold: 0.1 })

        observedItems.forEach((item) => {

            // Se ocultan desde el JS y no desde el CSS: si el JS fallara, las imágenes seguirían viéndose
            if( jsReveal ){
                item.classList.add(`isReveal`)
            }

            // Hay que vigilar si es un vídeo (para play/pausa) o si el JS hace la aparición
            if( item.tagName === `VIDEO` || jsReveal ){
                observer.observe(item)
            }

        })

    }

})()
