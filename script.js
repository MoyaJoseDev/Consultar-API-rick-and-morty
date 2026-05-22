/* script.js
   Pequeño script que consulta la API pública de Rick and Morty
   y muestra tarjetas de personajes dentro del elemento `#data-container`.
   Comentarios en español para facilitar su lectura y mantenimiento.
*/

// Referencia al contenedor donde se insertan las tarjetas
let dataContainer = document.getElementById("data-container");

window.onload = function () {
  // Al cargar la página escogemos una página aleatoria (1..42)
  // y solicitamos los personajes de esa página.
  let randomnumber = Math.floor(Math.random() * 42) + 1;
  fetchdata(randomnumber);
};

async function fetchdata(page) {
  try {
    const response = await fetch(
      `https://rickandmortyapi.com/api/character/?page=${page}`,
    );

    const data = await response.json();
    const characters = data.results;

    // Recorremos los personajes y creamos una tarjeta por cada uno.
    characters.forEach((character) => {
      const characterCard = document.createElement("div");
      characterCard.classList.add("card", "mb-3");
      characterCard.style.maxWidth = "540px";

      characterCard.innerHTML = `
            <div class="card-body d-flex" style="width: 500px;">
                <div class="me-3 imageContainer">
                  <img src="${character.image}" class="card-img-top" alt="${character.name}">
                </div>
                
                <div class="infoContainer w-100">
                  <h5 class="card-title">${character.name}</h5>
                  <p class="card-text">Status: ${character.status} - ${character.species}</p>
                  <p class="card-text">Last known location: ${character.location.name}</p>
                  
                </div>
            </div>
        `;

      // Añadir la tarjeta al contenedor principal
      dataContainer.appendChild(characterCard);
    });

    console.log(data);
  } catch (error) {
    // Mostrar el error en consola; se puede mejorar mostrando un mensaje en la UI
    console.error("Error:", error);
  }
}
