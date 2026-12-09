# Cobertura de Testing — Gas El Volcán

## Frontend + backend · Evidencia de calidad

| Campo | Valor |
|---|---|
| **Proyecto** | Gas El Volcán — Tienda en línea |
| **Asignatura** | DSY1104 — Desarrollo Fullstack II |
| **Documento** | Cobertura de testing y evidencia de calidad |
| **Versión** | 1.0 — Final |
| **Fecha** | 2026-12-08 |
| **Estado** | Completo para entrega |
| **Frontend** | 79 pruebas automatizadas |
| **Backend** | 71 pruebas automatizadas |
| **Total** | 150 pruebas |
| **Cobertura crítica frontend** | 93.29% statements en `services/` y `shared/` |

Este documento describe qué se probó, con qué herramientas, qué resultados se obtuvieron y qué límites existen. La evidencia se basa en las suites reales del frontend y del backend, en la validación de migraciones sobre MySQL 8.4 y en pruebas de extremo a extremo ejecutadas contra el sistema desplegado.

El objetivo no es presentar un porcentaje aislado, sino demostrar que los flujos críticos del negocio están cubiertos: autenticación, catálogo, carrito, checkout, pedidos, cancelación con reposición de stock, administración, contacto y seguridad de la API.

---

## 1. Objetivo y alcance

### 1.1 Objetivo

Verificar que el sistema cumple sus requisitos funcionales y no funcionales en los siguientes niveles:

- **Unitario:** componentes, hooks, validaciones, servicios y adaptadores del frontend; servicios, DTOs y reglas del backend.
- **Integración:** API REST con MockMvc, seguridad, persistencia JPA, migraciones Flyway y una base MySQL 8.4 real con Testcontainers.
- **Extremo a extremo:** flujos de negocio ejecutados contra el frontend y el backend en ejecución.
- **Calidad estática:** SpotBugs, compilación, empaquetado y análisis de dependencias en CI.

### 1.2 Alcance

| Área | Incluida |
|---|---|
| Autenticación, sesiones y roles | Sí |
| Catálogo, categorías y CRUD de productos | Sí |
| Carrito, checkout y creación de pedidos | Sí |
| Descuento y reposición de stock | Sí |
| Administración de usuarios y mensajes | Sí |
| Contacto público | Sí |
| Errores uniformes y validaciones | Sí |
| Migraciones y esquema de base de datos | Sí |
| Flujo E2E sobre el sistema desplegado | Sí, manual y documentado |
| Carga, estrés y penetración | No |
| Compatibilidad con navegadores distintos de Chrome | No |

### 1.3 Criterio de aceptación

Se considera aceptada la entrega cuando:

1. Todas las pruebas automatizadas terminan sin fallos ni errores.
2. El backend compila, pasa SpotBugs y genera el JAR ejecutable.
3. El frontend pasa lint, formato, pruebas y build de producción.
4. La cobertura de `src/services/` y `src/shared/` alcanza al menos 70% en las cuatro métricas.
5. Las migraciones V1, V2 y V3 se aplican sobre MySQL 8.4.
6. Los flujos E2E críticos se ejecutan sin errores y dejan evidencia reproducible.

---

## 2. Estrategia de pruebas

La estrategia combina pruebas rápidas y aisladas con validaciones de integración y flujos completos. La mayor cantidad de casos se concentra en la base, mientras que las pruebas de extremo a extremo se reservan para los recorridos de mayor valor para el negocio.

<!-- DIAGRAM:coverage-map -->

### 2.1 Niveles

| Nivel | Qué valida | Herramientas |
|---|---|---|
| Unitario y componentes | Renderizado, props, estado, eventos, validaciones, hooks y adaptadores. | Jasmine, Karma, React, ChromeHeadless. |
| Integración de API | Contratos HTTP, seguridad, validaciones, transacciones, stock y errores. | JUnit 5, MockMvc, Spring Boot Test, H2. |
| Integración real de datos | Migraciones y esquema sobre el motor definitivo. | Testcontainers, MySQL 8.4, Flyway. |
| Extremo a extremo | Recorridos completos de cliente y administrador. | Navegador, API y base de datos reales. |
| Calidad estática | Posibles defectos y dependencias vulnerables. | SpotBugs, OWASP dependency-check. |

### 2.2 Principios

- Probar primero las reglas de negocio y los flujos que pueden causar pérdida de datos o inconsistencias.
- Usar H2 para la mayoría de las pruebas de API y reservar MySQL real para validar el esquema y las migraciones.
- No inventar métricas: el backend no tiene JaCoCo, por lo que se informa cantidad y distribución de pruebas, no cobertura de líneas.
- Medir la cobertura del frontend en dos dimensiones: global y capa crítica de servicios y utilidades compartidas.
- Reproducir cada resultado con un comando explícito.

