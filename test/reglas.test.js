import test from 'node:test';
import assert from 'node:assert/strict';
import { datos, mensajes } from '../src/datos.js';
import { bloqueos, enlaceWa, paraPublicar, textoPrecio } from '../src/reglas.js';

const completo = {
  ...datos, nombre: 'X', sitio: 'https://x.co', whatsapp: '573001234567', rnt: '1',
  tours: datos.tours.map((t) => ({ ...t, precio: 180000, por: 'persona', incluye: 'i' })),
};

test('sin cada dato obligatorio no se publica', () => {
  assert.deepEqual(bloqueos(completo), []);
  for (const k of ['nombre', 'sitio', 'whatsapp', 'rnt']) assert.equal(bloqueos({ ...completo, [k]: null }).length, 1, k);
  for (const w of ['+57 300', '3001234567', '+573001234567']) assert.equal(bloqueos({ ...completo, whatsapp: w }).length, 1, w);
});

test('los tres tours anunciados tienen que estar completos', () => {
  const [a, ...resto] = completo.tours;
  assert.equal(bloqueos({ ...completo, tours: resto }).length, 1);
  for (const k of ['precio', 'por', 'incluye']) assert.equal(bloqueos({ ...completo, tours: [{ ...a, [k]: null }, ...resto] }).length, 1, k);
  assert.equal(bloqueos({ ...completo, tours: [{ ...a, precio: '180.000' }, ...resto] }).length, 1);
  assert.equal(textoPrecio(a), '$180.000 por persona');
});

test('en público no sale nada pendiente', () => {
  const p = paraPublicar(completo);
  assert.ok(p.preguntas.every((x) => x.a && !x.falta));
});

test('cada entrada a WhatsApp lleva un mensaje distinto', () => {
  const todos = [...Object.values(mensajes), ...datos.tours.map((t) => t.mensaje)];
  assert.equal(new Set(todos).size, 10);
  for (const t of datos.tours) assert.ok(t.mensaje.endsWith('\nPersonas: \nFecha: '), t.id); // se completa al final, sin borrar nada
  assert.equal(new URL(enlaceWa('573001234567', todos[0])).searchParams.get('text'), todos[0]);
});
