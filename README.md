# Gas El Volcán – Tienda online (Frontend)

Proyecto de la asignatura **DSY1104 – Desarrollo Fullstack II** (Examen Final Transversal; continúa la Evaluación Parcial 2).

Tienda online para la distribuidora de gas *Gas El Volcán*, implementada como SPA con **React 18 + Vite 5**, diseño responsivo con **Bootstrap 5** y pruebas unitarias con **Jasmine + Karma**.

> **Estado actual:** demo funcional de frontend con persistencia en `localStorage`. Todavía no hay conexión con el backend, autenticación real, roles ni pasarela de pagos.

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

- [React 18](https://react.dev/) con componentes funcionales, props, `useState`, `useEffect`, `useMemo` y hooks propios.
- [Vite 5](https://vitejs.dev/) como bundler y servidor de desarrollo.
- [Bootstrap 5.3](https://getbootstrap.com/) para el diseño responsivo. Se importa solo el CSS; no se usa el JS de Bootstrap.
- [Jasmine](https://jasmine.github.io/) + [Karma](https://karma-runner.github.io/) + Karma Coverage para testing.
- Chrome Headless para ejecutar las pruebas.
- `localStorage` para el catálogo, el carrito y las imágenes subidas.

No hay TypeScript, ESLint, Prettier, React Router, axios ni Testing Library instalados. El router actual es propio y basado en hash.

## Funcionalidades

- Navbar responsive con menú colapsable en móvil.
- Rutas separadas para la tienda pública (`#/`) y el panel administrativo (`#/admin`).
- Catálogo de productos con filtro por categoría y búsqueda de texto.
- Buscador modal con filtros, selector de cantidad y acceso al carrito.
- Carrito de compras: agregar, aumentar/disminuir cantidad, eliminar y calcular el total.
- Checkout responsive con datos de entrega, validación y tres métodos de pago simulados: tarjeta, transferencia y contra entrega.
- Pantalla de confirmación del pedido y estado de pago rechazado con reintento.
- Formulario de inicio de sesión y registro con validación de correo, contraseña y confirmación. **No crea una sesión real.**
- Administración de productos con creación, lectura, edición y eliminación sobre datos locales.
- Selección de fotografías existentes o carga de imágenes JPG, PNG y WEBP, con vista previa, compresión y persistencia local.
- Persistencia del catálogo y del carrito mediante `localStorage`.
- Accesibilidad básica en diálogos: cierre con Escape, bloqueo del scroll y contención de foco.

### Límites actuales

- No existe conexión con el backend ni con AWS.
- El login y el registro son simulados: no generan token ni sesión.
- `#/admin` se abre directamente por URL y **no está protegido**. No debe considerarse una medida de seguridad.
- El checkout no procesa pagos reales. Los datos de tarjeta permanecen en el estado del formulario y no se envían a un servidor.
- El catálogo, el carrito y las imágenes viven en el navegador y no se comparten entre dispositivos ni usuarios.
- Las vistas de ofertas y detalle de producto del Anexo 1 todavía no son pantallas independientes.

## Rutas

| Ruta | Contenido |
|---|---|
| `#/` | Tienda pública: portada, catálogo, servicios, información, cuenta y contacto. |
| `#/admin` | Panel de administración con CRUD del catálogo (acceso directo, sin autenticación). |
| `#productos`, `#servicios`, `#nosotros`, `#faq`, `#cuenta`, `#contacto` | Secciones de la tienda pública. |

El router hash se eligió para que la tienda funcione al recargar en GitHub Pages sin reglas de servidor. La separación por rutas y carpetas es organizativa; no protege datos ni funciones.

## Instalación y ejecución

Requisitos: Node.js 18 o superior y Google Chrome o Chromium para los tests. El workflow de CI usa Node 22.

```bash
npm install
npm run dev
npm run build
npm run preview
npm run test:evaluacion
```

- `npm run dev`: servidor de desarrollo de Vite. Por la configuración de `base`, la app se sirve bajo `/CASO-GAS/`.
- `npm run build`: compila la versión de producción en `dist/`.
- `npm run preview`: sirve localmente la compilación de producción.
- `npm run test:evaluacion`: empaqueta las pruebas y ejecuta Karma + ChromeHeadless una sola vez.
- `npm test`: usa el mismo pipeline; la configuración de Karma ya es de ejecución única.

Si Karma no encuentra Chrome, define `CHROME_BIN` con la ruta del ejecutable. No hay scripts de lint, typecheck ni formato.

## Estructura del proyecto

```text
CASO-GAS/
├── index.html                 # Entrada de Vite
├── vite.config.js             # base: '/CASO-GAS/'
├── .env.example               # Variables de la futura integración con la API
├── karma.conf.cjs
├── package.json
├── public/
│   └── assets/images/         # Imágenes usadas por la app React
├── scripts/
│   └── preparar-pruebas.mjs   # Empaqueta el spec para Karma
├── docs/
│   ├── api-contract.md
│   ├── cobertura-testing.md
│   └── implementacion-frontend.md
├── src/
│   ├── main.jsx
│   ├── app/
│   │   ├── App.jsx
│   │   └── router.jsx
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
│   │   ├── format.js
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

- `App` (`src/app/App.jsx`) mantiene el catálogo y el carrito, aplica la persistencia y resuelve la ruta activa.
- `src/app/router.jsx` implementa el router hash de la tienda y la administración.
- `StorePage` compone la tienda y controla qué modal está abierto: carrito, búsqueda o checkout.
- `AdminPage` contiene el CRUD local y el formulario de productos.
- `ProductCatalog`, `ProductCard`, `CartDrawer`, `CheckoutDialog`, `SearchModal`, `LoginSection`, `Faq` y `StoreNavbar` reciben datos y callbacks por props; el estado de formularios, filtros y menús es local.
- `src/data/products.js` contiene los datos iniciales y las operaciones de persistencia (`gas-el-volcan-products-v2`, `gas-el-volcan-cart-v2`).
- `src/data/productImages.js` valida, comprime y convierte las imágenes subidas a data URLs.
- `src/shared/hooks/useDialog.js` centraliza el comportamiento de los diálogos.
- Los estilos globales se importan en `src/main.jsx`; cada área conserva su CSS en `src/features/*`. No se usan CSS Modules ni Tailwind.
- `src/services/format.js` solo contiene utilidades de formato y normalización; no hay capa HTTP.

## Contrato de API y variables de entorno

`docs/api-contract.md` define el contrato objetivo v2 para la futura integración con
el backend: endpoints, roles, DTOs, validaciones y errores. También documenta las
diferencias que el adaptador `real` debe cubrir mientras el backend no implemente
ese contrato.

`.env.example` deja preparadas las variables `VITE_API_MODE` (`mock` o `real`) y
`VITE_API_URL`. La aplicación todavía no tiene cliente HTTP ni lee esas variables:
el catálogo, el carrito y la administración siguen funcionando con `localStorage`.

## Pruebas

Las 30 pruebas están definidas en `src/tests/components.spec.jsx`. Al 2026-12-04, `npm run test:evaluacion` ejecuta **30/30 correctamente**.

La cobertura reportada actualmente es:

| Métrica | Cobertura |
|---|---|
| Statements | 35.1% |
| Branches | 24.96% |
| Functions | 40.52% |
| Lines | 35% |

El reporte HTML se genera en `coverage/html/`. El script `scripts/preparar-pruebas.mjs` empaqueta **solo** `src/tests/components.spec.jsx`; un archivo de pruebas nuevo debe importarse allí o modificar el script.

Durante Karma aparecen advertencias 404 de imágenes por la base `/CASO-GAS/`; no afectan el resultado de las pruebas.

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

El workflow no ejecuta pruebas ni lint. `vite.config.js` fija `base: '/CASO-GAS/'`; si se renombra el repositorio o se usa un dominio propio, hay que actualizar ese valor. Mientras la app no consuma una API pública, GitHub Pages funciona solo como demo estática.

## Estado del proyecto

**Implementado:** tienda responsive, catálogo con búsqueda y filtros, carrito, checkout simulado, login y registro simulados, CRUD local de productos, carga y compresión de imágenes, persistencia en `localStorage`, diálogos accesibles y pruebas unitarias.

**Pendiente:** integración con el backend Spring Boot, autenticación JWT con roles, protección real de `#/admin`, pedidos y stock reales, CRUD de usuarios, contacto por API, pasarela de pagos, migración a React Router, lint/typecheck y ampliación de la cobertura.
