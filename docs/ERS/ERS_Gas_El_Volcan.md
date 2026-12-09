# Especificación de Requerimientos de Software (ERS)

## Gas El Volcán — Tienda en línea

| Campo | Valor |
|---|---|
| **Proyecto** | Gas El Volcán — Tienda en línea |
| **Asignatura** | DSY1104 — Desarrollo Fullstack II |
| **Evaluación** | Examen Final Transversal (EFT) |
| **Documento** | Especificación de Requerimientos de Software |
| **Versión** | 3.0 — Final |
| **Fecha** | 2026-12-08 |
| **Estado** | Completo para entrega |
| **Idioma** | Español |
| **Moneda** | Peso chileno (CLP) |
| **Frontend** | React 18 + Vite 5 + React Router 6 + Bootstrap 5 |
| **Backend** | Java 17 + Spring Boot 3.2.4 + Spring Security + JPA |
| **Base de datos** | MySQL 8.4 con Flyway |
| **Repositorio frontend** | https://github.com/vicentevergara1/CASO-GAS |
| **Repositorio backend** | https://github.com/vicentevergara1/backend-caso-gas |
| **Sitio desplegado** | https://vicentevergara1.github.io/CASO-GAS/ |

### Integrantes

| Nombre | GitHub |
|---|---|
| Vicente Vergara | [@vicentevergara1](https://github.com/vicentevergara1) |
| Juan Parra | [@juanalonsoparraverdejo](https://github.com/juanalonsoparraverdejo) |
| Benjamín Pérez | [@Benja-ignacio](https://github.com/Benja-ignacio) |

### Control de versiones

| Versión | Etapa | Descripción |
|---|---|---|
| 1.0 | Evaluación 1 | Propuesta inicial del negocio, alcance, actores y requisitos preliminares. |
| 2.0 | Evaluación 2 | Actualización con frontend React, autenticación, carrito, checkout y pruebas unitarias. |
| 3.0 | Evaluación Final Transversal | Versión final con backend Spring Boot, base de datos, API REST, seguridad, administración, contacto, integración y trazabilidad. |

### Resumen ejecutivo

Gas El Volcán es una distribuidora local de gas que necesita una tienda en línea para mostrar su catálogo, recibir pedidos y mantener un control administrativo básico de productos, usuarios, pedidos y consultas de contacto.

La solución implementada es una aplicación web fullstack compuesta por una SPA en React y una API REST en Spring Boot con MySQL. El sistema permite navegar el catálogo, buscar y filtrar productos, gestionar un carrito, autenticarse con JWT, registrar pedidos con descuento de stock, consultar el historial propio y administrar productos, usuarios, pedidos y mensajes de contacto según el rol.

La versión 3.0 documenta el estado real de la entrega: requisitos funcionales, requisitos no funcionales, reglas de negocio, modelo de datos, interfaces, casos de uso, criterios de aceptación, trazabilidad con pruebas y limitaciones conocidas. También deja explícito lo que queda fuera de alcance para evitar promesas que el sistema no cumple.

---

## Índice

1. [Introducción](#1-introducción)
2. [Descripción general](#2-descripción-general)
3. [Arquitectura de la solución](#3-arquitectura-de-la-solución)
4. [Requisitos funcionales](#4-requisitos-funcionales)
5. [Requisitos no funcionales](#5-requisitos-no-funcionales)
6. [Reglas de negocio](#6-reglas-de-negocio)
7. [Modelo de datos](#7-modelo-de-datos)
8. [Interfaces externas](#8-interfaces-externas)
9. [Casos de uso principales](#9-casos-de-uso-principales)
10. [Criterios de aceptación y trazabilidad](#10-criterios-de-aceptación-y-trazabilidad)
11. [Riesgos, limitaciones y deuda técnica](#11-riesgos-limitaciones-y-deuda-técnica)
12. [Plan de pruebas y calidad](#12-plan-de-pruebas-y-calidad)
13. [Operación y despliegue](#13-operación-y-despliegue)
14. [Anexos](#14-anexos)

---

## 1. Introducción

### 1.1 Propósito

Este documento especifica los requisitos del sistema Gas El Volcán y sirve como referencia para el desarrollo, la validación, la presentación y la defensa del Examen Final Transversal.

El ERS es **único y transversal al proyecto**. No se divide en un ERS para backend y otro para frontend: los requisitos describen el comportamiento del sistema completo. El frontend, el backend y la base de datos son vistas de implementación de una misma solución y se documentan en secciones específicas.

### 1.2 Alcance

El sistema cubre:

- Tienda pública con catálogo, búsqueda, categorías y detalle de producto.
- Registro, inicio de sesión, renovación de sesión y cierre de sesión.
- Carrito de compras con cantidades, eliminación y total.
- Checkout con datos de entrega y registro de pedido.
- Descuento de stock y control de estados del pedido.
- Historial de pedidos del cliente.
- Panel administrativo para productos, usuarios, pedidos y mensajes de contacto.
- Formulario público de contacto.
- Páginas informativas de nosotros y preguntas frecuentes.
- API REST documentada con Swagger/OpenAPI.
- Persistencia en MySQL mediante JPA y migraciones Flyway.
- Seguridad basada en JWT, roles, cookies HttpOnly, CORS, validación de origen y límites de peticiones.
- Pruebas automatizadas de frontend y backend.
- Despliegue del frontend en GitHub Pages y del backend en un servidor con MySQL en Docker y Tailscale Funnel.

### 1.3 Fuera de alcance

No forman parte de esta entrega:

- Procesamiento real de pagos, pasarela bancaria o almacenamiento de datos de tarjeta.
- Integración con empresas de transporte, cálculo de rutas, GPS o seguimiento en tiempo real.
- Envío de correos electrónicos, SMTP, notificaciones push o respuestas automáticas a contacto.
- Boletas, facturas electrónicas o integración tributaria.
- Autenticación con proveedores externos, inicio de sesión social o doble factor.
- Aplicación móvil nativa.
- Multi-idioma, multi-moneda o múltiples sucursales.
- Alta disponibilidad, clúster de base de datos o despliegue multi-instancia.
- Contenido editorial definitivo de blog y ofertas.
- Analítica avanzada, reportería ejecutiva o business intelligence.

### 1.4 Audiencia

| Audiencia | Uso del documento |
|---|---|
| Equipo de desarrollo | Guía de alcance, requisitos y criterios de aceptación. |
| Docente evaluador | Verificación de completitud, coherencia y trazabilidad. |
| Administrador del negocio | Comprensión de las funciones disponibles y límites. |
| Equipo de pruebas | Base para casos de prueba y validación. |
| Mantenedores futuros | Contexto funcional y técnico de la solución. |

### 1.5 Definiciones y acrónimos

| Término | Definición |
|---|---|
| **API REST** | Interfaz HTTP que expone recursos del backend en formato JSON. |
| **Access token** | JWT de corta duración usado para autenticar peticiones. |
| **Refresh token** | Token de larga duración almacenado en cookie HttpOnly para renovar la sesión. |
| **BCrypt** | Algoritmo de hash de contraseñas usado por Spring Security. |
| **CORS** | Mecanismo que restringe qué orígenes pueden consumir la API desde un navegador. |
| **CSRF** | Ataque que fuerza peticiones no deseadas usando la sesión del usuario. |
| **ERS** | Especificación de Requerimientos de Software. |
| **Flyway** | Herramienta de migraciones versionadas de base de datos. |
| **JWT** | Token firmado que contiene identidad, expiración y roles. |
| **RF** | Requisito funcional. |
| **RNF** | Requisito no funcional. |
| **SPA** | Aplicación de una sola página ejecutada en el navegador. |
| **Stock crítico** | Umbral configurable para identificar productos con existencias bajas. |
| **Tailscale Funnel** | Servicio que publica un puerto local mediante HTTPS con un hostname de Tailscale. |

### 1.6 Referencias

- Instrucciones y pauta del Examen Final Transversal DSY1104.
- `README.md` del frontend: https://github.com/vicentevergara1/CASO-GAS
- `README.md` del backend: https://github.com/vicentevergara1/backend-caso-gas
- Contrato de API: `docs/documentacion/api-contract.md` del frontend.
- Cobertura de pruebas: `docs/documentacion/cobertura-testing.md` del frontend.
- Runbook de despliegue: `docs/despliegue-backend.md` del backend.
- Documentación por fases del backend: `docs/README.md` del backend.
- Matriz preliminar de requisitos: `docs/Requisitos_Sistema.xlsx`.

La estructura del documento se inspira en las prácticas de especificación de requisitos de ISO/IEC/IEEE 29148 y en la organización clásica de un ERS: propósito, alcance, descripción general, requisitos, interfaces, criterios de aceptación y trazabilidad.

---

## 2. Descripción general

### 2.1 Contexto del negocio

Gas El Volcán comercializa cilindros de gas, mangueras, reguladores y accesorios. La operación requiere mostrar productos con precio y stock, recibir pedidos con datos de entrega, coordinar el despacho y mantener actualizado el inventario.

Antes de la solución, el proceso dependía de atención directa y control manual. La tienda en línea busca centralizar el catálogo, reducir errores de stock, entregar trazabilidad de pedidos y permitir que un administrador mantenga la información sin modificar código.

### 2.2 Objetivos del sistema

| Objetivo | Resultado esperado |
|---|---|
| Digitalizar el catálogo | Los visitantes consultan productos, precios, categorías y disponibilidad. |
| Facilitar la compra | El cliente arma un carrito y genera un pedido con datos de entrega. |
| Mantener stock consistente | Cada pedido descuenta stock y cada cancelación lo repone una sola vez. |
| Separar responsabilidades | Cliente, vendedor y administrador acceden solo a las funciones de su rol. |
| Centralizar la administración | El administrador gestiona productos, usuarios, pedidos y mensajes. |
| Proveer trazabilidad | Cada pedido conserva su historial, estado, líneas y total. |
| Asegurar la integración | El frontend consume la API REST real y comparte el contrato v2. |
| Demostrar calidad | El proyecto cuenta con pruebas, análisis estático y documentación. |

### 2.3 Actores y roles

| Actor | Descripción | Permisos principales |
|---|---|---|
| **Invitado** | Persona sin sesión. | Ver catálogo, buscar, ver detalle, registrarse, iniciar sesión y enviar contacto. |
| **Cliente** | Usuario registrado con rol `CLIENTE`. | Comprar, gestionar su carrito, crear pedidos, ver sus pedidos y su perfil. |
| **Vendedor** | Usuario con rol `VENDEDOR`. | Ver catálogo, listar y consultar pedidos, cambiar estados. No modifica productos ni usuarios. |
| **Administrador** | Usuario con rol `ADMIN`. | Todo lo del vendedor, CRUD de productos, CRUD de usuarios, lectura de mensajes y configuración operativa. |
| **Sistema** | Procesos automáticos del backend. | Validar stock, calcular totales, aplicar migraciones, generar tokens y sembrar datos iniciales. |

### 2.4 Entorno operativo

| Componente | Entorno |
|---|---|
| Navegador | Chrome, Edge o Firefox modernos; diseño probado entre 320 y 1920 px. |
| Frontend | GitHub Pages, ruta base `/CASO-GAS/`. |
| Backend | Servidor Linux con Java 17 o 21 y Spring Boot. |
| Base de datos | MySQL 8.4 en Docker, puerto publicado solo en `127.0.0.1:3306`. |
| Comunicación pública | Tailscale Funnel con HTTPS hacia el backend local en `127.0.0.1:8080`. |
| Pruebas frontend | Jasmine + Karma + Chrome Headless. |
| Pruebas backend | JUnit 5, MockMvc, H2 y Testcontainers MySQL. |
| CI/CD | GitHub Actions para pruebas y publicación de GitHub Pages. |

### 2.5 Supuestos

- El negocio opera una sola tienda y una sola moneda (CLP).
- Los precios se expresan con dos decimales y se muestran en pesos chilenos.
- El catálogo inicial tiene 14 productos y 4 categorías sembradas por el backend.
- Los correos permitidos corresponden al contrato académico: `@duoc.cl`, `@profesor.duoc.cl` y `@gmail.com`.
- El administrador y el vendedor se crean por variables de entorno o por la API de administración.
- El servidor que aloja el backend permanece encendido y con conexión estable durante la demostración.
- El usuario accede con un navegador moderno y acepta cookies de sesión.
- No se almacenan datos de tarjeta porque no existe pasarela de pago real.

### 2.6 Dependencias

| Dependencia | Uso | Requisito |
|---|---|---|
| Node.js | Build y pruebas del frontend. | 18 o superior; CI usa Node 22. |
| Java | Ejecución del backend. | 17 o 21. |
| Maven | Build, pruebas y empaquetado. | 3.9 o superior. |
| MySQL | Persistencia. | 8.4. |
| Docker | Contenedor de MySQL. | Docker Engine + Compose 2.17+. |
| Flyway | Migraciones. | Incluido en el backend. |
| Chrome/Chromium | Karma. | Variable `CHROME_BIN` si no está en el PATH. |
| Tailscale | Publicación HTTPS. | Funnel habilitado para el nodo. |
| GitHub Actions | CI/CD. | Repositorios en GitHub. |

### 2.7 Restricciones

- El frontend debe funcionar bajo la ruta base `/CASO-GAS/` en GitHub Pages.
- El backend debe exponer la API bajo `/api/v1`.
- La base de datos se versiona con Flyway; no se editan migraciones ya aplicadas.
- El esquema en runtime usa `ddl-auto=validate`; Hibernate no crea tablas en producción.
- La sesión usa access token en memoria y refresh token en cookie HttpOnly.
- El backend no debe exponer MySQL ni SSH a Internet.
- Los secretos se cargan por variables de entorno o archivos con permisos `0600`.
- Las contraseñas del contrato tienen entre 4 y 10 caracteres; es una deuda técnica heredada del contrato académico.
- El RUN es opcional, de 7 a 9 dígitos, sin puntos ni guion, y único cuando se informa.

---

## 3. Arquitectura de la solución

### 3.1 Vista de contexto

```mermaid
flowchart LR
    U[Invitado / Cliente / Vendedor / Administrador] -->|HTTPS| WEB[SPA React<br/>GitHub Pages]
    WEB -->|REST JSON /api/v1| FUNNEL[Tailscale Funnel]
    FUNNEL --> API[Spring Boot API<br/>127.0.0.1:8080]
    API --> DB[(MySQL 8.4<br/>gas_el_volcan)]
    API --> SWAGGER[Swagger / OpenAPI]
    ADMIN[Administrador] --> WEB
```

### 3.2 Componentes

| Capa | Responsabilidad | Tecnología |
|---|---|---|
| Presentación | Rutas, componentes, formularios, carrito, panel y accesibilidad. | React 18, Vite 5, React Router 6, Bootstrap 5. |
| Servicios frontend | Adaptadores `real`/`mock`, cliente HTTP, manejo de tokens y errores. | JavaScript, Fetch API, JSDoc. |
| API REST | Validación, autorización, reglas de negocio y persistencia. | Spring Boot 3.2.4, Spring Web, Spring Security, Bean Validation. |
| Dominio y persistencia | Entidades, repositorios, transacciones y bloqueos. | Spring Data JPA, Hibernate, MySQL 8.4. |
| Datos | Esquema versionado y datos iniciales. | Flyway V1, V2, V3 e `InitialData`. |
| Seguridad | JWT, roles, cookies, CORS, validación de origen y rate limits. | Spring Security, Nimbus JOSE, BCrypt, filtros propios. |
| Operación | Contenedor MySQL, systemd, Funnel, backups y logs. | Docker Compose, systemd, Tailscale, `mysqldump`. |
| Calidad | Pruebas, cobertura, análisis estático y CI. | Jasmine/Karma, JUnit 5, Testcontainers, SpotBugs, OWASP dependency-check. |

### 3.3 Flujo de una compra

```mermaid
sequenceDiagram
    actor C as Cliente
    participant W as SPA React
    participant A as API Spring Boot
    participant D as MySQL

    C->>W: Agrega productos al carrito
    C->>W: Completa checkout
    W->>A: POST /api/v1/orders + JWT
    A->>A: Valida datos, líneas, cantidades y total
    A->>D: Bloquea productos y verifica stock
    A->>D: Descuenta stock y guarda pedido + líneas
    D-->>A: Pedido persistido
    A-->>W: 201 Created + pedido
    W-->>C: Confirmación y carrito vacío
    W->>A: GET /api/v1/products
    A-->>W: Catálogo con stock actualizado
```

### 3.4 Decisiones de arquitectura

| Decisión | Motivo | Consecuencia |
|---|---|---|
| SPA separada de la API | Permite desplegar el frontend en GitHub Pages y el backend en un servidor propio. | Requiere CORS, cookies cross-site y configuración de origen. |
| API REST versionada | Contrato estable y documentación Swagger. | Todas las rutas se agrupan bajo `/api/v1`. |
| JWT + refresh cookie | Evita guardar el refresh en `localStorage` y permite sesión persistente. | El access token vive en memoria y se renueva al recargar. |
| MySQL + Flyway | Esquema reproducible y validado. | No se permite `update` en producción. |
| Bloqueo pesimista de stock | Evita sobreventa en compras concurrentes. | Las transacciones de pedido bloquean productos y pedido. |
| Cálculo del total en backend | Evita manipulación de precios desde el cliente. | El request solo envía producto y cantidad. |
| Adaptadores `real`/`mock` | Permite desarrollar sin backend y probar la UI. | El modo se controla con `VITE_API_MODE`. |

---

## 4. Requisitos funcionales

### 4.1 Convenciones

| Prioridad | Significado |
|---|---|
| **Alta** | Necesario para la operación principal o la seguridad. |
| **Media** | Mejora la experiencia o la administración. |
| **Baja** | Complementario o informativo. |

| Estado | Significado |
|---|---|
| **Implementado** | Disponible y verificado en frontend y backend. |
| **Implementado (backend)** | La API existe, pero la interfaz aún no expone toda la operación. |
| **Parcial** | Existe una parte funcional, pero falta completar el flujo. |
| **Provisional** | Existe una vista o contenido mínimo, no la funcionalidad definitiva. |
| **Fuera de alcance** | No se implementa en esta entrega. |

### 4.2 Autenticación y sesión

| ID | Requisito | Actor | Prioridad | Estado |
|---|---|---|---|---|
| RF-AUT-01 | El sistema debe permitir registrar clientes con nombre, correo y contraseña; RUN, apellido y datos de perfil son opcionales. | Invitado | Alta | Implementado |
| RF-AUT-02 | El sistema debe validar correo permitido, formato, largo de contraseña, unicidad de correo y unicidad de RUN cuando se informa. | Sistema | Alta | Implementado |
| RF-AUT-03 | El sistema debe permitir iniciar sesión con correo y contraseña y devolver un access token JWT. | Cliente, vendedor, administrador | Alta | Implementado |
| RF-AUT-04 | El sistema debe renovar la sesión mediante refresh token en cookie HttpOnly y rotar el token en cada uso. | Usuario autenticado | Alta | Implementado |
| RF-AUT-05 | El sistema debe cerrar sesión, invalidar el refresh token y expirar la cookie. | Usuario autenticado | Alta | Implementado |
| RF-AUT-06 | El sistema debe permitir consultar el perfil del usuario autenticado. | Usuario autenticado | Media | Implementado |
| RF-AUT-07 | El sistema debe aplicar autorización por rol en frontend y backend. | Sistema | Alta | Implementado |
| RF-AUT-08 | El sistema debe limitar intentos fallidos de login, registros y consultas de contacto por IP. | Sistema | Alta | Implementado |

**Criterios de aceptación principales**

- Un registro válido responde `201` y crea un usuario `CLIENTE`.
- Un correo o RUN duplicado responde `409`.
- Un correo fuera de los dominios permitidos responde `400`.
- Un RUN vacío se almacena como `NULL`; dos usuarios pueden no tener RUN.
- Un login correcto devuelve access token y cookie `gas_refresh`.
- Un refresh sin origen confiable responde `403 Origen requerido`.
- Un token de usuario eliminado, emisor incorrecto o rol desactualizado responde `401`.
- Un cliente no puede ejecutar endpoints de administración.

### 4.3 Catálogo y productos

| ID | Requisito | Actor | Prioridad | Estado |
|---|---|---|---|---|
| RF-CAT-01 | El sistema debe mostrar el catálogo público con nombre, imagen, precio, stock y categoría. | Todos | Alta | Implementado |
| RF-CAT-02 | El sistema debe permitir buscar productos por texto y filtrar por categoría. | Todos | Alta | Implementado |
| RF-CAT-03 | El sistema debe mostrar el detalle de un producto. | Todos | Alta | Implementado |
| RF-CAT-04 | El sistema debe listar las categorías sembradas: Cilindros, Mangueras, Reguladores y Accesorios. | Todos | Media | Implementado |
| RF-CAT-05 | El sistema debe identificar productos con stock crítico. | Administrador | Media | Implementado |
| RF-CAT-06 | El sistema debe rechazar imágenes que no sean nombres de archivo permitidos. | Administrador | Media | Implementado |

**Criterios de aceptación principales**

- El catálogo público responde sin autenticación.
- El detalle de un producto inexistente responde `404`.
- La búsqueda y el filtro no alteran datos.
- El stock se muestra actualizado después de un pedido.
- Un producto con `stock <= criticalStock` puede filtrarse con `criticalStock=true`.

### 4.4 Carrito de compras

| ID | Requisito | Actor | Prioridad | Estado |
|---|---|---|---|---|
| RF-CAR-01 | El sistema debe permitir agregar productos al carrito. | Invitado, cliente | Alta | Implementado |
| RF-CAR-02 | El sistema debe mostrar los productos, cantidades, subtotales y total del carrito. | Invitado, cliente | Alta | Implementado |
| RF-CAR-03 | El sistema debe permitir aumentar, disminuir y eliminar productos del carrito. | Invitado, cliente | Alta | Implementado |
| RF-CAR-04 | El sistema debe calcular el total en CLP de forma centralizada. | Sistema | Alta | Implementado |
| RF-CAR-05 | El sistema debe conservar el carrito en `localStorage` y ofrecer acceso flotante al carrito. | Invitado, cliente | Media | Implementado |
| RF-CAR-06 | El sistema debe vaciar el carrito solo cuando el pedido fue confirmado por la API. | Sistema | Alta | Implementado |

**Criterios de aceptación principales**

- Agregar un producto aumenta la cantidad y el total.
- Disminuir por debajo de 1 elimina la línea.
- El total coincide con la suma de precio unitario por cantidad.
- Si el checkout falla, el carrito y el formulario se conservan.
- El botón flotante abre el mismo carrito y muestra el contador.

### 4.5 Checkout y pedidos

| ID | Requisito | Actor | Prioridad | Estado |
|---|---|---|---|---|
| RF-CHK-01 | El sistema debe exigir sesión de cliente o administrador para confirmar un pedido. | Cliente, administrador | Alta | Implementado |
| RF-CHK-02 | El sistema debe validar nombre, teléfono, correo permitido, dirección, comuna y método de pago. | Sistema | Alta | Implementado |
| RF-CHK-03 | El sistema debe calcular precios y total en el backend, validar stock y descontarlo en una transacción. | Sistema | Alta | Implementado |
| RF-CHK-04 | El sistema debe impedir pedidos con más de 50 líneas, cantidades fuera de 1 a 50 o total fuera de `DECIMAL(12,2)`. | Sistema | Alta | Implementado |
| RF-CHK-05 | El sistema debe registrar el pedido y sus líneas con snapshot de nombre y precio. | Sistema | Alta | Implementado |
| RF-CHK-06 | El sistema debe mostrar una confirmación y permitir consultar el pedido en el historial. | Cliente | Alta | Implementado |
| RF-ORD-01 | El sistema debe listar los pedidos del usuario autenticado. | Cliente, administrador | Alta | Implementado |
| RF-ORD-02 | El sistema debe listar y consultar todos los pedidos para administración y vendedor. | Administrador, vendedor | Alta | Implementado (backend); parcial (UI) |
| RF-ORD-03 | El sistema debe cambiar el estado del pedido respetando transiciones válidas. | Administrador, vendedor | Alta | Implementado (backend); parcial (UI) |
| RF-ORD-04 | El sistema debe reponer stock una sola vez cuando un pedido pasa a `CANCELADO`. | Sistema | Alta | Implementado |
| RF-ORD-05 | El sistema debe mantener los estados `PENDIENTE`, `EN_PREPARACION`, `ENVIADO`, `ENTREGADO` y `CANCELADO`. | Sistema | Alta | Implementado |
| RF-ORD-06 | El sistema debe registrar la intención de pago sin solicitar ni almacenar datos de tarjeta. | Cliente | Alta | Implementado |

**Criterios de aceptación principales**

- Un pedido válido responde `201`, descuenta stock y crea líneas.
- Un pedido sin stock responde `409`.
- Un producto inexistente responde `400`.
- Una transición inválida responde `409`.
- Repetir el mismo estado es idempotente.
- Cancelar desde `PENDIENTE` o `EN_PREPARACION` repone el stock.
- Un segundo `CANCELADO` no repone stock otra vez.
- El total se calcula con `BigDecimal` y no se acepta desde el cliente.
- Los métodos de pago permitidos son `card`, `transfer` y `cash`; `card` no recibe datos sensibles.

**Transiciones de estado**

```text
PENDIENTE ─────────► EN_PREPARACION ─────────► ENVIADO ─────────► ENTREGADO
    │                       │
    └────────► CANCELADO ◄──┘

ENTREGADO y CANCELADO son estados finales.
Repetir el mismo estado es idempotente.
```

### 4.6 Administración

| ID | Requisito | Actor | Prioridad | Estado |
|---|---|---|---|---|
| RF-ADM-01 | El sistema debe permitir crear, listar, editar y eliminar productos. | Administrador | Alta | Implementado |
| RF-ADM-02 | El sistema debe validar código único, nombre, categoría, precio, stock, stock crítico, imagen y descripción. | Sistema | Alta | Implementado |
| RF-ADM-03 | El sistema debe permitir crear, listar, editar y eliminar usuarios por API. | Administrador | Alta | Implementado (backend) |
| RF-ADM-04 | El sistema debe listar usuarios en el panel administrativo. | Administrador | Media | Implementado (solo lectura) |
| RF-ADM-05 | El sistema debe impedir eliminar la propia cuenta, eliminar o degradar al último administrador y eliminar usuarios con pedidos. | Sistema | Alta | Implementado |
| RF-ADM-06 | El sistema debe mostrar una bandeja paginada de mensajes de contacto en solo lectura. | Administrador | Media | Implementado |
| RF-ADM-07 | El sistema debe mostrar un panel administrativo con accesos a productos, usuarios, pedidos y mensajes. | Administrador, vendedor | Media | Implementado |
| RF-ADM-08 | El sistema debe permitir listar y cambiar estados de pedidos desde la interfaz administrativa. | Administrador, vendedor | Alta | Provisional |

**Criterios de aceptación principales**

- Un `CLIENTE` recibe `403` en endpoints administrativos.
- Un `VENDEDOR` puede cambiar estados de pedido, pero no productos ni usuarios.
- El último administrador no puede eliminarse ni degradarse.
- Un usuario con pedidos no puede eliminarse.
- Un mensaje de contacto solo puede leerse; no se responde ni elimina desde la interfaz.
- El panel distingue las opciones por rol.

### 4.7 Contacto y contenido

| ID | Requisito | Actor | Prioridad | Estado |
|---|---|---|---|---|
| RF-CON-01 | El sistema debe permitir enviar una consulta pública con nombre, correo permitido y comentario. | Invitado | Alta | Implementado |
| RF-CON-02 | El sistema debe persistir la consulta y responder con identificador, fecha y estado `NUEVO`. | Sistema | Alta | Implementado |
| RF-CON-03 | El sistema debe limitar las consultas a 5 por IP cada 15 minutos. | Sistema | Alta | Implementado |
| RF-CON-04 | El sistema debe mostrar una página informativa de la empresa y su propuesta de atención. | Todos | Media | Implementado |
| RF-CON-05 | El sistema debe mostrar preguntas frecuentes con respuestas desplegables. | Todos | Baja | Implementado |
| RF-CON-06 | El sistema debe ofrecer una tarjeta de ayuda en la portada con enlaces a preguntas frecuentes y contacto. | Todos | Baja | Implementado |
| RF-CON-07 | El sistema debe mostrar información sobre los servicios ofrecidos. | Todos | Media | Implementado |
| RF-CON-08 | El sistema debe ofrecer páginas de ofertas y blog. | Todos | Baja | Provisional / fuera de alcance editorial |

**Criterios de aceptación principales**

- Un contacto válido responde `201` y aparece en la bandeja administrativa.
- Un dominio no permitido responde `400`.
- Un comentario de más de 500 caracteres responde `400`.
- La sexta consulta desde la misma IP dentro de la ventana responde `429`.
- La página `/faq` conserva el acordeón, el `h1` y el enlace de vuelta al inicio.
- La portada no repite las secciones completas de nosotros y FAQ.

### 4.8 Sistema y operación

| ID | Requisito | Actor | Prioridad | Estado |
|---|---|---|---|---|
| RF-SYS-01 | El sistema debe responder errores con el contrato JSON `{ "error": "..." }`. | Sistema | Alta | Implementado |
| RF-SYS-02 | El sistema debe documentar la API con Swagger/OpenAPI. | Desarrollador | Media | Implementado |
| RF-SYS-03 | El sistema debe aplicar migraciones Flyway y validar el esquema al iniciar. | Sistema | Alta | Implementado |
| RF-SYS-04 | El sistema debe sembrar categorías, productos y usuarios iniciales cuando corresponda. | Sistema | Media | Implementado |
| RF-SYS-05 | El sistema debe proteger Swagger con rol `ADMIN` en modo estricto. | Sistema | Media | Implementado |
| RF-SYS-06 | El sistema debe permitir desplegar el frontend en GitHub Pages y el backend en un servidor con HTTPS. | Operación | Alta | Implementado |
| RF-SYS-07 | El sistema debe incluir documentación de instalación, operación, respaldo y rollback. | Operación | Media | Implementado |

---

## 5. Requisitos no funcionales

| ID | Categoría | Requisito | Criterio de verificación | Estado |
|---|---|---|---|---|
| RNF-SEG-01 | Seguridad | Las contraseñas deben almacenarse con BCrypt, nunca en texto plano. | Revisión de `PasswordEncoder` y pruebas de login. | Implementado |
| RNF-SEG-02 | Seguridad | El access token debe ser JWT firmado, con emisor, expiración, sujeto y rol. | Pruebas de token válido, emisor incorrecto, rol desactualizado y usuario eliminado. | Implementado |
| RNF-SEG-03 | Seguridad | El refresh token debe ser aleatorio, almacenado como hash SHA-256, rotado y limitado a 10 sesiones por usuario. | `AuthFlowIntegrationTest`. | Implementado |
| RNF-SEG-04 | Seguridad | La cookie de refresh debe ser HttpOnly, con path `/api/v1/auth`, Secure y SameSite configurables. | Revisión de `AuthController` y pruebas de cookie. | Implementado |
| RNF-SEG-05 | Seguridad | La autorización debe aplicarse en el servidor para cada endpoint, no solo en la interfaz. | Matriz de roles y pruebas `403`. | Implementado |
| RNF-SEG-06 | Seguridad | CORS debe aceptar solo orígenes exactos y permitir credenciales; no se acepta `*`. | Configuración y pruebas de origen. | Implementado |
| RNF-SEG-07 | Seguridad | `refresh` y `logout` deben exigir `Origin` o `Referer` confiable. | Pruebas de origen ausente, inválido y válido. | Implementado |
| RNF-SEG-08 | Seguridad | Los métodos inseguros con `Sec-Fetch-Site: cross-site` sin origen confiable deben rechazarse. | `AuthFlowIntegrationTest`. | Implementado |
| RNF-SEG-09 | Seguridad | Debe existir rate limit para login, registro y contacto. | `RateLimitIntegrationTest`. | Implementado |
| RNF-SEG-10 | Seguridad | Toda entrada debe validarse con Bean Validation y las consultas deben ser parametrizadas. | Revisión de DTOs, repositorios y pruebas de error. | Implementado |
| RNF-SEG-11 | Seguridad | Los secretos deben provenir de variables de entorno y no registrarse en logs. | Revisión de configuración y archivos de despliegue. | Implementado |
| RNF-SEG-12 | Seguridad | CSRF debe mitigarse con SameSite, validación de origen y cookie HttpOnly; no se usa token CSRF. | Documentado como decisión consciente. | Implementado con deuda |
| RNF-USA-01 | Usabilidad | La interfaz debe ser responsive entre 320 y 1920 px. | Verificación manual y pruebas de componentes. | Implementado |
| RNF-USA-02 | Accesibilidad | Debe existir navegación por teclado, foco visible, etiquetas, ARIA y contraste suficiente. | Revisión manual y Lighthouse. | Implementado |
| RNF-USA-03 | Usabilidad | Colores, tipografías, botones y componentes deben ser consistentes. | Revisión visual y estilos compartidos. | Implementado |
| RNF-USA-04 | Usabilidad | Los errores de formulario deben mostrarse junto al campo y con foco en el primer error. | Pruebas de componentes. | Implementado |
| RNF-REN-01 | Rendimiento | El catálogo y las operaciones CRUD deben responder en tiempos adecuados para una demo local. | Medición manual; catálogo de 14 productos. | Implementado |
| RNF-REN-02 | Rendimiento | Los listados de pedidos deben evitar N+1. | `@EntityGraph` y `@BatchSize`. | Implementado |
| RNF-COM-01 | Compatibilidad | La aplicación debe funcionar en navegadores modernos de escritorio y móvil. | Pruebas en Chrome/Chromium y revisión responsive. | Implementado |
| RNF-COM-02 | Compatibilidad | Las rutas profundas deben funcionar en GitHub Pages. | `404.html` y fallback de React Router. | Implementado |
| RNF-MAN-01 | Mantenibilidad | El código debe separar controller, service, repository, DTO y modelo. | Revisión de estructura. | Implementado |
| RNF-MAN-02 | Mantenibilidad | El frontend debe separar features, servicios, shared y tests. | Revisión de estructura. | Implementado |
| RNF-CAL-01 | Calidad | El frontend debe contar con pruebas unitarias y de integración. | 79 pruebas exitosas. | Implementado |
| RNF-CAL-02 | Calidad | El backend debe contar con pruebas de integración y persistencia real. | 71 pruebas exitosas; MySQL 8.4 con Testcontainers. | Implementado |
| RNF-CAL-03 | Calidad | La cobertura de `services/` y `shared/` debe ser al menos 70%. | `npm run coverage:check`. | Implementado |
| RNF-CAL-04 | Calidad | El backend debe pasar análisis estático SpotBugs. | `mvn spotbugs:check` con 0 hallazgos. | Implementado |
| RNF-DAT-01 | Datos | Los montos deben usar `BigDecimal` y `DECIMAL(12,2)`. | Revisión de entidades y pruebas de total. | Implementado |
| RNF-DAT-02 | Datos | Las operaciones de pedido deben ser transaccionales y bloquear stock. | `OrderService` y pruebas de concurrencia funcional. | Implementado |
| RNF-DAT-03 | Datos | El esquema debe versionarse con Flyway y validarse al iniciar. | V1/V2/V3 y `MySqlFlywayIntegrationTest`. | Implementado |
| RNF-OPS-01 | Operación | MySQL debe ejecutarse en Docker con volumen persistente y puerto solo local. | `deploy/mysql-compose.yml`. | Implementado |
| RNF-OPS-02 | Operación | El backend debe operar con systemd y reinicio automático. | Runbook y unidad `gas-el-volcan-api.service`. | Implementado |
| RNF-OPS-03 | Operación | Debe existir respaldo y restauración de base documentados. | `docs/despliegue-backend.md`. | Implementado |
| RNF-OPS-04 | Operación | El backend no debe exponer MySQL ni SSH a Internet. | Funnel solo publica la API; MySQL en loopback. | Implementado |
| RNF-INT-01 | Integración | El frontend debe consumir la API real con `credentials: include` y manejo uniforme de errores. | `src/services/api.js` y E2E manual. | Implementado |
| RNF-INT-02 | Integración | Los adaptadores mock deben mantener el mismo contrato que los reales. | Pruebas de servicios y adaptadores. | Implementado |

---

## 6. Reglas de negocio

| ID | Regla | Implementación |
|---|---|---|
| RN-01 | El correo es el identificador de login y debe ser único. | `findByEmailIgnoreCase`, validación y base de datos. |
| RN-02 | Solo se aceptan correos `@duoc.cl`, `@profesor.duoc.cl` o `@gmail.com`. | `ValidationPatterns.ALLOWED_EMAIL_DOMAINS`. |
| RN-03 | El RUN es opcional, de 7 a 9 dígitos, sin puntos ni guion, y único cuando existe. | `V3__run_opcional.sql` y DTOs. |
| RN-04 | La contraseña debe tener entre 4 y 10 caracteres. | DTOs y validación de frontend. |
| RN-05 | El precio se calcula y almacena con dos decimales; el cliente no envía precios. | `BigDecimal`, `DECIMAL(12,2)` y `OrderService`. |
| RN-06 | El stock no puede ser negativo. | Validación de producto y bloqueo de pedido. |
| RN-07 | Un pedido debe tener entre 1 y 50 líneas y cada cantidad entre 1 y 50. | `OrderRequest` y `CartLine`. |
| RN-08 | El total del pedido no puede exceder `9.999.999.999,99`. | `OrderService.MAX_TOTAL`. |
| RN-09 | Los productos se bloquean en orden de ID para evitar deadlocks. | `OrderService.place`. |
| RN-10 | El pedido se bloquea al cambiar estado para evitar carreras. | `OrderRepository.lockById`. |
| RN-11 | Cancelar repone stock solo si el estado anterior no era `CANCELADO`. | `OrderService.updateStatus`. |
| RN-12 | Las transiciones de estado inválidas responden `409`. | `OrderStatus.canTransitionTo`. |
| RN-13 | Un administrador no puede eliminarse a sí mismo ni dejar el sistema sin administradores. | `UserService`. |
| RN-14 | Un usuario con pedidos asociados no puede eliminarse. | `UserService` y `existsByUserId`. |
| RN-15 | Un pedido conserva nombre y precio de la línea aunque el producto cambie o se elimine. | `OrderLine` con snapshot. |
| RN-16 | Los mensajes de contacto son de solo lectura en administración. | `AdminContactController` GET únicamente. |
| RN-17 | El registro, contacto y login tienen límites por IP. | `RequestRateLimiter` y `PublicRateLimitFilter`. |
| RN-18 | Los límites son en memoria y por instancia; se reinician con el proceso. | Documentado como limitación. |
| RN-19 | La API no procesa pagos reales. | `paymentMethod` solo registra intención. |
| RN-20 | El sistema usa español y CLP como formato por defecto. | Frontend, mensajes y documentación. |

---

## 7. Modelo de datos

### 7.1 Diagrama entidad-relación conceptual

```mermaid
erDiagram
    USUARIO ||--o{ REFRESH_SESSION : tiene
    USUARIO ||--o{ PEDIDO : realiza
    CATEGORIA ||--o{ PRODUCTO : agrupa
    PEDIDO ||--|{ DETALLE_PEDIDO : contiene
    PRODUCTO ||--o{ DETALLE_PEDIDO : referencia

    USUARIO {
        bigint id PK
        string run UK
        string first_name
        string last_name
        string name
        string email UK
        string password_hash
        date birth_date
        string region
        string commune
        string address
        string role
    }

    REFRESH_SESSION {
        bigint id PK
        bigint user_id FK
        string token_hash UK
        timestamp expires_at
    }

    CATEGORIA {
        bigint id PK
        string name
        string slug
    }

    PRODUCTO {
        string id PK
        string code UK
        bigint category_id FK
        string name
        decimal price
        int stock
        int critical_stock
        string image
        string description
        boolean featured
    }

    PEDIDO {
        bigint id PK
        bigint user_id FK
        timestamp created_at
        string customer_name
        string phone
        string email
        string address
        string commune
        string status
        decimal total
    }

    DETALLE_PEDIDO {
        bigint id PK
        bigint order_id FK
        string product_id
        string product_name
        decimal unit_price
        int quantity
    }

    MENSAJE_CONTACTO {
        bigint id PK
        string name
        string email
        string comment
        string status
        timestamp created_at
    }
```

### 7.2 Diccionario de entidades

| Entidad | Propósito | Campos clave |
|---|---|---|
| `usuario` | Cuentas de cliente, vendedor y administrador. | `id`, `run` opcional y único, `first_name`, `last_name`, `name` derivado, `email` único, `password_hash`, `role`. |
| `refresh_session` | Sesiones de renovación activas. | `id`, `user_id`, `token_hash` único, `expires_at`. |
| `categoria` | Clasificación del catálogo. | `id`, `name`, `slug`. |
| `producto` | Artículos disponibles. | `id` de negocio, `code` único, categoría, precio, stock, stock crítico, imagen, descripción y destacado. |
| `pedido` | Cabecera de compra. | Usuario, fecha, datos de entrega, estado y total. |
| `detalle_pedido` | Líneas del pedido. | Pedido, producto, nombre y precio histórico, cantidad. |
| `mensaje_contacto` | Consultas públicas. | Nombre, correo, comentario, estado y fecha. |

### 7.3 Reglas de integridad

- `usuario.email` es único.
- `usuario.run` es único cuando no es `NULL`.
- `refresh_session.token_hash` es único.
- `producto.code` es único.
- Un pedido debe tener al menos una línea.
- El detalle conserva `product_name` y `unit_price` como snapshot histórico.
- Las relaciones se gestionan con JPA y restricciones de base de datos.
- Los precios y totales usan `DECIMAL(12,2)`.
- Las migraciones `V1`, `V2` y `V3` son inmutables una vez aplicadas.

---

## 8. Interfaces externas

### 8.1 Interfaz de usuario

| Aspecto | Descripción |
|---|---|
| Tipo | SPA React con Bootstrap 5. |
| Rutas principales | `/`, `/productos`, `/productos/:id`, `/categorias/:slug`, `/faq`, `/nosotros`, `/contacto`, `/login`, `/registro`, `/checkout`, `/orders/mine`, `/admin`. |
| Responsividad | Navbar, tablas, carrito y panel adaptados a móvil, tablet y escritorio. |
| Accesibilidad | Enlaces de salto, foco visible, etiquetas, ARIA, diálogos con contención de foco y errores contextuales. |
| Moneda | CLP. |
| Idioma | Español. |

### 8.2 API REST

| Método | Ruta | Rol | Uso |
|---|---|---|---|
| `GET` | `/api/v1/products` | Público | Catálogo; opcional `criticalStock=true`. |
| `GET` | `/api/v1/products/{id}` | Público | Detalle. |
| `GET` | `/api/v1/categories` | Público | Categorías. |
| `POST` | `/api/v1/auth/register` | Público | Registro de cliente. |
| `POST` | `/api/v1/auth/login` | Público | Login. |
| `POST` | `/api/v1/auth/refresh` | Cookie | Renovación de sesión. |
| `POST` | `/api/v1/auth/logout` | Cookie | Cierre de sesión. |
| `GET` | `/api/v1/auth/me` | Autenticado | Perfil. |
| `POST` | `/api/v1/orders` | `CLIENTE`, `ADMIN` | Crear pedido. |
| `GET` | `/api/v1/orders/mine` | `CLIENTE`, `ADMIN` | Pedidos propios. |
| `GET` | `/api/v1/orders` | `ADMIN`, `VENDEDOR` | Todos los pedidos. |
| `GET` | `/api/v1/orders/{id}` | `ADMIN`, `VENDEDOR` | Detalle. |
| `PATCH` | `/api/v1/orders/{id}/status` | `ADMIN`, `VENDEDOR` | Cambiar estado. |
| `POST` | `/api/v1/products` | `ADMIN` | Crear producto. |
| `PUT` | `/api/v1/products/{id}` | `ADMIN` | Editar producto. |
| `DELETE` | `/api/v1/products/{id}` | `ADMIN` | Eliminar producto. |
| `GET` | `/api/v1/admin/users` | `ADMIN` | Listar usuarios. |
| `POST` | `/api/v1/admin/users` | `ADMIN` | Crear usuario. |
| `PUT` | `/api/v1/admin/users/{id}` | `ADMIN` | Editar usuario. |
| `DELETE` | `/api/v1/admin/users/{id}` | `ADMIN` | Eliminar usuario. |
| `POST` | `/api/v1/contact` | Público | Enviar contacto. |
| `GET` | `/api/v1/admin/contact` | `ADMIN` | Bandeja paginada. |

El contrato detallado, DTOs, códigos de error y ejemplos están en `docs/documentacion/api-contract.md`.

### 8.3 Swagger y OpenAPI

- Swagger UI: `/swagger-ui/index.html`.
- OpenAPI JSON: `/v3/api-docs`.
- En desarrollo puede ser público.
- En modo estricto/producción requiere rol `ADMIN`.
- El botón Authorize acepta el access token como Bearer.

### 8.4 Base de datos

- Motor: MySQL 8.4.
- Base: `gas_el_volcan`.
- Usuario de aplicación: `gas_app`.
- Migraciones: Flyway.
- Validación: Hibernate `ddl-auto=validate`.
- Acceso: solo `127.0.0.1:3306`.
- Respaldo: `mysqldump` documentado en el runbook.

### 8.5 Interfaces no implementadas

| Interfaz | Estado | Observación |
|---|---|---|
| Pasarela de pago | Fuera de alcance | Solo se registra la intención de pago. |
| SMTP / correo saliente | Fuera de alcance | El contacto se guarda, no se responde automáticamente. |
| Transportista / GPS | Fuera de alcance | No hay seguimiento logístico. |
| Facturación electrónica | Fuera de alcance | No se emiten boletas ni facturas. |
| Autenticación externa | Fuera de alcance | Solo login local. |

---

## 9. Casos de uso principales

### CU-01 — Compra de productos

| Campo | Descripción |
|---|---|
| **Actor** | Cliente autenticado. |
| **Precondición** | Sesión activa, catálogo disponible y stock suficiente. |
| **Flujo principal** | 1. El cliente agrega productos. 2. Revisa el carrito. 3. Completa checkout. 4. La API valida, bloquea stock, calcula total y guarda el pedido. 5. La SPA muestra confirmación y actualiza stock. |
| **Flujos alternativos** | Stock insuficiente: `409`. Producto inexistente: `400`. Sesión inválida: `401`. Datos inválidos: `400`. |
| **Postcondición** | Pedido `PENDIENTE`, stock descontado, carrito vacío. |

### CU-02 — Cancelación de pedido

| Campo | Descripción |
|---|---|
| **Actor** | Administrador o vendedor. |
| **Precondición** | Pedido en `PENDIENTE` o `EN_PREPARACION`. |
| **Flujo principal** | 1. El actor solicita `CANCELADO`. 2. La API bloquea el pedido. 3. Valida la transición. 4. Repone stock de cada línea. 5. Guarda el estado. |
| **Flujos alternativos** | Pedido ya cancelado: idempotente, no repone otra vez. Transición inválida: `409`. |
| **Postcondición** | Pedido cancelado y stock restaurado exactamente una vez. |

### CU-03 — Administración de productos

| Campo | Descripción |
|---|---|
| **Actor** | Administrador. |
| **Precondición** | Sesión `ADMIN`. |
| **Flujo principal** | 1. Abre `/admin/productos`. 2. Crea o edita un producto. 3. La API valida código, precio, stock e imagen. 4. Persiste el cambio. 5. La tabla se actualiza. |
| **Flujos alternativos** | Código duplicado: `409`. Imagen inválida: `400`. Rol incorrecto: `403`. |
| **Postcondición** | Catálogo actualizado. |

### CU-04 — Consulta de contacto

| Campo | Descripción |
|---|---|
| **Actor** | Invitado. |
| **Precondición** | Formulario disponible. |
| **Flujo principal** | 1. Completa nombre, correo y consulta. 2. Envía. 3. La API valida y persiste. 4. Recibe número de consulta. 5. El administrador la ve en `/admin/mensajes`. |
| **Flujos alternativos** | Dominio inválido: `400`. Límite superado: `429`. |
| **Postcondición** | Mensaje `NUEVO` en bandeja de solo lectura. |

### CU-05 — Registro e inicio de sesión

| Campo | Descripción |
|---|---|
| **Actor** | Invitado. |
| **Precondición** | Formulario disponible. |
| **Flujo principal** | 1. Se registra o inicia sesión. 2. La API valida credenciales. 3. Devuelve access token y cookie de refresh. 4. La SPA redirige según rol. |
| **Flujos alternativos** | Credenciales inválidas: `401`. Límite de intentos: `429`. Correo duplicado: `409`. |
| **Postcondición** | Sesión activa y rutas habilitadas por rol. |

---

## 10. Criterios de aceptación y trazabilidad

### 10.1 Definición de terminado

Un requisito se considera terminado cuando:

- Está implementado en el código y disponible en el entorno de demostración.
- Tiene validación de entrada y respuesta de error coherente.
- Respeta los roles y permisos definidos.
- Está cubierto por una prueba automatizada o por evidencia manual reproducible.
- Está documentado en el ERS o en el contrato de API.
- No introduce secretos, datos personales innecesarios ni dependencias sin justificar.

### 10.2 Matriz de trazabilidad

| Requisito | Evidencia principal |
|---|---|
| RF-AUT-01, RF-AUT-02 | `ApiIntegrationTest`, `AuthFlowIntegrationTest`, `UserAdminIntegrationTest`. |
| RF-AUT-03, RF-AUT-04, RF-AUT-05 | `AuthFlowIntegrationTest` (login, refresh, logout, rotación, límite de sesiones, origen). |
| RF-AUT-06, RF-AUT-07 | `AuthFlowIntegrationTest`, `SecurityConfig`, pruebas de `403`. |
| RF-AUT-08 | `RateLimitIntegrationTest`. |
| RF-CAT-01 a RF-CAT-06 | `ProductIntegrationTest`, `ApiIntegrationTest`, pruebas de componentes del catálogo. |
| RF-CAR-01 a RF-CAR-06 | Pruebas de componentes 37-38 y pruebas de checkout del frontend. |
| RF-CHK-01 a RF-CHK-06 | `OrderIntegrationTest`, pruebas de checkout 65-66. |
| RF-ORD-01 a RF-ORD-06 | `OrderIntegrationTest` (stock, total, transiciones, cancelación idempotente). |
| RF-ADM-01, RF-ADM-02 | `ProductIntegrationTest`. |
| RF-ADM-03 a RF-ADM-05 | `UserAdminIntegrationTest`. |
| RF-ADM-06 | `ContactIntegrationTest`, prueba de componentes 71. |
| RF-ADM-07 | Pruebas de panel y navegación administrativa. |
| RF-ADM-08 | Backend en `OrderIntegrationTest`; interfaz pendiente documentada. |
| RF-CON-01 a RF-CON-03 | `ContactIntegrationTest`, `RateLimitIntegrationTest`. |
| RF-CON-04 a RF-CON-07 | Pruebas de componentes 72-76. |
| RF-CON-08 | Documentado como provisional. |
| RF-SYS-01 | `ErrorHandlingIntegrationTest`. |
| RF-SYS-02 | `/v3/api-docs` y `OpenApiConfig`. |
| RF-SYS-03, RF-SYS-04 | `MySqlFlywayIntegrationTest`, `InitialData`. |
| RF-SYS-05 | `SecurityConfig` y modo estricto. |
| RF-SYS-06, RF-SYS-07 | Runbook de despliegue y verificación E2E. |
| RNF-SEG-01 a RNF-SEG-12 | Revisión de `SecurityConfig`, `AuthController`, `OriginCheckFilter`, `PublicRateLimitFilter`, pruebas de auth y rate limit. |
| RNF-USA-01 a RNF-USA-04 | Pruebas de componentes, revisión responsive y Lighthouse. |
| RNF-CAL-01 | 79 pruebas frontend. |
| RNF-CAL-02 | 71 pruebas backend (70 H2 + 1 MySQL 8.4). |
| RNF-CAL-03 | `npm run coverage:check` con cobertura de servicios/shared sobre 70%. |
| RNF-CAL-04 | `mvn spotbugs:check` con 0 hallazgos. |
| RNF-DAT-01 a RNF-DAT-03 | `OrderIntegrationTest`, `ProductIntegrationTest`, `MySqlFlywayIntegrationTest`. |
| RNF-OPS-01 a RNF-OPS-04 | `deploy/mysql-compose.yml`, `docs/despliegue-backend.md`, verificación con Funnel y systemd. |
| RNF-INT-01, RNF-INT-02 | Pruebas de servicios/adaptadores y E2E manual con backend real. |

### 10.3 Correspondencia con la matriz preliminar

La matriz `docs/Requisitos_Sistema.xlsx` fue la primera aproximación. Esta ERS la reemplaza como fuente principal y mantiene la siguiente correspondencia:

| ID preliminar | Requisito preliminar | Requisito ERS |
|---|---|---|
| RF-01 | Visualizar productos disponibles | RF-CAT-01 |
| RF-02 | Buscar productos | RF-CAT-02 |
| RF-03 | Agregar productos al carrito | RF-CAR-01 |
| RF-04 | Visualizar productos del carrito | RF-CAR-02 |
| RF-05 | Modificar cantidad | RF-CAR-03 |
| RF-06 | Eliminar productos | RF-CAR-03 |
| RF-07 | Calcular total | RF-CAR-04 |
| RF-08 | Registrarse | RF-AUT-01 |
| RF-09 | Iniciar sesión | RF-AUT-03 |
| RF-10 | Validar campos obligatorios | RF-AUT-02, RF-CHK-02, RF-ADM-02 y RNF-SEG-10 |
| RF-11 | Consultar servicios | RF-CON-07 |
| RF-12 | Consultar preguntas frecuentes | RF-CON-05 |
| RNF-01 | Interfaz adaptable | RNF-USA-01 |
| RNF-02 | Interfaz clara y fácil de navegar | RNF-USA-02, RNF-USA-03 |
| RNF-03 | Estructura visual consistente | RNF-USA-03 |

### 10.4 Correspondencia con la pauta EFT

| Indicador | Evidencia en el proyecto |
|---|---|
| IE1.1.1 — HTML/CSS | SPA React con estructura semántica, Bootstrap 5, CSS por feature y diseño responsive. |
| IE1.2.1 — Validación de formularios | Validaciones en React, mensajes por campo, `aria-invalid`, foco en el primer error y validación de Bean Validation en backend. |
| IE1.3.1 — Repositorio colaborativo | Dos repositorios públicos, commits convencionales, ramas de trabajo y CI. |
| IE2.1.1 — Frontend JS y responsividad | React 18, Vite, React Router, componentes funcionales, hooks y layouts responsive. |
| IE2.3.1 — Pruebas frontend | 79 pruebas Jasmine/Karma, cobertura global y gate de cobertura en servicios/shared. |
| IE3.1.1 — Backend y base de datos | Spring Boot, JPA, MySQL 8.4, Flyway V1-V3 y pruebas con Testcontainers. |
| IE3.2.1 — Integración REST CRUD | API `/api/v1`, Swagger y operaciones CRUD de productos, usuarios y pedidos. |
| IE3.3.1 — Autenticación y roles | JWT, refresh HttpOnly, BCrypt, roles, autorización por endpoint y rutas protegidas. |

---

## 11. Riesgos, limitaciones y deuda técnica

| ID | Riesgo o limitación | Impacto | Mitigación / estado |
|---|---|---|---|
| R-01 | El panel administrativo de usuarios es solo lectura en el frontend. | El administrador debe usar API/Swagger para crear o editar usuarios. | Backend completo; conectar formularios en una siguiente iteración. |
| R-02 | El panel administrativo de pedidos es provisional. | No se cambian estados desde la UI; se usa la API. | Endpoint y pruebas existen; falta cablear la vista. |
| R-03 | No hay envío de correo ni respuesta de contacto. | El mensaje se guarda, pero no se responde automáticamente. | Documentado; SMTP fuera de alcance. |
| R-04 | El pago es simulado. | No se cobra ni se valida una transacción real. | Se registra intención de pago; pasarela fuera de alcance. |
| R-05 | La contraseña admite 4 a 10 caracteres. | Política débil frente a fuerza bruta. | Deuda del contrato; rate limit y BCrypt mitigan parcialmente. |
| R-06 | No hay token CSRF explícito. | Riesgo residual en endpoints con cookie. | SameSite, HttpOnly, validación de Origin/Referer y `Sec-Fetch-Site`. |
| R-07 | Los rate limits son en memoria y por instancia. | Se reinician al reiniciar y no se comparten entre nodos. | Suficiente para una instancia; Redis/quota distribuida queda pendiente. |
| R-08 | La cookie de refresh no usa `Partitioned`/CHIPS. | Navegadores que bloquean cookies de terceros pueden impedir el refresh cross-site. | Probar en Chrome; evaluar CHIPS o proxy same-site. |
| R-09 | El catálogo no tiene paginación en backend. | No escala a catálogos grandes. | Catálogo actual pequeño; paginación futura. |
| R-10 | El formulario de productos exige precio entero en modo real. | No se aprovecha `DECIMAL(12,2)` desde la UI. | Backend acepta decimales; ajustar frontend. |
| R-11 | La creación de pedidos no es idempotente. | Un doble clic podría crear dos pedidos si la red reintenta. | Mejora pendiente: clave de idempotencia. |
| R-12 | No hay verificación de correo ni recuperación de contraseña. | Un usuario puede perder acceso. | Fuera de alcance de la entrega. |
| R-13 | No hay auditoría ni métricas de producción. | Menor observabilidad de acciones administrativas. | Logs y errores uniformes; auditoría futura. |
| R-14 | El servidor y Funnel son un punto único de falla. | Si el servidor se apaga, la tienda pierde API. | Runbook, systemd y `restart`; no hay alta disponibilidad. |
| R-15 | El blog y las ofertas son provisionales. | No cumplen contenido editorial definitivo. | Documentado como fuera de alcance. |
| R-16 | No se probó la migración desde una base creada por la versión anterior de `main`. | Podría requerir normalización de roles o estados antiguos. | La entrega usa base limpia con Flyway; migración histórica queda fuera. |
| R-17 | Los límites de login usan correo+IP; detrás de un proxy todos podrían compartir IP si falla forwarded headers. | Bloqueo indebido o evasión. | `server.forward-headers-strategy=framework` y `ClientIpResolver`. |

---

## 12. Plan de pruebas y calidad

### 12.1 Frontend

| Aspecto | Evidencia |
|---|---|
| Framework | Jasmine + Karma + Chrome Headless. |
| Pruebas | 79 pruebas unitarias y de integración. |
| Componentes cubiertos | Navbar, carrito, checkout, productos, usuarios, contacto, FAQ, rutas, formularios, diálogos y notificaciones. |
| Cobertura global | 43,82% statements, 33,83% branches, 52,09% functions, 43,58% lines. |
| Cobertura servicios/shared | 93,29% statements, 74,59% branches, 91,00% functions, 95,42% lines. |
| Gate | Mínimo 70% en `src/services/` y `src/shared/`. |
| Comandos | `npm run test:evaluacion`, `npm run coverage:check`, `npm run lint`, `npm run format:check`, `npm run build`. |

### 12.2 Backend

| Aspecto | Evidencia |
|---|---|
| Framework | JUnit 5, MockMvc, H2 y Testcontainers MySQL. |
| Pruebas | 71 pruebas (70 H2 + 1 MySQL 8.4 real). |
| Cobertura funcional | Auth, usuarios, productos, pedidos, contacto, errores, rate limits, Flyway y serialización. |
| Análisis estático | SpotBugs sin hallazgos. |
| Seguridad de dependencias | OWASP dependency-check condicionado a `NVD_API_KEY`. |
| Comandos | `mvn -B test`, `mvn -B spotbugs:check`, `mvn -B verify`. |

### 12.3 Integración

- E2E manual con backend real: catálogo, login, registro sin RUN, carrito, checkout, pedido, historial y cambio de estado.
- Verificación de CORS con el origen de GitHub Pages.
- Verificación de cookies cross-site y refresh.
- Verificación de stock al crear y cancelar un pedido.
- Verificación de acceso anónimo, cliente, vendedor y administrador.
- Verificación de Swagger y del contrato de errores.

### 12.4 CI/CD

| Repositorio | Workflow | Acciones |
|---|---|---|
| Frontend | GitHub Pages | Lint, formato, pruebas, cobertura, build y publicación. |
| Backend | Backend Spring Boot | `mvn verify`, SpotBugs y dependency-check condicional. |

---

## 13. Operación y despliegue

### 13.1 Configuración

| Variable | Uso |
|---|---|
| `SPRING_PROFILES_ACTIVE` | Perfil de ejecución (`prod` para modo estricto). |
| `PORT` | Puerto del backend; por defecto 8080. |
| `SERVER_ADDRESS` | Bind local; por defecto `127.0.0.1`. |
| `DB_URL` | JDBC de MySQL. |
| `DB_USER` / `DB_PASSWORD` | Credenciales de aplicación. |
| `DB_DDL_AUTO` | `validate` en runtime. |
| `JWT_SECRET_BASE64` | Secreto de firma de al menos 32 bytes. |
| `FRONTEND_ORIGIN` | Origen exacto permitido por CORS. |
| `COOKIE_SECURE` / `COOKIE_SAME_SITE` | Seguridad de la cookie de refresh. |
| `CONTACT_RATE_LIMIT_*` | Límite de contacto por IP. |
| `REGISTER_RATE_LIMIT_*` | Límite de registro por IP. |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Seed del administrador. |
| `SELLER_EMAIL` / `SELLER_PASSWORD` | Seed del vendedor. |

### 13.2 Producción

- MySQL 8.4.10 en Docker, volumen `gas_mysql_data`, puerto `127.0.0.1:3306`.
- Backend con systemd, unidad `gas-el-volcan-api.service`.
- `ExecStartPre` levanta MySQL y espera el healthcheck.
- Tailscale Funnel publica el backend con HTTPS.
- Frontend en GitHub Pages con `VITE_API_MODE=real` y `VITE_API_URL` al Funnel.
- `FRONTEND_ORIGIN=https://vicentevergara1.github.io`.
- Cookies: `COOKIE_SECURE=true`, `COOKIE_SAME_SITE=None`.
- Swagger protegido con `ADMIN` en modo estricto.

### 13.3 Respaldo y rollback

- Respaldo con `mysqldump` antes de cambios.
- Restauración en una base separada para verificar.
- Rollback del JAR anterior si falla el backend.
- No editar migraciones aplicadas; crear una migración nueva.
- Si falla Funnel, revisar `tailscale funnel status` y la configuración del nodo.

### 13.4 Seguridad operativa

- Secretos en `/etc/gas-el-volcan/*.env` con permisos `0600`.
- MySQL y SSH no se exponen a Internet.
- Logs por `journalctl` y `docker logs`.
- No se guardan datos de tarjeta.
- No se registran contraseñas, tokens ni secretos en logs.

---

## 14. Anexos

### Anexo A — Endpoints y roles

La tabla completa de endpoints, DTOs y errores está en `docs/documentacion/api-contract.md`. Resumen:

- Públicos: catálogo, categorías, registro, login, refresh, logout y contacto.
- Cliente: pedidos propios y creación de pedidos.
- Vendedor: listado y detalle de pedidos, cambio de estado.
- Administrador: productos, usuarios, pedidos, mensajes y Swagger en modo estricto.

### Anexo B — Variables de entorno

Las variables de desarrollo y producción están documentadas en `.env.example` del backend y en `docs/despliegue-backend.md`. Nunca se versionan valores reales.

### Anexo C — Evidencia de pruebas

| Suite | Resultado |
|---|---|
| Frontend | 79/79 pruebas exitosas. |
| Backend | 71/71 pruebas exitosas (70 H2 + 1 MySQL 8.4). |
| Cobertura frontend | Gate de servicios/shared superior al 70%. |
| SpotBugs | 0 hallazgos. |
| Flyway | V1, V2 y V3 aplicadas y validadas sobre MySQL 8.4. |
| E2E manual | Catálogo, registro, login, carrito, pedido, historial, stock y administración. |

### Anexo D — Documentos relacionados

| Documento | Ubicación |
|---|---|
| Contrato de API | `CASO-GAS/docs/documentacion/api-contract.md` |
| Cobertura de testing | `CASO-GAS/docs/documentacion/cobertura-testing.md` |
| Implementación frontend | `CASO-GAS/docs/implementacion-frontend.md` |
| Runbook de despliegue | `backend-caso-gas/docs/despliegue-backend.md` |
| Documentación backend por fases | `backend-caso-gas/docs/README.md` |
| Matriz preliminar de requisitos | `CASO-GAS/docs/Requisitos_Sistema.xlsx` |

### Anexo E — Glosario de estados

| Estado | Significado |
|---|---|
| `PENDIENTE` | Pedido creado, aún no preparado. |
| `EN_PREPARACION` | Pedido en preparación. |
| `ENVIADO` | Pedido despachado. |
| `ENTREGADO` | Pedido entregado; estado final. |
| `CANCELADO` | Pedido cancelado; stock repuesto una sola vez. |

---

## Declaración de alcance

Este ERS representa el estado real de la entrega al 2026-12-08. Los requisitos marcados como implementados cuentan con código, pruebas o evidencia de funcionamiento. Los requisitos marcados como parciales, provisionales o fuera de alcance se documentan explícitamente para que la evaluación no confunda una funcionalidad planificada con una funcionalidad terminada.

El documento puede evolucionar si el negocio incorpora pagos reales, logística, correo saliente, facturación, múltiples sucursales o alta disponibilidad. Cualquier cambio de alcance debe reflejarse en una nueva versión del ERS y en la matriz de trazabilidad.
