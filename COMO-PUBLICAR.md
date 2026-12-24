# 🎬 Benjamín al Rescate · Una superproducción navideña

Juego navideño de cine en un solo archivo (`index.html`): fusiona mansiones, supercoches, cohetes, trineos y leyendas del fútbol para rodar 5 películas, y luego protagoniza las escenas de acción y comedia del estreno.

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
