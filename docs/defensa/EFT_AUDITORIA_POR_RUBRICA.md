# Revisión adicional del frontend EFT — 27/11/2026

Registro de una revisión anterior. El [README principal](../../README.md) describe la versión vigente.


**Código de referencia:** revisión posterior a EFT Frontend Revisión 1.

- Se separaron las validaciones de registro/login y del mantenimiento de productos en `src/validation/`.
- Se validan nombres, correos, precios enteros, stock y longitudes sin contradecir las reglas de los DTO Spring Boot vigentes.
- Se añadieron **17 nuevas pruebas Node**: la suite `npm run test:verificaciones` pasó **38/38**.
- Se agregaron **3 casos Jasmine** a la suite existente (33 casos definidos, ejecución pendiente).
- Se añadió un video informativo local HTML5, sin prometer pagos reales ni seguimiento de repartidores.
- Se completó el archivo `pages/servicios.html`, que estaba vacío en el material histórico.
- Se dejó el workflow preparado para ejecutar Jasmine/Karma antes del despliegue, pero **no se ha ejecutado el workflow con este cambio**.
- `npm ci` falló por problemas de conexión `EAI_AGAIN` con npm. Por lo tanto, `npm run build` y `npm run test:evaluacion` no se pudieron completar en este entorno, y tampoco se comprobó la UI en navegador a 360, 768 o 1280 píxeles.
- La integración del backend, permisos y requisitos adicionales de Forma C permanecen pendientes. El frontend corregido **no constituye la entrega EFT completa**.

---

## Auditoría anterior (histórica, estado de revisión 1)

# Gas El Volcán — Auditoría inicial para Examen Final Transversal DSY1104

**Fecha de revisión:** 27/11/2026  
**Base examinada:** `Gas_El_Volcan_FRONTEND_organizado_para_defensa.zip`, `Gas_El_Volcan_BACKEND_completo_sin_comentarios.zip`, pauta EFT (15 páginas), Anexo 1 EFT (37 páginas), Forma C incluida en `docs/`.  
**Propósito:** distinguir implementación, evidencia y tareas pendientes. No significa aprobación ni entrega terminada.

## 1. Criterios oficiales y evidencia encontrada

| Indicador de la pauta EFT | Ponderación entrega / defensa | Estado prudente | Evidencia actual y acción |
| --- | --- | --- | --- |
| HTML5, CSS y navegación | 4% / 5% | EN REVISIÓN | `index.html`, `src/pages/StoreHome.jsx`, `src/styles.css`, componentes. Revisar navegación, videos embebidos y vistas en navegador. |
| Validaciones JS de formularios | 4% / 5% | EN REVISIÓN | `src/Login.jsx`, `src/components/Checkout.jsx`, `src/components/Admin.jsx`, `src/validation/checkoutValidation.js`. Hay validaciones; faltan pruebas manuales y cotejar reglas de negocio particulares. |
| GitHub y trabajo colaborativo | 5% / 7% | EN REVISIÓN | Repositorios conocidos; se debe revisar historial y mensajes de commits, evidencia de participación de equipo. No se tocó GitHub. |
| React, estados, props, responsividad Bootstrap | 6% / 9% | EN REVISIÓN | `src/main.jsx` es punto de entrada; `App.jsx`, `pages/`, `components/`, `hooks/`; Bootstrap presente. Falta validar pantallas reales 360, 768 y 1280 px. |
| Pruebas unitarias frontend (Jasmine/Karma) | 5% / 7% | EN REVISIÓN | `karma.conf.cjs`, `src/tests/components.spec.jsx`, `scripts/preparar-pruebas.mjs` y documentación. No se ejecutaron Jasmine/Karma en esta revisión; cobertura real pendiente. |
| Backend, modelo, conexión BD, negocio | 6% / 10% | EN REVISIÓN | Controladores, servicios, repositorios y entidades Spring Boot/JPA; MariaDB es el origen configurado por el equipo. Compilación Maven y conexión actual sin validar; faltan funciones específicas de Forma C. |
| API REST CRUD, Swagger, integración | 6% / 9% | EN REVISIÓN | `ProductController`, `OrderController`, `OpenApiConfig`, `src/services/api.js`; pruebas de GET públicas registradas antes. CRUD integral de roles y Swagger en vivo pendientes. |
| JWT, roles, renovación y acceso | 4% / 8% | EN REVISIÓN | `AuthenticationService`, `SecurityConfig`, `AuthContext.jsx`, `api.js`. Código existe; falta validar sesiones reales y acceso por rol en navegador. |
| **Totales** | **40% / 60%** | **NO COMPLETO** | Existen avances, pero no hay evidencias suficientes para declarar terminada la EFT. |

