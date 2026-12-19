// Lecciones, actividades, comunidad y progreso.
import { $, callar, confirmar, crear, enfocar, escuchar } from "./comun.js";
import { ACTIVIDADES, INSIGNIAS, LECCIONES, MENSAJES, NIVELES } from "./contenido.js";
import { EXP_ACIERTO, EXP_NIVEL, borrar, completar, gustar, leerProgreso, nivel, publicar, responder, sinProgreso, suceso, terminar } from "./progreso.js";

const CLAVE = "agrosenior-progreso";
let progreso = null;
try { progreso = leerProgreso(localStorage.getItem(CLAVE)); } catch { /* Sin permiso para guardar, dura hasta cerrar la página. */ }
progreso ??= sinProgreso();
function guardar(p) { progreso = p; try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch { /* Igual que arriba. */ } }
export const alCosechar = () => guardar(suceso(progreso, "cosecha"));
const boton = (texto, onclick, className = "") => crear("button", { type: "button", className, onclick }, texto);
const barajar = (l) => { const r = [...l]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const nuevoId = () => `m${Date.now()}${Math.random().toString(36).slice(2, 6)}`;

// ------------------------------------------------------------ Aprende
export function pintarAprende() {
  callar();
  $("aprende").replaceChildren(crear("h2", {}, "Aprende"), crear("p", {}, `Veinte lecciones cortas en cinco niveles. Has aprobado ${progreso.aprobadas.length}.`), ...NIVELES.map((n, i) => crear("article", { className: "nivel" }, crear("h3", {}, `Nivel ${i + 1}. ${n.nombre}`), crear("p", { className: "datos" }, n.objetivo),
    crear("div", { className: "lecciones" }, ...LECCIONES.filter((l) => l.nivel === i + 1).map((l) => crear("button", { type: "button", className: "leccion", onclick: () => abrirLeccion(l) }, crear("strong", {}, l.titulo), crear("span", {}, l.resumen), ...(progreso.aprobadas.includes(l.id) ? [crear("em", {}, "Aprobada")] : [])))))));
}
const volver = () => boton("Volver a las lecciones", () => { pintarAprende(); enfocar($("aprende").querySelector("h2")); });
function abrirLeccion(l) {
  callar();
  const titulo = crear("h2", {}, l.titulo);
  $("aprende").replaceChildren(volver(), titulo, ...l.fichas.map(([t, x]) => crear("article", { className: "nivel" }, crear("h3", {}, t), crear("p", {}, x), escuchar(() => [t, x]))), boton("Responder el cuestionario", () => preguntar(l, 0, 0), "principal"));
  enfocar(titulo);
  scrollTo(0, 0);
}
function preguntar(l, i, aciertos) {
  callar();
  const [texto, ...opciones] = l.preguntas[i], mezcla = barajar(opciones), titulo = crear("h3", {}, texto), cierre = crear("div", { role: "status" });
  const botones = mezcla.map((o) => boton(o, (e) => {
    const bien = o === opciones[0], total = aciertos + bien, ultima = i + 1 === l.preguntas.length;
    botones.forEach((b) => { b.disabled = true; if (b.textContent === opciones[0]) b.classList.add("bien"); });
    if (!bien) e.currentTarget.classList.add("mal");
    const sigue = boton(ultima ? "Ver el resultado" : "Siguiente", () => (ultima ? resultado(l, total) : preguntar(l, i + 1, total)), "principal");
    cierre.append(crear("p", {}, bien ? "Muy bien, es correcta." : `La respuesta es: ${opciones[0]}.`), sigue);
    sigue.focus();
  }, "opcion"));
  $("aprende").replaceChildren(volver(), crear("h2", {}, l.titulo), crear("article", { className: "nivel" }, crear("p", { className: "datos" }, `Pregunta ${i + 1} de ${l.preguntas.length}`), titulo, ...botones, escuchar(() => [texto, ...mezcla]), cierre));
  enfocar(titulo);
}
function resultado(l, aciertos) {
  callar();
  const total = l.preguntas.length, r = terminar(progreso, l.id, aciertos, total), titulo = crear("h3", {}, `${aciertos} de ${total} correctas`), siguiente = LECCIONES[LECCIONES.indexOf(l) + 1];
  guardar(r.progreso);
  $("aprende").replaceChildren(volver(), crear("h2", {}, l.titulo), crear("article", { className: "nivel" }, titulo,
    crear("p", {}, r.nuevo ? `Aprobaste la lección y ganaste ${aciertos * EXP_ACIERTO} de experiencia.` : r.aprobado ? "Aprobaste otra vez. La experiencia de esta lección ya la tenías." : "Para aprobar se necesitan dos respuestas correctas. Repasa la lección e intenta de nuevo."),
    r.aprobado && siguiente ? boton(`Seguir con: ${siguiente.titulo}`, () => abrirLeccion(siguiente), "principal") : boton("Repasar la lección", () => abrirLeccion(l), r.aprobado ? "" : "principal")));
  enfocar(titulo);
}

// ------------------------------------------------------------ Actividades
export function pintarActividades() {
  const filtro = $("filtro").value, lista = ACTIVIDADES.filter((a) => !filtro || (filtro === "hechas") === progreso.actividades.includes(a.id));
  $("lista-actividades").replaceChildren(...(lista.length ? lista.map((a) => {
    const hecha = progreso.actividades.includes(a.id);
    return crear("article", { className: "nivel" }, crear("h3", {}, a.titulo), crear("p", {}, a.texto), crear("p", { className: "datos" }, `${a.evento ? "En esta página" : "En casa"}, nivel sugerido ${a.nivel}, ${a.exp} de experiencia.`), crear("div", { className: "fila" },
      hecha ? crear("strong", {}, "Completada") : a.evento ? crear("span", { className: "datos" }, "Se marca sola cuando la haces.") : boton("Ya la hice", () => { guardar(completar(progreso, a.id)); $("aviso-actividades").textContent = `Completaste "${a.titulo}" y ganaste ${a.exp} de experiencia.`; pintarActividades(); enfocar($("aviso-actividades")); }, "principal"),
      escuchar(() => [a.titulo, a.texto])));
  }) : [crear("p", {}, "No hay actividades en esta lista.")]));
}
$("filtro").onchange = () => { callar(); $("aviso-actividades").textContent = ""; pintarActividades(); };

// ------------------------------------------------------------ Comunidad
const gusta = (id, base) => { const si = progreso.gusta.includes(id), b = boton(`Me gusta, ${base + si}`, () => { guardar(gustar(progreso, id)); pintarComunidad(); document.querySelector(`[data-gusta="${id}"]`).focus(); }); b.dataset.gusta = id; b.setAttribute("aria-pressed", si); return b; };
const quitar = (id) => confirmar(crear("button", { type: "button" }, "Borrar"), "Sí, borrar", () => { guardar(borrar(progreso, id)); pintarComunidad(); enfocar($("t-comunidad")); });
function pintarComunidad() {
  callar();
  const todos = [...progreso.mensajes.map((m) => ({ ...m, autor: "Tú", gusta: 0, respuestas: [], propio: true })), ...MENSAJES];
  $("mensajes").replaceChildren(...todos.map((m) => {
    const caja = crear("textarea", { rows: 2, maxLength: 500, required: true }), respuestas = [...m.respuestas, ...progreso.respuestas.filter((r) => r.en === m.id).map((r) => ({ ...r, autor: "Tú", propio: true }))];
    const forma = crear("form", {}, crear("label", {}, "Tu respuesta ", caja), crear("button", { type: "submit" }, "Responder"));
    forma.onsubmit = (e) => { e.preventDefault(); const x = caja.value.trim(); if (!x) return; guardar(responder(progreso, m.id, x, nuevoId())); pintarComunidad(); enfocar(document.querySelector(`[data-mensaje="${m.id}"] h3`)); };
    const a = crear("article", { className: "nivel" }, crear("h3", {}, m.titulo), crear("p", { className: "datos" }, m.propio ? "Tú" : `${m.autor}, persona de ejemplo`), crear("p", {}, m.texto), crear("div", { className: "fila" }, gusta(m.id, m.gusta), escuchar(() => [m.titulo, m.texto, ...respuestas.map((r) => `${r.autor} responde: ${r.texto}`)]), ...(m.propio ? [quitar(m.id)] : [])),
      ...respuestas.map((r) => crear("div", { className: "respuesta" }, crear("strong", {}, r.autor), crear("p", {}, r.texto), ...(r.propio ? [quitar(r.id)] : []))), crear("details", {}, crear("summary", {}, "Responder"), forma));
    a.dataset.mensaje = m.id;
    return a;
  }));
}
$("publicar").onsubmit = (e) => {
  e.preventDefault();
  const titulo = $("titulo-mensaje").value.trim(), texto = $("texto-mensaje").value.trim();
  if (!titulo || !texto) return;
  guardar(publicar(progreso, titulo, texto, nuevoId()));
  e.target.reset();
  $("aviso-comunidad").textContent = "Tu mensaje quedó guardado en este navegador.";
  pintarComunidad();
};

// ------------------------------------------------------------ Mi progreso
function pintarProgreso() {
  const n = nivel(progreso);
  $("resumen-progreso").replaceChildren(crear("h3", {}, `Nivel ${n.numero}`), crear("label", {}, `${n.avance} de ${EXP_NIVEL} de experiencia para el siguiente nivel `, crear("progress", { max: EXP_NIVEL, value: n.avance })), crear("p", {}, `Lecciones aprobadas: ${progreso.aprobadas.length} de ${LECCIONES.length}. Actividades completadas: ${progreso.actividades.length} de ${ACTIVIDADES.length}.`));
  $("insignias").replaceChildren(...INSIGNIAS.map((i) => { const si = i.cumple(progreso); return crear("article", { className: "insignia" + (si ? "" : " falta") }, crear("img", { src: `img/${i.imagen}`, alt: "", width: 96, height: 96 }), crear("h3", {}, i.nombre), crear("p", {}, si ? "La tienes." : i.texto)); }));
}
confirmar($("borrar-progreso"), "Sí, borrar mi progreso", () => { guardar(sinProgreso()); pintarProgreso(); enfocar($("t-progreso")); });

export const VISTAS = { aprende: pintarAprende, actividades: () => { $("aviso-actividades").textContent = ""; pintarActividades(); }, comunidad: () => { $("aviso-comunidad").textContent = ""; pintarComunidad(); }, progreso: pintarProgreso };
