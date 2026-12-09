# Documentación de APIs

Gas El Volcán · DSY1104 · Evaluación Final Transversal · Forma C

La tienda inicia en el puerto 8080 y despachos en el 8081. Ambas APIs reciben JSON y las rutas protegidas usan el encabezado `Authorization: Bearer <token>`. [Swagger de la tienda](http://localhost:8080/swagger-ui/index.html) · [Swagger de despachos](http://localhost:8081/swagger-ui/index.html)

## API de la tienda

| Método y ruta | Acceso | Resultado |
|---|---|---|
| POST /api/v1/auth/register | Público | Cliente, token y cookie de renovación (201). |
| POST /api/v1/auth/login | Público | Usuario, JWT y cookie de renovación (200). |
| POST /api/v1/auth/refresh | Cookie y origen admitido | JWT nuevo y rotación de la cookie (200). |
| POST /api/v1/auth/logout | Origen admitido | Invalida la renovación y expira la cookie (204). |
| GET /api/v1/auth/me | JWT | Datos de la cuenta autenticada (200). |
| GET /api/v1/products, GET /api/v1/products/{id}, GET /api/v1/categories | Público por defecto | Catálogo, detalle o categorías (200). |
| POST /api/v1/products, PUT /api/v1/products/{id}, DELETE /api/v1/products/{id} | ADMIN | Crea, actualiza o elimina un producto (201/200/204). |
| POST /api/v1/orders | CLIENTE o ADMIN | Guarda el pedido y descuenta stock (201). |
| GET /api/v1/orders/mine | CLIENTE o ADMIN | Pedidos de la cuenta (200). |
| GET /api/v1/orders | ADMIN, VENDEDOR, OPERADORA | Listado de pedidos (200). |
| GET /api/v1/orders/{id} | ADMIN, VENDEDOR, OPERADORA o CLIENTE propietario | Detalle del pedido (200). |
| PATCH /api/v1/orders/{id}/status | ADMIN | Permite las transiciones administrativas del flujo anterior de pedidos. |
| GET /api/v1/staff/drivers | ADMIN u OPERADORA | Repartidores activos (200). |
| GET /api/v1/admin/users, POST /api/v1/admin/users | ADMIN | Consulta o crea cuentas con datos de perfil y rol (200/201). |
| PUT /api/v1/admin/users/{id} | ADMIN | Cambia los datos y el rol de una cuenta (200). |
| PATCH /api/v1/admin/users/{id}/active | ADMIN | Activa o desactiva la cuenta con `{"enabled": true}` o `false` (200). |
| DELETE /api/v1/admin/users/{id} | ADMIN | Elimina una cuenta elegible sin pedidos (204). |
| POST /api/v1/contact, GET /api/v1/admin/contact | Público para envío, ADMIN para listado | Registra o lista consultas de contacto. |

## API de despachos

| Método y ruta | Acceso | Resultado |
|---|---|---|
| POST /api/v1/deliveries/assign | ADMIN u OPERADORA | Asigna el pedido y el destino al repartidor (201). |
| GET /api/v1/deliveries | ADMIN u OPERADORA | Entregas asignadas (200). |
| GET /api/v1/deliveries/mine | REPARTIDOR o ADMIN | Entregas de la cuenta (200). |
| PATCH /api/v1/deliveries/{id}/location | REPARTIDOR asignado | Guarda latitud, longitud y hora de la ubicación (200). |
| PATCH /api/v1/deliveries/{id}/status | REPARTIDOR asignado, ADMIN u OPERADORA | Avanza a EN_CAMINO o ENTREGADO. Para entregar, requiere `paymentConfirmed: true` (200). |
| GET /api/v1/deliveries/order/{orderId} | CLIENTE propietario, REPARTIDOR asignado, ADMIN u OPERADORA | Estado y mapa del pedido. El cliente recibe la ubicación sin el correo del repartidor (200). |

Con APP_PUBLIC_STORE=false, el catálogo y el envío de contacto requieren sesión. Despachos llama internamente a `PATCH /api/v1/internal/orders/{id}/dispatch-status` con el JWT del usuario y la credencial compartida de servicios. Las respuestas de error incluyen el campo `error`. Los estados 400, 401, 403, 404 y 409 distinguen entrada inválida, falta de sesión, falta de permisos, recurso ausente y conflicto. En registro y contacto se aplican límites de frecuencia.