---

## 3. Herramientas y entornos

### 3.1 Frontend

| Herramienta | Uso |
|---|---|
| Jasmine | Sintaxis de pruebas y assertions. |
| Karma | Ejecución en navegador y reporte de resultados. |
| ChromeHeadless | Navegador de ejecución en CI y local. |
| Karma Coverage + Istanbul | Cobertura de statements, branches, functions y lines. |
| React 18 | Renderizado de componentes y contexto. |
| Bootstrap 5 | Estilos y componentes de interfaz. |

Comandos principales:

```bash
npm install
npm run test:evaluacion
npm run coverage:check
```

### 3.2 Backend

| Herramienta | Uso |
|---|---|
| JUnit 5 | Casos y assertions. |
| Spring Boot Test + MockMvc | Integración de controllers, seguridad y JSON. |
| H2 en modo MySQL | Base rápida para la suite principal. |
| Testcontainers | MySQL 8.4 real para migraciones y esquema. |
| Flyway | Aplicación de V1, V2 y V3. |
| Maven Surefire | Ejecución y reporte de pruebas. |
| SpotBugs | Análisis estático de bytecode. |
| OWASP dependency-check | Revisión de dependencias; se ejecuta si existe `NVD_API_KEY`. |

Comandos principales:

```bash
mvn -B test
mvn -B spotbugs:check
mvn -B verify
```

### 3.3 Integración continua

| Repositorio | Validaciones |
|---|---|
| Frontend | Lint, formato, pruebas, cobertura y build de Pages. |
| Backend | `mvn verify`, SpotBugs y dependency-check condicionado a la clave NVD. |

---

## 4. Cobertura del frontend

### 4.1 Resultado general

| Métrica | Valor |
|---|---|
| Pruebas ejecutadas | **79** |
| Fallos | 0 |
| Errores | 0 |
| Archivos de prueba | 3 |

Distribución:

| Archivo | Pruebas | Cobertura principal |
|---|---:|---|
| `src/tests/components.spec.jsx` | 57 | Componentes, rutas, carrito, administración, contacto y accesibilidad. |
| `src/tests/services.spec.jsx` | 17 | Cliente HTTP, servicios, adaptadores reales/mock y mappers. |
| `src/tests/shared.spec.jsx` | 5 | Hook `useDialog`. |
| **Total** | **79** | |

### 4.2 Cobertura global

| Métrica | Cobertura |
|---|---:|
| Statements | 43.82% |
| Branches | 33.83% |
| Functions | 52.09% |
| Lines | 43.58% |

La cobertura global incluye páginas, layouts y componentes visuales que se validan principalmente de forma manual o mediante flujos E2E. Por eso no se usa como único criterio de aceptación.

### 4.3 Cobertura de la capa crítica

| Métrica | Cobertura | Cubierto / total |
|---|---:|---:|
| Statements | **93.29%** | 292 / 313 |
| Branches | **74.59%** | 270 / 362 |
| Functions | **91.00%** | 91 / 100 |
| Lines | **95.42%** | 271 / 284 |

El gate `npm run coverage:check` remapea el bundle con su source map, exige un mínimo de 70% en las cuatro métricas y verifica que todos los archivos JavaScript de `src/services/` y `src/shared/` estén representados.

### 4.4 Módulos cubiertos

| Módulo | Evidencia |
|---|---|
| Catálogo y búsqueda | Renderizado, filtros, detalle, imágenes y paginación administrativa. |
| Carrito y checkout | Cálculo de total, cantidades, stock, validación de entrega y confirmación. |
| Autenticación y rutas | Login, registro, roles, redirecciones y páginas 403. |
| Administración de productos | Crear, editar, eliminar, confirmar y validar precio. |
| Administración de mensajes | Bandeja paginada y solo lectura. |
| Contacto | Validación de campos, envío y confirmación. |
| Accesibilidad | Foco, teclado, `aria-expanded`, `inert` y restauración de foco. |
| Navegación | Navbar, footer, rutas `/nosotros`, `/faq`, `/contacto` y volver arriba. |

---

## 5. Cobertura del backend

### 5.1 Resultado general

| Métrica | Valor |
|---|---|
| Pruebas ejecutadas | **71** |
| Fallos | 0 |
| Errores | 0 |
| Omitidas | 0 |
| Pruebas H2 | 70 |
| Pruebas MySQL 8.4 | 1 |
| SpotBugs | 0 hallazgos |

### 5.2 Distribución por clase

