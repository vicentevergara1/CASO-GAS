# Documentación de APIs · Gas El Volcán

DSY1104 · Evaluación Final Transversal · Forma C

En local, el principal escucha en el puerto 8080 y despachos en el 8081. Los dos usan el prefijo `/api/v1`. La configuración de `.env.defensa` abre la documentación de cada servicio. [Swagger principal](http://localhost:8080/swagger-ui/index.html) · [Swagger despachos](http://localhost:8081/swagger-ui/index.html)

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

Para actualizar el estado de un pedido, despachos llama al principal por la red de Docker. Esa llamada lleva el JWT del usuario y la clave de servicio.

## API de despachos

| Método y ruta local | Acceso | Entrada y respuesta |
|---|---|---|
| POST /api/v1/deliveries/assign | ADMIN, OPERADORA | orderId, driverEmail, latitude, longitude → 201, ASIGNADO. |
| GET /api/v1/deliveries | ADMIN, OPERADORA | 200, lista de entregas. |
| GET /api/v1/deliveries/mine | REPARTIDOR, ADMIN | 200, asignaciones de la cuenta. |
| PATCH /api/v1/deliveries/{id}/location | Repartidor asignado | latitude, longitude → 200, ubicación guardada. |
| PATCH /api/v1/deliveries/{id}/status | Repartidor asignado, OPERADORA, ADMIN | status, paymentConfirmed → 200. ENTREGADO exige confirmar el pago. |
| GET /api/v1/deliveries/order/{orderId} | CLIENTE propietario, repartidor asignado, ADMIN, OPERADORA | 200, estado, destino y última ubicación. El correo del repartidor se oculta al cliente. |

Las peticiones envían JSON y las rutas protegidas esperan `Authorization: Bearer <token>`. El detalle de cada error viene en el campo `error`. La API responde 400 si los datos son inválidos, 401 si falta la sesión o venció, 403 si el perfil carece de permiso, 404 si el recurso no está disponible para el usuario y 409 si la operación entra en conflicto con su estado.

[Controladores y DTO del principal](https://github.com/vicentevergara1/backend-caso-gas/tree/main/src/main/java/cl/duoc/gaselvolcan) · [Controlador y DTO de despachos](https://github.com/vicentevergara1/backend-caso-gas/tree/main/despachos/src/main/java/cl/duoc/gaselvolcan/dispatch) · [Servicios React](../../src/services)
