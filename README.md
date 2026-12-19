# AgroSenior, versión web

Lecciones cortas y huerto virtual para aprender agricultura urbana, con letra grande y lectura en voz alta.

**En línea:** https://cardel-trabajos-de-grado.github.io/C22-agrosenior-web/

| | |
|---|---|
| Trabajo de grado | Herramienta para el aprendizaje de agricultura urbana en adultos mayores |
| Autor | Juan Felipe Alarcón Sánchez |
| Director | Carlos Andrés Delgado Saavedra |
| Universidad y programa | Universidad del Valle, sede Tuluá. Ingeniería de Sistemas |
| Año | 2025 |
| Código original | [Interfaz](https://github.com/cardel-trabajos-de-grado/C22-AgroSenior-frontend) y [servidor](https://github.com/cardel-trabajos-de-grado/C22-AgroSenior-backend) |

Las reglas del huerto y de la experiencia, las imágenes y el programa de los cinco niveles son del trabajo de grado. **El contenido es de ejemplo:** las lecciones, las preguntas, las actividades, las plantas y los mensajes del foro se escribieron para esta página. El original los guardaba en su base de datos, que el repositorio no incluye.

Esta versión corre en el navegador, sin servidor ni cuentas.

## Qué trae

- **Huerto.** Cinco estantes para sembrar, ajustar y cosechar.
- **Aprende.** Veinte lecciones, una por cada tema del documento, con tres preguntas cada una.
- **Actividades.** Ocho tareas. Tres se marcan solas y cinco se hacen en casa.
- **Comunidad.** Un foro de muestra con personas ficticias.
- **Mi progreso.** Nivel, experiencia e insignias.

## Cómo funciona el huerto

- Hay cinco estantes con cinco macetas. La luz, el agua y los nutrientes se ajustan por estante.
- Cada tres segundos, la planta pierde la mitad de la diferencia entre lo que recibe y lo que pide. Si su salud llega a cero, se marchita.
- La semilla pasa por brote, planta joven y planta adulta. La adulta da frutos, que valen diez puntos.
- Sembrar cuesta puntos. Las plantas que piden lo mismo pueden compartir estante.

## Diferencias con la aplicación original

- **Plantas.** El repositorio trae tres plantas iniciales, llamadas "Planta 1", "Planta 2" y "Planta 3". Las seis de esta página, con sus necesidades, precios y tiempos, son valores de juego escritos para ella.
- **Puntos.** El original empieza en cero. Aquí el huerto empieza con treinta, para poder sembrar.
- **Experiencia.** Igual que en el original, un cuestionario se aprueba con 60 %, cada acierto vale diez y cada cien se sube de nivel. Aquí también suben de nivel las actividades apenas se completan.
- **Insignias.** El original las asigna por el servidor, sin regla en el código. Las tres condiciones son de esta página.
- **Comunidad.** Los mensajes del visitante se guardan en su navegador y nadie más los ve. No se pueden subir imágenes.
- **Lecciones.** Todas son de texto. El original también tenía infografías.
- **Administración.** No hay usuarios ni panel para editar el contenido.
- **Siembra.** Los ajustes del estante aparecen junto a la lista de plantas, para dejarlo listo antes de sembrar.

El huerto y el progreso se guardan en el navegador y se pueden borrar. La lectura en voz alta usa las voces del equipo.

## Cómo ejecutarla

```bash
python3 -m http.server -d sitio 8000
```

Las pruebas corren con Node 22: `node --test tests/huerto.test.js tests/progreso.test.js`.

## Licencia

El servidor original figura como `UNLICENSED` en su `package.json`, es decir, sin permiso de uso para terceros. La interfaz original no declara licencia. Los derechos del trabajo son de su autor.
