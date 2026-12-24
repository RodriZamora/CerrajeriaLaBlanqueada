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

## Ramas y deploy

| Rama      | Entorno     | Dónde                                      | Cómo se publica                         |
|-----------|-------------|--------------------------------------------|-----------------------------------------|
| `main`    | Producción  | https://cerrajerialablanqueada.uy (cPanel) | GitHub Actions → FTP a `public_html`    |
| `testing` | Pruebas     | https://<proyecto>.pages.dev (Cloudflare)  | Cloudflare Pages, automático en cada push |

Flujo: trabajar en `testing` → revisar en la URL de Cloudflare → Pull Request `testing` → `main` → se publica solo en cPanel.

- Workflow de producción: `.github/workflows/deploy-produccion.yml` (requiere los secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`).
- Cloudflare Pages: production branch `testing`, framework Vite, build `npm run build`, output `dist`.
- `public/_headers` marca el sitio de testing como `noindex` (cPanel lo ignora).
