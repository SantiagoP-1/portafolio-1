# Santiago Pérez — Portfolio

Sitio personal de portfolio. Landing de una sola página, bilingüe (ES/EN), sin frameworks ni build step: HTML, CSS y JavaScript planos.

## Estructura

```
.
├── index.html              # Página única
├── css/
│   └── styles.css          # Tokens de diseño + estilos de todos los componentes
├── js/
│   └── main.js              # Idioma, preloader, scroll-reveal, scroll-spy del nav
├── assets/
│   ├── img/                 # Logo, foto de perfil, capturas de proyectos
│   │   └── projects/
│   └── docs/                 # Certificados
└── README.md
```

## Desarrollo local

No requiere instalación ni dependencias. Basta con abrir `index.html` en el navegador, o servirlo con cualquier servidor estático:

```bash
python -m http.server 8000
# http://localhost:8000
```

## Contenido

- **Idioma**: el botón ES/EN alterna el atributo `data-lang` en `<html>` y persiste la preferencia en `localStorage`. Todo el texto bilingüe vive en pares `<span data-l="es">` / `<span data-l="en">` dentro del mismo HTML.
- **Formulario de contacto**: envía por [FormSubmit](https://formsubmit.co) a `saantiiago50@gmail.com`, sin backend propio.
- **Iconos**: [Phosphor Icons](https://phosphoricons.com) (vía CDN) para iconografía UI, y [Simple Icons](https://simpleicons.org) (vía CDN) para los logos de tecnologías en la sección Stack.

## Despliegue

Sitio 100% estático — se puede publicar directamente en GitHub Pages, Vercel o Netlify sin ningún paso de build.
