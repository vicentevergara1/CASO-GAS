# APIs e Integración · Gas El Volcán

DSY1104 · Evaluación Final Transversal · Forma C

## Arquitectura y modelo

React consume REST JSON sobre HTTPS. GitHub Pages sirve los archivos de la SPA. En producción, Caddy recibe las peticiones en EC2 y dirige /api/* al principal en el puerto 8080 y /dispatch/* a despachos en el 8081. Caddy elimina el prefijo de despachos antes de reenviar y lo comunica a Spring para que Swagger genere enlaces bajo /dispatch.

| Servicio | Capas y persistencia |
|---|---|
| Principal | Los controladores reciben HTTP y los servicios aplican reglas de autenticación, productos y pedidos. Spring Data JPA persiste usuario, sesion_refresh, categoria, producto, boleta y detalle_boleta en gas_el_volcan. Una categoría agrupa productos, un usuario registra boletas y una boleta contiene líneas con el precio y cantidad de la compra. |
| Despachos | DispatchController recibe asignación, GPS, estados y seguimiento. DispatchService valida permisos operativos y transiciones. DeliveryRepository guarda en gas_despachos la entrega, el identificador externo de pedido, el repartidor, las coordenadas y las fechas. |

Al asignar, despachos consulta por HTTP interno el pedido y el listado de repartidores activos. El principal conserva stock y total. Despachos registra el avance y el pago y sincroniza el estado del pedido mediante una ruta interna con el JWT del actor y la clave de servicio.

## Seguridad y sesión

El JWT de acceso permanece en memoria. Ambos servicios validan la firma, el vencimiento y los roles. Despachos consulta la vigencia de la cuenta al principal. El servicio principal almacena hashes BCrypt y renueva sesiones mediante una cookie HttpOnly rotativa. Para sitios HTTPS distintos se usan SameSite=None, Secure, Partitioned y un origen CORS explícito.

## Evidencia

| Comprobación | Resultado |
|---|---|
| Entorno de ensayo | Caddy, ambas aplicaciones Spring Boot y MariaDB 11.8 con dos esquemas. curl verificó TLS con la CA local. |
| CRUD | Creación, lectura, actualización y eliminación de categorías y productos con ADMIN y MariaDB. |
| Roles y CORS | Preflight válido. Cliente sin acceso a pedidos ajenos y repartidor sin acceso al listado de despachos ni a asignaciones ajenas. |
| Pedido y stock | Pedido creado desde React con pago en efectivo. Total y decremento de una unidad verificados por REST. |
| Despachos | Asignación, avance, GPS del navegador con posición de ensayo y pago registrado. El cliente vio los dos marcadores y el estado actualizado. |
| Swagger | Contratos OpenAPI y prefijo HTTPS de ambos servicios comprobados contra Caddy. |
| Producción | GitHub Pages responde. La comprobación remota de la API registró un tiempo de conexión agotado. El diagnóstico interno y el recorrido publicado requieren acceso a EC2. |

[Documentación de APIs](DOCUMENTACION_APIS.md) · [Capturas](MANUAL_USUARIO.md) · [Validación remota AWS](https://github.com/vicentevergara1/CASO-GAS/actions/runs/47960745101/job/147122571906)

## Despliegue

GitHub Actions genera ambos JAR. En EC2 se comprueban el estado de la instancia, la Elastic IP, los servicios y el disco. El procedimiento incluye respaldo de MariaDB, JAR, unidades y configuración, puesta en marcha de despachos, validación de Caddy y recorrido desde GitHub Pages. [Procedimiento de despliegue](https://github.com/vicentevergara1/backend-caso-gas/tree/main/despliegue)
