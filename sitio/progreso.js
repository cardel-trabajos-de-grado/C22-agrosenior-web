// Reglas de experiencia del original: cuestionario.service.ts, users.service.ts y actividades.service.ts.
import { ACTIVIDADES, LECCIONES } from "./contenido.js";
export const EXP_NIVEL = 100, EXP_ACIERTO = 10, MINIMO = 60;

export const sinProgreso = () => ({ exp: 0, aprobadas: [], actividades: [], gusta: [], mensajes: [], respuestas: [] });
export const nivel = (p) => ({ numero: 1 + Math.floor(p.exp / EXP_NIVEL), avance: p.exp % EXP_NIVEL });

export function completar(p, id) {
  const a = ACTIVIDADES.find((x) => x.id === id);
  return !a || p.actividades.includes(id) ? p : { ...p, exp: p.exp + a.exp, actividades: [...p.actividades, id] };
}
export const suceso = (p, evento) => ACTIVIDADES.filter((a) => a.evento === evento).reduce((q, a) => completar(q, a.id), p);

/** Se aprueba con 60 %, y cada acierto vale diez de experiencia una sola vez por lección. */
export function terminar(p, id, aciertos, total) {
  const aprobado = (100 * aciertos) / total >= MINIMO, nuevo = aprobado && !p.aprobadas.includes(id);
  return { aprobado, nuevo, progreso: nuevo ? suceso({ ...p, exp: p.exp + aciertos * EXP_ACIERTO, aprobadas: [...p.aprobadas, id] }, "cuestionario") : p };
}

export const publicar = (p, titulo, texto, id) => suceso({ ...p, mensajes: [{ id, titulo, texto }, ...p.mensajes] }, "mensaje");
export const responder = (p, en, texto, id) => suceso({ ...p, respuestas: [...p.respuestas, { id, en, texto }] }, "mensaje");
export const borrar = (p, id) => ({ ...p, mensajes: p.mensajes.filter((m) => m.id !== id), respuestas: p.respuestas.filter((r) => r.id !== id && r.en !== id), gusta: p.gusta.filter((g) => g !== id) });
export const gustar = (p, id) => ({ ...p, gusta: p.gusta.includes(id) ? p.gusta.filter((g) => g !== id) : [...p.gusta, id] });

/** Recupera el progreso guardado y descarta lo que no reconoce. */
export function leerProgreso(texto) {
  try {
    const d = JSON.parse(texto), l = (x, sirve) => (Array.isArray(x) ? x.filter(sirve) : []), s = (x) => typeof x === "string";
    if (!d || !Number.isFinite(d.exp) || d.exp < 0) return null;
    return { exp: d.exp, aprobadas: l(d.aprobadas, (i) => LECCIONES.some((x) => x.id === i)), actividades: l(d.actividades, (i) => ACTIVIDADES.some((x) => x.id === i)), gusta: l(d.gusta, s),
      mensajes: l(d.mensajes, (m) => m && s(m.id) && s(m.titulo) && s(m.texto)), respuestas: l(d.respuestas, (r) => r && s(r.id) && s(r.en) && s(r.texto)) };
  } catch { return null; }
}
