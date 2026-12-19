// Los niveles, objetivos y temas son del documento del trabajo (sección 4.3).
// Las lecciones, preguntas, actividades y mensajes se escribieron para esta página.
// En cada pregunta la primera opción es la correcta; la página las baraja.
const t = (titulo, resumen, fichas, preguntas) => ({ titulo, resumen, fichas, preguntas });

export const NIVELES = [
  { nombre: "Introducción a la agricultura urbana y las granjas verticales", objetivo: "Familiarizar a los usuarios con los conceptos básicos y la importancia de la agricultura urbana.", temas: [
    t("¿Qué es la agricultura urbana?", "Definición, beneficios y comparación con la agricultura tradicional.", [
      ["Cultivar en la ciudad", "La agricultura urbana consiste en producir alimentos dentro de la ciudad o cerca de ella. Sirven un patio, una terraza, un balcón o una ventana con buena luz."],
      ["Qué beneficios tiene", "Da alimentos frescos, aprovecha espacios sin uso y permite moverse y conversar con los vecinos. También ayuda a reutilizar los restos de cocina como abono."],
      ["En qué se diferencia del campo", "En el campo se siembra en terrenos amplios y se produce más cantidad. En la ciudad el espacio es pequeño, así que se usan macetas, cajones y estantes."]],
      [["¿Dónde se practica la agricultura urbana?", "En la ciudad o cerca de ella", "Solo en fincas grandes", "Solo en la orilla de los ríos"],
       ["¿Cuál es un beneficio de cultivar en casa?", "Tener alimentos frescos a la mano", "No tener que regar nunca", "Producir más que una finca"],
       ["¿Qué se usa cuando hay poco espacio?", "Macetas, cajones y estantes", "Tractores pequeños", "Terrenos de varias hectáreas"]]),
    t("Introducción a las granjas verticales", "Concepto, historia y ventajas en la ciudad.", [
      ["Cultivar hacia arriba", "Una granja vertical cultiva plantas en varios pisos, uno encima de otro. El huerto de esta página funciona así: tiene cinco estantes."],
      ["De dónde viene la idea", "Desde hace siglos se cultiva en terrazas sobre las laderas. A finales de los años noventa, el profesor Dickson Despommier y sus estudiantes impulsaron la idea de cultivar dentro de edificios."],
      ["Por qué sirve en la ciudad", "Produce más en el mismo suelo, protege las plantas de la lluvia fuerte y acerca la cosecha a quien la consume. A cambio, puede necesitar luz eléctrica y más cuidado."]],
      [["¿Cómo se organizan las plantas en una granja vertical?", "En varios pisos", "En una sola hilera larga", "Debajo de la tierra"],
       ["¿Cuál es una ventaja en la ciudad?", "Aprovecha mejor el suelo", "No necesita agua", "No necesita cuidados"],
       ["¿Qué gasto puede aumentar?", "La luz eléctrica", "El alquiler de tractores", "La compra de más terreno"]]),
    t("Tipos de granjas verticales", "Hidropónicas, aeropónicas y acuapónicas.", [
      ["Hidroponía", "Las raíces crecen en agua con nutrientes, sin tierra. A veces se apoyan en un material como la fibra de coco."],
      ["Aeroponía", "Las raíces cuelgan en el aire y reciben una niebla con nutrientes. Usa poca agua, pero si falla el equipo las raíces se secan pronto."],
      ["Acuaponía", "Une el cultivo con la cría de peces. Unas bacterias convierten los desechos de los peces en nutrientes, las plantas los toman y el agua vuelve más limpia al tanque."]],
      [["¿Dónde crecen las raíces en la hidroponía?", "En agua con nutrientes", "En arena seca", "En tierra de jardín"],
       ["¿Qué sistema combina plantas y peces?", "La acuaponía", "La aeroponía", "La compostera"],
       ["¿Cómo reciben alimento las raíces en la aeroponía?", "Con una niebla", "Con abono seco", "Con agua de lluvia"]]),
    t("Impacto ambiental y social", "Huella de carbono y acceso a alimentos frescos.", [
      ["Menos viaje, menos humo", "Un alimento que se produce cerca viaja menos en camión. Eso puede reducir los gases que calientan el planeta."],
      ["La energía también cuenta", "Si el cultivo usa muchas lámparas, gasta electricidad y la huella puede subir. Por eso conviene aprovechar la luz del sol."],
      ["Comida fresca y compañía", "Un huerto de barrio acerca verduras frescas a las familias. También reúne a los vecinos y les permite compartir lo que saben."]],
      [["¿Por qué puede contaminar menos un alimento cercano?", "Porque viaja menos", "Porque pesa menos", "Porque es más barato"],
       ["¿Qué puede subir la huella de un cultivo en interiores?", "El uso de muchas lámparas", "La luz del sol", "Compartir la cosecha"],
       ["¿Qué gana el barrio con un huerto?", "Alimentos frescos y encuentro", "Más tráfico de camiones", "Menos espacios para reunirse"]])] },
  { nombre: "Componentes y diseño de granjas verticales", objetivo: "Profundizar en los componentes técnicos y el diseño eficiente de una granja vertical.", temas: [
    t("Estructura y materiales", "Torres, paredes, contenedores y materiales duraderos.", [
      ["Formas de organizarla", "Hay torres con huecos para las plantas, paredes con bolsillos y contenedores con estantes adentro. En casa suele bastar un estante firme."],
      ["Qué materiales usar", "Sirven la madera tratada para exteriores, el metal que no se oxida y el plástico apto para alimentos. Evita los recipientes que guardaron pinturas o venenos."],
      ["Primero la seguridad", "La tierra mojada pesa mucho. Fija el estante a la pared, pon lo más pesado abajo y deja las plantas a una altura cómoda para no agacharte."]],
      [["¿Dónde va lo más pesado del estante?", "Abajo", "Arriba", "En el borde"],
       ["¿Qué recipiente se debe evitar?", "Uno que guardó pintura", "Una maceta de barro", "Una botella de agua limpia"],
       ["¿A qué altura conviene poner las plantas?", "A una que no obligue a agacharse", "A ras del suelo", "Lo más alto posible"]]),
    t("Sistemas de cultivo", "Hidroponía con sistemas NFT y DWC, e iluminación LED.", [
      ["Sistema NFT", "Una capa delgada de agua con nutrientes corre por canales y moja las raíces. Es común para lechugas."],
      ["Sistema DWC", "Las plantas flotan y sus raíces quedan dentro del agua. Una bomba de aire, como la de un acuario, les da oxígeno."],
      ["Luz LED", "Cuando no llega suficiente sol, las lámparas LED lo reemplazan. Gastan menos energía que los bombillos antiguos y calientan poco las hojas."]],
      [["¿Cómo corre el agua en el sistema NFT?", "En una capa delgada", "En gotas desde el techo", "No corre, está congelada"],
       ["¿Qué da la bomba en el sistema DWC?", "Oxígeno a las raíces", "Calor a las hojas", "Color a los frutos"],
       ["¿Cuándo hacen falta las lámparas LED?", "Cuando no llega suficiente sol", "Cuando llueve afuera", "Siempre, aunque haya sol"]]),
    t("Control ambiental", "Temperatura, humedad, CO₂ y ventilación.", [
      ["Temperatura y humedad", "La lechuga prefiere el fresco y el tomate el calor. Si el aire está muy húmedo aparecen hongos, y si está muy seco las hojas se marchitan."],
      ["El CO₂", "Las plantas toman del aire este gas para fabricar su alimento con ayuda de la luz. En un sitio cerrado se puede agotar, y por eso hay que renovar el aire."],
      ["Ventilar", "Una ventana abierta o un ventilador suave mueven el aire, secan las hojas y reducen los hongos. Los filtros ayudan a que entren menos polvo e insectos."]],
      [["¿Qué puede aparecer con demasiada humedad?", "Hongos", "Más luz", "Semillas nuevas"],
       ["¿Para qué usan las plantas el CO₂?", "Para fabricar su alimento", "Para espantar insectos", "Para enfriar el agua"],
       ["¿Qué ayuda a secar las hojas?", "Mover el aire suavemente", "Cerrar todas las ventanas", "Regar de noche"]]),
    t("Automatización y tecnología", "Sensores, monitoreo e Internet de las cosas.", [
      ["Sensores", "Un sensor mide algo, como la humedad de la tierra, la luz o la temperatura. Así se sabe si la planta necesita agua sin adivinar."],
      ["Riego automático", "Un temporizador abre el agua a la misma hora cada día. Es útil cuando viajas o se te olvida regar."],
      ["Internet de las cosas", "Es conectar objetos a internet. Un sensor puede enviar un aviso al celular cuando la tierra está seca."]],
      [["¿Qué hace un sensor de humedad?", "Mide el agua de la tierra", "Riega el techo", "Corta las hojas secas"],
       ["¿Para qué sirve un temporizador?", "Para regar a una hora fija", "Para medir el peso", "Para sembrar semillas"],
       ["¿Qué es el Internet de las cosas?", "Objetos conectados a internet", "Una tienda de plantas", "Un tipo de abono"]])] },
  { nombre: "Técnicas de cultivo y gestión", objetivo: "Enseñar las técnicas avanzadas de cultivo y la gestión eficiente de la granja vertical.", temas: [
    t("Selección de cultivos", "Variedades ideales, rotación y compatibilidad.", [
      ["Cuáles elegir primero", "Las hojas como la lechuga y la espinaca, y las hierbas como el cilantro, son bajitas y crecen rápido. Son buenas para empezar."],
      ["Plantas compatibles", "En un mismo estante conviene poner plantas que pidan luz, agua y nutrientes parecidos. Es la clave del huerto de esta página."],
      ["Rotar los cultivos", "Sembrar siempre lo mismo en la misma tierra la agota y favorece las plagas. Cambia de familia de plantas en cada siembra."]],
      [["¿Cuál es fácil para empezar?", "La lechuga", "El aguacate", "El mango"],
       ["¿Qué plantas comparten bien un estante?", "Las que piden condiciones parecidas", "Las que tienen el mismo color", "Las más altas con las más bajas"],
       ["¿Por qué se rotan los cultivos?", "Para no agotar la tierra", "Para gastar más semillas", "Para cambiar de maceta"]]),
    t("Nutrición y fertilización", "Soluciones nutritivas y pH.", [
      ["Los tres principales", "El nitrógeno ayuda a las hojas, el fósforo a las raíces y las flores, y el potasio a los frutos y a la resistencia de la planta."],
      ["Solución nutritiva", "En hidroponía los nutrientes se disuelven en agua. Se sigue la medida de la etiqueta, porque el exceso quema las raíces."],
      ["El pH", "Indica si el agua es ácida o alcalina, en una escala de 0 a 14. En hidroponía suele buscarse entre 5,5 y 6,5, y se mide con tiras de papel o un medidor."]],
      [["¿Qué nutriente ayuda sobre todo a las hojas?", "El nitrógeno", "El azúcar", "La sal de cocina"],
       ["¿Qué pasa con un exceso de nutrientes?", "Se queman las raíces", "La planta crece el doble", "El agua se evapora"],
       ["¿Qué indica el pH?", "Si el agua es ácida o alcalina", "Cuánta agua queda", "La hora de regar"]]),
    t("Manejo de plagas y enfermedades", "Métodos orgánicos, monitoreo y prevención.", [
      ["Mirar cada semana", "Revisa las hojas por encima y por debajo. Busca huecos, manchas, telarañas o insectos pequeños."],
      ["Prevenir", "Deja espacio entre plantas, riega la tierra y no las hojas, y retira las hojas enfermas. No las eches al compost."],
      ["Remedios suaves", "El agua con jabón potásico ayuda contra los pulgones. Pruébalo primero en una hoja, aplícalo sin sol fuerte y lava bien lo que vayas a comer."]],
      [["¿Dónde se revisan las hojas?", "Por encima y por debajo", "Solo por encima", "Solo las más grandes"],
       ["¿Qué se hace con una hoja enferma?", "Retirarla", "Regarla más", "Echarla al compost"],
       ["¿Contra qué ayuda el jabón potásico?", "Contra los pulgones", "Contra la falta de luz", "Contra el frío"]]),
    t("Cosecha y postcosecha", "Recolección, almacenamiento y distribución.", [
      ["Cuándo recoger", "Las hojas se cosechan mejor temprano en la mañana, cuando están frescas. Usa tijeras limpias y corta sin arrancar la raíz."],
      ["Cosechar por partes", "En muchas lechugas puedes cortar las hojas de afuera y dejar el centro. La planta sigue dando hojas durante un tiempo."],
      ["Guardar bien", "Lava las hojas antes de comerlas. Guárdalas secas en la nevera, en un recipiente tapado, y come primero las más viejas."]],
      [["¿Cuándo conviene cosechar las hojas?", "Temprano en la mañana", "Al mediodía", "Después de un día sin agua"],
       ["¿Qué hojas de la lechuga se cortan primero?", "Las de afuera", "Las del centro", "Todas con la raíz"],
       ["¿Cómo se guardan las hojas en la nevera?", "Secas y tapadas", "Mojadas y destapadas", "Al lado de la estufa"]])] },
  { nombre: "Sostenibilidad y escalabilidad", objetivo: "Enfocarse en prácticas sostenibles y cómo escalar la operación de una granja vertical.", temas: [
    t("Energía renovable", "Energía solar y eficiencia energética.", [
      ["Energía del sol", "Un panel solar convierte la luz en electricidad. Puede alimentar una bomba de agua o unas lámparas pequeñas."],
      ["Gastar menos", "Antes de comprar paneles, aprovecha la luz natural: pon el estante cerca de una ventana y pinta de blanco la pared, que refleja la luz."],
      ["Horarios", "Un temporizador apaga las lámparas cuando no se necesitan. Las plantas también requieren horas de oscuridad."]],
      [["¿Qué hace un panel solar?", "Convierte la luz en electricidad", "Guarda agua de lluvia", "Da sombra a los peces"],
       ["¿Para qué sirve una pared blanca?", "Para reflejar la luz", "Para guardar calor", "Para alejar la lluvia"],
       ["¿Necesitan oscuridad las plantas?", "Sí, unas horas al día", "No, nunca", "Solo las de plástico"]]),
    t("Gestión de recursos", "Reciclaje de agua y nutrientes, y menos desechos.", [
      ["Cuidar el agua", "En los sistemas cerrados el agua que sobra vuelve al tanque y se usa otra vez. En casa puedes poner un plato bajo la maceta y regar al final de la tarde."],
      ["Hacer compost", "Mezcla restos de frutas y verduras con hojas secas o cartón. Con aire y algo de humedad se vuelven abono en unos meses. No eches carne, grasa ni lácteos."],
      ["Reutilizar", "Las botellas, los baldes limpios y las cajas de madera sirven de maceta. Ábreles huecos abajo para que salga el agua."]],
      [["¿Qué no se echa al compost casero?", "Carne y grasa", "Cáscaras de fruta", "Hojas secas"],
       ["¿Para qué se abren huecos en la maceta?", "Para que salga el agua", "Para que entre la luz", "Para que pese menos"],
       ["¿Qué pasa con el agua en un sistema cerrado?", "Se vuelve a usar", "Se bota cada día", "Se convierte en abono"]]),
    t("Economía y financiamiento", "Modelos de negocio y fuentes de apoyo.", [
      ["Hacer cuentas", "Anota lo que gastas en semillas, tierra, agua y luz, y lo que ahorras o vendes. Así sabes si el huerto se paga solo."],
      ["Formas de vender", "Se puede vender a los vecinos, en un mercado local o con canastas por encargo. Empieza con poco y pregunta qué quiere la gente."],
      ["Buscar apoyo", "Pregunta en la alcaldía, la junta de acción comunal o las universidades por programas de huertas. Desconfía de quien pida dinero por adelantado para darte un subsidio."]],
      [["¿Para qué se anotan los gastos?", "Para saber si el huerto se paga", "Para pagar más impuestos", "Para comprar más de todo"],
       ["¿Cómo conviene empezar a vender?", "Con poca cantidad", "Con un préstamo grande", "Sin preguntar precios"],
       ["¿Qué señal hace pensar en un engaño?", "Pedir dinero por adelantado", "Ofrecer un taller gratis", "Dar un número de oficina"]]),
    t("Escalabilidad", "Expansión e integración con la comunidad.", [
      ["Crecer por pasos", "Primero domina un estante. Cuando lo cuides sin esfuerzo, agrega otro con las mismas plantas."],
      ["Repartir tareas", "Un huerto más grande pide más manos. Una lista con turnos de riego y cosecha evita olvidos y discusiones."],
      ["Unirse con otros", "Varias casas pueden compartir semillas, herramientas y compras. También pueden reunir la cosecha para llevarla a un mercado."]],
      [["¿Cuándo conviene agregar otro estante?", "Cuando ya dominas el primero", "El primer día", "Cuando se seque el primero"],
       ["¿Qué ayuda a repartir el trabajo?", "Una lista con turnos", "Esperar a que alguien riegue", "Regar todos a la vez"],
       ["¿Qué pueden compartir varias casas?", "Semillas y herramientas", "Las plagas", "La misma maceta"]])] },
  { nombre: "Innovación y futuro de las granjas verticales", objetivo: "Explorar las tendencias futuras y las innovaciones en el campo de la agricultura vertical.", temas: [
    t("Tecnologías emergentes", "Inteligencia artificial y realidad aumentada.", [
      ["Inteligencia artificial", "Hay programas que miran la foto de una hoja y sugieren qué enfermedad puede tener. Se equivocan a veces, así que conviene confirmar con alguien que sepa."],
      ["Realidad aumentada", "Con la cámara del celular muestra objetos que no están ahí. Sirve para ver cómo quedaría un estante en tu balcón antes de comprarlo."],
      ["Realidad virtual", "Con unas gafas se recorre un lugar creado por computador. Permite practicar o visitar una granja sin salir de casa."]],
      [["¿Qué puede hacer un programa con la foto de una hoja?", "Sugerir una enfermedad", "Curar la planta", "Regar la maceta"],
       ["¿Para qué sirve la realidad aumentada?", "Para ver cómo quedaría un estante", "Para pesar la cosecha", "Para calentar la tierra"],
       ["¿Conviene confirmar lo que dice el programa?", "Sí, porque puede fallar", "No, siempre acierta", "Solo si llueve"]]),
    t("Integración con otras disciplinas", "Arquitectura verde y biotecnología.", [
      ["Edificios con plantas", "La arquitectura verde incluye techos y paredes con plantas. Dan sombra, refrescan y retienen parte de la lluvia."],
      ["Diseño urbano", "Una ciudad puede reservar lotes y parques para huertas. Así hay más verde y más sitios de encuentro."],
      ["Biotecnología", "Usa el conocimiento de los seres vivos para mejorar los cultivos. Un ejemplo es obtener muchas plantas sanas a partir de un pedacito de tejido."]],
      [["¿Qué aporta un techo con plantas?", "Sombra y frescura", "Más ruido", "Menos luz en la calle"],
       ["¿Qué puede reservar una ciudad?", "Lotes para huertas", "Semillas de plástico", "Nubes de lluvia"],
       ["¿Qué logra la biotecnología con un pedacito de tejido?", "Muchas plantas sanas", "Una maceta nueva", "Agua limpia"]]),
    t("Tendencias globales", "Proyectos en el mundo y seguridad alimentaria.", [
      ["Países que lo intentan", "Japón, Singapur, Estados Unidos y los Países Bajos tienen granjas en interiores. Singapur, con poco terreno, importa la mayor parte de su comida."],
      ["Qué se cultiva", "Casi siempre son hojas, hierbas y fresas. Los granos como el arroz y el maíz siguen siendo del campo, porque necesitan mucho espacio y energía."],
      ["Seguridad alimentaria", "Significa que todas las personas tengan siempre comida suficiente, sana y que les guste. Los huertos urbanos ayudan, junto con el trabajo del campo."]],
      [["¿Por qué le interesa esta técnica a Singapur?", "Porque tiene poco terreno", "Porque no tiene electricidad", "Porque no come verduras"],
       ["¿Qué se cultiva más en las granjas verticales?", "Hojas y hierbas", "Arroz y maíz", "Árboles de madera"],
       ["¿Qué busca la seguridad alimentaria?", "Comida suficiente y sana para todos", "Comida solo para exportar", "Comer siempre lo mismo"]]),
    t("Desafíos y oportunidades", "Barreras actuales y desarrollo futuro.", [
      ["Lo difícil", "Montar una granja grande cuesta mucho y gasta energía. Varias empresas han cerrado por eso."],
      ["Cómo avanzar", "Ayuda empezar pequeño, aprovechar el sol, reutilizar materiales y aprender de otros."],
      ["Lo que viene", "Los restaurantes, los colegios y los barrios buscan alimentos frescos y cercanos. Tu experiencia puede enseñar a otras personas a sembrar."]],
      [["¿Cuál es una barrera de las granjas grandes?", "El costo de la energía", "La falta de semillas en el mundo", "Que nadie come hojas"],
       ["¿Cómo se reduce el riesgo al empezar?", "Empezando pequeño", "Gastando todo al inicio", "Trabajando sin aprender"],
       ["¿Qué puedes aportar a tu barrio?", "Enseñar lo que aprendiste", "Guardar el secreto", "Cerrar el huerto"]])] },
];
export const LECCIONES = NIVELES.flatMap((n, i) => n.temas.map((x, j) => ({ ...x, id: `${i + 1}.${j + 1}`, nivel: i + 1 })));

