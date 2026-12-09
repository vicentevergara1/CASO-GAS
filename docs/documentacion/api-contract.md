# Documentación de APIs — Gas El Volcán

## API REST `/api/v1` · Contrato de integración v2.1

| Campo | Valor |
|---|---|
| **Proyecto** | Gas El Volcán — Tienda en línea |
| **Asignatura** | DSY1104 — Desarrollo Fullstack II |
| **Documento** | Documentación de APIs |
| **Versión** | 2.1 — Implementada |
| **Fecha** | 2026-12-08 |
| **API** | `/api/v1` |
| **Estado** | Implementada y verificada |
| **Backend** | Java 17 · Spring Boot 3.2.4 · Spring Security · JPA · MySQL 8.4 |
| **Frontend** | React 18 · Vite 5 · Fetch API |

Este documento es la referencia técnica de la API REST del sistema Gas El Volcán.
Describe las convenciones de transporte, autenticación, autorización, errores,
límites de peticiones, endpoints, DTOs y el uso de Swagger/OpenAPI.

El backend implementa el contrato y el frontend lo consume mediante los
adaptadores `real`; los adaptadores `mock` mantienen la misma forma de datos para
desarrollo y pruebas sin backend. Los cambios incompatibles requieren una nueva
versión de la ruta (`/api/v2`).

---

## 1. Convenciones

### 1.1 URL y formato

- Todas las rutas son relativas a `VITE_API_URL`, por ejemplo
  `http://localhost:8080/api/v1/products`.
- Las peticiones y respuestas usan `Content-Type: application/json; charset=UTF-8`.
- Las fechas son ISO 8601 en UTC, por ejemplo `2026-12-04T18:30:00Z`.
- Los identificadores de producto son `string`; los de usuario, categoría y
  pedido son `number`.
- Los listados se devuelven como arreglos JSON, sin envoltorio. No hay paginación
  en esta versión del contrato.

### 1.2 Dinero

- `price`, `unitPrice` y `total` son números JSON con hasta dos decimales.
- El backend los representa con `BigDecimal` y `DECIMAL(12,2)`.
- El frontend los trata como `number`, valida como máximo dos decimales y los
  formatea con `Intl.NumberFormat("es-CL")`.
- El total de un pedido siempre lo calcula el backend. El request no envía precios.
- No se usa `BigInt` en el frontend: `JSON.stringify` no lo serializa.

### 1.3 Autenticación

- Las rutas protegidas requieren `Authorization: Bearer <accessToken>`.
- El access token dura **15 minutos** y se mantiene **en memoria**, nunca en
  `localStorage`.
- El refresh token viaja en la cookie `gas_refresh`, con `HttpOnly`, `SameSite=Lax`
  y `Secure` en producción. Su duración es de **7 días**.
- El refresh token rota en cada llamada a `POST /auth/refresh`; el token anterior
  deja de ser válido. El frontend debe usar un singleton para evitar llamadas
  duplicadas por `StrictMode` o varias pestañas.
- Al cargar la aplicación se intenta `POST /auth/refresh`; si falla, la sesión
  queda anónima.
- `POST /auth/logout` invalida la sesión del refresh y borra la cookie.
- Los endpoints que usan la cookie (`refresh` y `logout`) exigen un `Origin` o
  `Referer` confiable; sin él responden `403 Origen requerido`.
- El backend valida el emisor, la existencia de la cuenta y el rol actual en cada
  access token. Un token de una cuenta eliminada o degradada deja de ser válido.
- No se guardan tokens ni datos de tarjeta en `localStorage`.

### 1.4 Roles

La API devuelve los roles sin el prefijo `ROLE_`:

| Valor API | Etiqueta de interfaz |
|---|---|
| `ADMIN` | Administrador |
| `VENDEDOR` | Vendedor |
| `CLIENTE` | Cliente |

El registro público siempre crea un `CLIENTE`. Solo un `ADMIN` puede crear
usuarios con otro rol mediante `POST /admin/users`.

