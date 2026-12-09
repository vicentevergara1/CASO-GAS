# Gas El Volcán – Tienda online (Frontend)

Proyecto de la asignatura **DSY1104 – Desarrollo Fullstack II** (Examen Final Transversal; continúa la Evaluación Parcial 2).

Tienda online para la distribuidora de gas *Gas El Volcán*, implementada como SPA con **React 18 + Vite 5**, navegación con **React Router 6**, diseño responsivo con **Bootstrap 5** y pruebas unitarias con **Jasmine + Karma**.

> **Estado actual:** SPA con rutas reales, catálogo conectable al backend, autenticación JWT, refresh de sesión, protección de rutas por rol, checkout con pedidos reales, administración de productos y bandeja de mensajes de contacto. Incluye formulario público de contacto, páginas separadas de nosotros y preguntas frecuentes, carrito flotante y botón para volver arriba. En `VITE_API_MODE=real` usa el backend Spring Boot; en `mock` el catálogo, el carrito y los pedidos simulados siguen en `localStorage`, pero el login no está disponible. El listado de usuarios sigue siendo de solo lectura en esta interfaz, aunque el backend ya expone su CRUD.

## Integrantes

| Nombre | GitHub |
|---|---|
| Vicente Vergara | [@vicentevergara1](https://github.com/vicentevergara1) |
| Juan Parra | [@juanalonsoparraverdejo](https://github.com/juanalonsoparraverdejo) |
| Benjamín Perez | [@Benja-ignacio](https://github.com/Benja-ignacio) |

## Enlaces

- Repositorio: https://github.com/vicentevergara1/CASO-GAS
- Sitio desplegado: https://vicentevergara1.github.io/CASO-GAS/
- Backend: https://github.com/vicentevergara1/backend-caso-gas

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
- Carrito centralizado en `CartContext`, con un único cálculo de cantidad y total.
- Checkout contra `POST /api/v1/orders`: valida entrega, registra el pedido y descuenta stock en el backend.
- El carrito se vacía solo cuando el pedido fue confirmado; si la API falla, el carrito se conserva y se muestra el error.
- Refresco del catálogo después del pedido para reflejar el stock actualizado.
- Vista `/orders/mine` con el historial y detalle de pedidos del usuario.
- Inicio de sesión y registro contra la API, con validación de correo permitido, contraseña de 4 a 10 caracteres y confirmación.
- Sesión con access token en memoria y refresh en cookie `HttpOnly`; al recargar, la sesión se recupera mediante `POST /auth/refresh`.
- Rutas protegidas por rol: cliente para checkout, administrador para productos y usuarios, y administrador o vendedor para pedidos.
- Menú de tienda y administración adaptado al rol, con cierre de sesión.
- Administración de productos con creación, lectura, edición y eliminación contra la API en modo `real`, o contra `localStorage` en modo `mock`.
- Formulario administrativo con validación por campo, control de stock, confirmación propia antes de eliminar y tabla responsiva con búsqueda y paginación.
- Listado de usuarios en modo solo lectura desde `GET /api/v1/admin/users`.
- Formulario público de contacto con validación de nombre, correo y consulta; guarda el mensaje en el backend.
- Bandeja administrativa de mensajes en `/admin/mensajes`, con paginación y solo lectura.
- Páginas dedicadas de nosotros y preguntas frecuentes, con tarjeta de ayuda al final de la portada.
- Carrito flotante accesible y botón para volver al inicio desde el pie.
- Selección de fotografías existentes o carga de imágenes JPG, PNG y WEBP, con vista previa y compresión; en `mock` se guardan en `localStorage` y en `real` se envían a la API.
- Persistencia del catálogo mock y del carrito mediante `localStorage`.
- Accesibilidad básica en diálogos: cierre con Escape, bloqueo del scroll y contención de foco.
- Páginas `404` y `403`, `ScrollToTop` y `ErrorBoundary`.

### Límites actuales

- El catálogo usa `mock` por defecto. `real` requiere el backend Spring Boot en ejecución y CORS hacia el origen del frontend. El workflow de GitHub Pages compila en modo `real`.
- En modo `mock` no hay sesión: las rutas protegidas redirigen a `/login` y el formulario informa que el acceso necesita `VITE_API_MODE=real`. Para probar autenticación y roles hay que usar el backend.
- La protección de rutas es una defensa de interfaz. La autorización real la aplica el backend en cada endpoint; no se debe confiar solo en ocultar botones o rutas.
- El formulario administrativo exige precio entero en modo `real`, aunque el backend ya acepta `DECIMAL(12,2)`. Aceptar decimales desde la interfaz queda como mejora pendiente.
- El listado de usuarios es de solo lectura en el frontend; el backend ya permite crear, editar y eliminar usuarios por API.
- El checkout no procesa pagos reales ni solicita datos de tarjeta. El método `card` solo registra la intención y el pago se coordina fuera del sitio.
- En modo `mock`, los pedidos se guardan en `localStorage` y el stock se descuenta localmente; no se comparten entre dispositivos ni usuarios.
- En modo `real`, el stock y los pedidos son responsabilidad del backend; la interfaz solo refleja la respuesta de la API.
- El panel `/admin/pedidos` sigue provisional; el backend ya expone el listado y el cambio de estado por API.
- La bandeja `/admin/mensajes` es de solo lectura: no responde consultas ni envía correos.
- Ofertas y blog son páginas provisionales; nosotros, preguntas frecuentes y contacto ya tienen contenido funcional.

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Portada: hero, catálogo, servicios, tarjeta de ayuda y login solo para invitados. |
| `/productos` | Catálogo completo. |
| `/productos/:id` | Detalle de producto. |
| `/categorias/:slug` | Productos filtrados por categoría. |
| `/ofertas` | Página provisional de ofertas. |
| `/nosotros` | Página informativa con la propuesta de atención. |
| `/faq` | Preguntas frecuentes con enlace para volver al inicio. |
| `/blog` y `/blog/:slug` | Página provisional de blog. |
| `/contacto` | Formulario público de contacto. |
| `/login` y `/registro` | Acceso y registro contra la API; redirigen si ya hay sesión. |
| `/checkout`, `/checkout/exito`, `/checkout/error` | Checkout con pedido real; requiere rol `CLIENTE` o `ADMIN`. |
| `/orders/mine` | Historial de pedidos del usuario autenticado. |
| `/admin` | Panel de administración; requiere rol `ADMIN` o `VENDEDOR`. |
| `/admin/productos` | CRUD de productos contra la API en `real` o local en `mock`. |
| `/admin/productos/nuevo` | Alta de producto. |
| `/admin/productos/:id/editar` | Edición de producto. |
| `/admin/usuarios` | Listado de usuarios en modo solo lectura. |
| `/admin/mensajes` | Bandeja de mensajes de contacto, paginada y de solo lectura. |
| `/admin/pedidos` | Sección provisional de pedidos. |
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
npm run coverage:check
npm run lint
npm run format:check
```

- `npm run dev`: servidor de desarrollo de Vite. Por la configuración de `base`, la app se sirve bajo `/CASO-GAS/`.
- `npm run build`: compila la versión de producción en `dist/` y genera `dist/404.html`.
- `npm run preview`: sirve localmente la compilación de producción.
- `npm run test:evaluacion`: empaqueta las pruebas y ejecuta Karma + ChromeHeadless una sola vez.
- `npm test`: usa el mismo pipeline; la configuración de Karma ya es de ejecución única.
- `npm run coverage:check`: remapea la cobertura del bundle a los archivos fuente y exige al menos 70% en `src/services/` y `src/shared/`.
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
│   ├── preparar-pruebas.mjs   # Empaqueta el spec para Karma
│   └── verificar-cobertura.mjs # Remapea y valida la cobertura de servicios/shared
├── docs/
│   ├── documentacion/
│   │   ├── api-contract.md
│   │   ├── cobertura-testing.md
│   │   ├── Documento_APIs_Integracion.md
│   │   ├── Documentacion_APIs.pdf
│   │   ├── Documento_APIs_Integracion.pdf
│   │   └── Documento_Cobertura_Testing.pdf
│   ├── ERS/
│   │   ├── ERS_Gas_El_Volcan.md
│   │   └── ERS_Gas_El_Volcan.pdf
│   ├── manual-usuarios/
│   │   ├── manual-usuario.html
│   │   ├── manual-usuario-v1.0.pdf
│   │   └── manual-usuario-cliente-v1.0.pdf
│   ├── manual-capturas/         # 14 capturas PNG del manual
│   ├── generar-pdf.mjs
│   ├── GUIA-PRESENTACION-CODIGO.md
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
│   │   ├── contact/
│   │   ├── search/
│   │   └── store/
│   ├── services/
│   │   ├── adapters/
│   │   ├── api.js
│   │   ├── contact.service.js
│   │   ├── format.js
│   │   ├── products.service.js
│   │   ├── users.service.js
│   │   └── types.js           # Typedefs JSDoc del contrato v2
│   ├── shared/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── styles/
│   └── tests/
│       └── components.spec.jsx
```

La app React usa `public/assets/images/` mediante `import.meta.env.BASE_URL`.

## Arquitectura y estado

- `src/main.jsx` monta `BrowserRouter` con `basename` derivado de `BASE_URL`, `AuthProvider` y `ErrorBoundary`.
- `src/app/App.jsx` mantiene el catálogo y la carga de datos; define las rutas públicas, protegidas y administrativas.
- `src/features/cart/context/CartContext.jsx` centraliza el carrito, la cantidad y el total; `CartProvider` envuelve las rutas de tienda.
- `src/services/orders.service.js` elige el adaptador de pedidos `mock` o `real`. El adaptador real usa `POST /orders` y `GET /orders/mine`; el mock guarda pedidos y descuenta stock local.
- `src/app/ProtectedRoute.jsx` resuelve la sesión (`checking`, `anonymous`, `authenticated`), redirige a `/login` con `state.from` y aplica los roles permitidos.
- `src/features/auth/context/AuthContext.jsx` expone `useAuth` y coordina login, registro, logout, refresh y el usuario actual.
- `src/services/auth.service.js` concentra las llamadas de autenticación y el refresh singleton para evitar rotaciones simultáneas de la cookie.
- `src/features/auth/lib/validation.js` valida dominios permitidos, largo máximo del correo y contraseña de 4 a 10 caracteres.
- `src/app/layouts/StoreLayout.jsx` compone la tienda, el navbar, el footer, el carrito flotante y los modales de carrito y búsqueda.
- `src/app/layouts/AdminLayout.jsx` compone el panel, filtra la navegación por rol, muestra el usuario y el cierre de sesión e incluye el acceso a mensajes.
- `src/app/ScrollToTop.jsx` resuelve el scroll al cambiar de ruta o al abrir un ancla.
- `src/app/pages/` contiene `404` y `403`; las páginas de tienda, contacto y admin viven en `src/features/*/pages/`.
- `src/features/store/pages/` contiene las páginas reales de catálogo, nosotros y preguntas frecuentes; `HomeHelpCard` enlaza la ayuda desde la portada.
- `src/features/store/components/Contact.jsx` es el pie de la tienda e incluye el botón accesible para volver arriba.
- `src/features/contact/` contiene el formulario público, su validación y la página `/contacto`.
- `src/features/admin/pages/AdminMessagesPage.jsx` y `AdminContactList.jsx` forman la bandeja administrativa de solo lectura.
- `src/services/contact.service.js` elige el adaptador de contacto y expone el envío público y el listado administrativo.
- `src/services/products.service.js` elige el adaptador `mock` o `real` según `VITE_API_MODE` y expone listado, detalle, alta, edición y eliminación.
- `src/services/users.service.js` selecciona el adaptador de usuarios y expone el listado de solo lectura.
- `src/services/api.js` centraliza `fetch`, credenciales, token en memoria, timeout y errores uniformes.
- `src/services/adapters/real.js` consume `/api/v1/products`; `mock.js` lee y escribe el catálogo local.
- `src/features/admin/lib/productValidation.js` valida el formulario y `AdminConfirmDialog` reemplaza a `window.confirm`.
- `src/shared/components/FieldError.jsx` muestra errores de formulario con `role="alert"` y se reutiliza en login, checkout y administración.
- `src/shared/feedback/ToastContext.jsx` gestiona notificaciones accesibles, con pausa al pasar el cursor o enfocar y cierre manual.
- `src/shared/hooks/useDialog.js` centraliza el comportamiento de los diálogos: foco inicial, contención con `inert`, Escape, bloqueo del scroll y restauración del foco (con respaldo si el disparador quedó oculto en móvil).
- `src/data/products.js` contiene el seed y la persistencia local (`gas-el-volcan-products-v2`, `gas-el-volcan-cart-v2`).
- `src/data/productImages.js` valida, comprime y convierte las imágenes subidas a data URLs.
- Los estilos globales se importan en `src/main.jsx`; cada área conserva su CSS en `src/features/*`. No se usan CSS Modules ni Tailwind.

En modo `mock`, el catálogo, el carrito y los pedidos simulados siguen en `localStorage`, pero no hay autenticación. En modo `real`, el catálogo, la sesión, los pedidos y el CRUD de productos se obtienen de la API; el catálogo no se persiste. El access token se mantiene en memoria; el refresh vive en una cookie `HttpOnly` y nunca se guarda en `localStorage`.

## Contrato de API y variables de entorno

`docs/documentacion/api-contract.md` define el contrato v2 para la integración con el backend: endpoints, roles, DTOs, validaciones y errores. El backend Spring Boot ya implementa ese contrato; los adaptadores `real` lo consumen y los `mock` mantienen el mismo formato para desarrollo sin backend.

Copia `.env.example` a `.env` y ajusta:

```env
VITE_API_MODE=mock
VITE_API_URL=http://localhost:8080
```

- `mock`: datos locales, sin backend. Es el valor por defecto; el login no está disponible.
- `real`: usa `VITE_API_URL` para el catálogo, los endpoints `/api/v1/auth/*`, `/api/v1/orders/*`, `/api/v1/contact` y `/api/v1/admin/*`. Requiere el backend en ejecución y CORS hacia el origen del frontend.

`.env` está ignorado por Git. No se guardan tokens ni secretos en variables `VITE_*`: todo lo que empieza con `VITE_` queda incluido en el bundle.

## Pruebas

Las **79 pruebas** están distribuidas en `src/tests/components.spec.jsx`, `src/tests/services.spec.jsx` y `src/tests/shared.spec.jsx`. Al 2026-12-08, `npm run test:evaluacion` ejecuta **79/79 correctamente** (usar `VITE_API_MODE=mock` si el `.env` local está en modo real).

La cobertura global reportada actualmente es:

| Métrica | Cobertura |
|---|---|
| Statements | 43.82% |
| Branches | 33.83% |
| Functions | 52.09% |
| Lines | 43.58% |

La cobertura específica de `src/services/` y `src/shared/`, que es la que exige el gate de Fase 6, es:

| Métrica | Cobertura |
|---|---|
| Statements | 93.29% |
| Branches | 74.59% |
| Functions | 91.00% |
| Lines | 95.42% |

Las pruebas 31 a 36 cubren dominios de correo, rango de contraseña, redirección por rol y los tres estados de `ProtectedRoute`. Las pruebas 37 y 38 cubren el total centralizado del carrito y el pedido mock con descuento de stock y error por stock insuficiente. Las pruebas 39 a 44 cubren validación de precio, paginación administrativa, diálogo de confirmación, pestañas con teclado, checkout accesible y notificaciones. Las pruebas 45 a 56 cubren la capa HTTP, autenticación, adaptadores reales, mappers y adaptadores mock. Las pruebas 57 a 59 cubren las validaciones y la persistencia de pedidos mock. Las pruebas 60 y 61 cubren los adaptadores de contacto real y mock. Las pruebas 60 a 64 de `shared` cubren foco, `inert`, teclado y restauración de `useDialog`. Las pruebas 65 y 66 cubren checkout exitoso y fallido de extremo a extremo con el adaptador mock. Las pruebas 67 y 68 cubren el CRUD del adaptador mock y el servicio de usuarios. Las pruebas 69 a 71 cubren validación del formulario de contacto, envío exitoso y bandeja administrativa de solo lectura. Las pruebas 72 a 76 cubren el login condicional de la portada, la tarjeta de ayuda con enlaces a `/faq` y `/contacto`, las páginas `/nosotros` y `/faq` con `h1`, y los enlaces de navbar/footer. La prueba 77 verifica que el botón para volver arriba enfoca el contenido principal y desplaza la ventana al inicio.

El reporte HTML se genera en `coverage/html/` y el JSON en `coverage/coverage-final.json`. `scripts/preparar-pruebas.mjs` importa los tres specs desde `src/tests/components.spec.jsx`; un archivo de pruebas nuevo debe importarse allí o modificar el script.

Los tests que renderizan componentes con `Link` se envuelven en `MemoryRouter`. Durante Karma aparecen advertencias 404 de imágenes por la base `/CASO-GAS/`; no afectan el resultado.

## Documentación

- ERS general del proyecto: [Markdown](docs/ERS/ERS_Gas_El_Volcan.md) · [PDF](docs/ERS/ERS_Gas_El_Volcan.pdf).
- Documentación de APIs: [Markdown](docs/documentacion/api-contract.md) · [PDF](docs/documentacion/Documentacion_APIs.pdf).
- APIs e integración: [Markdown](docs/documentacion/Documento_APIs_Integracion.md) · [PDF](docs/documentacion/Documento_APIs_Integracion.pdf).
- Cobertura de testing: [Markdown](docs/documentacion/cobertura-testing.md) · [PDF](docs/documentacion/Documento_Cobertura_Testing.pdf).
- Manual de usuario: [HTML](docs/manual-usuarios/manual-usuario.html) · [PDF completo](docs/manual-usuarios/manual-usuario-v1.0.pdf) · [PDF cliente](docs/manual-usuarios/manual-usuario-cliente-v1.0.pdf).
- Notas de implementación del frontend: `docs/implementacion-frontend.md`.
- Guía de presentación y recorrido de código: `docs/GUIA-PRESENTACION-CODIGO.md`.
- ERS en `docs/ERS/`; documentación técnica y manuales en `docs/documentacion/` y `docs/manual-usuarios/`.

El plan de trabajo y la bitácora de fases son documentos locales ignorados por Git; no forman parte de la documentación publicada.

## Despliegue

El workflow `.github/workflows/deploy.yml` se ejecuta al hacer push a `main`:

1. `npm ci`
2. `npm run lint`
3. `npm run format:check`
4. `npm run test:evaluacion`
5. `npm run coverage:check`
6. `npm run build`
7. Publicación de `dist/` en GitHub Pages.

El paso de build compila con backend real:

```env
VITE_API_MODE=real
VITE_API_URL=https://gas-el-volcan.tail776eb3.ts.net
```

La URL se toma de la variable de repositorio `VITE_API_URL` y, si no está definida, usa el host de Tailscale Funnel como respaldo. En el backend, `FRONTEND_ORIGIN` debe ser `https://vicentevergara1.github.io` y las cookies de refresco requieren HTTPS, `COOKIE_SECURE=true` y `COOKIE_SAME_SITE=None`.

El reporte de cobertura se adjunta como artefacto de la ejecución. Un fallo de lint, formato, pruebas, cobertura o build detiene el despliegue antes de publicar.

`npm run build` genera también `dist/404.html` para que las rutas de React Router funcionen al recargar. Se verificó el fallback con una ruta profunda: GitHub Pages devuelve `404.html` como documento y React Router renderiza la vista correcta. `vite.config.js` fija `base: '/CASO-GAS/'`; si se renombra el repositorio o se usa un dominio propio, hay que actualizar ese valor y el `basename` se ajusta automáticamente desde `BASE_URL`.

## Estado del proyecto

**Implementado:** rutas con React Router, layouts de tienda y administración, páginas de catálogo/detalle/categoría, `404`, `403`, `ScrollToTop`, `ErrorBoundary`, capa HTTP, adaptadores `mock`/`real`, carga del catálogo con estados de carga/error/vacío, autenticación JWT, refresh persistente, cierre de sesión, rutas protegidas por rol, menús por rol, carrito centralizado, checkout con pedidos reales, descuento y refresco de stock, historial `/orders/mine`, CRUD de productos contra la API, validación por campo, confirmación de eliminación, tabla administrativa con búsqueda y paginación, listado de usuarios de solo lectura, formulario público de contacto, bandeja administrativa de mensajes de solo lectura, ESLint, Prettier, build con `404.html`, fallback de rutas profundas verificado, pipeline de lint/formato/pruebas/cobertura/build, cobertura mínima de 70% en servicios y módulos compartidos, tienda responsive, carga y compresión de imágenes, notificaciones accesibles, enlaces para saltar al contenido, errores inline con ARIA, pestañas navegables por teclado, modales con contención de foco, tablas administrativas adaptadas a móvil, páginas separadas de `/nosotros` y `/faq`, carrito flotante, botón accesible para volver arriba y 79 pruebas unitarias y de integración.

**Pendiente:** CRUD de usuarios en el frontend, panel administrativo de pedidos, respuesta/SMTP de contacto, decimales en el formulario de productos, pasarela de pagos, contenido definitivo de ofertas/blog y ampliación de la cobertura global.
