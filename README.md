# Gas El Volcán · Frontend

Tienda de gas para la evaluación final de DSY1104. Desde React, el cliente compra y sigue su pedido. Spring Boot atiende las compras y despachos desde dos servicios.

## Colaboradores

| Nombre | GitHub |
| --- | --- |
| Vicente Vergara | [@vicentevergara1](https://github.com/vicentevergara1) |
| Juan Parra | [@juanalonsoparraverdejo](https://github.com/juanalonsoparraverdejo) |
| Benjamín Perez | [@Benja-ignacio](https://github.com/Benja-ignacio) |

## Qué puedes hacer

- Crea una cuenta o inicia sesión para abrir el catálogo. Forma C §0.2 exige que la tienda pida autenticación.
- Al recargar, la tienda recupera tu sesión con la cookie `HttpOnly`. El JWT de acceso se guarda en memoria.
- El cliente compra y revisa sus pedidos. La operadora asigna repartos y el repartidor comparte su ubicación y confirma la entrega. El vendedor consulta productos y pedidos. El administrador gestiona el catálogo, las cuentas y los despachos.
- Busca productos por nombre o categoría y agrégalos al carrito. El carrito guarda los identificadores y las cantidades. El pedido se registra por la API.
- El mapa de Leaflet muestra el destino y la última ubicación compartida por el repartidor.

React muestra el menú de cada perfil. Spring Security aplica los permisos en la API.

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

Levanta el backend y MariaDB con Docker Compose. Cuando abran los dos Swagger, ejecuta lo siguiente en la carpeta del frontend. [Arranque del backend](https://github.com/vicentevergara1/backend-caso-gas#defensa-con-datos-locales)

~~~powershell
npm ci
if (-not (Test-Path .env.development.local)) { Copy-Item .env.example .env.development.local }
npm run dev -- --host localhost --port 5173 --strictPort
~~~

En Linux o macOS, copia la configuración con `cp -n .env.example .env.development.local`. La cuenta de administración está en el archivo `.env.defensa` del backend. [Abrir la tienda](http://localhost:5173/CASO-GAS/)

La API principal usa `localhost:8080` y despachos usa `localhost:8081`. Si cambias un puerto en Docker, actualiza la URL en `.env.development.local`. El mapa de calles carga desde OpenStreetMap cuando hay conexión.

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
- [APIs e integración local](docs/entrega/INTEGRACION_EVALUACION_3.md)
- [Manual de usuario](docs/entrega/MANUAL_USUARIO.md)
- [Resultados y cobertura de pruebas](docs/entrega/cobertura-testing.md)
- [Guía de defensa](docs/defensa/GUIA-PRESENTACION-CODIGO.md)

[Notas de las revisiones anteriores](docs/historial)