| Clase | Pruebas | Propósito |
|---|---:|---|
| `ApiIntegrationTest` | 13 | Contrato público, registro, login, errores y OpenAPI. |
| `AuthFlowIntegrationTest` | 14 | Refresh, logout, origen, JWT, sesiones y rate limit de login. |
| `ContactIntegrationTest` | 8 | Contacto público, validaciones y bandeja administrativa. |
| `ErrorHandlingIntegrationTest` | 5 | JSON malformado, tipos, longitudes y rutas inválidas. |
| `MySqlFlywayIntegrationTest` | 1 | Migraciones V1/V2/V3 y esquema sobre MySQL 8.4 real. |
| `OrderIntegrationTest` | 7 | Pedido, stock, total máximo, transiciones y cancelación. |
| `ProductIntegrationTest` | 7 | CRUD, código único, precio, imagen y stock crítico. |
| `RateLimitIntegrationTest` | 3 | Límites de contacto, registro y consumo por intento inválido. |
| `UserAdminIntegrationTest` | 7 | CRUD de usuarios, roles, último admin y revocación de sesiones. |
| `DtoSerializationTest` | 5 | Serialización y forma de los DTO. |
| `AuthenticationServiceTest` | 1 | Carrera de registro con correo duplicado. |
| **Total** | **71** | |

### 5.3 Cobertura funcional

| Área | Casos representativos |
|---|---|
| Autenticación | Registro, login, refresh rotado, logout, `/me`, usuario eliminado, issuer incorrecto y rol desactualizado. |
| Seguridad | Origen/Referer, `Sec-Fetch-Site`, CORS, rate limits, revocación de refresh y roles. |
| Catálogo | 14 productos sembrados, categorías, código único, precio decimal, imagen y stock crítico. |
| Pedidos | Total decimal, descuento de stock, stock insuficiente, transición válida e inválida y producto inexistente. |
| Cancelación | Reposición de stock una sola vez y bloqueo pesimista. |
| Administración | CRUD de usuarios, duplicados, autoborrado, último admin y usuario con pedidos. |
| Contacto | Persistencia, dominio permitido, longitud, listado paginado, 401 y 403. |
| Errores | 400, 401, 403, 404, 405, 409, 429 y 500 con JSON uniforme. |
| Migraciones | Base limpia y V1/V2/V3 aplicadas con `ddl-auto=validate`. |

### 5.4 Sobre la cobertura de código del backend

El `pom.xml` no incluye JaCoCo. Por transparencia, este documento **no declara cobertura de líneas o branches del backend**. La evidencia disponible es:

- 71 pruebas automatizadas sin fallos.
- Distribución por clase y por área funcional.
- Una prueba con MySQL 8.4 real y Flyway.
- SpotBugs sin hallazgos.
- `mvn verify` con JAR ejecutable.

Si se requiere cobertura de código backend, el siguiente paso sería agregar JaCoCo y publicar el reporte; no se inventa un porcentaje que el proyecto no mide.

---

## 6. Cobertura de integración y extremo a extremo

### 6.1 Integración automatizada

| Validación | Evidencia |
|---|---|
| API y seguridad | MockMvc con JWT, roles, origen y rate limits. |
| Persistencia JPA | H2 en modo MySQL con entidades, repositorios y transacciones. |
| Esquema definitivo | Testcontainers con MySQL 8.4 y Flyway V1/V2/V3. |
| Errores JSON | Casos de validación, conflicto, no encontrado y método no permitido. |

### 6.2 Flujos E2E ejecutados

| Flujo | Resultado |
|---|---|
| Catálogo público | 14 productos y 4 categorías visibles. |
| Login administrador | 200 y acceso al panel. |
| Registro y login de cliente | Usuario creado y sesión iniciada. |
| Carrito y checkout | Pedido creado con `201` y total correcto. |
| Descuento de stock | 100 → 99. |
| Pedido visible para el cliente | `/orders/mine` muestra estado y detalle. |
| Cancelación | 200; stock 99 → 100. |
| Repetición de cancelación | 200; stock permanece en 100. |
| Contacto público | `201` con identificador de consulta. |
| Bandeja administrativa | `200` con mensajes paginados. |
| Acceso anónimo a administración | `401`. |
| Acceso de cliente a administración | `403`. |

Los flujos E2E se ejecutaron manualmente contra el frontend en GitHub Pages, el backend en el servidor y MySQL 8.4. Son evidencia de integración, pero no forman parte de la suite automatizada de CI.

---

## 7. Trazabilidad con los requisitos

