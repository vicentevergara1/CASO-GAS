# Documentación de APIs e Integración

## Gas El Volcán · Frontend React + API Spring Boot

| Campo | Valor |
|---|---|
| **Proyecto** | Gas El Volcán — Tienda en línea |
| **Asignatura** | DSY1104 — Desarrollo Fullstack II |
| **Documento** | APIs e Integración |
| **Versión** | 1.0 — Final |
| **Fecha** | 2026-12-08 |
| **Estado** | Implementado y verificado |
| **Frontend** | React 18 · Vite 5 · Fetch API |
| **Backend** | Java 17 · Spring Boot 3.2.4 · JPA · MySQL 8.4 |
| **API** | REST JSON versionada en `/api/v1` |

Este documento explica cómo se comunican el frontend React y el backend Spring
Boot de Gas El Volcán. Cubre la arquitectura de integración, el modelo de la base
de datos, los endpoints utilizados por cada flujo, la autenticación, el manejo de
errores, las pruebas y los resultados obtenidos.

La referencia detallada de cada endpoint, DTO y código de error está en
`docs/documentacion/api-contract.md` y en la interfaz Swagger del backend. El ERS del proyecto
(`docs/ERS/ERS_Gas_El_Volcan.md`) describe los requisitos y la trazabilidad funcional.

---

## 1. Objetivo y alcance

### 1.1 Propósito

Demostrar que la solución no es un prototipo aislado: el frontend consume una API
REST real, la API aplica reglas de negocio y seguridad, y ambos comparten un
modelo de datos persistente en MySQL.

El documento responde cuatro preguntas concretas:

1. ¿Cómo está compuesta la integración entre frontend, API y base de datos?
2. ¿Qué modelo de datos usa la API y cómo se relacionan sus entidades?
3. ¿Qué endpoints consume cada flujo de la interfaz?
4. ¿Qué pruebas y verificaciones demuestran que la comunicación funciona?

### 1.2 Alcance

Incluye:

- Arquitectura de despliegue e integración.
- Modelo relacional, claves y relaciones.
- Capa HTTP del frontend, adaptadores `real`/`mock` y manejo de sesión.
- Flujos de autenticación, catálogo, pedido, cancelación, administración y
  contacto.
- Seguridad de la integración: CORS, cookies, JWT, roles y límites.
- Pruebas automatizadas, pruebas E2E y resultados de comunicación.
- Operación, variables y diagnóstico de fallos frecuentes.

No incluye:

- Pasarela de pagos real.
- Envío de correos o respuestas automáticas de contacto.
- Transporte externo, GPS o seguimiento en tiempo real.
- Aplicación móvil nativa.
- Alta disponibilidad o despliegue multi-instancia.

### 1.3 Documentos relacionados

| Documento | Uso |
|---|---|
| `docs/ERS/ERS_Gas_El_Volcan.md` | Requisitos, alcance y trazabilidad. |
| `docs/documentacion/api-contract.md` | Referencia completa de endpoints y DTOs. |
| `docs/implementacion-frontend.md` | Organización interna del frontend. |
| `docs/documentacion/cobertura-testing.md` | Detalle de las 79 pruebas frontend. |
| `backend-caso-gas/docs/despliegue-backend.md` | Runbook de operación del backend. |
| Swagger `/swagger-ui/index.html` | Contrato interactivo de la API. |

---

## 2. Arquitectura de integración

### 2.1 Vista general

<!-- DIAGRAM:context -->

La integración tiene cinco piezas:

| Componente | Responsabilidad |
|---|---|
| SPA React | Rutas, pantallas, carrito, formularios y consumo de la API. |
| GitHub Pages | Publicación estática del frontend bajo `/CASO-GAS/`. |
| Tailscale Funnel | Publica la API local por HTTPS con un hostname estable. |
| API Spring Boot | Seguridad, validación, reglas de negocio y persistencia. |
| MySQL 8.4 | Datos de usuarios, catálogo, pedidos y contacto. |

El navegador nunca accede directamente a MySQL. Tampoco accede al puerto 8080 del
servidor: el tráfico público entra por Funnel y se redirige a
`http://127.0.0.1:8080`. MySQL escucha solo en `127.0.0.1:3306`.

