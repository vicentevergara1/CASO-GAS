# APIs e Integración

Gas El Volcán · DSY1104 · Evaluación Final Transversal · Forma C

## Arquitectura

React/Vite consume las dos APIs Spring Boot por HTTP. La API de la tienda gestiona usuarios, catálogo, inventario y pedidos. Despachos administra las entregas y actualiza el estado en la API de la tienda. Los servicios tienen procesos y esquemas independientes. La tienda ejecuta migraciones Flyway y Despachos mantiene su esquema con JPA.

| Esquema | Modelo relacional |
|---|---|
| gas_el_volcan | Una categoría agrupa productos. Una cuenta puede tener sesiones de renovación y pedidos. Cada pedido tiene líneas con cantidad y precio de compra. |
| gas_despachos | Una fila de despacho enlaza el identificador externo del pedido con el repartidor, el destino, las coordenadas recibidas y los instantes de entrega y pago. |

Al asignar un pedido, Despachos consulta el detalle y los repartidores activos. Luego sincroniza ASIGNADO con la tienda. El avance continúa a EN_CAMINO y ENTREGADO. El último paso exige confirmar el pago. La comunicación interna usa el JWT del operador y una credencial de servicio configurada en el entorno. La sesión de usuario se recupera con una cookie HttpOnly del servicio de la tienda.

## Evidencia del recorrido local

| Comprobación | Evidencia |
|---|---|
| Inicio con base relacional | Flyway aplicó las cuatro migraciones en la tienda durante el ensayo con MariaDB. Cada API abrió su Swagger. |
| Roles y acceso | El administrador creó, editó y desactivó una cuenta desde React. La cuenta desactivada perdió el acceso. La operadora recibió acceso a despachos y el cliente solo pudo consultar el pedido propio. |
| Catálogo | Se creó, consultó, editó y eliminó un producto desde React. El precio decimal actualizado quedó en la base. |
| Compra | Tras recargar la sesión, React creó un pedido en efectivo y el API devolvió el stock actualizado. |
| Reparto | Desde React se asignó un pedido, se envió una ubicación GPS simulada y se registró el pago. El estado final quedó en ambas APIs. |
| Tamaños de pantalla | Se recorrieron vistas de tienda, administración o reparto en 360, 768 y 1280 px. |

**Figura 1**

*Swagger de la API de la tienda*

![Swagger de la tienda](capturas/swagger-tienda.png)

**Nota.** Se usó el puerto 8280 en el ensayo por disponibilidad del entorno. La guía usa el 8080.

**Figura 2**

*Swagger de la API de despachos*

![Swagger de despachos](capturas/swagger-despachos.png)

**Nota.** Se usó el puerto 8281 en el ensayo. La guía usa el 8081.

[Arranque local](../../README.md#defensa-con-datos-locales) · [Contratos de las APIs](DOCUMENTACION_APIS.md) · [Cobertura de pruebas](../cobertura-testing.md)