### 1.5 Errores

Todos los errores usan el mismo cuerpo:

```json
{ "error": "Descripción legible del problema" }
```

| Código | Cuándo se usa |
|---|---|
| `400` | Datos inválidos, campos faltantes, formato incorrecto o total del pedido fuera de rango. |
| `401` | Credenciales incorrectas, token ausente/vencido, refresh inválido o cuenta no válida. |
| `403` | Rol insuficiente, origen no permitido o ausencia de origen confiable en refresh/logout. |
| `404` | El recurso solicitado no existe. |
| `405` | Método HTTP no permitido para la ruta. |
| `409` | Conflicto: correo, RUN o código duplicado; stock insuficiente; transición inválida; usuario con pedidos o último administrador. |
| `429` | Límite de peticiones excedido (login, registro o contacto). |
| `500` | Error no controlado del servidor. |

El frontend no debe mostrar el texto técnico de un `500`. Los mensajes de `400`,
`401`, `403`, `404` y `409` se muestran junto al campo o en el bloque de error que
corresponda.

### 1.6 CORS y cookies

- El backend acepta únicamente orígenes exactos configurados en
  `FRONTEND_ORIGIN` (por defecto `http://localhost:5173`). No se permite `*` con
  credenciales.
- `Access-Control-Allow-Credentials` es `true`; las peticiones que dependen de la
  cookie de refresh se hacen con `credentials: "include"`.
- Si un método inseguro no trae `Origin`, se valida `Referer`. Un `Origin: null`
  o un origen ajeno responde `403 Origen no permitido`.
- Cuando el frontend y la API están en sitios distintos, la cookie usa
  `Secure` y `SameSite=None`. Si el navegador bloquea cookies de terceros, el
  access token puede funcionar, pero el refresh al recargar puede fallar.
- Límites en memoria por IP e instancia:
  - Login: 5 fallos por correo + IP cada 15 minutos.
  - Registro: 5 intentos por IP cada hora.
  - Contacto: 5 consultas por IP cada 15 minutos.
  - Los intentos inválidos también consumen el límite. La respuesta es `429`.
- El backend confía en `server.forward-headers-strategy=framework` para obtener
  la IP real desde el proxy (Tailscale Funnel) mediante `getRemoteAddr()`.

### 1.7 Versionado

- La versión vive en la ruta: `/api/v1`.
- Los cambios compatibles (campos nuevos opcionales, endpoints nuevos) se agregan
  dentro de `v1`.
- Un cambio incompatible (renombrar o quitar campos, cambiar el significado de un
  estado) requiere `/api/v2`.
- Swagger UI: `/swagger-ui/index.html` (redirección desde `/swagger-ui.html`).
- OpenAPI JSON: `/v3/api-docs`.
- En perfil `prod`/estricto, Swagger requiere rol `ADMIN`. En desarrollo es
  público. La UI permite autenticarse con `Bearer <accessToken>`.

<!-- DIAGRAM:request -->

---

## 2. Resumen de endpoints

