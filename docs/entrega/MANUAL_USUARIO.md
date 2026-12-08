# Manual de usuario · Gas El Volcán

DSY1104 · EFT · Forma C

Las capturas se tomaron con la tienda conectada a MariaDB local. Las cuentas y los pedidos son de prueba. [Cómo iniciar la tienda](../../README.md#defensa-con-datos-locales)

## Ingresar o crear cuenta

Si ya tienes cuenta, escribe tu correo y contraseña y pulsa **Ingresar**. Para registrarte como cliente, pulsa **Crear cuenta** y completa tus datos. [Abrir Gas El Volcán](http://localhost:5173/CASO-GAS/)

**Figura 1**

*Pantalla de acceso*

![Pantalla de acceso](capturas/01-acceso.png)

**Nota.** La tienda abre después de iniciar sesión.

## Cliente · Catálogo, pedido y seguimiento

Busca el producto o elige una categoría. Con **Ver detalle** puedes revisar el precio y el stock antes de pulsar **Agregar**.

Abre el carrito, ajusta las cantidades y pulsa **Registrar pedido**. Completa tu teléfono, dirección y comuna. Paga en efectivo cuando llegue el pedido. Para seguir la entrega, entra a **Mis pedidos**.

**Figura 2**

*Detalle de un cilindro*

![Detalle de un cilindro](capturas/02-detalle.png)

**Nota.** El detalle muestra el precio y el stock disponible.

**Figura 3**

*Datos de entrega y resumen de compra*

![Datos de entrega y resumen de compra](capturas/03-checkout.png)

**Nota.** La pantalla indica el total y el método de pago contra entrega.

**Figura 4**

*Pedido registrado*

![Pedido registrado](capturas/04-pedido.png)

**Nota.** Anota el número de pedido si quieres buscarlo más tarde.

**Figura 5**

*Seguimiento en camino*

![Seguimiento en camino](capturas/07-seguimiento.png)

**Nota.** El mapa muestra el destino y la última ubicación que compartió el repartidor. En esta prueba se simuló la posición GPS desde el navegador.

**Figura 6**

*Vista del catálogo en tableta*

![Vista del catálogo en tableta](capturas/09-tienda-tableta.png)

**Nota.** Captura de la tienda autenticada a 768 px.

## Operadora · Asignación

En **Despachos**, selecciona un pedido pendiente y un repartidor activo. Marca el destino en el mapa y pulsa **Asignar**. En **Mapa de despachos del día** revisa las entregas que ya tienen coordenadas.

**Figura 7**

*Selección de pedido, repartidor y punto de entrega*

![Selección de pedido, repartidor y punto de entrega](capturas/05-asignar.png)

**Nota.** El panel de la derecha muestra entregas previamente asignadas.

## Repartidor · GPS y confirmación de entrega

En **Mis entregas**, marca que vas en camino. Pulsa **Enviar ubicación ahora** o **Compartir ubicación en vivo** y acepta el permiso del navegador. Cuando recibas el efectivo, marca la casilla y pulsa **Confirmar entrega**.

**Figura 8**

*Ruta activa en vista móvil*

![Ruta activa en vista móvil](capturas/06-reparto-movil.png)

**Nota.** La captura a 360 px muestra el pedido EN_CAMINO.

**Figura 9**

*Entrega y pago registrados*

![Entrega y pago registrados](capturas/08-pago-entrega.png)

**Nota.** Al confirmar, el pedido pasa a **ENTREGADO** y queda registrado el pago.

## Administración · Usuarios y productos

Abre **Usuarios** para crear cuentas, editar sus datos, asignar roles o desactivarlas. En **Administración** busca un producto, crea uno nuevo o edita el precio y stock. Comprueba los datos antes de eliminar un producto.

**Figura 10**

*Panel de administración de usuarios*

![Panel de administración de usuarios](capturas/10-usuarios.png)

**Nota.** Los correos que aparecen son de cuentas de prueba.

**Figura 11**

*Administración del catálogo*

![Administración del catálogo](capturas/11-productos-admin.png)

**Nota.** Se cambió el precio del producto de prueba. Al recargar, la tienda volvió a mostrar el precio guardado.

## Vendedor · Consulta

Selecciona **Productos** o **Pedidos** y abre el detalle del elemento que quieres consultar.

**Figura 12**

*Listado de pedidos de vendedor*

![Listado de pedidos de vendedor](capturas/12-vendedor.png)

**Nota.** El menú muestra las dos vistas disponibles para el perfil VENDEDOR.

## Cerrar sesión y reintentar

Usa **Cerrar sesión** en el menú. Si una consulta falla, revisa el mensaje y vuelve a cargar la vista. Si el pedido ya tiene un número, búscalo en **Mis pedidos** antes de enviarlo otra vez.

[APIs e Integración](INTEGRACION_EVALUACION_3.md)
