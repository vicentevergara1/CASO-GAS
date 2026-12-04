# Gas El Volcán – Tienda online (Frontend)

Proyecto de la asignatura **DSY1104 – Desarrollo Fullstack II** (Examen Final Transversal; continúa la Evaluación Parcial 2).

Tienda online para la distribuidora de gas *Gas El Volcán*, implementada como SPA con **React 18 + Vite 5**, navegación con **React Router 6**, diseño responsivo con **Bootstrap 5** y pruebas unitarias con **Jasmine + Karma**.

> **Estado actual:** SPA con rutas reales y catálogo conectable al backend. Por defecto usa `VITE_API_MODE=mock` y `localStorage`. La autenticación, los roles, la protección de `/admin` y el checkout real siguen pendientes.

## Integrantes

| Nombre | GitHub |
|---|---|
| Vicente Vergara | [@vicentevergara1](https://github.com/vicentevergara1) |
| Juan Parra | [@juanalonsoparraverdejo](https://github.com/juanalonsoparraverdejo) |
| Benjamín Perez | [@Benja-ignacio](https://github.com/Benja-ignacio) |

## Enlaces

- Repositorio: https://github.com/vicentevergara1/CASO-GAS
- Sitio desplegado: workflow de GitHub Pages configurado; URL pendiente de verificación.

## Tecnologías

- [React 18](https://react.dev/) con componentes funcionales, props, `useState`, `useEffect`, `useMemo`, `lazy` y hooks propios.
- [React Router 6.30.6](https://reactrouter.com/) con `BrowserRouter`, rutas anidadas, layouts y `NavLink`.
- [Vite 5](https://vitejs.dev/) como bundler y servidor de desarrollo, con `strictPort`.
- [Bootstrap 5.3](https://getbootstrap.com/) para el diseño responsivo. Se importa solo el CSS; no se usa el JS de Bootstrap.
- [Jasmine](https://jasmine.github.io/) + [Karma](https://karma-runner.github.io/) + Karma Coverage para testing.
- [ESLint](https://eslint.org/) y [Prettier](https://prettier.io/) para análisis estático y formato.
- Chrome Headless para ejecutar las pruebas.
- `localStorage` para el catálogo mock, el carrito y las imágenes subidas.

No hay TypeScript, axios ni Testing Library instalados. Los tipos compartidos se documentan con JSDoc en `src/services/types.js`.

## Funcionalidades

- Navbar responsive con menú colapsable en móvil.
- Rutas públicas de tienda y rutas separadas de administración.
- Catálogo de productos con filtro por categoría y búsqueda de texto.
- Vistas de catálogo, detalle de producto y categoría.
- Buscador modal con filtros, selector de cantidad y acceso al carrito.
- Carrito de compras: agregar, aumentar/disminuir cantidad, eliminar y calcular el total.
- Checkout provisional con resumen del pedido y validación de entrega; el flujo real llega en la Fase 3.
- Formulario de inicio de sesión y registro con validación de correo, contraseña y confirmación. **No crea una sesión real.**
- Administración de productos con creación, lectura, edición y eliminación sobre datos locales.
- Selección de fotografías existentes o carga de imágenes JPG, PNG y WEBP, con vista previa, compresión y persistencia local.
- Persistencia del catálogo mock y del carrito mediante `localStorage`.
- Accesibilidad básica en diálogos: cierre con Escape, bloqueo del scroll y contención de foco.
- Páginas `404` y `403`, `ScrollToTop` y `ErrorBoundary`.

### Límites actuales

- El catálogo usa `mock` por defecto. El modo `real` ya implementa `GET /api/v1/products`, pero no se verificó contra un backend desplegado en esta entrega.
- El login y el registro son simulados: no generan token ni sesión.
- `/admin` se abre directamente por URL y **no está protegido**. No debe considerarse una medida de seguridad.
- En modo `real`, el CRUD de productos está deshabilitado con un mensaje: la escritura contra el backend llega en la Fase 4.
- El checkout no procesa pagos reales. Los datos de tarjeta permanecen en el estado del formulario y no se envían a un servidor.
- El catálogo mock, el carrito y las imágenes viven en el navegador y no se comparten entre dispositivos ni usuarios.
- Las páginas de ofertas, blog, nosotros y contacto son provisionales; el contenido definitivo se implementa en fases posteriores.

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Inicio: portada, catálogo, servicios, información, cuenta y contacto. |
| `/productos` | Catálogo completo. |
| `/productos/:id` | Detalle de producto. |
| `/categorias/:slug` | Productos filtrados por categoría. |
| `/ofertas` | Página provisional de ofertas. |
| `/nosotros` | Página informativa. |
| `/blog` y `/blog/:slug` | Página provisional de blog. |
| `/contacto` | Página de contacto. |
| `/login` y `/registro` | Formularios simulados de cuenta. |
| `/checkout`, `/checkout/exito`, `/checkout/error` | Flujo provisional de compra. |
| `/admin` | Panel de administración (sin autenticación todavía). |
| `/admin/productos` | CRUD local de productos. |
| `/admin/productos/nuevo` | Alta de producto. |
| `/admin/productos/:id/editar` | Edición de producto. |
| `/admin/usuarios` y `/admin/pedidos` | Secciones provisionales. |
| `/403` | Acceso denegado. |
| `*` | Página no encontrada. |

`BrowserRouter` usa un `basename` derivado de `import.meta.env.BASE_URL`. Para que las rutas directas funcionen en GitHub Pages, `npm run build` copia `dist/index.html` a `dist/404.html`.

## Instalación y ejecución

Requisitos: Node.js 18 o superior y Google Chrome o Chromium para los tests. El workflow de CI usa Node 22.

```bash
npm install
cp .env.example .env
npm run dev
npm run build
npm run preview
npm run test:evaluacion
npm run lint
npm run format:check
```

- `npm run dev`: servidor de desarrollo de Vite. Por la configuración de `base`, la app se sirve bajo `/CASO-GAS/`.
- `npm run build`: compila la versión de producción en `dist/` y genera `dist/404.html`.
- `npm run preview`: sirve localmente la compilación de producción.
- `npm run test:evaluacion`: empaqueta las pruebas y ejecuta Karma + ChromeHeadless una sola vez.
- `npm test`: usa el mismo pipeline; la configuración de Karma ya es de ejecución única.
- `npm run lint`: ejecuta ESLint sobre el proyecto.
- `npm run format`: aplica Prettier.
- `npm run format:check`: verifica el formato sin escribir.

Si Karma no encuentra Chrome, define `CHROME_BIN` con la ruta del ejecutable. No hay script de typecheck.

## Estructura del proyecto

```text
CASO-GAS/
├── index.html                 # Entrada de Vite
├── vite.config.js             # base: '/CASO-GAS/' y strictPort
├── .env.example               # Variables de la integración con la API
├── eslint.config.js
├── .prettierrc.json
├── karma.conf.cjs
├── package.json
├── public/
│   └── assets/images/         # Imágenes usadas por la app React
├── scripts/
│   ├── copiar-404.mjs         # Copia index.html a 404.html para GitHub Pages
│   └── preparar-pruebas.mjs   # Empaqueta el spec para Karma
├── docs/
│   ├── api-contract.md
│   ├── cobertura-testing.md
│   └── implementacion-frontend.md
├── src/
│   ├── main.jsx
│   ├── app/
│   │   ├── App.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── layouts/
│   │   └── pages/
│   ├── config/
│   │   └── env.js
│   ├── data/
│   │   ├── products.js
│   │   └── productImages.js
│   ├── features/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── search/
│   │   └── store/
│   ├── services/
│   │   ├── adapters/
│   │   ├── api.js
│   │   ├── format.js
│   │   ├── products.service.js
│   │   └── types.js           # Typedefs JSDoc del contrato v2
│   ├── shared/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── styles/
│   └── tests/
│       └── components.spec.jsx
├── assets/                    # Material del sitio HTML anterior
├── legacy/                    # Sitio HTML histórico, ignorado por Git
└── src/output.css             # CSS del sitio anterior, no usado por React
```

`assets/`, `legacy/` y `src/output.css` pertenecen a la versión HTML anterior y no participan del build React. No se arreglan sus enlaces. La app React usa `public/assets/images/` mediante `import.meta.env.BASE_URL`.

## Arquitectura y estado

- `src/main.jsx` monta `BrowserRouter` con `basename` derivado de `BASE_URL` y envuelve la app en `ErrorBoundary`.
- `src/app/App.jsx` mantiene el catálogo, el carrito y la carga de datos; define las rutas públicas y administrativas.
- `src/app/layouts/StoreLayout.jsx` compone la tienda, el navbar, el footer y los modales de carrito y búsqueda.
- `src/app/layouts/AdminLayout.jsx` compone el panel con su navegación y el `Outlet` de administración.
- `src/app/ScrollToTop.jsx` resuelve el scroll al cambiar de ruta o al abrir un ancla.
- `src/app/pages/` contiene `404` y `403`; las páginas de tienda y admin viven en `src/features/*/pages/`.
- `src/services/products.service.js` elige el adaptador `mock` o `real` según `VITE_API_MODE`.
- `src/services/api.js` centraliza `fetch`, credenciales, token en memoria, timeout y errores uniformes.
- `src/services/adapters/real.js` consume `/api/v1/products`; `mock.js` lee el catálogo local.
- `src/data/products.js` contiene el seed y la persistencia local (`gas-el-volcan-products-v2`, `gas-el-volcan-cart-v2`).
- `src/data/productImages.js` valida, comprime y convierte las imágenes subidas a data URLs.
- `src/shared/hooks/useDialog.js` centraliza el comportamiento de los diálogos.
- Los estilos globales se importan en `src/main.jsx`; cada área conserva su CSS en `src/features/*`. No se usan CSS Modules ni Tailwind.

En modo `mock`, el catálogo y su CRUD siguen en `localStorage`. En modo `real`, el catálogo se obtiene de la API y no se persiste; el CRUD de productos queda bloqueado hasta la Fase 4.

## Contrato de API y variables de entorno

`docs/api-contract.md` define el contrato objetivo v2 para la integración con el backend: endpoints, roles, DTOs, validaciones y errores. También documenta las diferencias que el adaptador `real` cubre mientras el backend no implemente ese contrato.

Copia `.env.example` a `.env` y ajusta:

```env
VITE_API_MODE=mock
VITE_API_URL=http://localhost:8080
```

- `mock`: datos locales, sin backend. Es el valor por defecto.
- `real`: usa `VITE_API_URL` para `GET /api/v1/products` y `GET /api/v1/products/{id}`.

`.env` está ignorado por Git. No se guardan tokens ni secretos en variables `VITE_*`: todo lo que empieza con `VITE_` queda incluido en el bundle.

## Pruebas

Las 30 pruebas están definidas en `src/tests/components.spec.jsx`. Al 2026-12-04, `npm run test:evaluacion` ejecuta **30/30 correctamente**.

La cobertura reportada actualmente es:

| Métrica | Cobertura |
|---|---|
| Statements | 37.21% |
| Branches | 27.04% |
| Functions | 43.24% |
| Lines | 37.16% |

El reporte HTML se genera en `coverage/html/`. El script `scripts/preparar-pruebas.mjs` empaqueta **solo** `src/tests/components.spec.jsx`; un archivo de pruebas nuevo debe importarse allí o modificar el script.

Los tests que renderizan componentes con `Link` se envuelven en `MemoryRouter`. Durante Karma aparecen advertencias 404 de imágenes por la base `/CASO-GAS/`; no afectan el resultado.

## Documentación

- Contrato de API v2: `docs/api-contract.md`.
- Cobertura de testing: `docs/cobertura-testing.md`.
- Notas de implementación del frontend: `docs/implementacion-frontend.md`.
- ERS y material del proyecto: `docs/`.

El plan de trabajo y la bitácora de fases son documentos locales ignorados por Git; no forman parte de la documentación publicada.

## Despliegue

El workflow `.github/workflows/deploy.yml` se ejecuta al hacer push a `main`:

1. `npm ci`
2. `npm run build`
3. Publicación de `dist/` en GitHub Pages.

`npm run build` genera también `dist/404.html` para que las rutas de React Router funcionen al recargar. El workflow no ejecuta pruebas, lint ni formato. `vite.config.js` fija `base: '/CASO-GAS/'`; si se renombra el repositorio o se usa un dominio propio, hay que actualizar ese valor y el `basename` se ajusta automáticamente desde `BASE_URL`.

## Estado del proyecto

**Implementado:** rutas con React Router, layouts de tienda y administración, páginas de catálogo/detalle/categoría, `404`, `403`, `ScrollToTop`, `ErrorBoundary`, capa HTTP, adaptadores `mock`/`real`, carga del catálogo con estados de carga/error/vacío, ESLint, Prettier, build con `404.html`, tienda responsive, carrito, checkout provisional, login y registro simulados, CRUD local de productos, carga y compresión de imágenes, persistencia en `localStorage`, diálogos accesibles y pruebas unitarias.

**Pendiente:** autenticación JWT con roles y protección real de `/admin`, integración completa con el backend Spring Boot, pedidos y stock reales, CRUD de usuarios, contacto por API, pasarela de pagos, contenido definitivo de ofertas/blog y ampliación de la cobertura.
