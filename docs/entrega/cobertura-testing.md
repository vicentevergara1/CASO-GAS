# Documento de cobertura del testing · Gas El Volcán

DSY1104 · Evaluación Final Transversal · indicador IE2.3.1

## Ejecuciones

| Comando o escenario | Resultado | Alcance |
|---|---|---|
| npm ci | Correcto | Instalación del lockfile. |
| npm run test:verificaciones | 58/58 | Validaciones, permisos de vistas, stock, configuración y cliente REST. Usa mocks y verificaciones de código donde corresponde. |
| npm run test:evaluacion | 37/37 | Jasmine y Karma en Chromium. Renderizado, props, interacciones del DOM y lógica de componentes. |
| npm run build | Correcto | CSS y JavaScript de producción generados por Vite. Validación del origen compilado aprobada. |
| mvn -B -f pom.xml verify | 9/9 | JUnit, MockMvc, H2 y empaquetado del servicio principal. Incluye CRUD, CORS, autenticación, renovación y catálogo por rol. |
| mvn -B -f despachos/pom.xml verify | 14/14 | JUnit, MockMvc, H2 y empaquetado de despachos. Incluye roles, transiciones, GPS y comunicación simulada con el principal. |
| Vite, Chromium, Spring Boot y MariaDB local | Correcto | CRUD de productos desde React, registro, login, recarga, logout, checkout, descuento de stock, asignación, GPS, seguimiento y pago. |
| Responsive | Correcto en las vistas recorridas | Comprobación de navegación y ancho a 360, 768 y 1280 px. |
| Swagger HTTP local | Correcto | Ambos documentos OpenAPI y sus interfaces abrieron en el navegador. |

## Medición de Istanbul en Jasmine/Karma

| Métrica | Cobertura | Elementos ejercitados |
|---|---|---|
| Sentencias | 24,25 % | 259/1068 |
| Ramas | 30,56 % | 195/638 |
| Funciones | 23,78 % | 78/328 |
| Líneas | 27,81 % | 237/852 |

Los porcentajes corresponden al código instrumentado por la suite Jasmine/Karma. El recorrido con navegador y las pruebas Node tienen evidencia independiente. Maven registra casos aprobados y no genera un porcentaje Java en esta configuración.

## Reproducción

En el frontend ejecuta npm ci, npm run test:verificaciones, npm run test:evaluacion y npm run build. Karma genera el reporte navegable en coverage/html y los datos LCOV en coverage/lcov.info. Se puede indicar Chromium con CHROME_BIN. En el backend ejecuta ambos comandos Maven con Java 17. La cobertura mejora al agregar casos de interfaz por rol, errores de los servicios y opciones del checkout a Jasmine.

[Pruebas Jasmine](../../src/tests/components.spec.jsx) · [Configuración Karma](../../karma.conf.cjs) · [Actions frontend](https://github.com/vicentevergara1/CASO-GAS/actions) · [Actions backend](https://github.com/vicentevergara1/backend-caso-gas/actions) · [Evidencia local](INTEGRACION_EVALUACION_3.md)
