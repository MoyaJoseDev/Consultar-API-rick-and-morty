# Documentación: script.js

Resumen:

- `script.js` contiene la lógica que consulta la API de Rick and Morty y renderiza tarjetas de personajes dentro de `#data-container`.

Elementos clave:

- `dataContainer` — referencia DOM: `document.getElementById("data-container")`.
- `window.onload` — genera un número aleatorio entre 1 y 42 y llama a `fetchdata(page)`.
- `async function fetchdata(page)` — realiza un `fetch` a `https://rickandmortyapi.com/api/character/?page=${page}`, parsea JSON y renderiza cada personaje.

Comportamiento de renderizado:

- Por cada `character` se crea un `div` con clases `card` y se añade HTML con imagen, nombre, estado, especie y última localización.

Problemas detectados y mejoras propuestas:

- Hay una comilla doble extra en `class="me-3 imageContainer""` dentro de `innerHTML` — corregirla para evitar errores en el DOM.
- Actualmente se usa `innerHTML` para insertar contenido; para evitar inyección o problemas de marcado, usar `createElement` y `textContent` cuando sea posible.
- Antes de renderizar, limpiar `dataContainer` si se desea reemplazar contenido en vez de añadir repetidamente:

```js
dataContainer.innerHTML = "";
// luego appendChild por cada tarjeta
```

- Añadir manejo visual de carga (spinner) y mensajes de error en la UI además del `console.error`.

Posibles extensiones:

- Paginación y controles de navegación.
- Búsqueda por nombre o filtrado por estado/especie.