| Método | Ruta | Acceso | Éxito | Descripción |
|---|---|---|---|---|
| `POST` | `/auth/register` | Público | `201` | Registra un cliente y abre sesión. |
| `POST` | `/auth/login` | Público | `200` | Inicia sesión. |
| `POST` | `/auth/refresh` | Cookie | `200` | Renueva el access token. |
| `POST` | `/auth/logout` | Cookie | `204` | Cierra la sesión. |
| `GET` | `/auth/me` | Autenticado | `200` | Devuelve el usuario actual. |
| `GET` | `/categories` | Público | `200` | Lista las categorías. |
| `GET` | `/products` | Público | `200` | Lista el catálogo. |
| `GET` | `/products/{id}` | Público | `200` | Detalle de un producto. |
| `POST` | `/products` | `ADMIN` | `201` | Crea un producto. |
| `PUT` | `/products/{id}` | `ADMIN` | `200` | Actualiza un producto. |
| `DELETE` | `/products/{id}` | `ADMIN` | `204` | Elimina un producto. |
| `POST` | `/orders` | `ADMIN`, `CLIENTE` | `201` | Crea un pedido y descuenta stock. |
| `GET` | `/orders` | `ADMIN`, `VENDEDOR` | `200` | Lista todos los pedidos. |
| `GET` | `/orders/{id}` | `ADMIN`, `VENDEDOR` | `200` | Detalle de un pedido. |
| `GET` | `/orders/mine` | `ADMIN`, `CLIENTE` | `200` | Pedidos del usuario actual. |
| `PATCH` | `/orders/{id}/status` | `ADMIN`, `VENDEDOR` | `200` | Cambia el estado de un pedido. |
| `GET` | `/admin/users` | `ADMIN` | `200` | Lista usuarios. |
| `POST` | `/admin/users` | `ADMIN` | `201` | Crea un usuario. |
| `PUT` | `/admin/users/{id}` | `ADMIN` | `200` | Actualiza un usuario. |
| `DELETE` | `/admin/users/{id}` | `ADMIN` | `204` | Elimina un usuario. |
| `POST` | `/contact` | Público | `201` | Registra una consulta de contacto. |
| `GET` | `/admin/contact` | `ADMIN` | `200` | Lista las consultas de contacto, solo lectura. |

---

## 3. Autenticación

### 3.1 `POST /auth/register`

Registra un cliente y devuelve la sesión iniciada.

**Request**

```json
{
  "run": "12345678",
  "firstName": "Juan",
  "lastName": "Pérez",
  "email": "juan@gmail.com",
  "password": "1234",
  "birthDate": "1998-05-14",
  "region": "Metropolitana",
  "commune": "Maipú",
  "address": "Av. Pajaritos 1234"
}
```

**Validaciones**

| Campo | Regla |
|---|---|
| `run` | Opcional. Si se envía, 7 a 9 dígitos sin puntos ni guion y único. Se guarda como `null` si falta. |
| `firstName` | Requerido. Máximo 50 caracteres. |
| `lastName` | Opcional. Máximo 100 caracteres; puede quedar vacío. |
| `email` | Requerido. Máximo 100 caracteres. Dominios permitidos: `@duoc.cl`, `@profesor.duoc.cl`, `@gmail.com`. |
| `password` | Requerido. Entre 4 y 10 caracteres. |
| `birthDate` | Opcional. Fecha ISO `YYYY-MM-DD`; no puede ser futura. |
| `region` | Opcional. Si se envía `commune`, debe ser una región válida. |
| `commune` | Opcional. Debe pertenecer a `region`. |
| `address` | Opcional. Máximo 300 caracteres. |

**Response `201`**

```json
{
  "accessToken": "eyJ...",
  "user": {
    "id": 12,
    "run": "12345678",
    "firstName": "Juan",
    "lastName": "Pérez",
    "email": "juan@gmail.com",
    "birthDate": "1998-05-14",
    "region": "Metropolitana",
    "commune": "Maipú",
    "address": "Av. Pajaritos 1234",
    "role": "CLIENTE"
  }
}
```

También envía `Set-Cookie: gas_refresh=...; HttpOnly; SameSite=Lax; Path=/api/v1/auth`.

**Errores:** `400`, `409` (correo o RUN ya registrado), `429` (límite por IP), `500`.

### 3.2 `POST /auth/login`

**Request**

```json
{
  "email": "juan@gmail.com",
  "password": "1234"
}
```

**Validaciones**

| Campo | Regla |
|---|---|
| `email` | Requerido. Máximo 100 caracteres. Dominios permitidos. |
| `password` | Requerido. Entre 4 y 10 caracteres. |

**Response `200`:** mismo `AuthResponse` que el registro, más la cookie de refresh.

**Errores:** `400`, `401` (credenciales incorrectas), `429` (5 fallos por correo + IP en 15 minutos), `500`.

### 3.3 `POST /auth/refresh`

