# Manual de usuario · Gas El Volcán

DSY1104 · EFT · Forma C

Capturas de Chromium con la aplicación conectada a los dos servicios Spring Boot y MariaDB local con datos de ensayo. Los pedidos, cuentas y datos de contacto son sintéticos. Para la defensa, inicia [el entorno local](../../README.md#defensa-con-datos-locales).

## Ingresar o crear cuenta

Abre [Gas El Volcán en localhost](http://localhost:5173/CASO-GAS/). Selecciona **Ingresar** con una cuenta existente. Para registrarte como cliente, selecciona **Crear cuenta** y completa nombre, correo y contraseña.

**Figura 1**

*Pantalla de acceso*

![Pantalla de acceso](capturas/01-acceso.png)

**Nota.** El catálogo se habilita tras autenticar la cuenta.

## Cliente · Catálogo, pedido y seguimiento

Busca un producto o filtra por categoría. Abre **Ver detalle** para revisar stock y precio. Selecciona **Agregar**, ajusta el carrito y abre **Registrar pedido**. Completa teléfono, dirección y comuna. El pago se realiza en efectivo al recibir el pedido. En **Mis pedidos** revisa estado y seguimiento.

**Figura 2**

*Detalle de un cilindro*

![Detalle de un cilindro](capturas/02-detalle.png)

**Nota.** El producto y su disponibilidad se consultan al backend.

**Figura 3**

*Datos de entrega y resumen de compra*

![Datos de entrega y resumen de compra](capturas/03-checkout.png)

**Nota.** La pantalla indica el total y el método de pago contra entrega.

**Figura 4**

*Pedido registrado*

![Pedido registrado](capturas/04-pedido.png)

**Nota.** La confirmación muestra el identificador generado por el servidor.

**Figura 5**

*Seguimiento en camino*

![Seguimiento en camino](capturas/07-seguimiento.png)

**Nota.** El mapa muestra el destino y la última ubicación enviada con permiso. La posición GPS se configuró en el navegador de ensayo.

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

Abre **Mis entregas** e inicia el trayecto. Usa **Enviar ubicación ahora** o **Compartir ubicación en vivo** y permite el acceso a la ubicación. Al recibir el efectivo marca la casilla de confirmación y pulsa **Confirmar entrega**.

**Figura 8**

*Ruta activa desde un teléfono*

![Ruta activa desde un teléfono](capturas/06-reparto-movil.png)

**Nota.** La captura a 360 px muestra el pedido EN_CAMINO.

**Figura 9**

*Entrega y pago registrados*

![Entrega y pago registrados](capturas/08-pago-entrega.png)

**Nota.** El aviso aparece después de que el microservicio guarda la confirmación.

## Administración · Usuarios y productos

Abre **Usuarios** para crear cuentas, editar sus datos, asignar roles o desactivarlas. En **Administración** busca un producto, crea uno nuevo o edita el precio y stock. Comprueba los datos antes de eliminar un producto.

**Figura 10**

*Panel de administración de usuarios*

![Panel de administración de usuarios](capturas/10-usuarios.png)

**Nota.** Los correos pertenecen a cuentas sintéticas del entorno de ensayo.

**Figura 11**

*Administración del catálogo*

![Administración del catálogo](capturas/11-productos-admin.png)

**Nota.** El producto de prueba se creó y editó desde React. El precio actualizado se conservó al recargar.

## Vendedor · Consulta

Selecciona **Productos** o **Pedidos** y abre el detalle del elemento que quieres consultar.

**Figura 12**

*Listado de pedidos de vendedor*

![Listado de pedidos de vendedor](capturas/12-vendedor.png)

**Nota.** El menú muestra las dos vistas disponibles para el perfil VENDEDOR.

## Cerrar sesión y reintentar

Pulsa **Cerrar sesión** desde el menú. Si falla una consulta, revisa el mensaje en pantalla y vuelve a actualizar. Si un pedido ya recibió un número, búscalo en **Mis pedidos** antes de volver a registrarlo.

[APIs e Integración](INTEGRACION_EVALUACION_3.md)
