import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { ACTIVIDADES, INSIGNIAS, LECCIONES, MENSAJES, NIVELES } from "../sitio/contenido.js";
import { borrar, completar, gustar, leerProgreso, nivel, publicar, responder, sinProgreso, suceso, terminar } from "../sitio/progreso.js";

test("el contenido está completo", () => {
  assert.deepEqual(NIVELES.map((n) => n.temas.length), [4, 4, 4, 4, 4]);
  for (const l of LECCIONES) {
    assert.equal(l.fichas.length, 3);
    assert.equal(l.preguntas.length, 3);
    for (const q of l.preguntas) assert.ok(q.length === 4 && new Set(q).size === 4 && q.every((x) => x.trim()), l.id);
  }
  const ids = [...ACTIVIDADES, ...MENSAJES, ...MENSAJES.flatMap((m) => m.respuestas)].map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const i of INSIGNIAS) assert.ok(existsSync(new URL(`../sitio/img/${i.imagen}`, import.meta.url)));
});

test("aprueba con 60 % y da la experiencia una sola vez", () => {
  const a = terminar(sinProgreso(), "1.1", 1, 3);
  assert.deepEqual([a.aprobado, a.progreso.exp], [false, 0]);
  const b = terminar(sinProgreso(), "1.1", 2, 3);
  assert.deepEqual([b.aprobado, b.nuevo, b.progreso.exp, b.progreso.actividades], [true, true, 20 + 10, ["cuestionario"]]);
  const c = terminar(b.progreso, "1.1", 3, 3);
  assert.deepEqual([c.aprobado, c.nuevo, c.progreso.exp], [true, false, 30]);
});

test("cada cien de experiencia sube un nivel", () => {
  let p = sinProgreso();
  for (const l of LECCIONES) p = terminar(p, l.id, 3, 3).progreso;
  for (const a of ACTIVIDADES) p = completar(p, a.id);
  assert.equal(p.exp, 20 * 30 + 110);
  assert.deepEqual(nivel(p), { numero: 8, avance: 10 });
  assert.ok(INSIGNIAS.every((i) => i.cumple(p)) && INSIGNIAS.every((i) => !i.cumple(sinProgreso())));
  assert.equal(completar(p, "germinar"), p);
});

test("la comunidad publica, responde y borra con sus respuestas", () => {
  let p = responder(publicar(sinProgreso(), "Hola", "Texto", "a"), "a", "Sí", "b");
  assert.equal(p.exp, 10);
  p = gustar(p, "a");
  assert.deepEqual(gustar(p, "a").gusta, []);
  p = borrar(p, "a");
  assert.deepEqual([p.mensajes, p.respuestas, p.gusta], [[], [], []]);
});

test("recupera el progreso y descarta lo desconocido", () => {
  const p = suceso(publicar(sinProgreso(), "a", "b", "c"), "cosecha");
  assert.deepEqual(leerProgreso(JSON.stringify(p)), p);
  assert.deepEqual(leerProgreso('{"exp":5,"aprobadas":["9.9"],"mensajes":[null,{}]}'), { ...sinProgreso(), exp: 5 });
  for (const malo of [null, "x", "{}", '{"exp":-1}']) assert.equal(leerProgreso(malo), null);
});