No lleva cuerpo. Usa la cookie `gas_refresh`.

**Response `200`:** `AuthResponse` con un access token nuevo y una cookie rotada.

**Errores:** `401` (cookie ausente, vencida o ya rotada), `403` (sin `Origin`/`Referer` confiable), `500`.

### 3.4 `POST /auth/logout`

No lleva cuerpo. Es idempotente.

**Response `204`:** sin cuerpo; invalida el refresh y borra la cookie.

**Errores:** `403` (sin `Origin`/`Referer` confiable).

### 3.5 `GET /auth/me`

Requiere `Authorization: Bearer <accessToken>`.

**Response `200`:** `UserView`.

**Errores:** `401`, `500`.

---

## 4. Catálogo

### 4.1 `GET /categories`

**Response `200`**

```json
[
  { "id": 1, "name": "Cilindros", "slug": "cilindros" },
  { "id": 2, "name": "Mangueras", "slug": "mangueras" }
]
```

### 4.2 `GET /products`

**Response `200`**

```json
[
  {
    "id": "cilindro-5kg",
    "code": "GAS-005",
    "name": "Cilindro Gas 5 Kg",
    "category": "Cilindros",
    "categoryAnchor": "cilindros",
    "price": 6500.0,
    "stock": 24,
    "criticalStock": 5,
    "image": "5kg.png",
    "description": "Compacto y liviano, ideal para estufas pequeñas.",
    "featured": false
  }
]
```

### 4.3 `GET /products/{id}`

**Response `200`:** un `ProductView`.

**Errores:** `404`.

### 4.4 `POST /products`

Requiere `ADMIN`.

**Request:** `ProductRequest`.

```json
{
  "code": "GAS-005",
  "name": "Cilindro Gas 5 Kg",
  "category": "Cilindros",
  "price": 6500.0,
  "stock": 24,
  "criticalStock": 5,
  "image": "5kg.png",
  "description": "Compacto y liviano, ideal para estufas pequeñas.",
  "featured": false
}
```

**Validaciones**

| Campo | Regla |
|---|---|
| `code` | Requerido. Mínimo 3 caracteres. Único en el catálogo. |
| `name` | Requerido. Máximo 100 caracteres. |
| `category` | Requerido. Debe existir en `/categories`. |
| `price` | Requerido. `>= 0`, hasta 10 dígitos enteros y 2 decimales (`DECIMAL(12,2)`). |
| `stock` | Requerido. Entero `>= 0`. |
| `criticalStock` | Requerido. Entero `>= 0`. |
| `image` | Opcional. Nombre de archivo de `public/assets/images` (`png`, `jpg`, `jpeg`, `webp` o `avif`), máximo 100 caracteres. No se aceptan data URLs. |
| `description` | Opcional. Máximo 500 caracteres. |
| `featured` | Opcional. Booleano; por defecto `false`. |

**Response `201`:** `ProductView`.

**Errores:** `400`, `401`, `403`, `409` (código duplicado), `500`.

### 4.5 `PUT /products/{id}`

Requiere `ADMIN`. Reemplaza los campos editables con el mismo `ProductRequest`.

**Response `200`:** `ProductView` actualizado.

**Errores:** `400`, `401`, `403`, `404`, `409`, `500`.

### 4.6 `DELETE /products/{id}`

Requiere `ADMIN`.

**Response `204`:** sin cuerpo.

**Errores:** `401`, `403`, `404`, `409` (producto referenciado por un pedido, si
el backend decide impedir el borrado), `500`.

---

## 5. Pedidos

### 5.1 `POST /orders`

Requiere `ADMIN` o `CLIENTE`. El backend calcula precios y total, valida stock y
descuenta existencias dentro de una transacción.

**Request**

```json
{
  "items": [
    { "id": "cilindro-5kg", "qty": 2 },
    { "id": "manguera-1-5m", "qty": 1 }
  ],
  "name": "Juan Pérez",
  "phone": "+56912345678",
  "email": "juan@gmail.com",
  "address": "Av. Pajaritos 1234",
  "commune": "Maipú",
  "paymentMethod": "transfer"
}
```

