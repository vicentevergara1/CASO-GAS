# Presentación y demostración de código — Gas El Volcán

Esta guía describe el estado real de la aplicación después de las fases 0 a 6. Todos los archivos mencionados existen en `src/`.

## Preparación

```bash
npm ci
cp .env.example .env
npm run dev
```

Para una demostración con backend local:

```bash
VITE_API_MODE=real \
VITE_API_URL=http://localhost:8080 \
npm run dev
```

El backend debe estar en `http://localhost:8080`, con CORS hacia `http://localhost:5173`, y el frontend se abre en `http://localhost:5173/CASO-GAS/`. No uses `127.0.0.1` para la demo si el backend solo permite `localhost`.

## Recorrido sugerido

1. **Home y catálogo.** Mostrar `src/features/store/pages/HomePage.jsx`, `ProductCatalog.jsx` y `ProductCard.jsx`. Explicar props, filtros y enlace al detalle. El catálogo se carga desde `src/app/App.jsx` mediante `products.service.js`.
2. **Buscador y carrito.** Abrir `src/features/search/SearchModal.jsx` y `src/features/cart/context/CartContext.jsx`. El carrito centraliza `items`, `count` y `total`; `CartDrawer` solo presenta el estado. El total no se recalcula en cada componente.
3. **Rutas y layouts.** Abrir `src/main.jsx`, `src/app/App.jsx`, `StoreLayout.jsx` y `AdminLayout.jsx`. Señalar `BrowserRouter` con `basename`, rutas públicas, rutas protegidas y `ScrollToTop`.
4. **Autenticación.** Abrir `AuthContext.jsx`, `auth.service.js` y `ProtectedRoute.jsx`. Explicar que el access token vive en memoria, el refresh token en cookie `HttpOnly`, y que el backend es quien autoriza realmente.
5. **Checkout.** Abrir `CheckoutPage.jsx`, `CheckoutForm.jsx` y `orders.service.js`. Mostrar validación por campo, envío a `POST /api/v1/orders`, vaciado del carrito solo tras el éxito y refresco del stock. No se piden datos de tarjeta.
6. **Administración.** Entrar con un usuario `ADMIN`. Abrir `AdminPage.jsx`, `AdminProductForm.jsx` y `AdminProductList.jsx`. Mostrar validación, creación/edición/borrado contra la API, confirmación propia, tabla paginada y notificaciones. `AdminUsersPage.jsx` es solo lectura.
7. **Persistencia local.** En modo `mock`, el catálogo, el carrito y los pedidos simulados viven en `localStorage`. Aclarar que no hay autenticación ni datos compartidos entre navegadores.
8. **Pruebas.** Abrir `src/tests/components.spec.jsx`, `src/tests/services.spec.jsx` y `src/tests/shared.spec.jsx`. Explicar Jasmine, Karma, `fetch` mockeado, `MemoryRouter` y cobertura por capas.
9. **Calidad y despliegue.** Mostrar `npm run lint`, `npm run test:evaluacion`, `npm run coverage:check` y `npm run build`. El workflow ejecuta lint, formato, pruebas, cobertura y build antes de publicar.

## Archivos clave

| Área | Archivos |
|---|---|
| Entrada y rutas | `src/main.jsx`, `src/app/App.jsx`, `src/app/ProtectedRoute.jsx` |
| Layouts | `src/app/layouts/StoreLayout.jsx`, `AdminLayout.jsx` |
| Autenticación | `src/features/auth/context/AuthContext.jsx`, `src/services/auth.service.js` |
| Carrito | `src/features/cart/context/CartContext.jsx`, `CartDrawer.jsx` |
| Catálogo | `src/services/products.service.js`, `src/services/adapters/*` |
| Checkout | `src/features/checkout/pages/CheckoutPage.jsx`, `CheckoutForm.jsx` |
| Administración | `src/features/admin/AdminPage.jsx`, `pages/AdminUsersPage.jsx` |
| API | `src/services/api.js`, `src/config/env.js` |
| Pruebas | `src/tests/components.spec.jsx`, `services.spec.jsx`, `shared.spec.jsx` |
| CI | `.github/workflows/deploy.yml` |

## Preguntas cortas de defensa

**¿Qué es React?** Una biblioteca para construir interfaces a partir de componentes reutilizables.

**¿Qué son las props?** Datos y callbacks que un componente recibe desde su padre, por ejemplo `products` y `onAdd`.

**¿Qué es `useState`?** Un hook que mantiene estado local, como el formulario o el filtro de una pantalla.

**¿Por qué el carrito está en un contexto?** Porque el navbar, el drawer, el checkout y las páginas necesitan el mismo estado y el mismo total.

**¿Dónde se implementa el CRUD?** En el frontend, `AdminPage` valida y llama a `products.service.js`; el adaptador `real` usa la API y el `mock` usa `localStorage`. La persistencia definitiva está en el backend.

**¿Dónde se guarda la información?** En modo `real`, en MySQL a través de Spring Boot. En modo `mock`, solo en `localStorage` y por navegador.

**¿Cómo se sube una fotografía?** `prepareProductImage` valida JPG/PNG/WEBP y la comprime a WebP. En modo real se envía a la API; el backend actual la guarda como texto largo, una limitación pendiente.

**¿La sesión es segura?** El access token no se guarda en `localStorage`; el refresh usa cookie `HttpOnly`. La protección de rutas es de interfaz: la autorización efectiva la aplica el backend con roles.

**¿El pago es real?** No. El checkout registra un pedido y un método de pago previsto; no cobra ni solicita datos de tarjeta.

**¿Cómo se verifica el código?** Jasmine describe las pruebas, Karma las ejecuta en ChromeHeadless y genera cobertura. El CI exige lint, formato, pruebas, cobertura mínima de `services/` y `shared/`, y build.

**¿Qué falta?** Vista administrativa de pedidos y cambio de estado, contacto por API, CRUD de usuarios, precio decimal en backend, migraciones versionadas y endurecimiento de CORS/cookies de producción.

## Comprobaciones antes de presentar

- `npm run lint`
- `npm run format:check`
- `npm run test:evaluacion`
- `npm run coverage:check`
- `npm run build`
- Verificar que `dist/404.html` exista.
- Probar el flujo con backend real y limpiar los datos de prueba.
- No presentar los porcentajes de un reporte antiguo: usar la salida de la última ejecución.
