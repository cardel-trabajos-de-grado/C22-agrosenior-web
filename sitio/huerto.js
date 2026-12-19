// Reglas del huerto original (app/Huerto/page.tsx y src/huerto/huerto.service.ts), sin interfaz.
export const FILAS = 5, COLUMNAS = 5, PASO = 3000, ETAPA_FINAL = 3, PUNTOS_COSECHA = 10;
export const PUNTOS_INICIALES = 30;

// El original trae tres plantas genéricas en una migración. Estas seis y sus valores son de esta versión.
export const PLANTAS = [
  { id: "lechuga", nombre: "Lechuga", luz: 60, agua: 70, nutrientes: 50, precio: 5, minutos: 1, imagen: "Maceta-planta-3.png" },
  { id: "espinaca", nombre: "Espinaca", luz: 60, agua: 70, nutrientes: 50, precio: 5, minutos: 1, imagen: "Maceta-planta-3.png" },
  { id: "cilantro", nombre: "Cilantro", luz: 70, agua: 50, nutrientes: 40, precio: 4, minutos: 1, imagen: "Maceta-planta-2.png" },
  { id: "albahaca", nombre: "Albahaca", luz: 70, agua: 50, nutrientes: 40, precio: 4, minutos: 1, imagen: "Maceta-planta-2.png" },
  { id: "tomate", nombre: "Tomate", luz: 85, agua: 60, nutrientes: 75, precio: 8, minutos: 2, imagen: "Maceta-planta-1.png" },
  { id: "pimenton", nombre: "Pimentón", luz: 85, agua: 60, nutrientes: 75, precio: 8, minutos: 2, imagen: "Maceta-planta-1.png" },
];
export const planta = (id) => PLANTAS.find((p) => p.id === id);

export const nuevo = () => ({ puntos: PUNTOS_INICIALES, cosechas: 0, estantes: Array.from({ length: FILAS }, () => ({ luz: 50, agua: 50, nutrientes: 50 })), celdas: Array.from({ length: FILAS }, () => Array(COLUMNAS).fill(null)) });
const conCelda = (h, f, c, celda, resto = {}) => ({ ...h, ...resto, celdas: h.celdas.map((fila, i) => (i === f ? fila.map((x, j) => (j === c ? celda : x)) : fila)) });

/** Suma de las diferencias entre lo que da el estante y lo que pide la planta. */
export const diferencia = (p, e) => Math.abs(e.luz - p.luz) + Math.abs(e.agua - p.agua) + Math.abs(e.nutrientes - p.nutrientes);

export function sembrar(h, f, c, id, ahora) {
  const p = planta(id);
  if (!p || h.celdas[f][c]) return { huerto: h, error: "Esa maceta está ocupada." };
  if (h.puntos < p.precio) return { huerto: h, error: "No tienes suficientes puntos para esta planta." };
  return { huerto: conCelda(h, f, c, { planta: id, etapa: 0, salud: 100, cambio: ahora, frutos: false, muerta: false }, { puntos: h.puntos - p.precio }) };
}

export const quitar = (h, f, c) => conCelda(h, f, c, null);
export const ajustar = (h, f, control, valor) => ({ ...h, estantes: h.estantes.map((e, i) => (i === f ? { ...e, [control]: Math.min(100, Math.max(0, valor)) } : e)) });

export function cosechar(h, f, c) {
  const x = h.celdas[f][c];
  return x?.frutos && !x.muerta ? conCelda(h, f, c, { ...x, frutos: false }, { puntos: h.puntos + PUNTOS_COSECHA, cosechas: h.cosechas + 1 }) : h;
}

/** Un paso del original, cada tres segundos: primero la salud y después el crecimiento. */
export function avanzar(h, ahora) {
  return { ...h, celdas: h.celdas.map((fila, f) => fila.map((x) => {
    if (!x || x.muerta) return x;
    const p = planta(x.planta), salud = Math.max(0, x.salud - diferencia(p, h.estantes[f]) * 0.5);
    if (salud <= 0) return { ...x, salud: 0, etapa: 0, frutos: false, muerta: true };
    const etapas = Math.floor((ahora - x.cambio) / (p.minutos * 60_000));
    if (etapas <= 0) return { ...x, salud };
    const etapa = Math.min(ETAPA_FINAL, x.etapa + etapas);
    return { ...x, salud, etapa, cambio: ahora, frutos: etapa === ETAPA_FINAL };
  })) };
}

/** Recupera un huerto guardado, o devuelve null si no tiene la forma esperada. */
export function leer(texto) {
  try {
    const h = JSON.parse(texto), n = Number.isFinite;
    const bien = h && n(h.puntos) && n(h.cosechas) && h.estantes?.length === FILAS && h.estantes.every((e) => n(e.luz) && n(e.agua) && n(e.nutrientes))
      && h.celdas?.length === FILAS && h.celdas.every((f) => f?.length === COLUMNAS && f.every((x) => x === null || (planta(x.planta) && n(x.etapa) && n(x.salud) && n(x.cambio))));
    return bien ? h : null;
  } catch { return null; }
}
