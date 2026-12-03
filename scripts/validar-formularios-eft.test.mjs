import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { validateAccountForm } from '../src/validation/accountValidation.js';
import { validateProductForm } from '../src/validation/productValidation.js';
import { validateCheckoutForm } from '../src/validation/checkoutValidation.js';

const account = { mode: 'register', name: 'Ana Pérez', email: 'ana@gmail.com', password: 'ejemplo1234' };
const product = { name: 'Cilindro 15 kg', category: 'Cilindros', price: '12000', stock: '8', image: '15kg.png', description: 'Producto disponible' };
const delivery = { name: 'Ana Pérez', phone: '+56 9 5555 1234', email: 'ana@gmail.com', address: 'Calle central 120', commune: 'Chillán' };

test('registro acepta datos compatibles con el backend', () => assert.equal(validateAccountForm(account), ''));
test('registro exige nombre completo', () => assert.match(validateAccountForm({ ...account, name: 'A' }), /nombre/i));
test('registro limita longitud del nombre', () => assert.match(validateAccountForm({ ...account, name: 'A'.repeat(51) }), /50/));
test('registro rechaza correo inválido', () => assert.match(validateAccountForm({ ...account, email: 'no-es-email' }), /correo/i));
test('registro limita longitud del correo', () => assert.match(validateAccountForm({ ...account, email: `${'a'.repeat(100)}@gmail.com` }), /100/));
test('registro exige mínimo ocho caracteres en contraseña', () => assert.match(validateAccountForm({ ...account, password: '1234567' }), /8 y 72/));
test('login permite contraseñas existentes sin cambiar reglas del backend', () => assert.equal(validateAccountForm({ mode: 'login', email: 'admin@empresa.cl', password: 'clave' }), ''));
test('producto acepta precio y stock enteros válidos', () => assert.equal(validateProductForm(product, ['Cilindros']), ''));
test('producto rechaza nombre demasiado largo', () => assert.match(validateProductForm({ ...product, name: 'X'.repeat(101) }, ['Cilindros']), /100/));
test('producto rechaza categoría ajena al backend', () => assert.match(validateProductForm({ ...product, category: 'Otra' }, ['Cilindros']), /categoría/));
test('producto rechaza precio cero porque backend exige mínimo 1', () => assert.match(validateProductForm({ ...product, price: '0' }), /precio/));
test('producto rechaza precio decimal porque backend recibe Integer', () => assert.match(validateProductForm({ ...product, price: '1.5' }), /precio/));
test('producto admite stock cero y rechaza stock decimal', () => {
  assert.equal(validateProductForm({ ...product, stock: '0' }), '');
  assert.match(validateProductForm({ ...product, stock: '1.5' }), /stock/);
});
test('pedido acepta datos de entrega válidos', () => assert.equal(validateCheckoutForm(delivery), ''));
test('pedido rechaza teléfono muy corto', () => assert.match(validateCheckoutForm({ ...delivery, phone: '1234' }), /teléfono/));
test('pedido rechaza comuna excesivamente larga', () => assert.match(validateCheckoutForm({ ...delivery, commune: 'C'.repeat(101) }), /comuna/));
test('video informativo existe y está referenciado en React', () => {
  assert.ok(existsSync(new URL('../public/assets/video/guia-pedido.mp4', import.meta.url)));
  assert.match(readFileSync(new URL('../src/components/HowToOrderVideo.jsx', import.meta.url),'utf-8'), /<video/);
  assert.match(readFileSync(new URL('../src/pages/StoreHome.jsx', import.meta.url),'utf-8'), /HowToOrderVideo/);
});
