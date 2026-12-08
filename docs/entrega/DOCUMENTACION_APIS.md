# Documentación de APIs · Gas El Volcán

DSY1104 · Evaluación Final Transversal · Forma C

En la defensa, el servicio principal usa http://localhost:8080 y despachos usa http://localhost:8081. Los dos exponen rutas bajo /api/v1. El archivo local .env.defensa habilita Swagger en [principal](http://localhost:8080/swagger-ui/index.html) y [despachos](http://localhost:8081/swagger-ui/index.html).

## API principal

| Método y ruta | Acceso | Entrada y respuesta |
|---|---|---|
| POST /api/v1/auth/register | Público | name, email, password → 201, perfil CLIENTE, JWT y cookie. |
| POST /api/v1/auth/login | Público | email, password → 200, perfil, JWT y cookie. |
| POST /api/v1/auth/refresh | Cookie HttpOnly | 200, JWT nuevo y cookie rotada. 401 para sesión inválida. |
| POST /api/v1/auth/logout | Cookie si existe | 204 y expiración de la cookie. |
| GET /api/v1/auth/me | JWT | 200, perfil actual. |
| GET /api/v1/products, GET /api/v1/products/{id} | ADMIN, CLIENTE, VENDEDOR | 200, catálogo o detalle. |
| POST /api/v1/products, PUT /api/v1/products/{id} | ADMIN | name, category, price, image, description, featured, stock → 201/200. |
| DELETE /api/v1/products/{id} | ADMIN | 204. |
| GET /api/v1/categories, GET /api/v1/categories/{id} | ADMIN, CLIENTE, VENDEDOR | 200, lista o detalle. |
| POST /api/v1/categories, PUT /api/v1/categories/{id}, DELETE /api/v1/categories/{id} | ADMIN | name y slug para escritura. 201/200/204. |
| POST /api/v1/orders | CLIENTE, ADMIN | items[{id,qty}], name, phone, email, address, commune, paymentMethod → 201. El método es cash. |
| GET /api/v1/orders | ADMIN, OPERADORA, VENDEDOR | 200, listado. |
| GET /api/v1/orders/mine | CLIENTE, ADMIN | 200, pedidos de la cuenta. |
| GET /api/v1/orders/{id} | ADMIN, OPERADORA, VENDEDOR, CLIENTE propietario | 200, detalle. 404 si el recurso no existe para el usuario. |
| GET /api/v1/staff/drivers | ADMIN, OPERADORA | 200, repartidores activos. |
| GET /api/v1/admin/users, POST /api/v1/admin/users | ADMIN | Listado 200. Alta con name, email, password, role → 201. |
| PUT /api/v1/admin/users/{id} | ADMIN | name, email, password, role y enabled → 200. |
| PATCH /api/v1/admin/users/{id}/deactivate | ADMIN | 200, cuenta desactivada. |

La sincronización de estados usa el principal por la red interna de Docker. Esa operación exige la identidad del actor y la clave de servicio.

## API de despachos

| Método y ruta local | Acceso | Entrada y respuesta |
|---|---|---|
| POST /api/v1/deliveries/assign | ADMIN, OPERADORA | orderId, driverEmail, latitude, longitude → 201, ASIGNADO. |
| GET /api/v1/deliveries | ADMIN, OPERADORA | 200, lista de entregas. |
| GET /api/v1/deliveries/mine | REPARTIDOR, ADMIN | 200, asignaciones de la cuenta. |
| PATCH /api/v1/deliveries/{id}/location | Repartidor asignado | latitude, longitude → 200, ubicación guardada. |
| PATCH /api/v1/deliveries/{id}/status | Repartidor asignado, OPERADORA, ADMIN | status, paymentConfirmed → 200. ENTREGADO exige confirmar el pago. |
| GET /api/v1/deliveries/order/{orderId} | CLIENTE propietario, repartidor asignado, ADMIN, OPERADORA | 200, estado, destino y última ubicación. El correo del repartidor se oculta al cliente. |

El frontend envía JSON y Authorization: Bearer en las rutas protegidas. Los errores de aplicación usan un atributo error. Los códigos comunes son 400 para datos inválidos, 401 para sesión ausente o inválida, 403 para permisos insuficientes, 404 para recurso no visible y 409 para conflictos.

[Controladores y DTO del principal](https://github.com/vicentevergara1/backend-caso-gas/tree/main/src/main/java/cl/duoc/gaselvolcan) · [Controlador y DTO de despachos](https://github.com/vicentevergara1/backend-caso-gas/tree/main/despachos/src/main/java/cl/duoc/gaselvolcan/dispatch) · [Servicios React](../../src/services)
