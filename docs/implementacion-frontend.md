# Implementación del frontend

> Este documento registra el refactor inicial. El contrato y el arranque de la entrega están en la [documentación de APIs de la EFT](entrega/DOCUMENTACION_APIS.md) y el [README](../README.md#defensa-con-datos-locales).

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
| `/checkout`, `/checkout/exito`, `/checkout/error` | Checkout con pedido real | `CLIENTE` o `ADMIN` |
| `/orders/mine` | Historial de pedidos del usuario | `CLIENTE` o `ADMIN` |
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
│   ├── checkout/        # Checkout, pedidos y estados de pago
│   ├── search/          # Buscador modal
│   ├── auth/            # Formularios, validación y contexto de sesión
│   └── admin/           # Panel, formulario y listado administrativo
├── shared/              # Iconos SVG, hook de diálogos y estilos base
├── services/            # API, autenticación, adaptadores, formato y tipos
├── data/                # Catálogo inicial y persistencia local
└── tests/               # Pruebas unitarias
```

`App` conserva el catálogo y la carga de datos. `CartProvider` centraliza el carrito, la cantidad y el total. `StoreLayout` compone la tienda y controla sus modales; `AdminLayout` compone la administración y filtra su navegación según el rol. `ProtectedRoute` resuelve la sesión antes de renderizar una ruta privada.

## Autenticación y roles

- `AuthProvider` intenta renovar la sesión al montar mediante `POST /api/v1/auth/refresh`.
- El access token se guarda en memoria; el refresh token vive en la cookie `HttpOnly` `gas_refresh`.
- El refresh se comparte con un singleton de módulo para evitar dos rotaciones simultáneas de la cookie.
- Tras el login o registro, el usuario se guarda en el contexto y la aplicación redirige a `state.from` o al inicio de su rol.
- Sin sesión, una ruta protegida redirige a `/login`; con un rol no permitido, redirige a `/403`.
- El menú de tienda y el panel administrativo muestran solo las opciones disponibles para el rol.
- Los roles de la API son `ADMIN`, `VENDEDOR` y `CLIENTE`.

## Carrito, checkout y pedidos

- `CartContext` mantiene los items, la cantidad y el total; `CartDrawer` recibe el total ya calculado.
- El checkout valida nombre, teléfono, correo permitido, dirección, comuna y método de pago.
- No se solicitan ni almacenan datos de tarjeta. El método `card` solo registra la intención y el pago se coordina fuera del sitio.
- `POST /api/v1/orders` calcula precios y total en el backend, valida stock y lo descuenta dentro de una transacción.
- El carrito se vacía solo después de recibir el pedido confirmado. Si la API falla, el carrito y el formulario conservan los datos.
- Después del pedido se vuelve a consultar el catálogo para mostrar el stock actualizado.
- `/orders/mine` lista los pedidos del usuario autenticado.
- En modo `mock`, el adaptador de pedidos guarda el pedido y descuenta stock en `localStorage`; en modo `real` usa la API.

## Administración de productos y usuarios

- `products.service.js` expone listado, detalle, alta, edición y eliminación; selecciona el adaptador `real` o `mock` según `VITE_API_MODE`.
- En modo `real`, el formulario usa `POST /api/v1/products`, `PUT /api/v1/products/{id}` y `DELETE /api/v1/products/{id}` con sesión `ADMIN`.
- En modo `mock`, el CRUD se guarda en `localStorage` con las mismas validaciones y límites de stock.
- `AdminPage` valida nombre, categoría, precio, stock, descripción e imagen; muestra un error por campo y conserva el formulario si la API falla.
- El precio es entero en modo `real` porque el backend actual usa `Integer`; en `mock` se aceptan decimales.
- La eliminación usa un diálogo propio con `useDialog` y no `window.confirm`.
- `AdminProductList` muestra una tabla responsiva con búsqueda, paginación de 8 filas y acciones de editar y eliminar.
- `AdminUsersPage` consulta `GET /api/v1/admin/users` y muestra nombre, correo y rol en modo solo lectura. El backend aún no expone el CRUD completo de usuarios.

## Interfaz y accesibilidad

- Los botones y controles comparten estilos en `src/shared/styles/base.css`: primario, secundario, peligro, enlace, deshabilitado y foco visible.
- Los iconos son SVG locales de `shared/components/Icon.jsx`; no se agregaron dependencias de iconos.
- El menú móvil se cierra al navegar y la barra de navegación colapsa en tablet y móvil.
- Ambas interfaces incluyen un enlace “Saltar al contenido principal” como primer elemento enfocable.
- Carrito, búsqueda y confirmación usan el hook común `useDialog`: Escape, bloqueo del scroll, foco inicial, contención del foco, `inert` sobre el contenido de fondo y restauración del foco. En móvil, si el disparador quedó oculto, el foco vuelve al botón del menú.
- Las preguntas frecuentes son un acordeón con `aria-expanded` y `aria-controls`.
- Los formularios de login, registro, checkout y productos muestran errores por campo con `FieldError`, `role="alert"`, `aria-invalid` y `aria-describedby`; al enviar se enfoca el primer campo inválido.
- Las pestañas de login y registro usan roles ARIA y navegación con flechas, Inicio y Fin.
- `ToastContext` muestra notificaciones de éxito y error con `role="status"`/`alert`, cierre manual y pausa del temporizador al enfocar o pasar el cursor.
- Las tablas administrativas conservan etiquetas de columna mediante `data-label` y, en móvil, se presentan como tarjetas.
- Los métodos de pago disponibles son tarjeta de débito o crédito, transferencia bancaria y pago contra entrega. La tarjeta solo registra la intención: no se solicitan datos sensibles.
- Se verificaron las rutas principales entre 320 y 1920 px sin desbordamiento horizontal.
- Lighthouse de accesibilidad: **100** en Home, `/productos` y `/checkout` autenticado.

## Persistencia y límites

- El catálogo mock y el carrito se guardan en `localStorage` con las claves `gas-el-volcan-products-v2` y `gas-el-volcan-cart-v2`.
- Las fotografías subidas se convierten a `data:` y también quedan en el almacenamiento local del navegador.
- En `VITE_API_MODE=real`, el catálogo, la sesión y los pedidos se obtienen del backend y el catálogo no se persiste.
- En `VITE_API_MODE=mock` no hay autenticación: las rutas protegidas redirigen a `/login` y el formulario indica que se necesita el modo real.
- La protección de rutas es una defensa de interfaz. La autorización efectiva la aplica el backend en cada endpoint.
- El listado de usuarios es de solo lectura; el CRUD completo, el cambio de estado de pedidos y la respuesta/SMTP de contacto siguen pendientes.
- El checkout no procesa pagos reales ni solicita datos de tarjeta.
- Los datos locales y los pedidos mock no se comparten entre navegadores, dispositivos ni visitantes del sitio.

## Recursos estáticos

La aplicación React usa las imágenes de `public/assets/images/` mediante `import.meta.env.BASE_URL`.

## Pruebas, cobertura y CI

- Las pruebas se dividen en `src/tests/components.spec.jsx` (componentes y flujos de interfaz), `src/tests/services.spec.jsx` (capa HTTP, servicios y adaptadores con `fetch` mockeado) y `src/tests/shared.spec.jsx` (hook `useDialog`).
- `src/tests/components.spec.jsx` importa los otros specs para que el empaquetado de Karma los incluya.
- `karma.conf.cjs` genera reporte HTML y un JSON de cobertura en `coverage/coverage-final.json`.
- `scripts/verificar-cobertura.mjs` remapea el bundle con su source map y exige un mínimo de 70% de statements, branches, functions y lines en `src/services/` y `src/shared/`.
- El workflow de GitHub Pages ejecuta `npm ci`, `npm run lint`, `npm run format:check`, `npm run test:evaluacion`, `npm run coverage:check` y `npm run build`. La cobertura se publica como artefacto y cualquier fallo bloquea el despliegue.

## Verificaciones

- `npm run lint`: correcto, sin errores ni warnings.
- `npm run format:check`: correcto.
- `npm run build`: compilación de producción correcta, con chunks lazy y `dist/404.html`.
- `npm run test:evaluacion`: 79 pruebas aprobadas (componentes, servicios, adaptadores, contacto, checkout integrado y `useDialog`).
- Cobertura global: 43.82% statements, 33.83% branches, 52.09% functions y 43.58% lines.
- Cobertura de `src/services/` y `src/shared/`: 93.29% statements, 74.59% branches, 91.00% functions y 95.42% lines; `npm run coverage:check` correcto.
- Se verificó el fallback de GitHub Pages con una ruta profunda: el servidor devuelve `404.html` y React Router renderiza el detalle del producto.
- Verificación manual con backend real: login por rol, refresh al recargar, logout, rutas protegidas, creación de pedido, descuento de stock, carrito vacío y pedido visible en `/orders/mine`.
- Verificación manual de Fase 4 con backend real: creación, edición, aparición en el catálogo y eliminación de un producto; listado de usuarios de solo lectura; un `CLIENTE` que intenta abrir `/admin` termina en `/403`.
- Verificación de Fase 5: rutas de tienda y administración sin desbordamiento horizontal en 320, 390, 768 y 1920 px; modales usables en 320×568 con foco contenido y restaurado; tablas administrativas como tarjetas en móvil; checkout real con pedido #4 y carrito vaciado; notificación de éxito visible sin desbordamiento.
- Lighthouse de accesibilidad en Home, catálogo y checkout autenticado: 100/100.
- El producto de prueba, el pedido #4 y el usuario temporal se eliminaron al cerrar la verificación; el catálogo volvió a 14 productos y el stock a 100.
