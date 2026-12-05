# Cobertura de testing - Gas El Volcán

## Objetivo

Validar el renderizado, las props, el estado, los eventos, el CRUD y la persistencia del frontend React.

## Herramientas

Jasmine, Karma, ChromeHeadless, Karma Coverage, React y Bootstrap 5.

## 44 pruebas definidas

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

## Mocks y preparación

Las pruebas de componentes reemplazan los callbacks por funciones simuladas; las pruebas de persistencia utilizan un objeto de almacenamiento temporal en memoria para no modificar los datos del navegador real.

## Ejecución

```bash
npm install
npm run test:evaluacion
```

Karma genera el reporte actualizado en `coverage/html/index.html` cuando se ejecuta correctamente. Los reportes preexistentes son de una versión anterior y no corresponden a estas 44 pruebas. No se deben presentar como cobertura nueva.

Cobertura de la última ejecución: **40.68% statements, 31.14% branches, 47.71% functions y 40.53% lines**.

Para demostrar calidad durante la defensa, ejecuta la suite actual, verifica que las 44 pruebas terminen correctamente y anota los porcentajes de líneas, funciones y ramas que entrega el nuevo reporte.
