import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { PASO, PLANTAS, PUNTOS_INICIALES, ajustar, avanzar, cosechar, leer, nuevo, quitar, sembrar } from "../sitio/huerto.js";
import { NIVELES } from "../sitio/programa.js";

const MIN = 60_000;
const listo = (id, f = 0) => { const p = PLANTAS.find((x) => x.id === id); return ["luz", "agua", "nutrientes"].reduce((h, c) => ajustar(h, f, c, p[c]), nuevo()); };
const correr = (h, desde, hasta) => { for (let t = desde + PASO; t <= hasta; t += PASO) h = avanzar(h, t); return h; };

test("con las condiciones ideales crece, da frutos y vuelve a darlos", () => {
  let h = sembrar(listo("lechuga"), 0, 0, "lechuga", 0).huerto;
  assert.equal(h.puntos, PUNTOS_INICIALES - 5);
  h = correr(h, 0, MIN);
  assert.deepEqual([h.celdas[0][0].etapa, h.celdas[0][0].frutos, h.celdas[0][0].salud], [1, false, 100]);
  h = correr(h, MIN, 3 * MIN);
  assert.deepEqual([h.celdas[0][0].etapa, h.celdas[0][0].frutos], [3, true]);
  h = cosechar(h, 0, 0);
  assert.deepEqual([h.puntos, h.cosechas, h.celdas[0][0].frutos], [PUNTOS_INICIALES + 5, 1, false]);
  assert.equal(cosechar(h, 0, 0), h);
  assert.equal(correr(h, 3 * MIN, 4 * MIN).celdas[0][0].frutos, true);
});

test("la salud baja la mitad de la diferencia en cada paso", () => {
  let h = sembrar(nuevo(), 1, 2, "lechuga", 0).huerto;
  h = avanzar(h, PASO);
  assert.equal(h.celdas[1][2].salud, 100 - (10 + 20 + 0) / 2);
  h = correr(h, PASO, 7 * PASO);
  assert.deepEqual([h.celdas[1][2].muerta, h.celdas[1][2].salud], [true, 0]);
  assert.equal(quitar(h, 1, 2).celdas[1][2], null);
});

test("no siembra sin puntos ni en una maceta ocupada", () => {
  const h = sembrar(nuevo(), 0, 0, "tomate", 0).huerto;
  assert.match(sembrar(h, 0, 0, "lechuga", 0).error, /ocupada/);
  assert.match(sembrar({ ...h, puntos: 3 }, 0, 1, "lechuga", 0).error, /suficientes puntos/);
});

test("guarda y recupera el huerto", () => {
  const h = sembrar(nuevo(), 4, 4, "cilantro", 5).huerto;
  assert.deepEqual(leer(JSON.stringify(h)), h);
  for (const malo of [null, "", "{}", "[1]", JSON.stringify({ ...h, celdas: [] }), JSON.stringify(h).replace("cilantro", "otra")]) assert.equal(leer(malo), null);
});

test("cada planta tiene imagen y compañera, y el programa cinco niveles", () => {
  for (const p of PLANTAS) {
    assert.ok(existsSync(new URL(`../sitio/img/${p.imagen}`, import.meta.url)));
    assert.equal(PLANTAS.filter((q) => q.luz === p.luz && q.agua === p.agua && q.nutrientes === p.nutrientes).length, 2);
  }
  assert.deepEqual(NIVELES.map((n) => n.temas.length), [4, 4, 4, 4, 4]);
});
