# APIs e Integración · Gas El Volcán

DSY1104 · Evaluación Final Transversal · Forma C

## Arquitectura y modelo de la defensa local

Vite sirve la SPA React en localhost:5173. El navegador envía peticiones REST JSON al principal en localhost:8080 y a despachos en localhost:8081. Los servicios Spring Boot corren en Docker junto con MariaDB. Se cargan categorías, productos y una cuenta de administración al iniciar con una base vacía.

| Servicio | Capas y persistencia |
|---|---|
| Principal | Los controladores reciben HTTP y los servicios aplican reglas de autenticación, productos y pedidos. Spring Data JPA persiste usuario, sesion_refresh, categoria, producto, boleta y detalle_boleta en gas_el_volcan. Una categoría agrupa productos, un usuario registra boletas y una boleta contiene líneas con el precio y cantidad de la compra. |
| Despachos | DispatchController recibe asignación, GPS, estados y seguimiento. DispatchService valida permisos operativos y transiciones. DeliveryRepository guarda en gas_despachos la entrega, el identificador externo de pedido, el repartidor, las coordenadas y las fechas. |

Al asignar, despachos consulta por HTTP en la red de Docker el pedido y los repartidores activos. El principal conserva stock y total. Despachos registra el avance y el pago, y sincroniza el estado del pedido por una ruta interna con el JWT del actor y la clave de servicio.

## Seguridad y sesión

El JWT de acceso permanece en memoria. Ambos servicios validan su firma, vencimiento y roles. Despachos consulta al principal la vigencia de la cuenta. El principal almacena hashes BCrypt y renueva la sesión mediante una cookie HttpOnly rotativa. En el entorno local la cookie usa SameSite=Lax. CORS admite el origen de Vite, http://localhost:5173.

## Evidencia local

| Comprobación | Resultado |
|---|---|
| Inicialización | MariaDB 11.8 creó los dos esquemas con una base vacía. Se ejecutaron ambos JAR de Spring Boot en contenedores con Docker Compose. |
| CRUD | Creé, consulté, edité y eliminé un producto desde React. El cambio de precio persistió al recargar. Verifiqué categorías por REST contra MariaDB. |
| Roles y CORS | El preflight desde Vite fue válido. Cliente y repartidor quedaron restringidos a sus pedidos o entregas. |
| Pedido y stock | Registré un pedido desde React y verifiqué por REST el total y el descuento de una unidad. |
| Despachos | Probé asignación, avance, envío de GPS con una posición de ensayo, seguimiento y registro de pago en efectivo. |
| Sesión | Probé registro, login, renovación en la recarga y cierre de sesión en Chromium. |
| Swagger | La interfaz OpenAPI de cada servicio mostró sus endpoints desde localhost. |

**Figura 1**

*Swagger local del servicio principal*

![Swagger local del principal](capturas/swagger-principal.png)

**Nota.** Captura del ensayo con el puerto publicado 8180. El puerto estándar de la guía es 8080.

**Figura 2**

*Swagger local del servicio de despachos*

![Swagger local de despachos](capturas/swagger-despachos.png)

**Nota.** Captura del ensayo con el puerto publicado 8181. El puerto estándar de la guía es 8081.

[Arranque para la defensa](../../README.md#defensa-con-datos-locales) · [Contratos REST](DOCUMENTACION_APIS.md) · [Manual con capturas](MANUAL_USUARIO.md) · [Cobertura del testing](cobertura-testing.md)