### 2.2 Comunicación

- Protocolo: HTTPS en producción, HTTP en desarrollo local.
- Formato: JSON UTF-8.
- Base de la API: `/api/v1`.
- Autenticación: `Authorization: Bearer <accessToken>`.
- Sesión persistente: cookie `HttpOnly` `gas_refresh` con `credentials: include`.
- CORS: origen exacto configurado en `FRONTEND_ORIGIN`.
- Fechas: ISO 8601 en UTC.
- Dinero: números JSON con dos decimales; el backend usa `BigDecimal` y
  `DECIMAL(12,2)`.

### 2.3 Configuración de la integración

| Variable | Dónde se define | Ejemplo |
|---|---|---|
| `VITE_API_MODE` | Build del frontend | `real` |
| `VITE_API_URL` | Build del frontend | `https://gas-el-volcan.tail776eb3.ts.net` |
| `FRONTEND_ORIGIN` | Entorno del backend | `https://vicentevergara1.github.io` |
| `COOKIE_SECURE` | Entorno del backend | `true` en HTTPS |
| `COOKIE_SAME_SITE` | Entorno del backend | `None` entre sitios distintos |
| `DB_URL` | Entorno del backend | `jdbc:mysql://127.0.0.1:3306/gas_el_volcan...` |
| `DB_USER` | Entorno del backend | `gas_app` |
| `SERVER_ADDRESS` | Entorno del backend | `127.0.0.1` |

El workflow de GitHub Pages compila con `VITE_API_MODE=real` y usa
`VITE_API_URL` desde una variable del repositorio o el hostname de Funnel como
respaldo.

---

## 3. Modelo de base de datos

### 3.1 Motor y migraciones

- Motor: MySQL 8.4 en Docker.
- Base: `gas_el_volcan`.
- Esquema: Flyway `V1__baseline.sql`, `V2__perfil_precio_codigo_contacto.sql` y
  `V3__run_opcional.sql`.
- Runtime: `ddl-auto=validate`; Hibernate valida el esquema y no lo modifica.
- Datos iniciales: `InitialData` crea 4 categorías y 14 productos si las tablas
  están vacías; admin y vendedor se crean solo si se configuran sus variables.

### 3.2 Diagrama entidad-relación

<!-- DIAGRAM:er -->

### 3.3 Entidades principales

| Tabla | Propósito | Campos clave |
|---|---|---|
| `usuario` | Cuentas y perfiles | `id`, `run`, `first_name`, `last_name`, `email`, `password_hash`, `role` |
| `sesion_refresh` | Refresh tokens activos | `id`, `usuario_id`, `token_hash`, `expires_at` |
| `categoria` | Agrupación del catálogo | `id`, `name`, `slug` |
| `producto` | Catálogo e inventario | `id`, `code`, `categoria_id`, `price`, `stock`, `critical_stock` |
| `boleta` | Cabecera del pedido | `id`, `usuario_id`, `status`, `total`, `created_at` |
| `detalle_boleta` | Líneas históricas del pedido | `boleta_id`, `product_id`, `product_name`, `unit_price`, `quantity` |
| `mensaje_contacto` | Consultas del formulario | `id`, `name`, `email`, `comment`, `status`, `created_at` |

### 3.4 Relaciones e integridad

- `usuario 1 — N sesion_refresh`: cada refresh pertenece a una cuenta.
- `usuario 1 — N boleta`: cada pedido pertenece a un cliente.
- `categoria 1 — N producto`: cada producto tiene una categoría.
- `boleta 1 — N detalle_boleta`: el pedido conserva sus líneas.
- `producto 1 — N detalle_boleta`: la línea referencia el producto original.

Reglas de integridad relevantes:

- `usuario.email` y `usuario.run` son únicos; `run` admite `NULL`.
- `producto.code` es único.
- `detalle_boleta` guarda nombre y precio unitario como **snapshot**: si el
  producto cambia o se elimina, el pedido histórico conserva lo vendido.
- `boleta.total` y los precios usan `DECIMAL(12,2)`.
- El pedido se crea en una transacción: bloquea productos, valida stock,
  descuenta cantidades y guarda cabecera y líneas.