**Validaciones**

| Campo | Regla |
|---|---|
| `items` | Requerido. Al menos un elemento. |
| `items[].id` | Requerido. Producto existente. |
| `items[].qty` | Requerido. Entero entre 1 y 50. |
| `name` | Requerido. Máximo 100 caracteres. |
| `phone` | Requerido. Entre 8 y 20 caracteres; se aceptan `+`, espacios y guiones. |
| `email` | Requerido. Máximo 100 caracteres. Dominios permitidos. |
| `address` | Requerido. Máximo 300 caracteres. |
| `commune` | Requerido. |
| `paymentMethod` | Requerido. `card`, `transfer` o `cash`. |

No se envían datos de tarjeta. El método `card` solo registra la intención de pago;
la pasarela queda fuera de este alcance.

**Response `201`:** `OrderView`.

**Errores:** `400` (producto inexistente, repetido o total fuera de rango),
`401`, `403`, `409` (stock insuficiente), `500`.

El cliente no debe reintentar automáticamente un `POST /orders` después de un
timeout: el pedido pudo haberse creado y se duplicaría.

### 5.2 `GET /orders`

Requiere `ADMIN` o `VENDEDOR`.

**Response `200`:** arreglo de `OrderView`, ordenado por `createdAt` descendente.

### 5.3 `GET /orders/{id}`

Requiere `ADMIN` o `VENDEDOR`.

**Response `200`:** `OrderView`.

**Errores:** `401`, `403`, `404`.

### 5.4 `GET /orders/mine`

Requiere `ADMIN` o `CLIENTE`. Devuelve los pedidos del usuario autenticado.

**Response `200`:** arreglo de `OrderView`.

### 5.5 `PATCH /orders/{id}/status`

Requiere `ADMIN` o `VENDEDOR`.

**Request**

```json
{ "status": "ENVIADO" }
```

**Estados admitidos:** `PENDIENTE`, `EN_PREPARACION`, `ENVIADO`, `ENTREGADO`,
`CANCELADO`.

**Response `200`:** `OrderView` actualizado.

**Errores:** `400` (estado desconocido), `401`, `403`, `404`, `409` (transición no
permitida), `500`. Cancelar repone el stock una sola vez.

---

## 6. Administración de usuarios

### 6.1 `GET /admin/users`

Requiere `ADMIN`.

**Response `200`:** arreglo de `UserView`.

### 6.2 `POST /admin/users`

Requiere `ADMIN`.

**Request**

```json
{
  "run": "98765432",
  "firstName": "Ana",
  "lastName": "Soto",
  "email": "ana@duoc.cl",
  "password": "1234",
  "birthDate": "1990-01-20",
  "region": "Valparaíso",
  "commune": "Viña del Mar",
  "address": "Calle 1 234",
  "role": "VENDEDOR"
}
```

Las validaciones de campos son las mismas que en el registro: `run` y
`lastName` son opcionales; `firstName`, `email` y `role` son obligatorios.
`password` es obligatorio al crear y opcional al actualizar. `role` debe ser
`ADMIN`, `VENDEDOR` o `CLIENTE`.

**Response `201`:** `UserView`.

**Errores:** `400`, `401`, `403`, `409`, `500`.

### 6.3 `PUT /admin/users/{id}`

Requiere `ADMIN`. Reemplaza los campos editables del usuario. `password` es
opcional: si se omite, la contraseña actual se conserva.

**Response `200`:** `UserView`.

**Errores:** `400`, `401`, `403`, `404`, `409`, `500`.

No se permite que un administrador se quite a sí mismo el rol `ADMIN` si es el
último administrador.

### 6.4 `DELETE /admin/users/{id}`

Requiere `ADMIN`.

**Response `204`:** sin cuerpo.

**Errores:** `401`, `403`, `404`, `409` (el usuario tiene pedidos o es el último
administrador), `500`.

