# Pablo Bueno — Portfolio

Portfolio web de Pablo Bueno, diseñador digital y web. Presenta proyectos, servicios, referencias visuales, experiencia y vías de contacto.

![Portada del portfolio](assets/images/readme/home.png)

## Contenido

- **Inicio:** hero con logotipo, presentación breve e indicación de scroll.
- **Proyectos:** slider con Music Wave Mag, Real Federación Española de Rugby y el videoclip «Dónde Estás». Cada proyecto tiene su propia página de detalle con descripción, ficha y galería.
- **Servicios:** diseño web y diseño gráfico digital.
- **Inspiración:** selección de proyectos, estudios y artistas.
- **Sobre mí:** perfil, experiencia, formación y habilidades.
- **Contacto:** correo copiable, redes sociales y formulario visual.

El diseño es responsive, con versión de escritorio y móvil (incluido menú desplegable).

![Página de proyecto](assets/images/readme/proyecto.png)

## Tecnologías

Sitio estático construido con HTML, CSS y JavaScript, sin dependencias ni proceso de compilación. El diseño se ha trabajado previamente en [Figma](https://www.figma.com/design/rVKgWGUbZWkOwr3ZUzXlUq/CEI---PEC-03?node-id=0-1).

## Diseño

Los estilos se basan en variables CSS definidas en `:root` (`css/index.css`).

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg-color` | `#F5F5F5` | Fondo de página |
| `--white-primary` | `#FFFFFF` | Superficies y bordes tipo cristal |
| `--black-primary` | `#020A12` | Texto principal |
| `--accent-color` | `#A90000` | Color de acento |

- **Tipografías:** Aspekta (texto) y Departure Mono (detalles monoespaciados).
- **Radios de borde:** de 8px a 22px, más uno completo para elementos tipo píldora.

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
    └── logos/
```

## Uso

No requiere instalación: basta con abrir `index.html` en el navegador o servir la carpeta con cualquier servidor estático.