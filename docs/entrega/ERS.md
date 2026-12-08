# Especificación de requisitos de software · Gas El Volcán

DSY1104 · Desarrollo Fullstack II · Evaluación Final Transversal · Forma C

La aplicación permite que clientes registren pedidos a domicilio, que la operadora coordine los despachos, que los repartidores informen el avance y que la administración mantenga inventario y cuentas. Usa precios en CLP y registra el pago en efectivo contra entrega.

## Requisitos funcionales

| ID | Requisito | Criterio de aceptación | Fuente |
|---|---|---|---|
| RF-01 | Acceso | El registro crea un CLIENTE. El ingreso abre la vista de su rol. El catálogo exige sesión. | Pauta IE3.3.1, Forma C §0.2 |
| RF-02 | Continuidad de sesión | Una recarga con cookie válida conserva el acceso. Cerrar sesión invalida la renovación. | Pauta IE3.3.1 |
| RF-03 | Catálogo | Cliente autenticado puede buscar, filtrar por categoría y consultar detalles, precio y disponibilidad. | Pauta IE2.1.1, catálogo Forma C |
| RF-04 | Carrito | Cliente agrega, ajusta y quita artículos. La recarga recupera identificadores y cantidades. | Anexo 1 pp. 17 y 24 |
| RF-05 | Pedido | Cliente ingresa datos de entrega. El servidor calcula el total, registra el pedido y descuenta stock en una transacción. | Pauta IE1.2.1 e IE3.1.1, Forma C §0.1 |
| RF-06 | Inventario | ADMIN administra productos. La API ofrece CRUD de categorías al mismo perfil. | Pauta IE3.2.1 |
| RF-07 | Gestión de usuarios | ADMIN crea, edita, asigna roles y desactiva cuentas. | Forma C §§0.1–0.2 |
| RF-08 | Asignación | OPERADORA o ADMIN elige un pedido pendiente, marca el destino y lo asigna a un repartidor activo. | Forma C §0.1 |
| RF-09 | Reparto y GPS | REPARTIDOR ve sus entregas e inicia el trayecto. Puede autorizar el envío de su ubicación. | Forma C §§0.1–0.2 |
| RF-10 | Seguimiento | Cliente consulta estado, destino y última ubicación de su pedido. La vista consulta cada 20 s mientras está abierta. | Forma C §§0.1 y 4 |
| RF-11 | Pago | Para cambiar de EN_CAMINO a ENTREGADO se confirma la recepción de efectivo. Se guarda la fecha de pago. | Forma C §§0.1 y 4 |
| RF-12 | Permisos | Cliente ve sus pedidos. Repartidor ve sus asignaciones. Operadora ve en el mapa los despachos del día una vez georreferenciados. VENDEDOR consulta productos y pedidos. | Pauta IE3.3.1, Forma C §§0.1–0.2 y 5, Anexo 1 p. 32 |

## Requisitos de calidad

| ID | Requisito | Criterio |
|---|---|---|
| RNF-01 | Interfaz responsive | HTML semántico, CSS externo y React con Bootstrap. Navegación, vistas y formularios a 360, 768 y 1280 px. |
| RNF-02 | Validación | Etiquetas, autocompletado y mensajes en formularios. Validación de entradas desde la API. |
| RNF-03 | Seguridad | BCrypt, JWT firmado y con vencimiento, renovación HttpOnly, permisos por rol, propiedad y HTTPS. |
| RNF-04 | Datos e integración | Dos servicios Spring Boot independientes, REST JSON, esquemas MariaDB separados y contratos Swagger. |
| RNF-05 | Pruebas | Jasmine/Karma para componentes, verificaciones Node, Maven e integración con navegador y base de datos. |
| RNF-06 | Operación | Ejecutar React, dos servicios Spring Boot y MariaDB con datos de ensayo en el computador de la defensa. Entregar los dos repositorios GitHub públicos y sus ZIP. |
| RNF-07 | Conectividad | Informar los errores de conexión y permitir reintentar. GPS con permiso del navegador y la vista activa. |

## Diferencias entre documentos

- El Anexo 1, pp. 6 y 23, presenta la tienda como pública. Forma C §0.2 restringe las vistas y operaciones de negocio salvo ingreso y registro. Se aplica la regla de Forma C. La portada pública muestra el acceso.
- El Anexo 1, pp. 19 y 32, presenta ADMIN, VENDEDOR y CLIENTE. Forma C exige OPERADORA y REPARTIDOR. La aplicación conserva los cinco perfiles.
- El Anexo 1, pp. 16–19, describe dominios de correo, contraseñas de 4–10 caracteres, RUN y precios decimales o cero. El sistema admite correo válido, contraseñas de registro de 8–72 caracteres y precios enteros positivos en CLP. El catálogo de Forma C distingue precios residenciales y comerciales y enumera zonas. La aplicación usa una tarifa por artículo y no aplica automáticamente convenios ni agenda por zona.
- Forma C §0.1 lista MySQL, PostgreSQL y Oracle. El proyecto usa MariaDB, compatible con el ecosistema MySQL. La prueba de integración se hizo con MariaDB. La aceptación del motor corresponde a la docencia.
- La pauta principal y el correo de detalles indican máximo dos estudiantes por equipo. El Anexo 1 p. 1 menciona tres. El historial conserva los aportes al repositorio. La composición del equipo de defensa se confirma con la docencia.

[Resumen de la pauta](README-EVALUACION.md) · [Cobertura](cobertura-testing.md) · [APIs e Integración](INTEGRACION_EVALUACION_3.md)
