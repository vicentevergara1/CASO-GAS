# Estado verificable — Gas El Volcán EFT · 27 de noviembre de 2026

Registro de una revisión anterior. El [README principal](../../README.md) describe la versión vigente.


**Alcance de este paquete:** frontend React corregido, documentos del examen y guía de verificación. El backend no fue cambiado, conforme a la decisión anterior de corregirlo después. NO se ha actualizado GitHub ni el servidor AWS.

## Revisión de código implementada

- `src/main.jsx` solo arranca React; `App.jsx`, `pages/`, `components/`, `services/`, `hooks/` y `validation/` dividen las responsabilidades.
- Servicios HTTP separados para catálogo, categorías, detalles, CRUD de productos, pedidos y consulta de pedidos propios.
- Nueva vista `Mis pedidos` para CLIENTE, usando `GET /api/v1/orders/mine`, endpoint que existe en el backend recibido.
- El carrito limita las cantidades por stock disponible y por el límite de 50 unidades del backend.
- Validaciones de registro, producto y checkout; la API sigue realizando las validaciones importantes.
- El pago contra entrega queda preseleccionado y la interfaz aclara que **no existe cobro real**.
- Se mantiene el video informativo local, Bootstrap y estilos externos.
- No se han cambiado endpoints, roles, credenciales, backend ni repositorios.

## Evidencias ejecutadas en esta sesión

| Prueba | Resultado | Qué significa |
|---|---|---|
| `npm run test:verificaciones` | **44/44 aprobadas** | Tests Node; incluyen mocks, validaciones y revisiones estáticas |
| Parseo JS/JSX/MJS/CJS | **49 archivos, 0 errores de sintaxis** | No es compilación de Vite |
| Imports locales y CSS/HTML | **0 incidencias detectadas** | Análisis estático, no interacción real |
| Integridad de ZIP | Verificada al crear el paquete | Archivos preservados |
| `npm ci` | **No se pudo completar** | Dependencias npm no disponibles en este entorno |
| Jasmine/Karma | **PENDIENTE** | Casos escritos, no ejecutados en navegador |
| `npm run build` | **PENDIENTE** | Falta compilación real con Vite |
| Pruebas de roles, CRUD, login, pedidos y AWS | **PENDIENTE** | Se necesita navegador y backend operativo |
| Prueba responsive 360/768/1280 px | **PENDIENTE** | Necesita navegador y evidencia |

**No existe un porcentaje de cobertura verificable de esta versión:** debe generarse con Jasmine/Karma antes de entregarlo como resultado de evaluación.

## Entregables de la pauta

- [x] **ZIP del frontend** preparado técnicamente, pendiente ejecución de build y navegador.
- [ ] **Enlace público frontend:** existe una versión publicada, pero el ZIP EFT nuevo NO está subido.
- [ ] **ZIP del backend:** existe una versión anterior, sin las funciones completas de Forma C y sin comprobaciones nuevas.
- [ ] **Enlace público backend:** existe versión anterior, no EFT final.
- [x] **ERS:** documento realizado con matriz de requisitos y estado real; faltan funciones del caso.
- [x] **Manual:** documento redactado con captura real del catálogo de 22/11; falta evidencia de última versión para cada función.
- [ ] **Documento de cobertura:** informe realizado, pero no contiene porcentaje porque Karma aún no pudo ejecutarse.
- [x] **Documentación API:** documento basado en controladores del backend actual.
- [x] **Documento API e Integración:** arquitectura, flujo, seguridad, despliegue y limitaciones documentados.
- [ ] **Presentación de defensa EFT:** no adaptada ni comprobada contra la versión final del proyecto.

## Incompatibilidades importantes de Forma C

Estas exigencias **no pueden declararse cumplidas solo con el ZIP frontend**:

1. Por lo menos dos microservicios independientes de Spring Boot. El backend actual es una aplicación monolítica por capas.
2. Roles ADMIN, OPERADORA/DESPACHADORA y REPARTIDOR, y vistas que les correspondan. Actualmente hay ADMIN, VENDEDOR y CLIENTE.
3. Asignación de pedidos y actualización a EN CAMINO / ENTREGADO.
4. Seguimiento de repartidores, mapa y coordenadas reales.
5. Administración completa de usuarios (crear, editar, desactivar, roles).
6. Docker integrado al despliegue de AWS.
7. Revisión de contradicciones entre Forma C, Anexo 1 general y la implementación existente (por ejemplo, correo, contraseñas y precios).

## Para completar la validación en tu Windows

1. Descomprime el ZIP frontend.
2. Abre PowerShell dentro de la carpeta `frontend`.
3. Ejecuta `scripts/VALIDAR_EN_WINDOWS.ps1` (o realiza los comandos manualmente si la política de ejecución lo impide):

```powershell
npm ci
npm run test:verificaciones
npm run test:evaluacion
npm run build
npm run dev
```

4. Guarda capturas de la salida, `coverage/html/index.html` y del funcionamiento real del catálogo, registro, carrito, mis pedidos y panel administrativo.
5. No subas esta versión a GitHub ni cambies EC2 hasta comprobar todas las rutas y el despliegue.

**Conclusión:** versión más completa y consistente del **frontend**, pero **NO certificado como examen final completo** porque falta ejecutar build/Karma y completar los requisitos Forma C que dependen de backend y arquitectura. Es importante entregar hechos, no garantías que las pruebas no respaldan.