- Cancelar un pedido repone el stock una sola vez y usa bloqueo pesimista del
  pedido y de los productos.
- Los mensajes de contacto son de solo lectura para administración.

---

## 4. Capa de integración del frontend

### 4.1 Cliente HTTP

`src/services/api.js` centraliza las llamadas:

- Construye la URL con `VITE_API_URL` + `/api/v1`.
- Envía `Content-Type: application/json`.
- Agrega `credentials: "include"` para la cookie de refresh.
- Adjunta `Authorization: Bearer` cuando hay access token en memoria.
- Convierte errores HTTP en un objeto de error con mensaje y código.
- Distingue timeout, cancelación y error de red.
- Ante un `401`, intenta un refresh una sola vez mediante un singleton.

El access token **no se guarda en `localStorage`**. Se mantiene en memoria y se
pierde al recargar; la sesión se recupera con `POST /auth/refresh`.

### 4.2 Adaptadores `real` y `mock`

| Modo | Uso | Persistencia |
|---|---|---|
| `real` | Integración con Spring Boot | MySQL a través de la API |
| `mock` | Desarrollo y pruebas sin backend | `localStorage` |

Ambos adaptadores exponen las mismas funciones y devuelven la misma forma de
datos. Esto permite probar componentes y flujos sin depender del servidor.

### 4.3 Servicios por dominio

| Servicio | Endpoints principales | Pantallas |
|---|---|---|
| `auth.service` | `/auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/me` | Login, registro, cuenta, guardias de ruta |
| `products.service` | `/products`, `/products/{id}`, CRUD de productos | Catálogo, detalle, admin de productos |
| `orders.service` | `/orders`, `/orders/mine`, `/orders/{id}/status` | Checkout, mis pedidos, admin de pedidos |
| `users.service` | `/admin/users` | Admin de usuarios |
| `contact.service` | `/contact`, `/admin/contact` | Contacto público, bandeja admin |

### 4.4 Mapeo de datos

Los mappers normalizan la respuesta del backend antes de entregarla a los
componentes:

- Productos: precio numérico, categoría y stock.
- Pedidos: estado, total, fecha y líneas.
- Usuarios: RUN opcional, nombres y rol.
- Contacto: página de mensajes y estado.

Los componentes nunca dependen de nombres internos de columnas ni de detalles de
JPA. Consumen el contrato JSON de la API.

---

## 5. Flujos de integración

### 5.1 Autenticación y sesión

<!-- DIAGRAM:auth -->

1. El usuario envía correo y contraseña a `POST /auth/login`.
2. La API aplica el límite de intentos, valida BCrypt y emite un access token de
   15 minutos y un refresh token de 7 días en cookie `HttpOnly`.
3. El frontend guarda el access token en memoria y el usuario en el contexto.
4. Al recargar, el frontend llama `POST /auth/refresh` con la cookie.
5. La API valida el origen, rota el refresh y entrega un access token nuevo.
6. Si el refresh falla, la sesión queda anónima.
7. Un `401` en una petición protegida se reintenta una sola vez tras refrescar.

El registro sigue el mismo mecanismo: `POST /auth/register` crea un `CLIENTE` y
devuelve la sesión iniciada. El RUN y el apellido son opcionales.

### 5.2 Catálogo y productos

1. El frontend llama `GET /products` al cargar la tienda.
2. La API devuelve el catálogo público con precio, stock y categoría.
3. El buscador y los filtros trabajan sobre los datos recibidos.
4. El detalle llama `GET /products/{id}`.
5. En modo real, la administración usa `POST`, `PUT` y `DELETE` con rol `ADMIN`.
6. Después de crear, editar o eliminar, el frontend refresca el catálogo.

### 5.3 Checkout y creación de pedido

<!-- DIAGRAM:purchase -->

El request solo contiene productos y cantidades. El backend:

- Valida datos de entrega y método de pago.
- Ordena las líneas por ID para evitar deadlocks.
- Bloquea los productos y verifica stock.
- Calcula el total con precios de la base de datos.
- Descuenta stock y guarda `boleta` + `detalle_boleta`.
- Responde `201 Created` con el pedido.

