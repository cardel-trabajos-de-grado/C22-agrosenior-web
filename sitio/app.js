import { ETAPA_FINAL, PASO, PLANTAS, PUNTOS_COSECHA, ajustar, avanzar, cosechar, diferencia, leer, nuevo, planta, quitar, sembrar } from "./huerto.js";
import { NIVELES } from "./programa.js";

const CLAVE = "agrosenior", CONTROLES = { luz: "Luz", agua: "Agua", nutrientes: "Nutrientes" }, ETAPAS = ["Semilla", "Brote", "Planta joven", "Planta adulta"];
const $ = (id) => document.getElementById(id);
const crear = (etiqueta, props = {}, ...hijos) => { const e = Object.assign(document.createElement(etiqueta), props); e.append(...hijos); return e; };

let guardado = null;
try { guardado = leer(localStorage.getItem(CLAVE)); } catch { /* Sin permiso para guardar, el huerto dura hasta cerrar la página. */ }
let huerto = guardado ?? nuevo(), elegida = null, fila = 0;
const avisar = (t) => { $("aviso").textContent = t; };
function cambiar(h) { huerto = h; try { localStorage.setItem(CLAVE, JSON.stringify(h)); } catch { /* Igual que arriba. */ } pintar(); }

// ------------------------------------------------------------ Estantes
const macetas = [], titulos = [];
for (let f = 0; f < 5; f++) {
  const texto = crear("span"), ajuste = crear("button", { type: "button", onclick: () => { elegida = null; fila = f; pintar(); abrirPanel(); } }, `Ajustar estante ${f + 1}`);
  titulos.push(texto);
  macetas.push(Array.from({ length: 5 }, (_, c) => crear("button", { type: "button", className: "maceta", onclick: () => { elegida = [f, c]; fila = f; pintar(); abrirPanel(); } })));
  $("estantes").append(crear("div", { className: "estante" }, crear("div", { className: "cabeza" }, texto, ajuste), crear("div", { className: "macetas" }, ...macetas[f])));
}
const abrirPanel = () => { const t = $("panel").querySelector("h3"); t.tabIndex = -1; t.focus({ preventScroll: innerWidth > 860 }); };
const estado = (x) => (x.muerta ? "Marchita" : ETAPAS[Math.min(x.etapa, ETAPA_FINAL)]);
const imagen = (x) => (!x ? "Maceta.png" : x.muerta ? "Maceta-muerta.png" : x.etapa < ETAPA_FINAL ? "Maceta-semilla.png" : planta(x.planta).imagen);

function pintarMaceta(b, x, f, c) {
  const firma = JSON.stringify(x && [x.planta, x.etapa, x.muerta, x.frutos, Math.round(x.salud)]);
  const si = !!elegida && elegida[0] === f && elegida[1] === c;
  b.setAttribute("aria-pressed", si);
  if (b.dataset.firma === firma) return;
  b.dataset.firma = firma;
  b.setAttribute("aria-label", `Estante ${f + 1}, maceta ${c + 1}: ${x ? `${planta(x.planta).nombre}, ${estado(x).toLowerCase()}, salud ${Math.round(x.salud)} %${x.frutos ? ", con frutos" : ""}` : "vacía"}`);
  const hijos = [crear("img", { src: `img/${imagen(x)}`, alt: "", width: 80, height: 80 }), crear("span", {}, x ? planta(x.planta).nombre : "Vacía")];
  if (x && !x.muerta) {
    const i = crear("i");
    i.style.width = `${x.salud}%`;
    hijos.push(crear("span", { className: "barra" + (x.salud < 50 ? " baja" : "") }, i));
  }
  if (x?.frutos) hijos.unshift(crear("span", { className: "marca" }, "Frutos"));
  b.replaceChildren(...hijos);
}

