import assert from 'node:assert/strict';
import test from 'node:test';
import { availableQuantity, permittedQuantity } from '../src/utils/stock.js';
import { readCart } from '../src/data/cartStorage.js';

const storageWith = (cart) => ({ getItem: () => JSON.stringify(cart) });
const products = [
  { id: 'p1', stock: 3 },
  { id: 'p2', stock: 0 },
  { id: 'p3', stock: 120 },
];

test('un artículo sin stock disponible no puede agregarse', () => {
  assert.equal(availableQuantity(products[1]), 0);
  assert.equal(permittedQuantity(1, products[1]), 0);
});

test('el stock real limita la cantidad de cada producto', () => {
  assert.equal(permittedQuantity(10, products[0]), 3);
  assert.equal(permittedQuantity(2, products[0]), 2);
});

test('la API permite hasta 50 unidades por línea de pedido', () => {
  assert.equal(availableQuantity(products[2]), 50);
  assert.equal(permittedQuantity(90, products[2]), 50);
});

test('el almacenamiento recupera el carrito respetando stock actual', () => {
  const cart = readCart(products, storageWith([
    { id: 'p1', qty: 8 },
    { id: 'p2', qty: 3 },
    { id: 'p3', qty: 60 },
  ]));
  assert.deepEqual(cart, [{ id: 'p1', qty: 3 }, { id: 'p3', qty: 50 }]);
});

test('cantidades inválidas no pueden almacenarse como cantidades válidas', () => {
  assert.deepEqual(readCart(products, storageWith([
    { id: 'p1', qty: -1 }, { id: 'p1', qty: 1.5 }, { id: 'inexistente', qty: 2 },
  ])), []);
});

test('datos de stock inválidos no se interpretan como existencia', () => {
  assert.equal(availableQuantity({ stock: 'desconocido' }), 0);
  assert.equal(availableQuantity({ stock: -10 }), 0);
  assert.equal(permittedQuantity(Number.POSITIVE_INFINITY, products[0]), 0);
});
