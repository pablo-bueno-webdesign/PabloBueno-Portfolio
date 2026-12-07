// MARQUEE DEL PANEL DE INSPIRACIÓN

// Seleccion de las filas
document.querySelectorAll('.InspoPanel-row').forEach((row) => {

    // 2. Guardamos los proyectos que hay en la fila
    const projects = Array.from(row.children);

    // 3. Recorremos cada proyecto
    projects.forEach((project) => {

        // 4. Hacemos una copia del proyecto (con todo su contenido)
        const clone = project.cloneNode(true);

        // 5. Ocultamos la copia a los lectores de pantalla,
        clone.setAttribute('aria-hidden', 'true');
        // y la sacamos del orden de tabulación (es un enlace duplicado)
        clone.setAttribute('tabindex', '-1');

        // 6. Añadimos la copia al final de la fila
        row.appendChild(clone);
    });
});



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