La pauta principal pide expresamente un frontend React **bien estructurado** y test unitario con **Jasmine y Karma**. El Anexo 1 explica el principio de responsabilidad única (*Single Responsibility*) para componentes React. La separación de `main.jsx` tiene por ello respaldo documental, aunque **no se impone el nombre `App.jsx` como única solución**.

## 2. Correcciones aplicadas en esta revisión (solo frontend)

- `src/components/Checkout.jsx`: la validación de entrega ya no está dentro del JSX; usa `src/validation/checkoutValidation.js`. Se añaden `required`, `autoComplete`, `type="tel"`, longitudes máximas coherentes con las reglas de nombre, correo y dirección, y `noValidate` para conservar los mensajes personalizados que genera JavaScript.
- `src/validation/checkoutValidation.js`: módulo puro comprobable sin React. Valida presencia de nombre, teléfono, email, dirección y comuna, email básico y límites de 100/100/300 caracteres. El backend también sigue validando la petición.
- `scripts/validar-frontend-eft.test.mjs`: siete pruebas Node con `fetch` simulado (campos, mensajes, GET público, POST con Authorization Bearer, reintento después de 401 en ruta protegida, 403 y caída de red). **No son pruebas de servidor real ni reemplazan Jasmine/Karma.**
- `package.json`: agrega `npm run test:verificaciones` y actualiza descripción de la evaluación.
- `.github/workflows/deploy.yml`: ejecuta pruebas Node de organización, formulario y API, además de sus validaciones anteriores, antes del build. **El workflow no se ha ejecutado en GitHub con esta versión**.
- `docs/GUIA-PRESENTACION-CODIGO.md`: actualiza la guía para reflejar la nueva organización (`main.jsx` ahora solo inicia React).
- `docs/INTEGRACION_EVALUACION_3.md` y `docs/cobertura-testing.md`: elimina afirmaciones heredadas sobre pruebas Vite/Jasmine que no se ejecutaron con este refactor.

**No se modificaron**: backend, modelos, endpoints, JWT, CORS, Elastic IP, servidores AWS, rutas públicas ni commits existentes.

## 3. Resultados de prueba ejecutados (fecha de la revisión)

- `npm run test:verificaciones`: **21/21 aprobadas** (8 configuración, 6 estructura/carrito y 7 validación/HTTP simulado).
- Análisis sintáctico de 41 archivos JavaScript/JSX/MJS/CJS con parser TypeScript y resolución de imports relativos: **0 problemas identificados**.
- `npm ci`: **NO COMPLETADO** por error de red `EAI_AGAIN` contra `registry.npmjs.org` en este entorno. Las carpetas `node_modules` incompletas no se incluyen en el ZIP.
- `npm run build`: **PENDIENTE** porque las dependencias no pudieron instalarse.
- `npm run test:evaluacion` (Jasmine/Karma, navegador Chromium): **PENDIENTE** por el mismo motivo; cobertura nueva aún no generada.
- Prueba de login, persistencia, CRUD, pedidos, HTTP y roles contra el AWS actual: **PENDIENTE**.
- Compilación backend Maven/ensayos MariaDB: **PENDIENTE**, no se modificó el backend.

## 4. Brechas relevantes del caso específico Forma C

En `docs/DSY1104 - Forma C - Distribuidora Gas El Volcan.docx`, sección 0, se indican requisitos adicionales al catálogo. Son obligaciones descritas en ese documento del caso, pero **se debe confirmar con la docencia su relación con la pauta y el alcance aceptado**, porque difieren del Anexo 1 general.

| Requisito en Forma C | Estado y evidencia |
| --- | --- |
| Dos o más microservicios Spring Boot independientes | **PENDIENTE.** El ZIP de backend solo contiene una aplicación Spring Boot (`GasElVolcanApplication.java`) con controladores modulares. Un controlador no es un microservicio independiente. |
| Mapa en vista de seguimiento de reparto | **PENDIENTE.** No se identificaron componentes Leaflet/Google Maps ni vistas de seguimiento de repartidores en React. |
| Asignación de pedidos, estados `en camino`/`entregado`, clientes con seguimiento | **PENDIENTE.** `OrderController` ofrece registrar/consultar pedidos, y `OrderEntity` usa `PENDIENTE`; no se identificó gestión de asignaciones/estados de reparto. |
| Administración completa de usuarios | **PENDIENTE.** `AdminController` actualmente solo expone `GET /api/v1/admin/users`, sin crear/editar/desactivar/asignar roles. |
| Operadora, repartidor y administrador con controles correspondientes | **EN CONFLICTO / PENDIENTE.** El backend actual usa ADMIN, VENDEDOR, CLIENTE. El Anexo 1 general describe esos últimos roles; Forma C describe otros, incluida operadora y repartidor. |
| AWS y Docker | **PARCIAL.** Hay evidencia histórica de despliegue AWS EC2. No se hallaron `Dockerfile` o `compose.yaml` en los ZIP revisados. |
| Formularios y pantallas adaptados a 360/768/1280 px | **EN REVISIÓN.** Bootstrap existe, pero no se han probado las vistas en estos tamaños. |

