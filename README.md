# Gas El Volcán — Frontend Evaluación Final Transversal (EFT)

Tienda React/Vite responsive para DSY1104, conectada a los microservicios Spring Boot del backend (principal y despachos). El acceso exige iniciar sesión: sin sesión solo se muestran el inicio de sesión y el registro.

## Aportes registrados en el repositorio

| Nombre | GitHub |
| --- | --- |
| Vicente Vergara | [@vicentevergara1](https://github.com/vicentevergara1) |
| Juan Parra | [@juanalonsoparraverdejo](https://github.com/juanalonsoparraverdejo) |
| Benjamín Perez | [@Benja-ignacio](https://github.com/Benja-ignacio) |

Repositorio frontend: https://github.com/vicentevergara1/CASO-GAS

## Funcionalidad

- Inicio de sesión y registro de clientes. Sin sesión no se muestra el catálogo (Forma C, sección 0.2).
- JWT de acceso en memoria; la sesión se renueva al recargar con la cookie HttpOnly del backend.
- Vistas por rol: ADMIN (productos, usuarios, pedidos, despachos), VENDEDOR (productos y pedidos), OPERADORA (asigna pedidos), REPARTIDOR (sus entregas y ubicación) y CLIENTE (tienda, mis pedidos y seguimiento).
- Catálogo con categorías, búsqueda y detalle; carrito que guarda solo ids y cantidades; checkout que crea el pedido en la API.
- Mapa con Leaflet y OpenStreetMap para la entrega y la posición del repartidor.
- Errores de conexión, HTTP y permisos mostrados al usuario.

Los permisos reales los aplica Spring Security; el frontend solo adapta la interfaz.

## Estructura

```
index.html            entrada de Vite
src/
  main.jsx            monta React
  App.jsx             proveedor de sesión + aplicación
  pages/              vistas completas (StoreApp, StoreHome)
  components/         componentes de interfaz (Login, AccessGate, ProductCatalog, Checkout, paneles…)
  hooks/              useCart, useCatalog
  context/            AuthContext (sesión)
  services/           llamadas REST (api.js y un servicio por recurso)
  validation/         validaciones de formularios
  utils/              reglas puras (stock, navegación por rol, despacho)
  tests/              pruebas Jasmine/Karma
public/               imágenes y video publicados
scripts/              verificaciones Node y VALIDAR_EN_WINDOWS.ps1
docs/
  enunciados/         pauta, caso Forma C y catálogo
  entrega/            manual, cobertura de testing, integración y APIs
  defensa/            guía de presentación y auditoría por rúbrica
  historial/          notas de trabajo anteriores
```

## Defensa con datos locales

Primero inicia [Spring Boot y MariaDB local con Docker Compose](https://github.com/vicentevergara1/backend-caso-gas#defensa-con-datos-locales). Cuando ambos Swagger carguen, abre otra terminal en la raíz del frontend.

~~~powershell
npm ci
if (-not (Test-Path .env.development.local)) { Copy-Item .env.example .env.development.local }
npm run dev -- --host localhost --port 5173 --strictPort
~~~

En Linux o macOS usa cp -n .env.example .env.development.local para copiar la configuración. Abre [la tienda local](http://localhost:5173/CASO-GAS/) y consulta la cuenta de administración en el archivo .env.defensa del backend. El mapa base carga teselas de OpenStreetMap cuando hay conexión. La tienda llama a localhost:8080 para la API principal y a localhost:8081 para despachos. Si cambiaste un puerto en Docker, ajusta la URL correspondiente en .env.development.local.

[Guía de defensa y recorrido local](docs/defensa/GUIA-PRESENTACION-CODIGO.md)

## Pruebas y compilación

```bash
npm run test:verificaciones   # verificaciones Node, sin servidor
npm run test:evaluacion       # Jasmine + Karma con cobertura en coverage/html y coverage/lcov.info
npm run build
```

En Windows, `scripts/VALIDAR_EN_WINDOWS.ps1` ejecuta los cuatro pasos en orden.

## Publicación

GitHub Pages se publica con `.github/workflows/deploy.yml`. Los orígenes de API principal y despachos se definen en `.env.production`. El workflow comprueba el build antes de publicar y permite ejecutar manualmente la verificación HTTPS y CORS de AWS. Los JAR se instalan por separado en EC2.

## Documentación

- [Entregables y correspondencia con la pauta](docs/entrega/README-EVALUACION.md)
- [Especificación de requisitos de software](docs/entrega/ERS.md)
- [Documentación de APIs](docs/entrega/DOCUMENTACION_APIS.md)
- `docs/entrega/INTEGRACION_EVALUACION_3.md`: endpoints, roles y despliegue.
- `docs/entrega/MANUAL_USUARIO.md`: manual de usuario.
- `docs/entrega/cobertura-testing.md`: pruebas realizadas.
- `docs/defensa/GUIA-PRESENTACION-CODIGO.md`: dónde está cada cosa para la defensa.

El material de evaluaciones anteriores se conserva en el historial de Git y en `docs/historial/`. La aplicación final inicia en `index.html` y requiere sesión según Forma C §0.2. El cliente puede abrir el catálogo una vez autenticado y el backend se configura con `APP_PUBLIC_CATALOG=false`.
