# Integración frontend y backend — Gas El Volcán

Registro de una revisión anterior. El [README principal](../../README.md) describe la versión vigente.


Este frontend usa el backend Spring Boot incluido por separado. Los datos del catálogo y los pedidos provienen de la API; no se generan respuestas simuladas cuando el backend no está disponible.

## Endpoints usados

| Acción en la tienda | Método y ruta | Acceso |
| --- | --- | --- |
| Listar productos y consultar detalle | `GET /api/v1/products`, `GET /api/v1/products/{id}` | Público |
| Listar categorías | `GET /api/v1/categories` | Público |
| Crear cuenta de cliente | `POST /api/v1/auth/register` | Público |
| Iniciar sesión | `POST /api/v1/auth/login` | Público |
| Renovar sesión | `POST /api/v1/auth/refresh` | Cookie HttpOnly |
| Cerrar sesión | `POST /api/v1/auth/logout` | Cookie HttpOnly |
| Consultar usuario activo | `GET /api/v1/auth/me` | JWT |
| Crear pedido | `POST /api/v1/orders` | CLIENTE o ADMIN |
| Listar pedidos y ver su detalle | `GET /api/v1/orders`, `GET /api/v1/orders/{id}` | ADMIN o VENDEDOR |
| Crear, editar o eliminar productos | `POST /api/v1/products`, `PUT /api/v1/products/{id}`, `DELETE /api/v1/products/{id}` | ADMIN |

Las rutas y los permisos de esta tabla se verificaron contra los controladores y la configuración Spring Security del backend entregado. No se usa el anexo de ejemplo de Pokémon para definir la integración.

## Sesión y permisos

- El access token JWT se conserva solo en memoria del navegador; no se guarda en `localStorage`.
- El backend entrega el refresh token en una cookie `HttpOnly`. Las solicitudes usan `credentials: "include"` y el frontend renueva la sesión al cargar la aplicación y después de un `401`.
- El cierre de sesión solicita invalidar la sesión en el backend y borra el access token en memoria.
- ADMIN puede gestionar productos y consultar pedidos.
- VENDEDOR ve únicamente el catálogo de productos y los pedidos; no se muestran navegación de tienda, carrito ni acciones de compra.
- CLIENTE puede usar la tienda y crear pedidos. La autorización definitiva la aplica también Spring Security; ocultar controles en React no reemplaza esa protección.

## Pedido y pagos

El checkout envía el identificador y cantidad de cada producto junto con los datos de entrega y el método elegido (`card`, `transfer` o `cash`). El backend vuelve a validar productos, stock y precios, descuenta stock en una transacción y crea un pedido con estado pendiente. Este proyecto no integra una pasarela ni procesa tarjetas; el frontend no solicita ni almacena número de tarjeta o CVV.

## Ejecución local

1. Inicia el backend y MariaDB según el README del backend. Su URL local predeterminada es `http://localhost:8080`.
2. En la carpeta del frontend, copia `.env.example` como `.env` y ajusta `VITE_API_BASE_URL` si el backend usa otro host o puerto.
3. En el backend configura `FRONTEND_ORIGIN=http://localhost:5173`, `COOKIE_SAME_SITE=Lax` y `COOKIE_SECURE=false` para desarrollo local.
4. Ejecuta `npm install` y luego `npm run dev`.
5. Abre la URL que indique Vite. Swagger está disponible en el backend en `/swagger-ui/index.html`.

## Configuración para un backend en AWS

Para la publicación por GitHub Pages, la única URL de producción está en `.env.production`. El workflow de Actions ya no usa la variable de repositorio `VITE_API_BASE_URL` (evita que una IP antigua sobrescriba el valor incluido en el ZIP). Verifica que la dirección corresponda a EC2, con certificado HTTPS válido, y se pueda consultar desde Internet. Actions comprueba catálogo, categorías y CORS antes de construir y publicar. Para AWS, configura `FRONTEND_ORIGIN=https://vicentevergara1.github.io` y `COOKIE_SAME_SITE=None` / `COOKIE_SECURE=true` cuando frontend y backend estén en dominios distintos. Esto no cambia automáticamente los parámetros del servicio EC2 actual. Para cambiar la URL, edita `.env.production` y crea un nuevo despliegue.

No se probó una conexión real con AWS desde este paquete: la dirección del despliegue y las credenciales se configuran en el entorno del propietario.

## Verificaciones pendientes para la entrega

- Se definieron pruebas Jasmine/Karma de componentes, pero la compilación Vite y esa suite NO se han ejecutado con éxito para la nueva versión EFT en este entorno. Las pruebas de Node con fetch simulado no prueban una API real. Ejecuta npm ci, npm run build y npm run test:evaluacion en Windows y conserva los resultados reales.
- Probar login, renovación de cookie, registro, roles, CRUD y pedidos con MariaDB y el backend en ejecución.
- Guardar capturas reales de Swagger y de los flujos integrados en el documento de integración y en el manual de usuario.
- Completar el ERS y revisar con el equipo la documentación oficial. Los anexos recibidos para documentación de API y manual están rellenados como una plantilla de Pokémon y contienen secciones de ejemplo, no evidencia de Gas El Volcán.
