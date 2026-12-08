# Cobertura de testing - Gas El Volcán

## Objetivo

Validar el renderizado, las props, el estado, los eventos, el CRUD, la persistencia, la capa HTTP y el comportamiento accesible del frontend React.

## Herramientas

Jasmine, Karma, ChromeHeadless, Karma Coverage, React y Bootstrap 5.

## 79 pruebas definidas

1. Navbar renderiza El Volcán.
2. Navbar muestra `cartCount` mediante props.
3. ProductCard muestra nombre y precio recibidos.
4. ProductCard ejecuta `onAdd`.
5. ProductCatalog muestra todos los productos.
6. ProductCatalog cambia el filtro por categoría.
7. Cart calcula el total y muestra Ir a pagar.
8. Checkout muestra los datos de entrega y el resumen.
9. SearchModal muestra coincidencias.
10. SearchModal muestra el mensaje sin resultados.
11. SearchModal muestra imagen, precio y controles de carrito.
12. SearchModal agrega la cantidad elegida.
13. SearchModal aplica un filtro por categoría.
14. `readProducts` entrega el catálogo inicial sin datos almacenados.
15. `createProduct` crea un producto con ID único.
16. `updateProduct` cambia el precio sin mutar el original.
17. `deleteProduct` elimina un producto por ID.
18. `createProduct` rechaza precios inválidos.
19. `saveProducts` y `readProducts` guardan y recuperan el catálogo.
20. `saveCart` y `readCart` guardan y recuperan cantidades.
21. `readCart` ignora los productos eliminados.
22. Admin permite seleccionar un producto para editar.
23. Checkout valida los datos de entrega antes de confirmar.
24. La ruta de las imágenes existentes se conserva.
25. ProductCard muestra las fotografías subidas guardadas como datos de imagen.
26. El procesamiento de fotografías rechaza archivos no compatibles.
27. La persistencia conserva la fotografía cargada.
28. Admin acepta fotografías JPG/PNG/WEBP y muestra la vista previa al editar.
29. El registro valida que las contraseñas coincidan.
30. El registro exitoso muestra confirmación.
31. La validación de correo exige un dominio permitido.
32. La contraseña debe tener entre 4 y 10 caracteres.
33. Cada rol tiene una ruta de inicio y solo se aceptan rutas internas.
34. Sin sesión, una ruta protegida redirige al login.
35. Un rol sin permiso recibe la página 403.
36. Un rol permitido accede al contenido protegido.
37. `CartContext` centraliza la cantidad y el total.
38. El pedido mock descuenta stock y queda en mis pedidos.
39. La validación de producto exige precio entero en modo real.
40. El listado administrativo pagina los productos.
41. El diálogo de confirmación ejecuta la eliminación.
42. Las pestañas de la cuenta se navegan con las flechas del teclado.
43. El checkout marca el primer campo inválido y mueve el foco.
44. Las notificaciones se muestran y se cierran manualmente.
45. `request` construye la URL, adjunta credenciales y token.
46. `request` serializa JSON, acepta 204 y preserva URLs absolutas.
47. `request` convierte errores HTTP en `ApiError`.
48. `request` genera mensajes para errores sin JSON y respuestas de texto.
49. `request` distingue timeout, cancelación y error de red.
50. `auth.service` aplica y limpia la sesión.
51. `refreshSession` es singleton y limpia el token al fallar.
52. `logout` limpia el token incluso si la petición falla.
53. Los adaptadores reales envían el payload normalizado.
54. Los adaptadores reales listan y normalizan productos, pedidos y usuarios.
55. Los mappers cubren campos faltantes y valores inválidos.
56. El adaptador mock de usuarios devuelve los roles demo.
57. `orders.mock` rechaza carritos y cantidades inválidas.
58. `orders.mock` suma duplicados, guarda el pedido y ordena el historial.
59. `orders.mock` falla si el almacenamiento no puede guardar.
60. `useDialog` enfoca el primer control, bloquea el scroll y aplica `inert` al fondo.
61. `useDialog` contiene el foco con Tab y Shift+Tab.
62. `useDialog` cierra con Escape y restaura el foco y los atributos del fondo.
63. `useDialog` usa el botón de respaldo si el disparador ya no es visible.
64. `useDialog` enfoca el diálogo cuando no hay controles y no actúa si está inactivo.
65. Un checkout exitoso vacía el carrito y descuenta stock.
66. Un checkout fallido conserva el carrito y muestra el error.
67. El adaptador mock completa el ciclo CRUD del catálogo.
68. El servicio de usuarios usa el adaptador mock.
69. El formulario de contacto valida campos y dominio.
70. El formulario de contacto envía y confirma la consulta.
71. La bandeja admin muestra los mensajes en solo lectura.
72. La portada oculta el formulario de cuenta cuando hay sesión.
73. La portada muestra la tarjeta de ayuda y no repite las secciones.
74. La página de nosotros muestra el contenido con un `h1`.
75. La página de preguntas frecuentes usa un `h1` y conserva el acordeón.
76. El navbar y el pie de página enlazan la ruta `/faq`.
77. El botón Volver arriba hace scroll al inicio y enfoca el contenido principal.

## Organización

- `src/tests/components.spec.jsx`: componentes, persistencia, autenticación de interfaz, carrito, administración y checkout integrado.
- `src/tests/services.spec.jsx`: capa HTTP, servicios y adaptadores con `fetch` mockeado.
- `src/tests/shared.spec.jsx`: hook `useDialog` y comportamiento compartido.

`src/tests/components.spec.jsx` importa los otros dos archivos para que el empaquetado de Karma los incluya.

## Mocks y preparación

Las pruebas de componentes reemplazan los callbacks por funciones simuladas; las pruebas de persistencia utilizan un objeto de almacenamiento temporal en memoria para no modificar los datos del navegador real. Las pruebas de servicios mockean `window.fetch` y lo restauran después de cada caso. Las pruebas de checkout integrado usan los adaptadores mock y un almacenamiento temporal.

## Ejecución

```bash
npm install
npm run test:evaluacion
npm run coverage:check
```

Karma genera el reporte HTML en `coverage/html/index.html`, el resumen en consola y el JSON en `coverage/coverage-final.json`.

Cobertura global de la última ejecución: **43.82% statements, 33.83% branches, 52.09% functions y 43.58% lines**.

Cobertura específica de `src/services/` y `src/shared/`: **93.29% statements, 74.59% branches, 91.00% functions y 95.42% lines**. `npm run coverage:check` remapea el bundle con su source map, exige un mínimo de 70% en las cuatro métricas y verifica que todos los archivos JavaScript de esas carpetas estén representados.

Para demostrar calidad durante la defensa, ejecuta la suite actual, verifica que las 79 pruebas terminen correctamente y muestra ambos reportes: la cobertura global y la cobertura por capas. No presentes reportes preexistentes como si correspondieran a la última ejecución.
