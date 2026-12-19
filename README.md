# AgroSenior, versión web

Huerto virtual para aprender agricultura urbana, con letra grande y lectura en voz alta.

**En línea:** https://cardel-trabajos-de-grado.github.io/C22-agrosenior-web/

| | |
|---|---|
| Trabajo de grado | Herramienta para el aprendizaje de agricultura urbana en adultos mayores |
| Autor | Juan Felipe Alarcón Sánchez |
| Director | Carlos Andrés Delgado Saavedra |
| Universidad y programa | Universidad del Valle, sede Tuluá. Ingeniería de Sistemas |
| Año | 2025 |
| Código original | [Interfaz](https://github.com/cardel-trabajos-de-grado/C22-AgroSenior-frontend) y [servidor](https://github.com/cardel-trabajos-de-grado/C22-AgroSenior-backend) |

Las reglas del huerto, las imágenes de las macetas y el programa de los cinco niveles son del trabajo de grado. Esta versión corre en el navegador, sin servidor ni cuentas.

## Cómo funciona el huerto

- Hay cinco estantes con cinco macetas. La luz, el agua y los nutrientes se ajustan por estante.
- Cada tres segundos, la planta pierde la mitad de la diferencia entre lo que recibe y lo que pide. Si su salud llega a cero, se marchita.
- La planta pasa por tres etapas. En la última da frutos, que valen diez puntos.
- Sembrar cuesta puntos. Las plantas que piden lo mismo pueden compartir estante.

## Diferencias con la aplicación original

- **Plantas.** El repositorio trae tres plantas iniciales, llamadas "Planta 1", "Planta 2" y "Planta 3". Las seis de esta página, con sus necesidades, precios y tiempos, son valores de juego escritos para ella.
- **Puntos.** El original los entregaba también al completar actividades. Aquí el huerto empieza con treinta.
- **Lecciones.** Estaban en la base de datos, igual que los cuestionarios y las actividades. La página muestra el programa que describe el documento.
- **Comunidad.** No hay foro, perfil ni administración.
- **Siembra.** Los ajustes del estante aparecen junto a la lista de plantas, para dejarlo listo antes de sembrar.

El huerto se guarda en el navegador y se puede borrar. La lectura en voz alta usa las voces del equipo.

## Cómo ejecutarla

```bash
python3 -m http.server -d sitio 8000
```

Las pruebas corren con Node 22: `node --test tests/huerto.test.js`.

## Licencia

El trabajo original no declara licencia.
