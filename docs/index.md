# Documentación: index.html

Descripción del archivo `index.html`:

- Incluye Bootstrap desde CDN y fuentes Google.
- Contiene la estructura principal y el contenedor donde se insertan las tarjetas de personajes: el elemento con `id="data-container"`.

Observaciones y recomendaciones:

- Hay duplicación de enlaces a Bootstrap CSS y JS en el archivo; eliminar las referencias repetidas para mejorar tiempos de carga.
- Mantener `data-container` como único punto de renderizado para la lógica en `script.js`.