El frontend vacía el carrito solo después de recibir la confirmación y luego
refresca el catálogo para mostrar el stock actualizado.

### 5.4 Cambio de estado y cancelación

`PATCH /orders/{id}/status` requiere `ADMIN` o `VENDEDOR`.

Estados: `PENDIENTE → EN_PREPARACION → ENVIADO → ENTREGADO`.
`CANCELADO` se permite desde `PENDIENTE` y `EN_PREPARACION`.

La cancelación repone el stock una sola vez. La API bloquea el pedido y los
productos, y evita una segunda reposición si el pedido ya estaba cancelado.

### 5.5 Administración

| Operación | Endpoint | Rol |
|---|---|---|
| Listar usuarios | `GET /admin/users` | `ADMIN` |
| Crear usuario | `POST /admin/users` | `ADMIN` |
| Editar usuario | `PUT /admin/users/{id}` | `ADMIN` |
| Eliminar usuario | `DELETE /admin/users/{id}` | `ADMIN` |
| Leer mensajes | `GET /admin/contact` | `ADMIN` |

El frontend actual muestra usuarios en modo solo lectura y pedidos en un panel
provisional. La API ya soporta el CRUD y el cambio de estado; la integración
visual completa de esas dos pantallas queda como deuda de interfaz.

### 5.6 Contacto

`POST /contact` es público. Guarda nombre, correo, comentario, fecha y estado
`NUEVO`. `GET /admin/contact` devuelve una página de mensajes ordenados por fecha
descendente, solo para `ADMIN`. No existe endpoint para responder, editar ni
eliminar mensajes.

---

## 6. Seguridad de la integración

### 6.1 CORS y origen

- El backend acepta solo los orígenes exactos de `FRONTEND_ORIGIN`.
- No se usa `*` con credenciales.
- En producción, el origen es `https://vicentevergara1.github.io`.
- `refresh` y `logout` exigen `Origin` o `Referer` confiable.
- Un método inseguro con `Sec-Fetch-Site: cross-site` sin origen confiable se
  rechaza con `403`.

### 6.2 JWT y roles

- Firma HS256 con secreto de al menos 32 bytes.
- Emisor `gas-el-volcan`.
- Expiración de 15 minutos.
- El backend valida emisor, cuenta existente y rol actual en cada petición.
- Roles: `ADMIN`, `VENDEDOR`, `CLIENTE`.
- Un token de una cuenta eliminada o degradada deja de servir.

### 6.3 Cookie de refresh

- Nombre: `gas_refresh`.
- `HttpOnly`, `Path=/api/v1/auth`, 7 días.
- `Secure` y `SameSite=None` cuando frontend y API están en sitios distintos.
- Rotación en cada refresh; el token anterior se invalida.
- Máximo de 10 sesiones por usuario.
- Cambiar contraseña, correo o rol elimina las sesiones refresh activas.

### 6.4 CSRF y límites

CSRF está mitigado con `SameSite`, validación estricta de `Origin`/`Referer` y
cookie `HttpOnly`; no se usa token CSRF porque el frontend no envía
`X-XSRF-TOKEN`.

Límites en memoria por IP e instancia:

| Flujo | Límite | Ventana |
|---|---|---|
| Login | 5 fallos por correo + IP | 15 minutos |
| Registro | 5 intentos por IP | 1 hora |
| Contacto | 5 consultas por IP | 15 minutos |

Los intentos inválidos también cuentan. La respuesta es `429` con el JSON de
error uniforme. Al ser límites en memoria, no se comparten entre instancias.

---

## 7. Pruebas y evidencia

### 7.1 Pruebas automatizadas

| Suite | Cantidad | Cobertura principal |
|---|---:|---|
| Backend | 71 | Auth, JWT, rate limits, catálogo, pedidos, stock, usuarios, contacto, Flyway |
| Backend MySQL | 1 | Migraciones V1/V2/V3 sobre MySQL 8.4 real |
| Frontend | 79 | Componentes, servicios, adaptadores, contacto, carrito, checkout y accesibilidad |

