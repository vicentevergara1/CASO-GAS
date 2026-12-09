/**
 * Contrato de datos del frontend, alineado con `docs/documentacion/api-contract.md` v2.
 *
 * Este archivo no contiene lógica ni datos en tiempo de ejecución. Los typedefs
 * permiten autocompletado y revisión de campos en editores que entienden JSDoc,
 * sin introducir TypeScript en el proyecto.
 *
 * @module services/types
 */

/**
 * Modo de datos de la SPA.
 *
 * - `mock`: responde el contrato v2 con datos locales.
 * - `real`: consume el backend configurado en `VITE_API_URL`.
 *
 * @typedef {"mock" | "real"} ApiMode
 */

/**
 * Rol devuelto por la API, sin el prefijo `ROLE_`.
 *
 * @typedef {"ADMIN" | "VENDEDOR" | "CLIENTE"} Role
 */

/**
 * Método de pago aceptado por el checkout. No se envían datos de tarjeta.
 *
 * @typedef {"card" | "transfer" | "cash"} PaymentMethod
 */

/**
 * Estado de un pedido.
 *
 * @typedef {"PENDIENTE" | "EN_PREPARACION" | "ENVIADO" | "ENTREGADO" | "CANCELADO"} OrderStatus
 */

/**
 * Estado de una consulta de contacto.
 *
 * @typedef {"NUEVO"} ContactStatus
 */

/**
 * Usuario devuelto por la API.
 *
 * @typedef {Object} User
 * @property {number} id
 * @property {string | null} run RUN opcional; `null` si no se registró.
 * @property {string} firstName
 * @property {string} lastName Puede ser una cadena vacía.
 * @property {string} email
 * @property {string | null} birthDate Fecha ISO `YYYY-MM-DD`, o `null`.
 * @property {string | null} region
 * @property {string | null} commune
 * @property {string | null} address
 * @property {Role} role
 */

/**
 * Respuesta de registro, login y refresh.
 *
 * @typedef {Object} AuthResponse
 * @property {string} accessToken Token de acceso de corta duración.
 * @property {User} user
 */

/**
 * Credenciales de inicio de sesión.
 *
 * @typedef {Object} LoginRequest
 * @property {string} email
 * @property {string} password
 */

/**
 * Datos de registro público. El backend siempre crea un `CLIENTE`.
 *
 * @typedef {Object} RegisterRequest
 * @property {string | null} [run] RUN opcional.
 * @property {string} firstName
 * @property {string} lastName Puede ser una cadena vacía.
 * @property {string} email
 * @property {string} password
 * @property {string | null} [birthDate]
 * @property {string | null} [region]
 * @property {string | null} [commune]
 * @property {string | null} [address]
 */

/**
 * Datos para crear un usuario desde el panel de administración.
 *
 * @typedef {Object} AdminUserRequest
 * @property {string | null} [run] RUN opcional.
 * @property {string} firstName
 * @property {string} lastName Puede ser una cadena vacía.
 * @property {string} email
 * @property {string} password
 * @property {string | null} [birthDate]
 * @property {string | null} [region]
 * @property {string | null} [commune]
 * @property {string | null} [address]
 * @property {Role} role
 */

/**
 * Datos para actualizar un usuario. Si se omite `password`, se conserva.
 *
 * @typedef {Object} AdminUserUpdateRequest
 * @property {string | null} [run] RUN opcional.
 * @property {string} firstName
 * @property {string} lastName Puede ser una cadena vacía.
 * @property {string} email
 * @property {string} [password]
 * @property {string | null} [birthDate]
 * @property {string | null} [region]
 * @property {string | null} [commune]
 * @property {string | null} [address]
 * @property {Role} role
 */

/**
 * Categoría del catálogo.
 *
 * @typedef {Object} CategoryView
 * @property {number} id
 * @property {string} name
 * @property {string} slug
 */

/**
 * Producto tal como lo devuelve la API.
 *
 * @typedef {Object} ProductView
 * @property {string} id Identificador estable del producto.
 * @property {string} code Código único visible para administración.
 * @property {string} name
 * @property {string} category Nombre de la categoría.
 * @property {string} categoryAnchor Slug de la categoría; solo lectura.
 * @property {number} price Precio con hasta dos decimales.
 * @property {number} stock Entero.
 * @property {number} criticalStock Entero; umbral de alerta.
 * @property {string} image Nombre de archivo o data URL; puede ser vacío.
 * @property {string} description Puede ser vacío.
 * @property {boolean} featured
 */

/**
 * Datos editables de un producto.
 *
 * @typedef {Object} ProductRequest
 * @property {string} code
 * @property {string} name
 * @property {string} category
 * @property {number} price
 * @property {number} stock
 * @property {number} criticalStock
 * @property {string} [image]
 * @property {string} [description]
 * @property {boolean} [featured]
 */

/**
 * Línea del carrito enviada al crear un pedido.
 *
 * @typedef {Object} CartLine
 * @property {string} id
 * @property {number} qty Entero entre 1 y 50.
 */

/**
 * Datos de entrega y pago de un pedido.
 *
 * @typedef {Object} OrderRequest
 * @property {CartLine[]} items
 * @property {string} name
 * @property {string} phone
 * @property {string} email
 * @property {string} address
 * @property {string} commune
 * @property {PaymentMethod} paymentMethod
 */

/**
 * Línea de un pedido ya creado.
 *
 * @typedef {Object} OrderLineView
 * @property {string} productId
 * @property {string} productName
 * @property {number} unitPrice
 * @property {number} quantity
 */

/**
 * Pedido devuelto por la API.
 *
 * @typedef {Object} OrderView
 * @property {number} id
 * @property {string} customerName
 * @property {string} email
 * @property {string} address
 * @property {string} commune
 * @property {string} phone
 * @property {PaymentMethod} paymentMethod
 * @property {OrderStatus} status
 * @property {number} total
 * @property {string} createdAt Fecha ISO 8601.
 * @property {OrderLineView[]} items
 */

/**
 * Cambio de estado de un pedido.
 *
 * @typedef {Object} OrderStatusUpdate
 * @property {OrderStatus} status
 */

/**
 * Consulta enviada desde el formulario de contacto.
 *
 * @typedef {Object} ContactRequest
 * @property {string} name
 * @property {string} email
 * @property {string} comment
 */

/**
 * Confirmación de una consulta de contacto.
 *
 * @typedef {Object} ContactView
 * @property {number} id
 * @property {string} createdAt Fecha ISO 8601.
 * @property {ContactStatus} status
 */

/**
 * Cuerpo uniforme de error de la API.
 *
 * @typedef {Object} ApiError
 * @property {string} error
 */

export {};