// "evento" marca las que se completan solas, como en el original. Las demás las marca la persona.
export const ACTIVIDADES = [
  { id: "cuestionario", titulo: "Aprueba tu primer cuestionario", texto: "Lee una lección y responde sus preguntas.", nivel: 1, exp: 10, evento: "cuestionario" },
  { id: "foro", titulo: "Escribe en la comunidad", texto: "Publica un mensaje o responde a otro.", nivel: 1, exp: 10, evento: "mensaje" },
  { id: "cosecha", titulo: "Recoge tu primera cosecha", texto: "Cuida una planta del huerto virtual hasta que dé frutos.", nivel: 1, exp: 10, evento: "cosecha" },
  { id: "germinar", titulo: "Germina unos frijoles", texto: "Ponlos en un vaso con algodón húmedo, cerca de una ventana. Míralos cada día durante una semana.", nivel: 1, exp: 10 },
  { id: "maceta", titulo: "Haz una maceta con una botella", texto: "Corta una botella limpia, ábrele huecos abajo y llénala de tierra. Si te cuesta cortar, pide ayuda.", nivel: 2, exp: 10 },
  { id: "hierba", titulo: "Siembra una hierba de cocina", texto: "Elige cilantro o albahaca y ponla donde reciba luz. Riega cuando la tierra esté seca al tocarla.", nivel: 3, exp: 20 },
  { id: "compostera", titulo: "Empieza una compostera casera", texto: "En un balde con huecos alterna restos de verdura y hojas secas. Revuelve una vez por semana.", nivel: 4, exp: 20 },
  { id: "ensenar", titulo: "Enséñale a alguien", texto: "Cuéntale a un familiar o vecino lo que aprendiste y siembren algo juntos.", nivel: 5, exp: 20 },
];

