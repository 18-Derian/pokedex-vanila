import {
    cargarPokemones,
    objetoPokemon
} from "./model.js";

let nuevoUrl = 'https://pokeapi.co/api/v2/pokemon?offset=0&limit=12';
const botonMas = document.getElementById('cargar-mas');
botonMas.addEventListener('click', () => {
    if (nuevoUrl) {
        verMasPokemon(nuevoUrl);
    }
});

export async function listaPokemon(url) {
    const listaPokemon = await cargarPokemones(url);
    const pokemon = document.getElementById('lista-pokemon');
    nuevoUrl = listaPokemon.next;

    const promesaPokemon = listaPokemon.results.map(e => objetoPokemon(e.name));
    const pokemones = await Promise.all(promesaPokemon);

    pokemones.forEach((e) => {
        pokemon.innerHTML += `
        <div data-pokemon="${e._id}" class="tarjeta fondo-${e._color.name}">
          <span class="tarjeta__numero">#${String(e._id).padStart(4,"0")}</span>
          <h2 class="tarjeta__nombre">${e._name}</h2>
          <img
            class="tarjeta__imagen"
            src="${e._sprites.other.home.front_default}"
            alt=""
          />
        </div>
        `;
    });

    pokemon.addEventListener('click', (e) => {
        const seleccionPokemon = e.target.closest(".tarjeta-pokemon");
        if (!seleccionPokemon) return;

        const numPokemon = seleccionPokemon.dataset.pokemon;
    });

    //document.querySelectorAll("[data]")
}

async function verMasPokemon(url) {
    listaPokemon(url);
}