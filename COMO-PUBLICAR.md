# 🚀 Benjamín al Rescate · Misión Espacial de Navidad

El trineo de Papá Noel se rompió y Benjamín, astronauta, lanza cápsulas de regalo desde el espacio para los niños del hospital y de la calle. La gravedad de los planetas curva cada tiro: hay que pensar.

- **En línea:** https://tfc-netizen.github.io/benjamin-al-rescate/
- **20 misiones** en 4 mundos: la Tierra, la Luna, Marte y el Planeta Caramelo, y el Agujero Negro.
- **Con amigos:** salas de 2 a 6 jugadores con un código de 4 letras; carrera de 4 misiones con podio.
- **Datos:** proyecto Firebase `benjamin-al-rescate`, colecciones `astronautas` (perfiles) y `salas` (carreras).

## Reglas de Firestore
Desde una carpeta con `firebase.json` que apunte a `firestore.rules`:
`firebase deploy --only firestore:rules --project benjamin-al-rescate`

## Personalizar
En `CONFIG`, al inicio del `<script>` de `index.html`: `NOMBRE`, `MENSAJE_FINAL` y `FIRMA`.

## Cambiar o crear niveles (carpeta `fuente/`)
1. Edita `fuente/levels_src.js`.
2. `cd fuente && node design.js`: simula miles de tiros, comprueba que cada nivel se puede ganar y coloca las estrellas.
3. `python3 build.py`: genera de nuevo `index.html`.

## Actualizar la página
```
cd ~/Desktop/BENJAMIN-AL-RESCATE
git add -A && git commit -m "cambios" && git push
```