export const INSIGNIAS = [
  { id: "semilla", nombre: "Primera semilla", texto: "Aprueba una lección.", imagen: "insignia1.png", cumple: (p) => p.aprobadas.length >= 1 },
  { id: "manos", nombre: "Manos a la tierra", texto: "Completa tres actividades en casa.", imagen: "insignia2.png", cumple: (p) => ACTIVIDADES.filter((a) => !a.evento && p.actividades.includes(a.id)).length >= 3 },
  { id: "maestria", nombre: "Huerto completo", texto: "Aprueba las veinte lecciones.", imagen: "insignia3.png", cumple: (p) => p.aprobadas.length >= LECCIONES.length },
];

// Personas ficticias.
export const MENSAJES = [
  { id: "e1", autor: "Rosalba", titulo: "Mi cilantro se puso amarillo", texto: "Lo riego todos los días y las hojas de abajo están amarillas. ¿Qué puede ser?", gusta: 3, respuestas: [
    { id: "e1a", autor: "Hernán", texto: "Puede ser demasiada agua. Toca la tierra y riega solo cuando esté seca por encima." }, { id: "e1b", autor: "Gladys", texto: "Mira también que la maceta tenga huecos abajo." }] },
  { id: "e2", autor: "Octavio", titulo: "Primera lechuga cosechada", texto: "Corté las hojas de afuera y dejé el centro. Alcanzó para la ensalada del almuerzo.", gusta: 6, respuestas: [{ id: "e2a", autor: "Rosalba", texto: "Qué bueno. ¿Cuánto tiempo se demoró?" }, { id: "e2b", autor: "Octavio", texto: "Unas siete semanas desde la semilla." }] },
  { id: "e3", autor: "Gladys", titulo: "Estante con cajas de madera", texto: "Usé tres cajas de frutas, una encima de otra, y las fijé a la pared. Las plantas quedaron a la altura de las manos.", gusta: 4, respuestas: [{ id: "e3a", autor: "Hernán", texto: "Buena idea. Yo pondría un plástico por dentro, con huecos, para que la madera dure más." }] },
];
