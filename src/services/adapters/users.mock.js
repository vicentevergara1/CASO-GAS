const DEMO_USERS = [
  { id: 1, name: "Administrador", email: "admin@duoc.cl", role: "ADMIN" },
  { id: 2, name: "Vendedor", email: "vendedor@duoc.cl", role: "VENDEDOR" },
  { id: 3, name: "Cliente Demo", email: "cliente@gmail.com", role: "CLIENTE" },
];

export async function listUsers() {
  return DEMO_USERS.map((user) => ({ ...user }));
}
