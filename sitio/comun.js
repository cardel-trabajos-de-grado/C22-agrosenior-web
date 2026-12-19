export const $ = (id) => document.getElementById(id);
export const crear = (etiqueta, props = {}, ...hijos) => { const e = Object.assign(document.createElement(etiqueta), props); e.append(...hijos); return e; };
export const enfocar = (e) => { e.tabIndex = -1; e.focus(); };

/** Pide un segundo toque antes de borrar. */
export function confirmar(boton, pregunta, accion) {
  const texto = boton.textContent;
  let listo = false;
  const volver = () => { listo = false; boton.textContent = texto; };
  boton.onblur = volver;
  boton.onclick = () => { if (listo) { volver(); accion(); } else { listo = true; boton.textContent = pregunta; } };
  return boton;
}

const voz = window.speechSynthesis;
let leyendo = null;
export function callar() {
  if (!leyendo) return;
  leyendo.textContent = "Escuchar";
  leyendo = null;
  voz.cancel();
}
/** Botón que lee en voz alta los textos que devuelve la función. */
export function escuchar(textos, boton = crear("button", { type: "button" }, "Escuchar")) {
  boton.hidden = !voz;
  boton.onclick = () => {
    const mismo = leyendo === boton;
    callar();
    if (mismo) return;
    const m = new SpeechSynthesisUtterance(textos().join(". ").replace(/([.?:])\./g, "$1"));
    m.lang = "es-CO";
    m.rate = 0.9;
    m.onend = m.onerror = () => { if (leyendo === boton) callar(); };
    leyendo = boton;
    boton.textContent = "Detener";
    voz.speak(m);
  };
  return boton;
}
