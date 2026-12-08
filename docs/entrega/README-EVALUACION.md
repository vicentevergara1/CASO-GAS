# Gas El Volcán · Evaluación Final Transversal

DSY1104 · Forma C. La pauta distribuye 40 % al encargo y 60 % a la presentación individual.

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

## Evidencia por indicador

| Indicadores encargo y defensa | Evidencia comprobada |
|---|---|
| IE1.1.1 / IE1.1.2 · HTML y CSS | Entrada HTML5, cabecera y pie, navegación, imágenes, video y CSS externo. [Inicio de tienda](../../src/pages/StoreHome.jsx) · [CSS](../../src/styles.css) |
| IE1.2.1 / IE1.2.2 · Formularios | Etiquetas, autocompletado, validación de ingreso, producto y checkout. [Validaciones](../../src/validation) · [Checkout](../../src/components/Checkout.jsx) |
| IE1.3.1 / IE1.3.2 · Colaboración | Historial de aportes, ramas y PR. Las ramas temporales revisadas ya estaban integradas. Hay trabajo exclusivo en benja y juan del frontend, en refactor/frontend-eft y en benja del backend. [PR frontend](https://github.com/vicentevergara1/CASO-GAS/pulls?q=is%3Apr) · [PR backend](https://github.com/vicentevergara1/backend-caso-gas/pulls?q=is%3Apr) |
| IE2.1.1 / IE2.1.2 · React y responsive | Componentes, estado, props, hooks y Bootstrap. Navegación y paneles comprobados en Chromium a 360, 768 y 1280 px. [Manual](MANUAL_USUARIO.md) |
| IE2.3.1 / IE2.3.2 · Testing | Suites Node, Jasmine/Karma y Maven, más integración de navegador. [Resultados y cobertura](cobertura-testing.md) |
| IE3.1.1 / IE3.1.2 · Backend y datos | Dos servicios independientes y MariaDB, verificados localmente. [Arquitectura y modelo](INTEGRACION_EVALUACION_3.md) |
| IE3.2.1 / IE3.2.2 · REST y CRUD | Productos y categorías verificados contra MariaDB. Swagger de cada servicio funciona detrás de Caddy de ensayo. [Contratos REST](DOCUMENTACION_APIS.md) |
| IE3.3.1 / IE3.3.2 · JWT y roles | JWT firmado, renovación al recargar, restricciones por rol y propiedad en los dos servicios. [Autenticación y sesión](INTEGRACION_EVALUACION_3.md) |

El recorrido Forma C de pedido, asignación, GPS, seguimiento y registro de pago pasó en el entorno de ensayo. La [aplicación publicada](https://vicentevergara1.github.io/CASO-GAS/) carga la pantalla de acceso. La API de EC2 requiere recuperación antes de demostrar el mismo recorrido en producción. [Comprobación de AWS](https://github.com/vicentevergara1/CASO-GAS/actions/runs/47960745101/job/147122571906)

[Guía para la defensa](../defensa/GUIA-PRESENTACION-CODIGO.md) · [Discrepancias documentales](ERS.md#diferencias-entre-documentos)
