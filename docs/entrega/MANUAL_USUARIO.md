# Manual de usuario

Gas El Volcán · DSY1104 · Evaluación Final Transversal · Forma C

Abre la tienda después de iniciar las dos APIs. Puedes recorrer la tienda y ver el catálogo como visitante. Para confirmar una compra o consultar tus pedidos, usa una cuenta del entorno local o crea una cuenta de cliente. [Instrucciones de arranque](../../README.md#defensa-con-datos-locales)

## Ingreso

**Figura 1**

*Pantalla de acceso*

![Pantalla de acceso](capturas/01-acceso.png)

**Nota.** El menú y los permisos cambian según el rol de la cuenta.

## Administración de usuarios

En **Usuarios**, selecciona **Nuevo usuario** y completa al menos el nombre, correo, contraseña y rol. Para corregir datos, usa **Editar**. Para suspender el acceso de una cuenta, usa **Desactivar** y confirma la acción. La opción **Activar** restaura su acceso.

**Figura 2**

*Listado de cuentas y acciones de administración*

![Administración de usuarios](capturas/02-usuarios.png)

**Nota.** Las cuentas de la figura fueron creadas para el ensayo.

## Cliente

Entra a **Productos**, abre un producto y revisa el precio y el stock. Usa **Agregar al carrito** y revisa la cantidad. Desde el carrito, selecciona **Ir a pagar** y completa los datos de entrega. Elige el pago contra entrega y registra el pedido.

**Figura 3**

*Detalle del producto*

![Detalle del producto](capturas/03-producto.png)

**Nota.** El stock se consulta al servicio de la tienda.

**Figura 4**

*Formulario de entrega y pago en efectivo*

![Checkout](capturas/04-checkout.png)

**Nota.** El backend calcula el total antes de registrar el pedido.

## Operadora

Abre **Despachos**, elige el pedido pendiente y un repartidor activo. Marca el destino en el mapa y pulsa **Asignar**. Usa **Actualizar** para consultar la lista y el mapa del día.

**Figura 5**

*Asignación de un pedido*

![Asignación](capturas/05-asignacion.png)

**Nota.** El sistema guarda el destino y cambia el estado a ASIGNADO.

## Repartidor y seguimiento

En **Mis entregas**, pulsa **Iniciar trayecto**. Con **Enviar ubicación ahora**, autoriza el GPS del navegador. El cliente puede consultar el mapa en **Mis pedidos → Seguir entrega**.

**Figura 6**

*Pedido en camino en el teléfono*

![Vista de reparto](capturas/06-reparto.png)

**Nota.** En el ensayo se simuló una ubicación GPS desde el navegador.

**Figura 7**

*Estado y mapa del pedido en la vista del cliente*

![Mapa de seguimiento](capturas/07-seguimiento.png)

**Nota.** La vista consulta el avance cada 20 segundos mientras está abierta.

Cuando recibas el efectivo, marca **Confirmo que recibí el pago** y pulsa **Confirmar entrega**.

**Figura 8**

*Confirmación de la entrega y el pago*

![Pago confirmado](capturas/08-pago.png)

**Nota.** La entrega queda en estado ENTREGADO con la fecha de registro del pago.

## Vendedor

En **Productos** y **Pedidos** abre un elemento para consultar sus datos.

**Figura 9**

*Consulta de pedidos del vendedor*

![Vista del vendedor](capturas/09-vendedor.png)

**Nota.** El menú del vendedor muestra las secciones de consulta.

## Administración de productos

En **Productos**, ingresa un código, nombre, categoría, precio y stock. El stock crítico permite identificar artículos que requieren reposición. Selecciona **Crear producto**. En el listado, usa **Editar** para modificarlo o **Eliminar** para retirarlo.

**Figura 10**

*Edición de precio y aviso de stock crítico*

![Administración de productos](capturas/10-crud.png)

**Nota.** Se editó el precio de un producto de ensayo y se comprobó que quedara guardado en la API.
