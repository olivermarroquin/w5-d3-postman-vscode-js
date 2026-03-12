"use strict";

async function getPokemonList(limit = 5, offset = 0) {
  try {
    const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
    const res = await fetch(url);

    //res.ok guard
    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    //logging the JSON below
    console.log("Pokemon API response:", data);
    return data;
  } catch (error) {
    console.error("Fetch failed:", error);
    return null;
  }
}

// Attempting to render results to the page
function renderPokemonList(data) {
  const ul = document.getElementById("pokemonList");
  ul.innerHTML = "";

  if (!data) {
    ul.innerHTML = "<li>Could not load Pokemon.<li>";
    return;
  }

  data.results.forEach((pokemon) => {
    const li = document.createElement("li");
    li.textContent = pokemon.name;
    ul.appendChild(li);
  });
}

async function main() {
  // First request: limit=5
  const data1 = await getPokemonList(5, 0);
  renderPokemonList(data1);

  //Adding one query parameter and confirming it changes response
  //Quick proof in console: second request uses limit=10
  const data2 = await getPokemonList(10, 0);

  console.log("Proof the query param changed the response:");
  console.log("First results length (limit=5):", data1?.results?.length);
  console.log("Second results length (limit=10):", data2?.results?.length);
}

main();
