# Implementación del frontend

Este documento resume la organización actual de la aplicación React de Gas El Volcán y sus límites funcionales.

## Rutas

| Ruta | Vista | Acceso |
|---|---|---|
| `/` | Tienda pública | Público |
| `/productos` | Catálogo completo | Público |
| `/productos/:id` | Detalle de producto | Público |
| `/categorias/:slug` | Productos por categoría | Público |
| `/ofertas`, `/nosotros`, `/blog`, `/blog/:slug` | Páginas informativas provisionales | Público |
| `/contacto` | Página de contacto | Público |
| `/login`, `/registro` | Acceso y registro | Solo sin sesión |
| `/checkout`, `/checkout/exito`, `/checkout/error` | Checkout provisional | `CLIENTE` o `ADMIN` |
| `/admin` | Panel de administración | `ADMIN` o `VENDEDOR` |
| `/admin/productos`, `/admin/productos/nuevo`, `/admin/productos/:id/editar`, `/admin/usuarios` | Administración | `ADMIN` |
| `/admin/pedidos` | Pedidos | `ADMIN` o `VENDEDOR` |
| `/403` | Acceso denegado | Autenticado |
| `*` | Página no encontrada | Público |

El router está en `src/app/App.jsx` y usa `BrowserRouter` con un `basename` derivado de `import.meta.env.BASE_URL`. Para que las rutas directas funcionen en GitHub Pages, el build copia `dist/index.html` a `dist/404.html`.

## Organización

```
src/
├── app/                 # Composición, rutas, layouts, guardas y páginas de error
├── config/              # Variables de entorno de la API
├── features/
│   ├── store/           # Portada, catálogo, páginas informativas y cuenta
│   ├── cart/            # Carrito lateral
│   ├── checkout/        # Checkout provisional y estados de pago
│   ├── search/          # Buscador modal
│   ├── auth/            # Formularios, validación y contexto de sesión
│   └── admin/           # Panel, formulario y listado administrativo
├── shared/              # Iconos SVG, hook de diálogos y estilos base
├── services/            # API, autenticación, adaptadores, formato y tipos
├── data/                # Catálogo inicial y persistencia local
└── tests/               # Pruebas unitarias
```

`App` conserva el estado compartido del catálogo y el carrito. `StoreLayout` compone la tienda y controla sus modales; `AdminLayout` compone la administración y filtra su navegación según el rol. `ProtectedRoute` resuelve la sesión antes de renderizar una ruta privada.

## Autenticación y roles

- `AuthProvider` intenta renovar la sesión al montar mediante `POST /api/v1/auth/refresh`.
- El access token se guarda en memoria; el refresh token vive en la cookie `HttpOnly` `gas_refresh`.
- El refresh se comparte con un singleton de módulo para evitar dos rotaciones simultáneas de la cookie.
- Tras el login o registro, el usuario se guarda en el contexto y la aplicación redirige a `state.from` o al inicio de su rol.
- Sin sesión, una ruta protegida redirige a `/login`; con un rol no permitido, redirige a `/403`.
- El menú de tienda y el panel administrativo muestran solo las opciones disponibles para el rol.
- Los roles de la API son `ADMIN`, `VENDEDOR` y `CLIENTE`.

## Interfaz y accesibilidad

- Los botones y controles comparten estilos en `src/shared/styles/base.css`: primario, secundario, peligro, enlace, deshabilitado y foco visible.
- Los iconos son SVG locales de `shared/components/Icon.jsx`; no se agregaron dependencias de iconos.
- El menú móvil se cierra al navegar y la barra de navegación colapsa en tablet y móvil.
- Carrito, búsqueda y checkout usan un hook común (`useDialog`) con cierre con Escape, bloqueo del scroll de fondo, foco inicial y contención del foco.
- Las preguntas frecuentes se implementaron como acordeón real con `aria-expanded` y `aria-controls`.
- Los métodos de pago disponibles son tarjeta de débito o crédito, transferencia bancaria y pago contra entrega.
- Se revisaron anchos de 360 px, 768 px y 1280 px sin desbordamiento horizontal.

## Persistencia y límites

- El catálogo mock y el carrito se guardan en `localStorage` con las claves `gas-el-volcan-products-v2` y `gas-el-volcan-cart-v2`.
- Las fotografías subidas se convierten a `data:` y también quedan en el almacenamiento local del navegador.
- En `VITE_API_MODE=real`, el catálogo y la sesión se obtienen del backend y el catálogo no se persiste.
- En `VITE_API_MODE=mock` no hay autenticación: las rutas protegidas redirigen a `/login` y el formulario indica que se necesita el modo real.
- La protección de rutas es una defensa de interfaz. La autorización efectiva la aplica el backend en cada endpoint.
- Los pedidos, el stock, el CRUD de usuarios y el contacto por API siguen pendientes.
- El checkout no procesa pagos reales y no envía datos de tarjeta a un servidor.
- Los datos locales no se comparten entre navegadores, dispositivos ni visitantes del sitio.

## Páginas heredadas

`legacy/`, `assets/` y `src/output.css` pertenecen a la versión HTML anterior y no están conectados al flujo Vite actual. No se editan ni se eliminan sin una petición explícita. La aplicación React usa las imágenes de `public/assets/images/` mediante `import.meta.env.BASE_URL`.

## Verificaciones

- `npm run lint`: correcto, sin errores ni warnings.
- `npm run format:check`: correcto.
- `npm run build`: compilación de producción correcta, con chunks lazy y `dist/404.html`.
- `npm run test:evaluacion`: 36 pruebas unitarias aprobadas.
- Cobertura: 39.25% statements, 29.06% branches, 45.89% functions y 39.15% lines.
- Verificación manual con backend real: login por rol, refresh al recargar, logout, rutas protegidas y redirección segura tras el login.
