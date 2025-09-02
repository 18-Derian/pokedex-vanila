import {
    Pokemon
} from "./Pokemon.js";

let offset = 0;
let limit = 12;

export async function mostrarPokemon(pokemon) {
    const URL = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;

    try {

        const res = await fetch(URL);

        if (!res.ok) {
            throw new Error(`Pokémon "${pokemon}" no encontrado`);
        }

        const data = await res.json();
        return data;

    } catch (error) {
        console.error(error.message);
        return null;
    }
}

export async function cargarPokemones( url = 'https://pokeapi.co/api/v2/pokemon?offset=0&limit=12'){
    const res = await fetch(`${url}`);
    const data  = await res.json();

    return data;
}

export async function mostrarEspecie(url) {
    const res = await fetch(url);
    const data = await res.json();
    return data;
}

export async function objetoPokemon(datoPokemon) {
    const data = await mostrarPokemon(datoPokemon);
    if (data) {
        const data_especie = await mostrarEspecie(data.species.url);

        const pokemon = new Pokemon({
            abilities: data.abilities,
            height: data.height,
            id: data.id,
            name: data.name,
            sprites: data.sprites,
            stats: data.stats,
            types: data.types,
            weight: data.weight,
            color: data_especie.color,
            flavor_text_entries: data_especie.flavor_text_entries
        });

        return pokemon;
    } else {
        return null;
    }
}