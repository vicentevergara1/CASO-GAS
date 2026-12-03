# Gas El Volcán — Frontend Evaluación Final Transversal (EFT)

Tienda React/Vite responsive para DSY1104, conectada al backend Spring Boot entregado. El catálogo, los detalles, el CRUD administrativo y los pedidos usan datos de la API; el carrito conserva solo los identificadores y cantidades en `localStorage`.

## Integrantes

| Nombre | GitHub |
| --- | --- |
| Vicente Vergara | [@vicentevergara1](https://github.com/vicentevergara1) |
| Juan Parra | [@juanalonsoparraverdejo](https://github.com/juanalonsoparraverdejo) |
| Benjamín Perez | [@Benja-ignacio](https://github.com/Benja-ignacio) |

Repositorio frontend: https://github.com/vicentevergara1/CASO-GAS

## Funcionalidad integrada

- Catálogo, categorías y detalle de producto consultados desde la API.
- Registro de cliente e inicio de sesión con validación del backend.
- Access token JWT mantenido en memoria; renovación de sesión con la cookie HttpOnly del backend y cierre de sesión.
- Navegación diferenciada: ADMIN gestiona productos y consulta pedidos; VENDEDOR consulta productos/detalles y pedidos; CLIENTE usa la tienda.
- CRUD de productos con nombre, categoría, precio, stock, imagen y descripción.
- Carrito persistido localmente; el backend vuelve a validar precio y stock al crear el pedido.
- Checkout que registra pedidos reales en la API; no solicita datos de tarjeta ni procesa pagos.
- Mensajes de conexión, errores HTTP y permisos insuficientes.

La protección del frontend mejora la interfaz, pero los permisos efectivos también los aplica Spring Security. Revisa los endpoints, roles y límites conocidos en `docs/INTEGRACION_EVALUACION_3.md`.

## Requisitos

- Node.js 18 o superior.
- Backend Spring Boot y MariaDB ejecutándose para usar la integración.
- Google Chrome disponible si se ejecutan las pruebas de Karma.

## Instalar y ejecutar

Desde la carpeta raíz del frontend:

```bash
npm install
```

Copia `.env.example` como `.env` y ajusta `VITE_API_BASE_URL` al origen de la API, por ejemplo `http://localhost:8080`. En PowerShell:

```powershell
Copy-Item .env.example .env
```

En macOS/Linux:

```bash
cp .env.example .env
```

Luego ejecuta:

```bash
npm run dev
npm run build
npm run preview
npm run test:evaluacion
```

Para pruebas locales, el backend debe permitir el origen `http://localhost:5173` y configurar correctamente cookies y CORS para el entorno local. Sigue el README del backend para configurar MariaDB, JWT y usuarios ADMIN/VENDEDOR; no subas el `.env` del backend ni compartas las contraseñas.

## Publicación en GitHub Pages

La URL pública se define **una sola vez** en `.env.production` (versionado, sin contraseñas). El workflow ya **no usa** `vars.VITE_API_BASE_URL` de GitHub Actions porque el último despliegue incorporó una IP anterior. Antes de compilar verifica HTTPS, las rutas `GET /api/v1/products` y `GET /api/v1/categories`, el CORS hacia `https://vicentevergara1.github.io` y el preflight OPTIONS. Además comprueba que el JavaScript final contenga la dirección esperada. Si estas verificaciones fallan, **detiene** la publicación en vez de desplegar una compilación que muestre el antiguo error genérico. Si cambia la IP pública de EC2, cambia **solo** `.env.production` y vuelve a hacer push. Esto no reemplaza una Elastic IP o un dominio propio estable. Consulta `docs/GUIA_PUSH_SEGURO.md`.

## Archivos principales

- `src/main.jsx`: punto de entrada que monta React.
- `src/App.jsx` y `src/pages/StoreApp.jsx`: organización de la aplicación y navegación.
- `src/hooks/useCatalog.js` y `src/hooks/useCart.js`: catálogo y carrito.
- `src/validation/`: validaciones reutilizables para formularios.
- `src/components/HowToOrderVideo.jsx`: video informativo local con controles.
- `src/services/api.js`: llamadas REST, manejo de errores y renovación JWT.
- `src/context/AuthContext.jsx`: inicio, registro, sesión y cierre.
- `src/components/Admin.jsx`: CRUD de productos restringido a ADMIN.
- `src/components/OrdersPanel.jsx`: lista y detalle de pedidos para ADMIN/VENDEDOR.
- `src/components/Checkout.jsx`: validación y envío del pedido a la API.
- `docs/INTEGRACION_EVALUACION_3.md`: endpoints, roles y guía para AWS.
- `docs/MANUAL_USUARIO.md`: pasos de uso y lista de capturas reales pendientes.

## Estado de las verificaciones EFT

- Las verificaciones de Node pueden ejecutarse con `npm run test:verificaciones` sin servidor.
- La compilación completa requiere `npm ci` y `npm run build`; se debe registrar su resultado real para esta versión.
- Las pruebas Jasmine/Karma requieren `npm run test:evaluacion` con Chrome/Chromium y dependencias instaladas (33 casos escritos, ejecución aún pendiente).
- No se ha comprobado una sesión completa, CRUD con roles ni pedidos reales en AWS con esta versión.
- El backend Spring Boot y las funcionalidades adicionales del caso Forma C se revisarán por separado.
- No se implementa cobro real, seguimiento GPS, asignación de repartidores ni gestión completa de usuarios.
- Las validaciones del navegador respetan la API actual. La diferencia entre las reglas generales del Anexo 1 y la validación de precios del backend (`@Min(1)`) queda pendiente de decisión para el proyecto completo.

Los documentos existentes de evaluaciones anteriores son antecedentes y no equivalen por sí solos a la documentación EFT final.

## Advertencias antes de entregar

Este archivo ZIP **no reemplaza** el backend ni el resto de documentos del EFT. El caso Forma C contiene otras funciones no implementadas en la API actual: microservicios independientes, mapas, repartidores, seguimiento, roles de operadora/repartidor y gestión completa de usuarios.

La carpeta `pages/` y los recursos `assets/js/` corresponden a los ejercicios HTML/JavaScript anteriores. **La aplicación React activa está en `src/`**, usa `index.html` como punto de entrada y consume la API real mediante `src/services/api.js`. Los archivos anteriores se conservan como antecedentes; no constituyen una segunda aplicación desplegada.

Para evidenciar pruebas de la entrega actual, en Windows ejecuta en este orden `npm ci`, `npm run test:verificaciones`, `npm run test:evaluacion`, `npm run build` y `npm run dev`. Guarda capturas del resultado real. No presentes la ejecución de pruebas simuladas como validación del backend de AWS.
