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
- Navegación según rol. ADMIN administra productos y usuarios. VENDEDOR consulta productos y pedidos. CLIENTE compra y sigue sus pedidos. OPERADORA y REPARTIDOR usan los paneles de despacho.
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
npm ci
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

Las URL de ambos servicios se definen en `.env.production`. GitHub Actions ejecuta las dos suites y comprueba la URL del build antes de publicarlo. La comprobación de la API pública y CORS se ejecuta en el job `comprobar-aws` al iniciar el workflow manualmente. La publicación de GitHub Pages y la instalación de los JAR en EC2 son procesos independientes.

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
- `src/components/DispatchDashboard.jsx`, `DriverDashboard.jsx` y `CustomerTracking.jsx`: asignación, GPS y seguimiento.

## Pruebas

```bash
npm ci
npm run test:verificaciones
npm run test:evaluacion
npm run build
```

Jasmine y Karma ejecutan pruebas de componentes en Chromium y generan cobertura del código fuente en `coverage/html/index.html` y `coverage/lcov.info`. Los informes de entregas anteriores están en `docs/`.

La Forma C (§0.2) exige iniciar sesión antes de acceder a la tienda o a las vistas internas. Configura `APP_PUBLIC_CATALOG=false` en el backend. La pantalla inicial permite ingresar o registrar una cuenta de cliente.

Las páginas HTML originales y sus recursos se pueden consultar en el historial de Git, por ejemplo en `59df479`.