Un administrador no puede eliminar su propia cuenta desde este endpoint.

---

## 7. Contacto

### 7.1 `POST /contact`

Público.

**Request**

```json
{
  "name": "Juan Pérez",
  "email": "juan@gmail.com",
  "comment": "Consulta por cilindro de 15 kg"
}
```

**Validaciones**

| Campo | Regla |
|---|---|
| `name` | Requerido. Máximo 100 caracteres. |
| `email` | Requerido. Máximo 100 caracteres. Dominios permitidos. |
| `comment` | Requerido. Máximo 500 caracteres. |

**Response `201`**

```json
{
  "id": 7,
  "createdAt": "2026-12-04T18:30:00Z",
  "status": "NUEVO"
}
```

**Errores:** `400`, `429` (5 consultas por IP en 15 minutos), `500`.

### 7.2 `GET /admin/contact`

Requiere `ADMIN`.

**Query**

| Parámetro | Valor |
|---|---|
| `page` | Número de página, base 0. |
| `size` | Tamaño de página, por defecto 20. |

**Response `200`**

```json
{
  "content": [
    {
      "id": 7,
      "name": "Juan Pérez",
      "email": "juan@gmail.com",
      "comment": "Consulta por cilindro de 15 kg",
      "createdAt": "2026-12-04T18:30:00Z",
      "status": "NUEVO"
    }
  ],
  "number": 0,
  "size": 20,
  "totalElements": 1,
  "totalPages": 1
}
```

Es una bandeja de solo lectura: no hay endpoints para responder, editar ni
eliminar mensajes.

**Errores:** `401`, `403`, `500`.

---

## 8. DTOs

### 8.1 `UserView`

| Campo | Tipo | Nulo |
|---|---|---|
| `id` | `number` | No |
| `run` | `string` | Sí; `null` si no se informó. |
| `firstName` | `string` | No |
| `lastName` | `string` | No; puede ser cadena vacía. |
| `email` | `string` | No |
| `birthDate` | `string` (`YYYY-MM-DD`) | Sí |
| `region` | `string` | Sí |
| `commune` | `string` | Sí |
| `address` | `string` | Sí |
| `role` | `"ADMIN" \| "VENDEDOR" \| "CLIENTE"` | No |

### 8.2 `AuthResponse`

| Campo | Tipo |
|---|---|
| `accessToken` | `string` |
| `user` | `UserView` |

### 8.3 `ProductView`

| Campo | Tipo | Nota |
|---|---|---|
| `id` | `string` | Estable; no cambia al editar. |
| `code` | `string` | Único y visible para el administrador. |
| `name` | `string` | |
| `category` | `string` | Nombre de la categoría. |
| `categoryAnchor` | `string` | Slug derivado de la categoría; solo lectura. |
| `price` | `number` | Hasta dos decimales. |
| `stock` | `number` | Entero. |
| `criticalStock` | `number` | Entero; umbral de alerta. |
| `image` | `string` | Nombre de archivo de `public/assets/images`; puede ser vacío. |
| `description` | `string` | Puede ser vacío. |
| `featured` | `boolean` | |

### 8.4 `OrderView`

| Campo | Tipo |
|---|---|
| `id` | `number` |
| `customerName` | `string` |
| `email` | `string` |
| `address` | `string` |
| `commune` | `string` |
| `phone` | `string` |
| `paymentMethod` | `"card" \| "transfer" \| "cash"` |
| `status` | `OrderStatus` |
| `total` | `number` |
| `createdAt` | `string` (ISO 8601) |
| `items` | `OrderLineView[]` |

### 8.5 `OrderLineView`

| Campo | Tipo |
|---|---|
| `productId` | `string` |
| `productName` | `string` |
| `unitPrice` | `number` |
| `quantity` | `number` |

### 8.6 `ContactView`

| Campo | Tipo |
|---|---|
| `id` | `number` |
| `createdAt` | `string` (ISO 8601) |
| `status` | `"NUEVO"` |