Comandos de verificación:

```bash
# Backend
mvn -B test
mvn -B spotbugs:check
mvn -B verify

# Frontend
VITE_API_MODE=mock npm run test:evaluacion
npm run coverage:check
npm run lint
npm run build
```

Resultados al cierre:

- Backend: **71 pruebas, 0 fallos**; SpotBugs **0 hallazgos**; JAR generado.
- Frontend: **79 pruebas, 0 fallos**.
- Cobertura frontend de `services/` y `shared/`: **93.29% statements, 74.59%
  branches, 91.00% functions y 95.42% lines**.
- Cobertura global frontend: **43.82% statements, 33.83% branches, 52.09%
  functions y 43.58% lines**.

### 7.2 Pruebas de integración E2E

Se ejecutó un flujo completo con backend real y MySQL de prueba:

| Verificación | Resultado |
|---|---|
| Catálogo público | 14 productos y 4 categorías servidos por la API |
| Login administrador | `200` y acceso al panel |
| Registro de cliente | `201`, sesión iniciada y `run: null` |
| Carrito y checkout | Pedido creado con `201`, estado `PENDIENTE` |
| Descuento de stock | Producto `cilindro-11kg`: 100 → 99 |
| Cambio de estado | `PATCH` a `EN_PREPARACION`: `200` |
| Historial del cliente | `/orders/mine` muestra el pedido y su estado |
| Cancelación | `200`; stock 99 → 100 |
| Idempotencia de cancelación | Segundo `PATCH` a `CANCELADO`; stock sigue en 100 |
| Contacto | `POST /contact`: `201` |
| Bandeja admin | `GET /admin/contact`: `200`; acceso anónimo `401`, cliente `403` |

### 7.3 Verificación de comunicación

- `GET https://gas-el-volcan.tail776eb3.ts.net/api/v1/products` respondió `200`
  con el catálogo.
- El origen `https://vicentevergara1.github.io` debe estar configurado en
  `FRONTEND_ORIGIN`; si no, la API responde `403 Origen no permitido`.
- Las peticiones con credenciales reciben `Access-Control-Allow-Credentials:
  true` y el origen exacto, nunca `*`.
- Swagger responde en `/swagger-ui/index.html` y el JSON OpenAPI en
  `/v3/api-docs`.
- Los errores conservan el contrato `{ "error": "..." }` en todos los códigos.

---

## 8. Resultado de la comunicación

La integración REST quedó operativa para los flujos de la entrega:

- El frontend muestra datos reales del backend, no solo mocks.
- Login, refresh, logout y rutas protegidas funcionan con JWT y roles.
- El catálogo, el detalle y el stock provienen de MySQL.
- El checkout crea pedidos reales y descuenta stock.
- La cancelación repone stock y es idempotente.
- El contacto guarda mensajes y el administrador puede leerlos.
- Los errores de validación, permisos, conflictos y límites llegan al frontend
  con mensajes legibles.

Resultado global: **comunicación REST efectiva y verificada**, con separación de
responsabilidades entre presentación, API, dominio y persistencia.

---

## 9. Operación y diagnóstico

### 9.1 Arranque local

```bash
# Backend
sudo ./deploy/start-mysql.sh
mvn spring-boot:run

# Frontend
npm install
npm run dev
```

El frontend local usa `VITE_API_MODE=real` y
`VITE_API_URL=http://localhost:8080`. El backend debe permitir el origen
`http://localhost:5173`.

### 9.2 Producción

- MySQL 8.4 en Docker con volumen persistente.
- Backend en systemd (`gas-el-volcan-api.service`) escuchando en
  `127.0.0.1:8080`.
- Tailscale Funnel publica el puerto 8080 por HTTPS.
- GitHub Pages publica el frontend en `/CASO-GAS/`.

### 9.3 Fallos frecuentes

