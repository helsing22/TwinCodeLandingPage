# TwinCode — Landing Page

Landing page oficial de **TwinCode**, servicio de desarrollo web accesible para emprendedores, PyMEs y empresas en Cuba.

Sitio 100% estático: HTML + CSS + JavaScript vanilla, sin dependencias ni proceso de build.

## Estructura

```
├── index.html            # Página principal (9 secciones: Hero, Problema, Solución, Beneficios, Testimonios, Precios, FAQ, Contacto y Footer)
├── 404.html              # Página de error
├── assets/
│   ├── css/style.css     # Estilos del sitio
│   ├── js/main.js        # Menú móvil, contadores, formulario a WhatsApp, parallax
│   └── img/favicon.svg   # Favicon
├── robots.txt            # Reglas para buscadores
├── sitemap.xml           # Mapa del sitio
└── .gitignore
```

## Desarrollo local

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

No hace falta instalar nada: cualquier servidor estático sirve.

## Despliegue

GitHub Pages publica automáticamente la rama `main` (desde la raíz del repo):

https://helsing22.github.io/TwinCodeLandingPage/

## Características

- Sin frameworks: carga rápida y mantenible
- Formulario de contacto que abre WhatsApp con el mensaje prellenado (con honeypot anti-spam)
- SEO: Open Graph, Twitter Cards, canonical, sitemap, robots y datos estructurados (JSON-LD)
- Accesibilidad: skip-link, `aria-expanded` en el menú, cierre con ESC, `prefers-reduced-motion`, texto con contraste AA
- Contenido con métricas reales y precios en CUP

## Contacto

- WhatsApp: +53 56414536
- Correo: helsingrpp2@gmail.com
- Licencia: MIT (ver [LICENSE](LICENSE))
