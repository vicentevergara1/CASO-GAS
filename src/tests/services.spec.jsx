import { env } from "../config/env.js";
import {
  ApiError,
  clearAccessToken,
  getAccessToken,
  request,
  setAccessToken,
} from "../services/api.js";
import {
  login,
  logout,
  me,
  refreshSession,
  register,
} from "../services/auth.service.js";
import {
  createProduct,
  deleteProduct as deleteRealProduct,
  getProduct,
  listProducts,
  updateProduct,
} from "../services/adapters/real.js";
import {
  listMyOrders,
  listOrders,
  placeOrder,
} from "../services/adapters/orders.real.js";
import {
  changeUserActive,
  createAdminUser,
  listDrivers,
  listUsers,
  updateAdminUser,
} from "../services/adapters/users.real.js";
import {
  assignDelivery,
  getDeliveries,
  getMyDeliveries,
  getTracking,
  setDeliveryStatus,
  setDriverLocation,
} from "../services/dispatch.service.js";
import {
  sendContact as sendRealContact,
  listContactMessages as listRealContactMessages,
} from "../services/adapters/contact.real.js";
import {
  CONTACT_STORAGE_KEY,
  sendContact as sendMockContact,
  listContactMessages as listMockContactMessages,
} from "../services/adapters/contact.mock.js";
import {
  normalizeContactMessage,
  normalizeContactPage,
} from "../services/adapters/contactMapper.js";
import { normalizeProduct } from "../services/adapters/productMapper.js";
import { normalizeOrder } from "../services/adapters/orderMapper.js";
import { normalizeUser } from "../services/adapters/userMapper.js";
import { listUsers as listMockUsers } from "../services/adapters/users.mock.js";
import {
  ORDERS_STORAGE_KEY,
  listMyOrders as listMockOrders,
  placeOrder as placeMockOrder,
} from "../services/adapters/orders.mock.js";
import { PRODUCTS } from "../data/products.js";

const originalFetch = window.fetch;

function response(body, status = 200) {
  const text =
    body === null || body === undefined
      ? ""
      : typeof body === "string"
        ? body
        : JSON.stringify(body);
  return {
    status,
    ok: status >= 200 && status < 300,
    text: async () => text,
  };
}

function storage() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, value),
  };
}

