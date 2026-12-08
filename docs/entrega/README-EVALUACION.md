# Gas El Volcán · Evaluación Final Transversal

DSY1104 · Forma C. La entrega cierra el martes 8 de diciembre a las 23:59. La defensa es el martes 15 de diciembre y se hace con datos locales. Según el correo del profesor, los equipos son de hasta dos estudiantes y la nota es individual. El encargo vale 40 % y la defensa, 60 %.

## Los nueve entregables

| Entregable | Acceso |
|---|---|
| 1. GitHub público del frontend | [CASO-GAS](https://github.com/vicentevergara1/CASO-GAS) |
| 2. GitHub público del backend | [backend-caso-gas](https://github.com/vicentevergara1/backend-caso-gas) |
| 3. Proyecto frontend comprimido | [ZIP de main](https://github.com/vicentevergara1/CASO-GAS/archive/refs/heads/main.zip) |
| 4. Proyecto backend comprimido | [ZIP de main con despachos](https://github.com/vicentevergara1/backend-caso-gas/archive/refs/heads/main.zip) |
| 5. Documento ERS | [ERS](ERS.md) |
| 6. Manual de usuario | [Manual con capturas](MANUAL_USUARIO.md) |
| 7. Documento de cobertura del testing | [Cobertura](cobertura-testing.md) |
| 8. Documentación de APIs | [Contratos REST](DOCUMENTACION_APIS.md) |
| 9. Documento APIs e Integración | [Arquitectura y comprobaciones](INTEGRACION_EVALUACION_3.md) |

## Dónde se ve cada punto de la pauta

| Indicadores del encargo y la defensa | Dónde revisarlo |
|---|---|
| IE1.1.1 / IE1.1.2 · HTML y CSS | Entrada HTML5, cabecera y pie, navegación, imágenes, video y CSS externo. [Inicio de tienda](../../src/pages/StoreHome.jsx) · [CSS](../../src/styles.css) |
| IE1.2.1 / IE1.2.2 · Formularios | Etiquetas, autocompletado, validación de ingreso, producto y checkout. [Validaciones](../../src/validation) · [Checkout](../../src/components/Checkout.jsx) |
| IE1.3.1 / IE1.3.2 · Colaboración | Los commits y pull requests muestran los aportes y cómo llegaron a main. Las ramas benja y juan del frontend, refactor/frontend-eft y benja del backend tienen commits propios. [PR frontend](https://github.com/vicentevergara1/CASO-GAS/pulls?q=is%3Apr) · [PR backend](https://github.com/vicentevergara1/backend-caso-gas/pulls?q=is%3Apr) |
| IE2.1.1 / IE2.1.2 · React y responsive | El catálogo, el carrito y los paneles por rol usan componentes React y Bootstrap. Se revisaron en Chromium a 360, 768 y 1280 px. [Manual](MANUAL_USUARIO.md) |
| IE2.3.1 / IE2.3.2 · Testing | Suites Node, Jasmine/Karma y Maven, más integración de navegador. [Resultados y cobertura](cobertura-testing.md) |
| IE3.1.1 / IE3.1.2 · Backend y datos | Dos servicios independientes y MariaDB, verificados localmente. [Arquitectura y modelo](INTEGRACION_EVALUACION_3.md) |
| IE3.2.1 / IE3.2.2 · REST y CRUD | Productos y categorías verificados contra MariaDB. Ambos Swagger están disponibles en el entorno local. [Contratos REST](DOCUMENTACION_APIS.md) |
| IE3.3.1 / IE3.3.2 · JWT y roles | JWT firmado, renovación al recargar, restricciones por rol y propiedad en los dos servicios. [Autenticación y sesión](INTEGRACION_EVALUACION_3.md) |

Para ensayar la defensa, empieza con un pedido de cliente. Asígnalo a un repartidor, comparte la ubicación y confirma el pago al entregar. [Arranque local](../../README.md#defensa-con-datos-locales)

[Guía para la defensa](../defensa/GUIA-PRESENTACION-CODIGO.md) · [Diferencias entre la pauta y el caso](ERS.md#diferencias-entre-documentos)
