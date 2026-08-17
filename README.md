<div align="center">
  <img src="assets/img/logo-mark.png" alt="Santiago Pérez" width="72"><br><br>

  # Santiago Pérez — Portfolio

  Desarrollador Web Frontend — landing pages, sitios corporativos y aplicaciones web

  ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
  ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
  ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
  ![No build step](https://img.shields.io/badge/build_step-none-9184d9?style=flat-square)
  ![Bilingual](https://img.shields.io/badge/idioma-ES%20%2F%20EN-9184d9?style=flat-square)
</div>

<br>

## Índice

- [Sobre el proyecto](#sobre-el-proyecto)
- [Estructura](#estructura)
- [Desarrollo local](#desarrollo-local)
- [Idioma (ES/EN)](#idioma-esen)
- [Formulario de contacto](#formulario-de-contacto)
- [Créditos](#créditos)
- [Despliegue](#despliegue)
- [Contacto](#contacto)

## Sobre el proyecto

Landing de una sola página que presenta proyectos, stack, formación, servicios y forma de trabajo. Bilingüe (ES/EN) y sin frameworks ni proceso de build: HTML, CSS y JavaScript planos, servidos tal cual.

`Hero` · `Proyectos` · `Stack` · `Formación` · `Sobre mí` · `Servicios` · `Proceso` · `Contacto`

## Estructura

```
.
├── index.html                # Página única
├── css/
│   └── styles.css            # Tokens de diseño + estilos de todos los componentes
├── js/
│   └── main.js                # Idioma, preloader, scroll-reveal, scroll-spy del nav
├── assets/
│   ├── img/                   # Logo, foto de perfil, capturas de proyectos
│   │   └── projects/
│   └── docs/                   # Certificados
└── README.md
```

## Desarrollo local

No requiere instalación ni dependencias. Alcanza con abrir `index.html` en el navegador, o servirlo con cualquier servidor estático:

```bash
python -m http.server 8000
# → http://localhost:8000
```

## Idioma (ES/EN)

El botón **ES / EN** del header alterna el atributo `data-lang` en `<html>` y persiste la preferencia en `localStorage`. Todo el texto bilingüe vive en pares `<span data-l="es">` / `<span data-l="en">` dentro del mismo HTML — sin páginas ni rutas duplicadas.

## Formulario de contacto

Envía por [FormSubmit](https://formsubmit.co) directo a mi email, sin backend propio.

## Créditos

| Recurso | Uso |
|---|---|
| [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts) | Tipografía |
| [Phosphor Icons](https://phosphoricons.com) | Iconografía de UI |
| [Simple Icons](https://simpleicons.org) | Logos de tecnologías en la sección Stack |

## Despliegue

Sitio 100% estático — se publica directamente en GitHub Pages, Vercel o Netlify sin ningún paso de build.

## Contacto

| | |
|---|---|
| GitHub | [github.com/SantiagoP-1](https://github.com/SantiagoP-1) |
| LinkedIn | [linkedin.com/in/santiago-perez--](https://www.linkedin.com/in/santiago-perez--/) |
| Email | [saantiiago50@gmail.com](mailto:saantiiago50@gmail.com) |
| Ubicación | Balcarce, Buenos Aires · Argentina |
