# Gas El Volcán · Frontend

Tienda de gas a domicilio para DSY1104, Evaluación Final Transversal, Forma C. React 18, Vite, React Router, Bootstrap y Leaflet consumen las APIs Spring Boot de tienda y despachos. [Repositorio del backend](https://github.com/vicentevergara1/backend-caso-gas)

## Defensa con datos locales

1. Inicia los servicios y la base con Docker Compose desde el backend. [Guía del backend](https://github.com/vicentevergara1/backend-caso-gas#defensa-con-datos-locales)
2. En este proyecto instala las dependencias con Node 22 o superior y copia `.env.example` como `.env`. En PowerShell usa `Copy-Item .env.example .env`.

~~~bash
npm ci
cp .env.example .env
npm run dev -- --host localhost --port 5173 --strictPort
~~~

La plantilla usa `VITE_API_MODE=real`, `VITE_API_URL=http://localhost:8080` y `VITE_DISPATCH_API_URL=http://localhost:8081`. Si cambias un puerto en el backend, actualiza la URL correspondiente. [Abrir tienda](http://localhost:5173/CASO-GAS/)

3. Entra con la cuenta `ADMIN` de `.env.defensa` del backend. Crea una operadora y un repartidor en **Usuarios**. Registra una cuenta de cliente. Haz un pedido y recorre asignación, seguimiento y pago. [Manual de usuario](docs/manual-usuarios/manual-usuario.html)

Con `VITE_API_MODE=mock` se puede revisar la interfaz de tienda sin los servicios. La defensa usa el modo `real` para comprobar autenticación, REST y la persistencia en la base. El mapa usa teselas de OpenStreetMap cuando hay conexión.

La tienda y el catálogo abren sin cuenta. Al ir a pagar, consultar pedidos propios o abrir un panel se solicita sesión. Para ensayar la restricción de acceso de Forma C, configura VITE_PUBLIC_STORE=false en el frontend y APP_PUBLIC_STORE=false en el backend local. Reinicia Vite y el backend al cambiar estos valores.

## Código

| Área | Ubicación |
| --- | --- |
| Rutas y permisos | `src/app/App.jsx`, `src/app/ProtectedRoute.jsx` y layouts |
| Sesión | `src/features/auth/context/AuthContext.jsx` y `src/services/auth.service.js` |
| Catálogo y cuentas | `src/features/admin/` y `src/services/adapters/` |
| Compra y seguimiento | `src/features/checkout/` y `src/features/dispatch/` |
| Peticiones REST | `src/services/api.js`, `products.service.js`, `orders.service.js` y `dispatch.service.js` |

## Pruebas

~~~bash
npm run lint
npm run format:check
VITE_API_MODE=mock npm run test:evaluacion
npm run coverage:check
npm run build
~~~

En PowerShell, establece `$env:VITE_API_MODE = 'mock'` antes de ejecutar las pruebas. Karma usa ChromeHeadless y guarda el reporte en `coverage/html/`. GitHub Actions aplica los mismos controles y empaqueta el frontend para Pages. [Cobertura del testing](docs/documentacion/cobertura-testing.md)

## Documentación del proyecto

- [Especificación de requisitos](docs/ERS/ERS_Gas_El_Volcan.md) · [PDF](docs/ERS/ERS_Gas_El_Volcan.pdf)
- [Contrato de API](docs/documentacion/api-contract.md) · [Documentación de APIs](docs/documentacion/Documentacion_APIs.pdf)
- [APIs e integración](docs/documentacion/Documento_APIs_Integracion.md) · [PDF](docs/documentacion/Documento_APIs_Integracion.pdf)
- [Cobertura del testing](docs/documentacion/cobertura-testing.md) · [PDF](docs/documentacion/Documento_Cobertura_Testing.pdf)
- [Manual de usuario](docs/manual-usuarios/manual-usuario.html) · [PDF completo](docs/manual-usuarios/manual-usuario-v1.0.pdf) · [PDF cliente](docs/manual-usuarios/manual-usuario-cliente-v1.0.pdf)
- [Guía de defensa](docs/GUIA-PRESENTACION-CODIGO.md)

El material de entrega de la EFT se conserva en `docs/entrega/`.

## Colaboradores del repositorio

| Nombre | GitHub |
| --- | --- |
| Vicente Vergara | [@vicentevergara1](https://github.com/vicentevergara1) |
| Juan Parra | [@juanalonsoparraverdejo](https://github.com/juanalonsoparraverdejo) |
| Benjamín Perez | [@Benja-ignacio](https://github.com/Benja-ignacio) |