// ------------------------------------------------------------ Panel
const pide = (p) => `Luz ${p.luz}, agua ${p.agua}, nutrientes ${p.nutrientes}`;
// Textos que dependen de los ajustes. Se actualizan sin rehacer el panel, para no soltar la barra mientras se arrastra.
let refrescos = [];
function segunAjuste(etiqueta, f, p, listo, falta) {
  const e = crear(etiqueta), poner = () => { e.textContent = diferencia(p, huerto.estantes[f]) ? falta : listo; };
  poner();
  refrescos.push(poner);
  return e;
}
function panelSiembra(f, c) {
  return [crear("h3", {}, `Estante ${f + 1}, maceta ${c + 1}`), crear("p", {}, "Mira lo que pide cada planta, ajusta el estante y siémbrala."), crear("div", { className: "opciones" }, ...PLANTAS.map((p) => crear("button", { type: "button", disabled: huerto.puntos < p.precio, onclick: () => {
    const r = sembrar(huerto, f, c, p.id, Date.now());
    avisar(r.error ?? (diferencia(p, huerto.estantes[f]) ? `Sembraste ${p.nombre}. Ahora ajusta el estante ${f + 1} a lo que necesita.` : `Sembraste ${p.nombre}. El estante ${f + 1} tiene lo que necesita.`));
    cambiar(r.huerto);
    abrirPanel();
  } }, crear("strong", {}, `${p.nombre}, ${p.precio} puntos`), crear("small", {}, pide(p)), segunAjuste("small", f, p, "El estante está listo para ella.", "")))), ...panelControles(f)];
}
function panelPlanta(x, f, c) {
  const p = planta(x.planta), hijos = [crear("h3", {}, p.nombre)];
  if (x.muerta) hijos.push(crear("p", {}, "Se marchitó porque el estante no le daba lo que necesita."));
  else hijos.push(crear("p", {}, `${estado(x)}, salud ${Math.round(x.salud)} %.`), crear("p", {}, `Necesita: ${pide(p).toLowerCase()}.`), segunAjuste("p", f, p, "El estante le da lo que necesita.", "Está perdiendo salud. Ajusta el estante."));
  if (x.frutos) hijos.push(crear("button", { type: "button", className: "principal", onclick: () => { avisar(`Recogiste los frutos y ganaste ${PUNTOS_COSECHA} puntos.`); cambiar(cosechar(huerto, f, c)); abrirPanel(); } }, "Recoger los frutos"));
  hijos.push(crear("button", { type: "button", onclick: () => { avisar(`Quitaste ${p.nombre}.`); cambiar(quitar(huerto, f, c)); abrirPanel(); } }, "Quitar la planta"));
  return hijos;
}
function panelControles(f) {
  return [crear("h3", {}, `Ajustes del estante ${f + 1}`), ...Object.entries(CONTROLES).map(([id, nombre]) => {
    const valor = crear("strong", {}, String(huerto.estantes[f][id])), barra = crear("input", { type: "range", min: 0, max: 100, step: 5, value: huerto.estantes[f][id] });
    barra.setAttribute("aria-label", `${nombre} del estante ${f + 1}`);
    const poner = (v) => { huerto = ajustar(huerto, f, id, v); barra.value = huerto.estantes[f][id]; valor.textContent = barra.value; cambiar(huerto); };
    barra.oninput = () => poner(Number(barra.value));
    const boton = (texto, d, accion) => { const b = crear("button", { type: "button", onclick: () => poner(huerto.estantes[f][id] + d) }, texto); b.setAttribute("aria-label", `${accion} ${nombre.toLowerCase()}`); return b; };
    return crear("div", { className: "control" }, crear("span", {}, nombre, valor), crear("div", {}, boton("−", -5, "Bajar"), barra, boton("+", 5, "Subir")));
  })];
}
let firmaPanel = "";
function pintarPanel() {
  const x = elegida && huerto.celdas[elegida[0]][elegida[1]];
  // Solo se rehace cuando cambia algo que se ve, para no quitar el foco mientras la persona lo usa.
  const firma = JSON.stringify([elegida, fila, !x && elegida ? PLANTAS.map((p) => huerto.puntos < p.precio) : 0, x && [x.planta, x.etapa, x.muerta, x.frutos, Math.round(x.salud)]]);
  if (firma === firmaPanel) { refrescos.forEach((r) => r()); return; }
  refrescos = [];
  const enfocado = $("panel").contains(document.activeElement) ? document.activeElement : null, texto = enfocado?.textContent, etiqueta = enfocado?.tagName;
  const anterior = firmaPanel && JSON.parse(firmaPanel);
  firmaPanel = firma;
  if (!elegida) { $("panel").replaceChildren(...panelControles(fila)); return; }
  const [f, c] = elegida;
  $("panel").replaceChildren(...(x ? [...panelPlanta(x, f, c), ...panelControles(f)] : panelSiembra(f, c)));
  if (enfocado && anterior && JSON.stringify(anterior[0]) === JSON.stringify(elegida)) {
    const mismo = enfocado.getAttribute("aria-label");
    const otro = [...$("panel").querySelectorAll("button,input,h3")].find((e) => (mismo ? e.getAttribute("aria-label") === mismo : e.tagName === etiqueta && e.textContent === texto));
    if (otro) { if (otro.tagName === "H3") otro.tabIndex = -1; otro.focus({ preventScroll: true }); }
  }
}