**No se añadieron ficticiamente estas funcionalidades**: exigen cambios importantes de arquitectura, base de datos, API y pantallas; alterarían un despliegue previo exitoso sin pruebas disponibles. Antes de implementarlas se debe zanjar la discrepancia de roles y confirmar que Forma C sea el caso aprobado aplicable al examen.

## 5. Entregables oficiales del examen

| Entregable | Estado revisado |
| --- | --- |
| Enlace público GitHub frontend | Existe un enlace conocido; verificar versión EFT, commits y acceso. |
| Enlace público GitHub backend | Existe un enlace conocido; verificar versión EFT, commits y acceso. |
| Proyecto frontend comprimido | **En revisión**. Se proporciona ZIP de la revisión 1, aún sin build Vite/Karma verificado. |
| Proyecto backend comprimido | Existe ZIP anterior sin cambios. No validado nuevamente. |
| Documento ERS final | **PENDIENTE**. No se identificó un ERS final completado en los archivos del proyecto. |
| Manual de usuario | **EN REVISIÓN**. `docs/MANUAL_USUARIO.md` aún contiene marcadores de capturas pendientes. |
| Documento de cobertura del testing | **PENDIENTE DE EVIDENCIA**. Hay guía, pero no cobertura generada para la versión EFT actual. |
| Documentación de APIs | **EN REVISIÓN**. Hay un anexo de plantilla y endpoints en código; falta el documento final con evidencias. |
| Documento APIs e Integración | **EN REVISIÓN**. Hay notas técnicas del frontend, pero faltan pruebas/capturas reales de los flujos completos. |

## 6. Diferencias entre documentos que requieren decisión docente

1. La pauta principal indica **máximo 2 estudiantes**; Anexo 1 menciona **máximo 3**.
2. El Anexo 1 general usa **ADMIN, VENDEDOR, CLIENTE**; Forma C pide **ADMIN, OPERADORA/DESPACHADORA, REPARTIDOR**, más interacción de clientes.
3. Forma C afirma que todas las vistas (salvo acceso/registro) necesitan autenticación, mientras el frontend actual y las rutas del catálogo son públicos; se debe determinar qué criterio corresponde al negocio.
4. Las validaciones genéricas del Anexo 1 para registro/login (dominios específicos y ciertas longitudes) difieren del backend actual, que acepta correos válidos y pide contraseña de al menos 8 caracteres. **No se endureció ni cambió esta regla unilateralmente**, porque afectaría el registro en producción y debe quedar consistente entre frontend y backend.

## 7. Siguiente orden de trabajo

**Prioridad 1: completar pruebas del frontend antes de publicar.** En Windows: `npm ci`, `npm run test:verificaciones`, `npm run build`, `npm run test:evaluacion`, `npm run dev`.

**Prioridad 2: verificar interfaces y requisitos de caso.** Confirmar qué versiones de Forma C y Anexo 1 rigen, antes de remodelar roles, pedidos o microservicios. Probar a 360, 768 y 1280 px, formularios, navegación y video solicitado por pauta.

**Prioridad 3: desarrollar requisitos realmente faltantes.** Para microservicios, mapa y reparto necesitaríamos diseñar un cambio de arquitectura y base de datos, implementarlo y probarlo sin romper los endpoints existentes. No se debe declarar cumplido por crear carpetas vacías.

**Prioridad 4: documentación y defensa.** Generar las evidencias, ERS final, manual, cobertura, documentación API/Integración y una presentación centrada en el código final comprobado. Luego practicar preguntas orales de 10 a 15 segundos mostrando archivos reales.

## 8. Comandos de comprobación en Windows PowerShell

En una carpeta nueva, descomprime el ZIP EFT de frontend y abre PowerShell dentro de `frontend`:

```powershell
npm ci
npm run test:verificaciones
npm run build
npm run test:evaluacion
npm run dev
```

Si algún comando falla, conserva el error completo. **No realices `git push` ni reemplaces el sitio publicado antes de comprobar el build, las pruebas y los flujos reales.**

---

Esta auditoría documenta hechos encontrados en los archivos, pruebas realmente ejecutadas y brechas de requisitos. No constituye una nota ni evidencia de aprobación del examen.
