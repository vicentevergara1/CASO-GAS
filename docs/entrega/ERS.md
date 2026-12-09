# Especificación de requisitos de software

Gas El Volcán · DSY1104 · Evaluación Final Transversal · Forma C

## Objetivo

La tienda permite pedir cilindros de gas a domicilio, consultar su avance y registrar el pago en efectivo al entregar. La operadora asigna los pedidos, el repartidor actualiza su estado desde el teléfono y la administración mantiene el catálogo y las cuentas.

## Requisitos funcionales

| ID | Requisito | Criterio de aceptación |
|---|---|---|
| RF-01 | Acceso | El catálogo es público por defecto. La compra, los pedidos propios y los paneles requieren una cuenta. |
| RF-02 | Sesión | El acceso usa JWT. Al recargar, el navegador recupera la sesión con la cookie de renovación. El cierre de sesión invalida la renovación. |
| RF-03 | Catálogo y stock | Cliente puede buscar y consultar productos, precios y stock. Administración crea, consulta, edita y elimina productos. |
| RF-04 | Usuarios y roles | Administración crea, edita, asigna roles, activa y desactiva cuentas. Desactivar conserva el historial y retira el acceso. |
| RF-05 | Compra | Cliente ajusta el carrito, ingresa su dirección y registra un pedido en efectivo contra entrega. El servicio calcula el total y descuenta stock al guardar el pedido. |
| RF-06 | Asignación | Operadora selecciona un pedido pendiente, un repartidor activo y el destino en el mapa. Consulta los despachos del día. |
| RF-07 | Reparto | Repartidor ve sus entregas, marca el inicio del trayecto y puede compartir la ubicación con permiso del navegador. |
| RF-08 | Seguimiento y pago | Cliente ve el destino, estado y GPS de su pedido. Confirmar entrega exige confirmar recepción del pago y registra la fecha. |
| RF-09 | Vendedor | Consulta el catálogo y el detalle de pedidos. Sus pantallas omiten la gestión de cuentas y los cambios de catálogo. |

## Requisitos de calidad

| ID | Requisito | Criterio de aceptación |
|---|---|---|
| RNF-01 | Interfaz | HTML semántico, CSS externo, React con props y estado, Bootstrap y vistas adaptables a 360, 768 y 1280 px. |
| RNF-02 | Validación | Formularios con validación y mensajes JavaScript. El backend valida entradas y aplica los permisos por rol y propiedad. |
| RNF-03 | Persistencia | Dos servicios Spring Boot e interfaces Swagger independientes. La tienda guarda catálogo, cuentas, sesiones y pedidos. Despachos guarda asignación, coordenadas y pago. |
| RNF-04 | Integración | React usa REST JSON. El módulo de despachos consulta la API de la tienda para sincronizar el pedido. |
| RNF-05 | Pruebas | Jasmine y Karma para el frontend, Maven para los dos servicios y un recorrido integrado con una base local. |
| RNF-06 | Conectividad móvil | Las pantallas muestran errores y permiten reintentar. El envío GPS requiere navegador autorizado y conectividad. |

## Alcance y datos

La defensa usa la base local y cuentas de ensayo. Para aplicar la restricción de acceso de Forma C, activa el [modo con sesión desde la entrada](../../README.md#defensa-con-datos-locales). El proyecto ofrece un precio por producto. Los convenios y horarios por zona quedan fuera de esta implementación. Los pedidos se pagan al recibirlos. El mapa se apoya en Leaflet y en las teselas de OpenStreetMap cuando hay conexión.

[Manual de usuario](MANUAL_USUARIO.md) · [APIs e Integración](INTEGRACION_EVALUACION_3.md)
