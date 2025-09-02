import {
    cargarPokemones
} from "./model.js";
import {
    vistaPokemon
} from "./view.js";


function cargarPokemon() {
    const azar = Math.floor(Math.random() * 1000) + 1;
    vistaPokemon(azar);
}

function buscarPokemon() {
    document.getElementById('buscar-pokemon').addEventListener('click', () => {
        const pokemon = document.getElementById('nombre-pokemon').value;
        vistaPokemon(pokemon);
    });
}

document.getElementById('siguiente').addEventListener('click', (e) => {
    const siguiente = e.target.dataset.siguiente;
    vistaPokemon(siguiente);
});

document.getElementById('anterior').addEventListener('click', (e) => {
    const anterior = e.target.dataset.anterior;
    vistaPokemon(anterior);
});

document.getElementById('azar').addEventListener('click', (e) => {
    cargarPokemon();
})

buscarPokemon();
cargarPokemon();
cargarPokemones();