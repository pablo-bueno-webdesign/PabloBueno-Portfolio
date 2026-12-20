# Pablo Bueno — Portfolio

Portfolio web de Pablo Bueno, diseñador digital y web. Presenta proyectos, servicios, referencias visuales, experiencia y vías de contacto.

![Portada del portfolio](assets/readme/home.png)

## Contenido

- **Inicio:** hero con logotipo, presentación breve e indicación de scroll.
- **Proyectos:** slider con Music Wave Mag, Real Federación Española de Rugby y el videoclip «Dónde Estás». Cada proyecto tiene su propia página de detalle con descripción, ficha y galería.
- **Servicios:** diseño web y diseño gráfico digital.
- **Inspiración:** selección de proyectos, estudios y artistas.
- **Sobre mí:** perfil, experiencia, formación y habilidades.
- **Contacto:** correo copiable, redes sociales y formulario visual.

El diseño es responsive, con versión de escritorio y móvil (incluido menú desplegable).

![Carrusel de proyectos](assets/readme/proyectos.jpg)

<table>
  <tr>
    <td width="50%"><img src="assets/readme/sobre-mi.jpg" alt="Sección Sobre mí"></td>
    <td width="50%"><img src="assets/readme/contacto.jpg" alt="Sección de contacto con formulario"></td>
  </tr>
  <tr>
    <td align="center"><sub>Sobre mí</sub></td>
    <td align="center"><sub>Contacto</sub></td>
  </tr>
</table>

![Página de proyecto](assets/readme/proyecto.png)

### Versión móvil

![Vistas en móvil: portada, carrusel y página de proyecto](assets/readme/movil.jpg)

## Tecnologías

Sitio estático construido con HTML, CSS y JavaScript, sin dependencias ni proceso de compilación. El diseño se ha trabajado previamente en [Figma](https://www.figma.com/design/rVKgWGUbZWkOwr3ZUzXlUq/CEI---PEC-03?node-id=0-1).

## Diseño

Los estilos se basan en variables CSS definidas en `:root` ([`css/index.css`](css/index.css)), de modo que colores, tipografías, tamaños y radios se cambian desde un solo sitio.

### Colores

![Paleta de colores](assets/readme/colores.png)

| | Token | Valor | Uso |
| :---: | --- | --- | --- |
| ![#F5F5F5](https://placehold.co/20x20/F5F5F5/F5F5F5.png) | `--bg-color` | `#F5F5F5` | Fondo de página |
| ![#FFFFFF](https://placehold.co/20x20/FFFFFF/FFFFFF.png) | `--white-primary` | `#FFFFFF` | Botones, bordes y textos sobre color |
| ![#020A12](https://placehold.co/20x20/020A12/020A12.png) | `--black-primary` | `#020A12` | Títulos y texto principal |
| ![#313131](https://placehold.co/20x20/313131/313131.png) | `--black-textBlock` | `#313131` | Bloques de texto |
| ![#555555](https://placehold.co/20x20/555555/555555.png) | `--black-secondary` | `#555555` | Textos secundarios |
| ![#A90000](https://placehold.co/20x20/A90000/A90000.png) | `--accent-color` | `#A90000` | Color de acento |
| — | `--white-primary-50` | `rgba(255,255,255,.5)` | Cajas con efecto cristal |

### Tipografía

![Tipografías Aspekta y Departure Mono](assets/readme/tipografia.png)

- **[Aspekta](https://github.com/ivodolenc/aspekta)** (`--font-sans`): fuente variable (100–900) para títulos y textos.
- **[Departure Mono](https://departuremono.com/)** (`--font-mono`): monoespaciada de estética pixel para etiquetas, botones y detalles.

Ambas se sirven en local desde `assets/fonts/` con licencia OFL.

### Escala y radios

![Escala tipográfica y radios de borde](assets/readme/escala.png)

## Estructura

```text
.
├── index.html
├── projects/
│   ├── donde-estas.html
│   ├── fed-rugby.html
│   └── music-wave-mag.html
├── css/
│   ├── reset.css
│   ├── index.css
│   ├── project.css
│   └── transitions.css
├── js/
│   └── index.js
└── assets/
    ├── fonts/
    ├── icons/
    ├── images/
    ├── logos/
    └── readme/      # imágenes de este README
```

## Uso

No requiere instalación: basta con abrir `index.html` en el navegador o servir la carpeta con cualquier servidor estático.