describe("Servicios HTTP y adaptadores", () => {
  let fetchSpy;

  beforeEach(() => {
    fetchSpy = jasmine.createSpy("fetch");
    window.fetch = fetchSpy;
    clearAccessToken();
  });

  afterEach(() => {
    window.fetch = originalFetch;
    clearAccessToken();
    window.localStorage.clear();
  });

  it("45. request construye la URL, adjunta credenciales y token", async () => {
    setAccessToken("token-123");
    fetchSpy.and.resolveTo(response({ ok: true }));

    await expectAsync(request("/products")).toBeResolvedTo({ ok: true });

    const [url, options] = fetchSpy.calls.mostRecent().args;
    expect(url).toBe(`${env.apiUrl}/api/v1/products`);
    expect(options.credentials).toBe("include");
    expect(options.headers.Authorization).toBe("Bearer token-123");
    expect(options.headers.Accept).toBe("application/json");
    expect(getAccessToken()).toBe("token-123");
  });

  it("46. request serializa JSON, acepta 204 y preserva URLs absolutas", async () => {
    fetchSpy.and.resolveTo(response(null, 204));

    await expectAsync(
      request("https://api.test/health", {
        method: "POST",
        body: { ping: true },
        headers: { "X-Test": "1" },
      }),
    ).toBeResolvedTo(null);

    const [url, options] = fetchSpy.calls.mostRecent().args;
    expect(url).toBe("https://api.test/health");
    expect(options.method).toBe("POST");
    expect(options.body).toBe('{"ping":true}');
    expect(options.headers["Content-Type"]).toBe("application/json");
    expect(options.headers["X-Test"]).toBe("1");
  });

  it("47. request convierte errores HTTP en ApiError", async () => {
    fetchSpy.and.resolveTo(response({ error: "No autorizado" }, 401));

    try {
      await request("/admin/users");
      fail("La petición debía fallar.");
    } catch (reason) {
      expect(reason instanceof ApiError).toBeTrue();
      expect(reason.status).toBe(401);
      expect(reason.code).toBe("UNAUTHORIZED");
      expect(reason.message).toBe("No autorizado");
    }
  });

  it("48. request genera mensajes para errores sin JSON y respuestas de texto", async () => {
    fetchSpy.and.resolveTo(response("texto plano"));
    await expectAsync(request("/texto")).toBeResolvedTo("texto plano");

    fetchSpy.and.resolveTo(response("", 500));
    try {
      await request("/falla");
      fail("La petición debía fallar.");
    } catch (reason) {
      expect(reason.code).toBe("HTTP_ERROR");
      expect(reason.message).toContain("500");
    }
  });

  it("49. request distingue timeout, cancelación y error de red", async () => {
    fetchSpy.and.callFake((_url, options) => {
      return new Promise((_resolve, reject) => {
        options.signal.addEventListener("abort", () => {
          reject(new DOMException("Aborted", "AbortError"));
        });
      });
    });

    try {
      await request("/lento", { timeout: 5 });
      fail("La petición debía expirar.");
    } catch (reason) {
      expect(reason.code).toBe("TIMEOUT");
    }

    const controller = new AbortController();
    const pending = request("/cancelado", { signal: controller.signal });
    controller.abort();
    try {
      await pending;
      fail("La petición debía cancelarse.");
    } catch (reason) {
      expect(reason.code).toBe("ABORTED");
    }

    fetchSpy.and.rejectWith(new TypeError("offline"));
    try {
      await request("/red");
      fail("La petición debía fallar.");
    } catch (reason) {
      expect(reason.code).toBe("NETWORK_ERROR");
    }
  });

  it("50. auth.service aplica y limpia la sesión", async () => {
    fetchSpy.and.resolveTo(
      response({
        accessToken: "access-login",
        user: { id: 1, name: "Ana", email: "ana@gmail.com", role: "CLIENTE" },
      }),
    );
    const session = await login({
      email: "ana@gmail.com",
      password: "clave123",
    });
    expect(session.accessToken).toBe("access-login");
    expect(getAccessToken()).toBe("access-login");

    fetchSpy.and.resolveTo(
      response({
        accessToken: "access-register",
        user: { id: 2, role: "CLIENTE" },
      }),
    );
    await register({
      firstName: "Ana",
      lastName: "",
      email: "ana@gmail.com",
      password: "clave123",
    });
    expect(getAccessToken()).toBe("access-register");

    fetchSpy.and.resolveTo(response({ id: 2 }));
    await expectAsync(me()).toBeResolvedTo({ id: 2 });
    expect(fetchSpy.calls.mostRecent().args[0]).toBe(
      `${env.apiUrl}/api/v1/auth/me`,
    );
  });

  it("51. refreshSession es singleton y limpia el token al fallar", async () => {
    let resolveFetch;
    fetchSpy.and.callFake(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        }),
    );

    const first = refreshSession();
    const second = refreshSession();
    expect(first).toBe(second);
    resolveFetch(
      response({
        accessToken: "access-refresh",
        user: { id: 1, role: "ADMIN" },
      }),
    );
    await first;
    expect(fetchSpy.calls.count()).toBe(1);
    expect(getAccessToken()).toBe("access-refresh");

    fetchSpy.and.resolveTo(response({ error: "Sesión expirada" }, 401));
    await expectAsync(refreshSession()).toBeRejected();
    expect(getAccessToken()).toBeNull();
  });

  it("52. logout limpia el token incluso si la petición falla", async () => {
    setAccessToken("token-para-limpiar");
    fetchSpy.and.rejectWith(new TypeError("offline"));

    await expectAsync(logout()).toBeRejected();
    expect(getAccessToken()).toBeNull();
  });

  it("53. los adaptadores reales envían el payload normalizado", async () => {
    fetchSpy.and.resolveTo(
      response({
        id: "p-1",
        name: "Cilindro",
        category: "Cilindros",
        price: "6500",
        stock: "8",
        image: "5kg.png",
        description: "Descripción",
        featured: true,
      }),
    );

    const product = await createProduct({
      code: " CIL-5 ",
      criticalStock: "4",
      name: "  Cilindro  ",
      category: "Cilindros",
      price: "6500",
      stock: "8",
      image: "5kg.png",
      description: "  Descripción  ",
      featured: 1,
    });
    expect(product.price).toBe(6500);
    expect(product.stock).toBe(8);
    const [, options] = fetchSpy.calls.mostRecent().args;
    expect(JSON.parse(options.body)).toEqual(
      jasmine.objectContaining({
        code: "CIL-5",
        criticalStock: 4,
        name: "Cilindro",
        price: 6500,
        stock: 8,
        description: "Descripción",
        featured: true,
      }),
    );

    fetchSpy.and.resolveTo(response({ ...product, name: "Editado" }));
    const edited = await updateProduct("p-1", product);
    expect(edited.name).toBe("Editado");
    expect(fetchSpy.calls.mostRecent().args[0]).toContain("/products/p-1");

    fetchSpy.and.resolveTo(response(null, 204));
    await expectAsync(deleteRealProduct("p-1")).toBeResolved();
    expect(fetchSpy.calls.mostRecent().args[1].method).toBe("DELETE");
  });

  it("54. los adaptadores reales listan y normalizan productos, pedidos y usuarios", async () => {
    fetchSpy.and.resolveTo(
      response([
        {
          id: "p-1",
          name: "Cilindro",
          category: "Cilindros",
          price: 6500,
          stock: 4,
        },
      ]),
    );
    const products = await listProducts();
    expect(products[0].code).toBe("P-1");
    expect(products[0].criticalStock).toBe(5);

    fetchSpy.and.resolveTo(
      response({ id: "p-1", name: "Cilindro", category: "Cilindros" }),
    );
    const detail = await getProduct("p 1");
    expect(detail.name).toBe("Cilindro");
    expect(fetchSpy.calls.mostRecent().args[0]).toContain("/products/p%201");

    fetchSpy.and.resolveTo(
      response({ id: 9, total: 13000, status: "PENDIENTE", items: [] }),
    );
    const order = await placeOrder({
      items: [{ id: "p-1", qty: 2 }],
      name: "Ana",
    });
    expect(order.id).toBe(9);
    expect(order.total).toBe(13000);

    fetchSpy.and.resolveTo(response([{ id: 3, total: 500, items: [] }]));
    const orders = await listMyOrders();
    expect(orders[0].id).toBe(3);

    fetchSpy.and.resolveTo(
      response([{ id: 1, name: "Admin", email: "a@b.cl", role: "ADMIN" }]),
    );
    const users = await listUsers();
    expect(users[0].role).toBe("ADMIN");
  });

  it("envía el JWT a despachos y omite las cookies de sesión", async () => {
    setAccessToken("token-prueba");
    fetchSpy.and.resolveTo(response({ id: 5, status: "ASIGNADO" }));
    await getDeliveries();
    await getMyDeliveries();
    await getTracking(22);
    await assignDelivery({
      orderId: 22,
      driverEmail: "repartidor@gmail.com",
      latitude: 0,
      longitude: 0,
    });
    await setDriverLocation(5, { latitude: 0, longitude: 0 });
    await setDeliveryStatus(5, { status: "ENTREGADO", paymentConfirmed: true });
    const calls = fetchSpy.calls.allArgs();
    expect(calls.map(([url]) => url.replace(env.dispatchUrl, ""))).toEqual([
      "/api/v1/deliveries",
      "/api/v1/deliveries/mine",
      "/api/v1/deliveries/order/22",
      "/api/v1/deliveries/assign",
      "/api/v1/deliveries/5/location",
      "/api/v1/deliveries/5/status",
    ]);
    expect(calls.map(([, options]) => options.method)).toEqual([
      "GET",
      "GET",
      "GET",
      "POST",
      "PATCH",
      "PATCH",
    ]);
    expect(
      calls.every(
        ([, options]) =>
          options.credentials === "omit" &&
          options.headers.Authorization === "Bearer token-prueba",
      ),
    ).toBeTrue();
  });

  it("conserva datos del usuario al crear, editar y activar cuentas y consulta repartidores", async () => {
    const user = {
      id: 9,
      firstName: "Ana",
      lastName: "Rojas",
      role: "REPARTIDOR",
      enabled: false,
    };
    fetchSpy.and.resolveTo(response(user));
    expect((await createAdminUser(user)).name).toBe("Ana Rojas");
    expect(fetchSpy.calls.mostRecent().args[1].method).toBe("POST");
    expect((await updateAdminUser(9, user)).firstName).toBe("Ana");
    expect(fetchSpy.calls.mostRecent().args[1].method).toBe("PUT");
    expect((await changeUserActive(9, false)).enabled).toBeFalse();
    expect(fetchSpy.calls.mostRecent().args[0]).toContain(
      "/admin/users/9/active",
    );
    expect(JSON.parse(fetchSpy.calls.mostRecent().args[1].body)).toEqual({
      enabled: false,
    });

    fetchSpy.and.resolveTo(response([user]));
    expect(await listDrivers()).toEqual([user]);
    expect(fetchSpy.calls.mostRecent().args[0]).toContain("/staff/drivers");
    fetchSpy.and.resolveTo(response([{ id: 2, items: [], total: 2500 }]));
    expect((await listOrders())[0].total).toBe(2500);
    expect(fetchSpy.calls.mostRecent().args[0]).toBe(
      env.apiUrl + "/api/v1/orders",
    );
  });

  it("55. los mappers cubren campos faltantes y valores inválidos", () => {
    const product = normalizeProduct({
      id: "cilindro-5kg",
      category: "Cilindros Rápidos",
      price: "no-numérico",
      stock: undefined,
    });
    expect(product.code).toBe("CILINDRO-5KG");
    expect(product.categoryAnchor).toBe("cilindros-rapidos");
    expect(product.price).toBe(0);
    expect(product.stock).toBe(0);
    expect(product.criticalStock).toBe(5);
    expect(product.featured).toBeFalse();

    const order = normalizeOrder({ id: "4", total: "x", items: null });
    expect(order.id).toBe(4);
    expect(order.paymentMethod).toBe("transfer");
    expect(order.status).toBe("PENDIENTE");
    expect(order.total).toBe(0);
    expect(order.items).toEqual([]);

    const user = normalizeUser({});
    expect(user).toEqual({ id: 0, name: "", email: "", role: "" });
  });

  it("56. el adaptador mock de usuarios devuelve los roles demo", async () => {
    const users = await listMockUsers();
    expect(users.length).toBe(3);
    expect(users.map((user) => user.role)).toEqual([
      "ADMIN",
      "VENDEDOR",
      "CLIENTE",
    ]);
  });

  it("57. orders.mock rechaza carritos y cantidades inválidas", async () => {
    await expectAsync(placeMockOrder({ items: [] })).toBeRejectedWithError(
      /carrito está vacío/,
    );
    await expectAsync(
      placeMockOrder({ items: [{ id: "", qty: 1 }] }),
    ).toBeRejectedWithError(/cantidad entre 1 y 50/);
    await expectAsync(
      placeMockOrder({ items: [{ id: "p-1", qty: 51 }] }),
    ).toBeRejectedWithError(/cantidad entre 1 y 50/);
    await expectAsync(
      placeMockOrder({ items: [{ id: "no-existe", qty: 1 }] }),
    ).toBeRejectedWithError(/ya no está disponible/);
  });

  it("58. orders.mock suma duplicados, guarda el pedido y ordena el historial", async () => {
    const store = storage();
    const product = { ...PRODUCTS[0], stock: 10 };
    const order = await placeMockOrder(
      {
        items: [
          { id: product.id, qty: 2 },
          { id: product.id, qty: 1 },
        ],
        name: "Ana",
        phone: "+56912345678",
        email: "ana@gmail.com",
        address: "Calle 1",
        commune: "Maipú",
        paymentMethod: "cash",
      },
      { storage: store, products: [product] },
    );
    expect(order.total).toBe(19500);
    expect(store.getItem(ORDERS_STORAGE_KEY)).toContain('"quantity":3');

    const orders = await listMockOrders({ storage: store });
    expect(orders.length).toBe(1);
    expect(orders[0].id).toBe(1);
  });

  it("60. el adaptador real de contacto envía el payload y lista la bandeja admin", async () => {
    fetchSpy.and.resolveTo(
      response({
        id: 7,
        createdAt: "2026-12-08T03:00:00Z",
        status: "NUEVO",
      }),
    );

    const created = await sendRealContact({
      name: "  Ana Pérez  ",
      email: "  ANA@GMAIL.COM ",
      comment: "  Consulta por cilindro  ",
    });
    expect(created.id).toBe(7);
    const [url, options] = fetchSpy.calls.mostRecent().args;
    expect(url).toBe(`${env.apiUrl}/api/v1/contact`);
    expect(options.method).toBe("POST");
    expect(JSON.parse(options.body)).toEqual({
      name: "Ana Pérez",
      email: "ana@gmail.com",
      comment: "Consulta por cilindro",
    });

    fetchSpy.and.resolveTo(
      response({
        content: [
          {
            id: 7,
            name: "Ana Pérez",
            email: "ana@gmail.com",
            comment: "Consulta por cilindro",
            createdAt: "2026-12-08T03:00:00Z",
            status: "NUEVO",
          },
        ],
        number: 0,
        size: 20,
        totalElements: 1,
        totalPages: 1,
      }),
    );
    const page = await listRealContactMessages({ page: 0, size: 20 });
    expect(fetchSpy.calls.mostRecent().args[0]).toBe(
      `${env.apiUrl}/api/v1/admin/contact?page=0&size=20`,
    );
    expect(page.content[0].email).toBe("ana@gmail.com");
    expect(page.totalPages).toBe(1);
  });

  it("61. el adaptador mock de contacto guarda, pagina y normaliza mensajes incompletos", async () => {
    window.localStorage.clear();
    const created = await sendMockContact({
      name: "  Ana  ",
      email: "ANA@GMAIL.COM",
      comment: "  Hola  ",
    });
    expect(created.id).toBe(1);
    expect(created.email).toBe("ana@gmail.com");

    await sendMockContact({
      name: "Luis",
      email: "luis@gmail.com",
      comment: "Segundo mensaje",
    });
    expect(window.localStorage.getItem(CONTACT_STORAGE_KEY)).toContain("Luis");

    const page = await listMockContactMessages({ page: 0, size: 1 });
    expect(page.content.length).toBe(1);
    expect(page.totalElements).toBe(2);
    expect(page.totalPages).toBe(2);

    expect(normalizeContactMessage()).toEqual({
      id: 0,
      name: "",
      email: "",
      comment: "",
      createdAt: "",
      status: "NUEVO",
    });
    expect(normalizeContactPage()).toEqual({
      content: [],
      page: 0,
      size: 0,
      totalElements: 0,
      totalPages: 0,
    });
  });

  it("59. orders.mock falla si el almacenamiento no puede guardar", async () => {
    const brokenStorage = {
      getItem: () => null,
      setItem: () => {
        throw new Error("sin espacio");
      },
    };
    await expectAsync(
      placeMockOrder(
        {
          items: [{ id: PRODUCTS[0].id, qty: 1 }],
          name: "Ana",
          phone: "+56912345678",
          email: "ana@gmail.com",
          address: "Calle 1",
          commune: "Maipú",
          paymentMethod: "cash",
        },
        { storage: brokenStorage, products: [PRODUCTS[0]] },
      ),
    ).toBeRejectedWithError(/guardar el stock/);
  });
});