### 8.7 `AdminContactView`

| Campo | Tipo |
|---|---|
| `id` | `number` |
| `name` | `string` |
| `email` | `string` |
| `comment` | `string` |
| `createdAt` | `string` (ISO 8601) |
| `status` | `string` (`NUEVO`) |

### 8.8 Página de contacto

`GET /admin/contact` devuelve un objeto `Page` de Spring:

| Campo | Tipo |
|---|---|
| `content` | `AdminContactView[]` |
| `number` | `number` (página base 0) |
| `size` | `number` |
| `totalElements` | `number` |
| `totalPages` | `number` |

---

## 9. Estado de implementación e integración

El backend Spring Boot implementa la totalidad de los endpoints de este
documento y el frontend los consume en `VITE_API_MODE=real` mediante `fetch`.
Los adaptadores `mock` conservan la misma forma de request/response para
desarrollo local y pruebas automatizadas.

| Aspecto | Implementación verificada |
|---|---|
| Autenticación | Registro, login, refresh rotativo y logout con cookie `HttpOnly`. |
| Autorización | JWT con emisor, cuenta y rol actual; reglas por URL y roles `ADMIN`, `VENDEDOR`, `CLIENTE`. |
| Catálogo | Categorías, listado, detalle y CRUD de productos con precios `DECIMAL(12,2)`. |
| Pedidos | Creación transaccional, descuento de stock, listado, historial propio y cambio de estado. |
| Cancelación | Repone el stock una sola vez y usa bloqueo pesimista de pedido y productos. |
| Usuarios | CRUD administrativo; RUN y apellido opcionales; último admin protegido. |
| Contacto | Formulario público y bandeja administrativa paginada de solo lectura. |
| Errores | Cuerpo JSON uniforme `{ "error": "..." }` en 400/401/403/404/405/409/429/500. |
| Base de datos | MySQL 8.4, JPA y Flyway V1/V2/V3 con `ddl-auto=validate`. |
| Documentación | Swagger/OpenAPI en `/swagger-ui/index.html` y `/v3/api-docs`. |
| Pruebas | Backend: 71 pruebas; frontend: 79 pruebas; MySQL 8.4 con Testcontainers. |

Notas de integración:

- Los precios y totales se envían como números JSON con hasta dos decimales; el
  backend los calcula y persiste como `BigDecimal`.
- El frontend no envía precios al crear un pedido. Solo envía `id` y `qty`.
- El access token vive en memoria; el refresh se guarda en la cookie
  `gas_refresh`. El backend rota el refresh en cada uso.
- El origen del frontend debe estar exactamente en `FRONTEND_ORIGIN`. En
  desarrollo: `http://localhost:5173`; en producción:
  `https://vicentevergara1.github.io`.
- La API pública usa Tailscale Funnel con HTTPS. MySQL y SSH permanecen en
  `127.0.0.1` y no se exponen a Internet.
- El formulario de productos del frontend aún fuerza precio entero, aunque la
  API acepta decimales. Es una diferencia de interfaz, no del contrato.

---

## 10. Reglas transversales

- Validar en el cliente para dar retroalimentación inmediata, pero aceptar la
  validación del servidor como definitiva.
- No confiar en el rol del cliente para autorizar: el backend es la frontera de
  seguridad.
- No registrar correos, RUN, direcciones ni tokens en logs del frontend.
- No incluir secretos en el bundle. Solo variables `VITE_*` públicas.
- No usar `dangerouslySetInnerHTML` con comentarios de contacto ni descripciones.
- Escapar y sanitizar cualquier contenido que provenga de la API antes de
  insertarlo en el DOM.
- Las peticiones que dependen de la cookie de refresh usan `credentials: "include"`.
- Un `401` se reintenta como máximo una vez, después de un refresh exitoso. No se
  reintentan `POST /orders` ni otras operaciones no idempotentes.
- Un `429` no se reintenta automáticamente: se informa al usuario y se espera a
  que termine la ventana del límite.
