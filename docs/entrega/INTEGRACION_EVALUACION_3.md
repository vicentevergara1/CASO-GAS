# APIs e Integración · Gas El Volcán

DSY1104 · Evaluación Final Transversal · Forma C

## Cómo se conectan los servicios en local

La tienda abre en `localhost:5173` con Vite. React usa la API principal en `localhost:8080` para compras y cuentas, y la de despachos en `localhost:8081` para repartos. Ambos servicios corren en Docker junto con MariaDB. Si la base está vacía, el primer arranque carga el catálogo y crea la cuenta de administrador.

| Servicio | Capas y persistencia |
|---|---|
| Principal | Los controladores reciben HTTP y los servicios aplican reglas de autenticación, productos y pedidos. Spring Data JPA persiste usuario, sesion_refresh, categoria, producto, boleta y detalle_boleta en gas_el_volcan. Una categoría agrupa productos, un usuario registra boletas y una boleta contiene líneas con el precio y cantidad de la compra. |
| Despachos | DispatchController recibe asignación, GPS, estados y seguimiento. DispatchService valida permisos operativos y transiciones. DeliveryRepository guarda en gas_despachos la entrega, el identificador externo de pedido, el repartidor, las coordenadas y las fechas. |

Cuando la operadora asigna un pedido, despachos consulta el pedido y los repartidores activos al servicio principal por la red de Docker. El principal lleva el stock y calcula el total. Despachos registra el avance y el pago, y actualiza el estado en el principal con el JWT del usuario y la clave de servicio.

## Seguridad y sesión

React guarda el JWT en memoria. Los servicios revisan su firma, el vencimiento y el rol. Despachos también consulta al principal si la cuenta sigue activa. Las contraseñas se guardan con BCrypt. Cuando el usuario recarga, el principal cambia la cookie de renovación `HttpOnly`. En local, la cookie usa `SameSite=Lax` y CORS permite `http://localhost:5173`.

## Qué se probó

| Comprobación | Resultado |
|---|---|
| Inicialización | Docker Compose arrancó los JAR de Spring Boot. MariaDB 11.8 creó los dos esquemas en un volumen vacío. |
| CRUD | Desde React se creó, consultó, editó y eliminó un producto. El precio editado se mantuvo al recargar. Las categorías se comprobaron por REST con MariaDB. |
| Roles y CORS | La API aceptó el preflight de Vite. El cliente solo pudo leer sus pedidos y el repartidor solo vio sus entregas. |
| Pedido y stock | Al registrar un pedido desde React, la API devolvió el total correcto y el stock bajó en una unidad. |
| Despachos | La operadora asignó el pedido. El repartidor compartió una posición GPS de prueba y confirmó la entrega y el pago en efectivo. El cliente pudo seguir el pedido. |
| Sesión | En Chromium se comprobó el registro, el ingreso, la renovación al recargar y el cierre de sesión. |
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
