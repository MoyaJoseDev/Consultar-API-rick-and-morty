# Documentación: style.css

Resumen:

- `style.css` define tipografías, el tamaño del héroe, estilos de `.imageContainer` y reglas para `.card-body`.

Observaciones importantes:

- El archivo contiene sintaxis anidada con `&` (p. ej. `& h1` y `& h5`), que no es CSS válido tal cual; parece código SCSS. Para que el navegador lo entienda debe convertirse a CSS usando Sass o bien desanidar manualmente.

Reglas relevantes:

- `.titulo` usa `height: 50vh` y contiene el `h1` grande.
- `.imageContainer` aplica `width: 150px`, `border-radius: 50%` para imágenes circulares.

Ejemplo (CSS plano) recomendado para reemplazar anidado:

```css
.titulo h1 {
  font-size: 6rem;
  font-weight: 900;
}

.card-body h5 {
  font-size: 1.5rem;
  font-weight: 700;
}
```
