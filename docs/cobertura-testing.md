# Cobertura del testing

Gas El Volcán · DSY1104 · Evaluación Final Transversal

## Pruebas del frontend

Las 81 pruebas de Jasmine y Karma pasaron en Chromium. Las suites cubren el renderizado de componentes, props, estado, formularios, carrito, checkout, sesión, peticiones REST y accesibilidad de diálogos.

| Métrica | Reporte global de Karma | Servicios y módulos compartidos |
| --- | --- | --- |
| Sentencias | 44,01 % | 93,69 % |
| Ramas | 34,02 % | 73,94 % |
| Funciones | 52,40 % | 92,04 % |
| Líneas | 43,76 % | 95,70 % |

El reporte global corresponde a la salida instrumentada por Karma. El control de CI remapea la cobertura a `src/services/` y `src/shared/` y comprueba su umbral del 70 %. Las pruebas nuevas verifican que Despachos reciba el JWT sin la cookie de renovación, el contrato para activar y editar cuentas y el código, stock crítico y precio del formulario de productos.

## Comprobación integrada

| Escenario | Resultado |
| --- | --- |
| Catálogo | Alta, consulta, cambio de precio decimal y eliminación desde React. |
| Roles | Alta, edición y desactivación de cuentas desde React. El JWT de la cuenta desactivada perdió acceso. |
| Sesión y compra | La sesión pasó la recarga. La compra en efectivo creó el pedido y descontó stock. |
| Despachos | Asignación, GPS simulado, seguimiento y pago confirmados con dos servicios Spring Boot y una base MariaDB local. |
| Swagger y responsive | Ambas APIs mostraron su Swagger. El recorrido revisó vistas a 360, 768 y 1280 px. |

## Reproducción

~~~bash
VITE_API_MODE=mock npm run test:evaluacion
npm run coverage:check
~~~

El reporte del frontend se genera en `coverage/html/`. En el backend, `mvn -B verify` ejecuta la suite principal y `mvn -B -f despachos/pom.xml verify` ejecuta la suite de Despachos. [APIs e Integración](entrega/INTEGRACION_EVALUACION_3.md)