| Síntoma | Causa probable | Solución |
|---|---|---|
| `403 Origen no permitido` | `FRONTEND_ORIGIN` no coincide | Configurar el origen exacto y reiniciar. |
| Login funciona, refresh falla | Cookie cross-site bloqueada | Usar HTTPS, `SameSite=None`, `Secure=true`; revisar cookies de terceros. |
| `401 No autenticado` | Token ausente, vencido o cuenta inválida | Iniciar sesión o refrescar. |
| `429` | Límite de intentos | Esperar la ventana o revisar la IP. |
| `Communications link failure` | MySQL detenido | Iniciar el contenedor y reiniciar la API. |
| `Schema-validation` | Esquema incompatible | Base limpia creada por Flyway o migración revisada. |

---

## 10. Matriz de operaciones CRUD

| Recurso | Crear | Leer | Actualizar | Eliminar |
|---|---|---|---|---|
| Productos | `POST /products` | `GET /products`, `GET /products/{id}` | `PUT /products/{id}` | `DELETE /products/{id}` |
| Pedidos | `POST /orders` | `GET /orders`, `GET /orders/{id}`, `GET /orders/mine` | `PATCH /orders/{id}/status` | No disponible |
| Usuarios | `POST /admin/users` | `GET /admin/users` | `PUT /admin/users/{id}` | `DELETE /admin/users/{id}` |
| Contacto | `POST /contact` | `GET /admin/contact` | No disponible | No disponible |
| Categorías | Solo datos iniciales | `GET /categories` | No disponible | No disponible |
| Sesión | `POST /auth/login`, `POST /auth/register` | `GET /auth/me` | `POST /auth/refresh` | `POST /auth/logout` |

La interfaz implementa CRUD completo de productos y lectura de usuarios,
pedidos y mensajes. El backend implementa además el CRUD de usuarios y el cambio
de estado de pedidos.

---

## 11. Conclusiones

La integración cumple el objetivo de la entrega: el frontend React consume una
API REST versionada, autenticada y persistente; el backend aplica reglas de
negocio y seguridad; y las pruebas demuestran los flujos principales de lectura,
creación, actualización y eliminación.

Las brechas restantes están declaradas: panel visual de pedidos incompleto,
usuarios en solo lectura desde la interfaz, contacto sin SMTP, pagos simulados y
cookies de terceros sujetas a la política del navegador.

---

## Anexo A — Endpoints utilizados por la interfaz

| Pantalla o flujo | Endpoints |
|---|---|
| Inicio y catálogo | `GET /products`, `GET /categories`, `GET /products/{id}` |
| Registro y login | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/me` |
| Carrito y checkout | `POST /orders`, `GET /products/{id}` |
| Mis pedidos | `GET /orders/mine` |
| Admin productos | `GET /products`, `POST /products`, `PUT /products/{id}`, `DELETE /products/{id}` |
| Admin usuarios | `GET /admin/users` |
| Admin pedidos | `GET /orders`, `GET /orders/{id}`, `PATCH /orders/{id}/status` |
| Contacto público | `POST /contact` |
| Bandeja admin | `GET /admin/contact` |

## Anexo B — Variables de entorno

| Variable | Uso |
|---|---|
| `VITE_API_MODE` | Selecciona adaptador `real` o `mock`. |
| `VITE_API_URL` | URL base del backend, sin `/api/v1`. |
| `FRONTEND_ORIGIN` | Origen exacto permitido por CORS. |
| `COOKIE_SECURE` | Cookie solo por HTTPS. |
| `COOKIE_SAME_SITE` | Política SameSite de la cookie. |
| `DB_URL` | Conexión JDBC a MySQL. |
| `DB_USER`, `DB_PASSWORD` | Credenciales de la aplicación. |
| `JWT_SECRET_BASE64` | Secreto HS256 de al menos 32 bytes. |
| `SERVER_ADDRESS` | Bind local de la API. |
| `CONTACT_RATE_LIMIT_*` | Límite de contacto. |
| `REGISTER_RATE_LIMIT_*` | Límite de registro. |

## Anexo C — Evidencia de comunicación

```text
Frontend Pages : https://vicentevergara1.github.io/CASO-GAS/
Backend Funnel : https://gas-el-volcan.tail776eb3.ts.net
API base       : /api/v1
Catálogo       : 14 productos
Backend tests  : 71 (70 H2 + 1 MySQL)
Frontend tests : 79
SpotBugs       : 0 hallazgos
```
