# Consultar API Rick and Morty

Proyecto sencillo que consume la API pública de Rick and Morty y muestra tarjetas de personajes en la página.

**Resumen**

- **Tecnologías:** HTML, CSS, JavaScript (Fetch API), Bootstrap
- **Funcionalidad:** carga una página aleatoria de personajes y renderiza tarjetas dentro de `#data-container`.

**Estructura**

- **`index.html`**: interfaz y contenedor principal. Ver documentación en [docs/index.md](docs/index.md).
- **`script.js`**: lógica de consulta y renderizado. Ver documentación en [docs/script.md](docs/script.md).
- **`style.css`**: estilos del proyecto (contiene sintaxis anidada tipo SCSS). Ver documentación en [docs/style.md](docs/style.md).

**Instalación y uso**

- Abrir `index.html` en un navegador moderno.
- Para servirlo desde un servidor local (recomendado):

```sh
# con Python 3 (desde la carpeta del proyecto)
python -m http.server 8000
# luego abrir http://localhost:8000
```

**Notas técnicas**

- El proyecto consume `https://rickandmortyapi.com/api/character/?page={n}`.
- `script.js` elige una página aleatoria entre 1 y 42 al cargar.

**Mejoras sugeridas**

- Añadir paginación o búsqueda por nombre.
- Manejar estados de carga y errores en la UI.
- Corregir la sintaxis de `style.css` (usa anidado tipo SCSS) o compilar con Sass.

**Contribuir**

- Abrir un issue o enviar un PR con mejoras o correcciones.

**Licencia**

- Ver [LICENSE](LICENSE)