| Requisito | Prueba o evidencia |
|---|---|
| AUT — registro, login, refresh y logout | Frontend 29–36 y 45–52; backend `AuthFlowIntegrationTest`, `ApiIntegrationTest`. |
| CAT — catálogo, búsqueda y CRUD | Frontend 1–6, 12, 39–41 y 67; backend `ProductIntegrationTest`. |
| CAR — carrito y totales | Frontend 7, 37 y 38; backend `OrderIntegrationTest`. |
| CHK/ORD — pedido, stock y cancelación | Frontend 8, 23, 37, 38, 43, 65 y 66; backend `OrderIntegrationTest`. |
| ADM — usuarios, productos y mensajes | Frontend 40, 41 y 71; backend `UserAdminIntegrationTest`, `ContactIntegrationTest`. |
| CON — contacto público | Frontend 69–71; backend `ContactIntegrationTest`, `RateLimitIntegrationTest`. |
| SYS — seguridad, errores y migraciones | `AuthFlowIntegrationTest`, `ErrorHandlingIntegrationTest`, `MySqlFlywayIntegrationTest`, SpotBugs. |
| RNF — accesibilidad y usabilidad | Frontend 33–36, 42–44, 60–64 y 72–77. |
| RNF — integración frontend/backend | Adaptadores reales/mock, capa HTTP y flujos E2E. |

La matriz completa de requisitos y criterios de aceptación está en el ERS del proyecto.

---

## 8. Integración continua y calidad estática

<!-- DIAGRAM:ci-flow -->

| Etapa | Resultado esperado |
|---|---|
| Frontend: lint y formato | Sin errores. |
| Frontend: pruebas | 79/79. |
| Frontend: cobertura crítica | ≥ 70% en services/shared. |
| Frontend: build | `dist/` y `404.html` generados. |
| Backend: pruebas | 71/71. |
| Backend: SpotBugs | 0 hallazgos. |
| Backend: verify | JAR ejecutable generado. |
| Backend: dependency-check | Ejecutado si existe `NVD_API_KEY`; si no, se omite con aviso. |

El análisis de dependencias se condiciona a la clave NVD porque el servicio rechaza descargas anónimas con 403/404. Omitirlo sin clave evita un fallo de infraestructura, pero no debe confundirse con un análisis completo.

---

## 9. Limitaciones y riesgos

| Limitación | Impacto | Mitigación actual |
|---|---|---|
| Backend sin JaCoCo | No hay cobertura de líneas/branches backend. | Se informan 71 pruebas, distribución y SpotBugs; se recomienda agregar JaCoCo. |
| Cobertura global frontend baja | Incluye vistas y páginas validadas manualmente. | Gate específico de 70% en services/shared. |
| E2E manual | No se ejecuta en CI. | Evidencia documentada y reproducible. |
| Solo ChromeHeadless | No valida Firefox o Safari. | Diseño responsive y pruebas manuales en Chrome. |
| H2 para la mayoría del backend | Diferencias menores con MySQL. | Una prueba Testcontainers con MySQL 8.4 y Flyway. |
| Rate limits en memoria | No simulan múltiples instancias. | Documentado como límite de la arquitectura actual. |
| UI de usuarios solo lectura | El CRUD backend no se prueba desde la interfaz. | Se prueba por API y se documenta la brecha. |
| Pedidos admin parciales en UI | No hay flujo visual completo de estados. | API y flujo de cliente cubiertos; brecha documentada. |
| Sin pruebas de carga ni penetración | No se mide rendimiento ni seguridad ofensiva. | SpotBugs, validaciones y revisión de configuración. |

---

## 10. Reproducción de resultados

### 10.1 Frontend

```bash
cd CASO-GAS
npm install
VITE_API_MODE=mock npm run test:evaluacion
npm run coverage:check
npm run lint
npm run format:check
npm run build
```

El reporte HTML queda en `coverage/html/index.html` y el JSON en `coverage/coverage-final.json`.

### 10.2 Backend

```bash
cd backend-caso-gas
mvn -B test
mvn -B spotbugs:check
mvn -B verify
```

El reporte de pruebas queda en `target/surefire-reports/` y el JAR en `target/gas-el-volcan-api-1.0.0.jar`.

### 10.3 Evidencia esperada

| Comando | Evidencia |
|---|---|
| Frontend tests | 79/79. |
| Frontend coverage | 93.29% statements en services/shared. |
| Backend tests | 71/71. |
| Backend verify | JAR y MySQL 8.4/Flyway. |
| SpotBugs | 0 hallazgos. |

---

## 11. Conclusión

La entrega cuenta con **150 pruebas automatizadas**: 79 en el frontend y 71 en el backend, además de validación de migraciones sobre MySQL 8.4 y flujos E2E documentados.

Los flujos críticos están cubiertos: autenticación y sesiones, catálogo, carrito, checkout, pedidos, stock, cancelación, administración, contacto y seguridad. La capa crítica del frontend supera el 93% de statements y el 74% de branches, y el backend pasa SpotBugs sin hallazgos.

Las limitaciones están declaradas de forma explícita. La principal es la ausencia de JaCoCo en el backend; no se presenta una cobertura inventada. La segunda es que los flujos E2E son manuales y no se ejecutan en CI. Ambas brechas quedan documentadas para una siguiente iteración.

Para la defensa, se debe ejecutar la suite actual y mostrar los reportes de la última ejecución, no reportes preexistentes.
