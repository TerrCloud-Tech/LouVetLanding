# LandingLouVet

Página pública de **LouVet — Diagnóstico y Ecografía Veterinaria**: presenta los servicios de la
veterinaria a los dueños de mascotas y lleva a agendar por WhatsApp.

> Esta página **no** muestra ni menciona el sistema interno de gestión de LouVet: es de uso
> exclusivo de la empresa.

Hecha con React, Vite, TypeScript y Tailwind CSS.

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # servidor de desarrollo (http://localhost:5173)
npm run build     # revisa tipos y genera la versión final en dist/
npm run preview   # sirve dist/ para revisarla antes de publicar
npm run lint      # revisa el código
```

## Páginas

- **Inicio** (`/`): portada, servicios, cómo agendar, horarios, galería de pacientes y contacto.
- **Servicios** (`/servicios`): el detalle de cada servicio, con un botón de WhatsApp que ya
  escribe el nombre del servicio en el mensaje. Cada servicio tiene su ancla, p. ej.
  `/servicios#ecografia`.

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| WhatsApp, correo, horarios y redes | `src/config/sitio.ts` |
| Servicios (nombre, descripción, ícono, si es a domicilio) | `src/data/servicios.ts` |
| Fotos y nombres de la galería de pacientes | `src/data/mascotas.ts` y `public/mascotas/` |
| Colores de marca | `src/index.css` (bloque `@theme`) |
| Logo | `public/marca/logo.webp` (con lema) y `public/marca/logo-compacto.webp` |
| Título y descripción para Google y redes | `index.html` |

### Colores

Salen del logo:

- `marca` `#1693A3`: turquesa, para adornos, íconos y textos grandes.
- `marca-700` `#0F7280`: turquesa oscuro, para botones y textos pequeños, porque el turquesa del
  logo no tiene contraste suficiente con texto blanco.
- `marca-oscuro` `#133563`: azul marino.

## Pendiente antes de publicar

- [ ] Enlace de la página de Facebook: en `src/config/sitio.ts` está vacío, y por eso se muestra
      solo el nombre, sin enlace.
- [ ] Confirmar qué nombre corresponde a cada foto de la galería y completar `nombre` en
      `src/data/mascotas.ts`. Mientras tanto, los nombres aparecen juntos en el texto de la sección.
- [ ] Que la veterinaria revise los textos de cada servicio en `src/data/servicios.ts`.
