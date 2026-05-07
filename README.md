# Moonkey · Sitio web

Sitio one-page para **Moonkey**, estudio de diseño gráfico, UX/UI y tráfico digital.
Hecho en HTML, CSS y JS puros — sin dependencias, sin build step.

## Estructura

```
.
├── index.html   # Contenido y secciones
├── styles.css   # Sistema visual completo
└── script.js    # Menú móvil, reveal en scroll y validación de form
```

## Cómo verlo en local

Abre `index.html` directamente en el navegador, o sirve la carpeta:

```bash
python3 -m http.server 8000
# luego: http://localhost:8000
```

## Secciones

1. **Hero** — propuesta de valor + métricas clave
2. **Servicios** — diseño web, UX/UI, branding, ads, funnels, dirección creativa
3. **Trabajo** — portafolio destacado
4. **Proceso** — 5 pasos honestos
5. **Sobre mí** — perfil y stack
6. **Contacto** — formulario con validación

## Notas de UX/UI

- Tipografías: *Instrument Serif* (display) + *Space Grotesk* (texto).
- Paleta dark con dorado luna como acento.
- `prefers-reduced-motion` respetado.
- 100% responsive (breakpoints en 980px y 720px).
- Navegación sticky con menú hamburguesa móvil.
- Animaciones de aparición vía `IntersectionObserver`.

## Pendientes sugeridos

- Conectar el formulario a un backend (Formspree, Netlify Forms o endpoint propio).
- Reemplazar las composiciones placeholder del portafolio con piezas reales.
- Añadir favicon y OG image.
