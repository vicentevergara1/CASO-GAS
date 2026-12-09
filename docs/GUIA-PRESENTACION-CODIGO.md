# Guía de defensa · Gas El Volcán

Para el ensayo, inicia MySQL y los dos servicios desde el backend. Abre la tienda desde el frontend en modo `real`. [Instrucciones de arranque](../README.md#defensa-con-datos-locales)

## Recorrido

1. Abre una ventana sin sesión y visita el catálogo. Agrega un producto al carrito, inicia sesión al ir a pagar, registra el pedido y recarga. Explica la cookie HttpOnly, la renovación del access token y el stock que calcula el backend.
2. Entra como administrador. Crea un producto, cambia su precio, recarga para comprobar que se guardó y elimina el producto de ensayo. Crea un usuario con rol de repartidor, edita su nombre y comprueba el estado de la cuenta.
3. Inicia sesión como operadora, abre **Despachos**, selecciona el pedido y marca el destino. Desde la vista de repartidor a 360 px, inicia el trayecto, comparte el GPS y confirma el pago. Muestra el avance desde **Mis pedidos**.
4. Abre el Swagger de ambos servicios. Señala una ruta de lectura y las operaciones POST, PUT y DELETE del catálogo. Explica qué datos guarda cada base y por qué el cliente solo consulta sus propios pedidos.
5. Muestra una prueba que usa props, estado o eventos del DOM. Ejecuta `npm run test:evaluacion` con `VITE_API_MODE=mock`. Abre el reporte en `coverage/html/`.
6. Abre el historial de commits y los PR del front y back. Identifica los cambios de los integrantes inscritos y explica cómo verificaron la integración.

## Código que corresponde a la pauta

| Tema | Código o evidencia |
| --- | --- |
| HTML semántico y estilos | `index.html`, `src/app/layouts/`, `src/shared/styles/base.css` y CSS por área. |
| Formularios | `src/features/auth/lib/validation.js`, `src/features/admin/lib/productValidation.js` y `src/features/checkout/lib/orderValidation.js`. |
| React y Bootstrap | `ProductCatalog`, `ProductCard`, `CartContext` y vistas por rol. |
| JWT | `AuthContext`, `auth.service.js`, `ProtectedRoute`, `AuthController` y `SecurityConfig`. |
| Operaciones REST | `AdminPage`, `AdminUsersPage`, `products.service.js` y los adaptadores de cuentas y pedidos. |
| Despachos | `src/features/dispatch/`, `dispatch.service.js` y `despachos/` del backend. |
| Pruebas | `src/tests/`, `karma.conf.cjs` y el reporte HTML. |

[Manual con capturas](entrega/MANUAL_USUARIO.md) · [APIs e Integración](entrega/INTEGRACION_EVALUACION_3.md)
