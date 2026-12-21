# Cerrajería La Blanqueada

Sitio web de [cerrajerialablanqueada.uy](https://cerrajerialablanqueada.uy) — React 19 + Vite, sin frameworks de UI.

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera /dist
npm run preview   # sirve /dist localmente
```

## Estructura

```
src/
  data.js           ← teléfonos, horarios, servicios, fotos (editar acá)
  App.jsx           ← orden de las secciones
  App.css           ← estilos y paleta (variables al inicio)
  components/       ← Header, Hero, Services, Gallery, About, Reviews, Contact, Footer
public/
  trabajos/         ← fotos de trabajos (N-sm.webp miniatura, N.webp ampliada)
  robots.txt, sitemap.xml, google*.html
```

## Ramas y deploy (Cloudflare Pages)

| Rama      | Entorno     | URL                                         |
|-----------|-------------|---------------------------------------------|
| `main`    | Producción  | https://cerrajerialablanqueada.uy           |
| `testing` | Pruebas     | https://testing.<proyecto>.pages.dev  |

Flujo: trabajar en `testing` → revisar la URL de pruebas → merge (Pull Request) a `main` → se publica en producción.

Configuración en Cloudflare Pages: framework **Vite**, build command `npm run build`, output `dist`.