function pintar() {
  $("puntos").textContent = `${huerto.puntos} puntos`;
  $("cosechas").textContent = huerto.cosechas ? `y ${huerto.cosechas} ${huerto.cosechas === 1 ? "cosecha" : "cosechas"}` : "";
  huerto.celdas.forEach((fil, f) => { const e = huerto.estantes[f]; titulos[f].textContent = `Luz ${e.luz}, agua ${e.agua}, nutrientes ${e.nutrientes}`; fil.forEach((x, c) => pintarMaceta(macetas[f][c], x, f, c)); });
  pintarPanel();
}

let arrastrando = false;
addEventListener("pointerdown", (e) => { arrastrando = e.target.type === "range"; });
for (const fin of ["pointerup", "pointercancel"]) addEventListener(fin, () => { arrastrando = false; });
setInterval(() => {
  if (arrastrando || !huerto.celdas.flat().some((x) => x && !x.muerta)) return;
  const antes = huerto.celdas.flat(), h = avanzar(huerto, Date.now()), despues = h.celdas.flat();
  const i = despues.findIndex((x, k) => x && ((x.muerta && !antes[k].muerta) || (x.frutos && !antes[k].frutos)));
  if (i >= 0) avisar(`${planta(despues[i].planta).nombre}, en el estante ${Math.floor(i / 5) + 1}, ${despues[i].muerta ? "se marchitó" : "ya tiene frutos"}.`);
  cambiar(h);
}, PASO);

$("reiniciar").onclick = () => {
  const b = $("reiniciar");
  if (b.dataset.seguro) { delete b.dataset.seguro; b.textContent = "Empezar de nuevo"; elegida = null; fila = 0; firmaPanel = ""; avisar("El huerto está como al principio."); cambiar(nuevo()); return; }
  b.dataset.seguro = "1";
  b.textContent = "Sí, borrar mi huerto";
  b.onblur = () => { delete b.dataset.seguro; b.textContent = "Empezar de nuevo"; };
};

// ------------------------------------------------------------ Programa y lectura en voz alta
$("niveles").append(...NIVELES.map((n, i) => crear("article", { className: "nivel", id: `nivel-${i + 1}` }, crear("h3", {}, `Nivel ${i + 1}. ${n.nombre}`), crear("p", { className: "datos" }, n.objetivo),
  crear("ul", {}, ...n.temas.map(([t, d]) => crear("li", {}, crear("strong", {}, /[?.]$/.test(t) ? t : `${t}.`), ` ${d[0].toUpperCase()}${d.slice(1)}.`))), (() => { const b = crear("button", { type: "button" }, "Escuchar"); b.dataset.leer = `nivel-${i + 1}`; return b; })())));
const voz = window.speechSynthesis;
let leyendo = null;
const botonesVoz = [...document.querySelectorAll("[data-leer]")];
const callar = () => { voz.cancel(); leyendo = null; botonesVoz.forEach((b) => { b.textContent = "Escuchar"; }); };
botonesVoz.forEach((b) => {
  b.hidden = !voz;
  b.onclick = () => {
    const mismo = leyendo === b;
    callar();
    if (mismo) return;
    const partes = [...$(b.dataset.leer).querySelectorAll("h3,p,li")].map((e) => e.textContent), m = new SpeechSynthesisUtterance((partes.length ? partes : [$(b.dataset.leer).textContent]).join(" "));
    m.lang = "es-CO";
    m.rate = 0.9;
    m.onend = m.onerror = () => { if (leyendo === b) callar(); };
    leyendo = b;
    b.textContent = "Detener";
    voz.speak(m);
  };
});

function mostrar(vista) {
  for (const b of document.querySelectorAll("[data-vista]")) { const si = b.dataset.vista === vista; b.setAttribute("aria-current", si); $(b.dataset.vista).hidden = !si; }
  if (voz) callar();
}
document.querySelectorAll("[data-vista]").forEach((b) => { b.onclick = () => mostrar(b.dataset.vista); });
mostrar("huerto");
pintar();
