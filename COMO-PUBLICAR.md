# 🎬 Benjamín al Rescate · Una superproducción navideña

Juego navideño de cine en un solo archivo (`index.html`): Benjamín, un niño que ama el cine, filma cómo salva la Navidad en 6 capítulos: el trineo roto, los astronautas, el Partido del Siglo, las mansiones y los Toro Turbo, la entrega de regalos al hospital y a los niños de la calle, el viaje a la Luna y la Gala donde gana la Estatuilla Dorada.

- **En línea:** https://tfc-netizen.github.io/benjamin-al-rescate/
- **Datos:** proyecto Firebase propio `benjamin-al-rescate`, colección `directores`.

## Reglas de Firestore
`firebase deploy --only firestore:rules --project benjamin-al-rescate` (desde una carpeta con `firebase.json` que apunte a `firestore.rules`),
o pega `firestore.rules` en Firebase Console → benjamin-al-rescate → Firestore Database → Reglas.

## Personalizar
En `CONFIG`, al inicio del `<script>`: `NOMBRE` (quién ve el mensaje final), `MENSAJE_FINAL` y `FIRMA`.

## Actualizar la página
```
cd ~/Desktop/BENJAMIN-AL-RESCATE
git add -A && git commit -m "cambios" && git push
```
