# Documento de cobertura del testing · Gas El Volcán

DSY1104 · Evaluación Final Transversal · indicador IE2.3.1

## Resultados de las pruebas

| Comando o escenario | Resultado | Alcance |
|---|---|---|
| npm ci | Correcto | Instalación del lockfile. |
| npm run test:verificaciones | 58/58 | Valida formularios, vistas por rol, stock y cliente REST. Algunos casos usan respuestas simuladas. |
| npm run test:evaluacion | 37/37 | Jasmine y Karma en Chromium. Renderizado, props, interacciones del DOM y lógica de componentes. |
| npm run build | Correcto | Vite generó el CSS y JavaScript de producción. El origen de la API pasó la comprobación. |
| mvn -B -f pom.xml verify | 9/9 | JUnit, MockMvc, H2 y empaquetado del servicio principal. Incluye CRUD, CORS, autenticación, renovación y catálogo por rol. |
| mvn -B -f despachos/pom.xml verify | 14/14 | JUnit, MockMvc, H2 y empaquetado de despachos. Incluye roles, transiciones, GPS y comunicación simulada con el principal. |
| Vite, Chromium, Spring Boot y MariaDB local | Correcto | CRUD de productos desde React, registro, login, recarga, logout, checkout, descuento de stock, asignación, GPS, seguimiento y pago. |
| Responsive | Correcto | Las vistas recorridas se revisaron a 360, 768 y 1280 px. |
| Swagger HTTP local | Correcto | Ambos documentos OpenAPI y sus interfaces abrieron en el navegador. |

## Cobertura de Jasmine y Karma

| Métrica | Cobertura | Elementos ejercitados |
|---|---|---|
| Sentencias | 24,25 % | 259/1068 |
| Ramas | 30,56 % | 195/638 |
| Funciones | 23,78 % | 78/328 |
| Líneas | 27,81 % | 237/852 |

Istanbul mide el código que ejecuta Jasmine en Karma. Las pruebas de Node y el recorrido local con Chromium se registran aparte. En Java se informa cuántos casos pasaron en Maven.

## Cómo correr las pruebas

En el frontend, ejecuta `npm ci`, `npm run test:verificaciones`, `npm run test:evaluacion` y `npm run build`. Abre `coverage/html/index.html` para ver la cobertura y usa `coverage/lcov.info` si necesitas los datos en LCOV. Puedes elegir el binario de Chromium con `CHROME_BIN`. Corre los dos comandos Maven de la tabla con Java 17.

[Pruebas Jasmine](../../src/tests/components.spec.jsx) · [Configuración Karma](../../karma.conf.cjs) · [Actions frontend](https://github.com/vicentevergara1/CASO-GAS/actions) · [Actions backend](https://github.com/vicentevergara1/backend-caso-gas/actions) · [Evidencia local](INTEGRACION_EVALUACION_3.md)
