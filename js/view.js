import {
    cargarPokemones,
    objetoPokemon
} from "./model.js";

let descripcionInterval = null;

export async function vistaPokemon(info) {

    try {

        const pokemon = await objetoPokemon(info);
        activarcargando();

        if (pokemon) {

            desactivarCargando();
            mostrarControles(pokemon);

            const noPokemon = document.getElementById('caja-error');
            noPokemon.style.display = 'none';

            const caja = document.getElementById('caja');
            caja.style.display = 'flex';

            const img = document.getElementById('sprites');
            img.src = pokemon._sprites.other.home.front_default;

            const nombre = document.getElementById('name');
            nombre.innerHTML = pokemon._name;

            const tipo = document.getElementById('tipo');
            tipo.innerHTML = '';
            pokemon._types.forEach(name => {
                tipo.innerHTML += `<li>${name.type.name}</li>`;
            });

            const peso = document.getElementById('weight');
            peso.innerHTML = `${pokemon._weight/10} kg`;

            const altura = document.getElementById('height');
            altura.innerHTML = `${pokemon._height/10} m`;

            const habilidad = document.getElementById('abilities');
            habilidad.innerHTML = '';
            pokemon._abilities.forEach(ability => {
                habilidad.innerHTML += `<li><strong>${ability.ability.name}</strong></li>`;
            });


            const descripcion = document.getElementById('descripcion-pokemon');

            //filtramos todos los que son en español, usamos el ? por si la api manda undifine
            let descripciones = pokemon._flavor_text_entries.filter(
                entry => entry.language?.name === 'es'
            );

            //si no hubo en español, checamos que por defecto tenga en ingles
            if (descripciones.length === 0) {
                descripciones = pokemon._flavor_text_entries.filter(
                    entry => entry.language?.name === 'en'
                );
            }

            //si tampoco hay en ingles pues ya, decir que no hay
            if (descripciones.length === 0) {
                descripcion.textContent = "No se encontró descripción para este Pokémon."
            } else {
                //limpia duplicados y textos con saltos raros de "descripciones"
                let textos = [...new Set(descripciones.map(d => d.flavor_text.replace(/\n|\f/g, " ")))];

                //por defaul usamos el primero
                let index = 0;
                descripcion.textContent = textos[index];

                //limpiar cualquier intervalo anterior
                if (descripcionInterval) clearInterval(descripcionInterval);

                descripcionInterval = setInterval(() => {
                    descripcion.style.opacity = 0;
                    setTimeout(() => {
                        index = (index + 1) % textos.length;
                        descripcion.textContent = textos[index];
                        descripcion.style.opacity = 1;
                    }, 1000);

                }, 10000);
            }

            const numeroPokemon = document.getElementById('numero-pokemon');
            numeroPokemon.innerHTML = `#${String(pokemon._id).padStart(4,"0")}`;

            const fondoColor = `--fondo-${pokemon._color.name}`;
            document.documentElement.style.setProperty('--fondo-nuevo', `var(${fondoColor})`);
            document.body.classList.add("fondo-activo");
            setTimeout(() => {
                document.documentElement.style.setProperty('--fondo-actual', `var(${fondoColor})`);
                document.body.classList.remove("fondo-activo");
            }, 500);

            const hp = document.getElementById('hp');
            const barra_hp = document.getElementById('barra-hp');
            hp.innerHTML = pokemon._stats[0].base_stat;
            barra_hp.style.height = `${pokemon._stats[0].base_stat}px`;

            const attack = document.getElementById('attack');
            const barra_att = document.getElementById('barra-att');
            attack.innerHTML = pokemon._stats[1].base_stat;
            barra_att.style.height = `${pokemon._stats[1].base_stat}px`;

            const defense = document.getElementById('defense');
            const barra_def = document.getElementById('barra-def');
            defense.innerHTML = pokemon._stats[2].base_stat;
            barra_def.style.height = `${pokemon._stats[2].base_stat}px`;

            const special_attack = document.getElementById('special-attack');
            const barra_spe_att = document.getElementById('barra-spe-att');
            special_attack.innerHTML = pokemon._stats[3].base_stat;
            barra_spe_att.style.height = `${pokemon._stats[3].base_stat}px`;

            const special_defense = document.getElementById('special-defense');
            const barra_spe_def = document.getElementById('barra-spe-def');
            special_defense.innerHTML = pokemon._stats[4].base_stat;
            barra_spe_def.style.height = `${pokemon._stats[4].base_stat}px`;

            const speed = document.getElementById('speed');
            const barra_sp = document.getElementById('barra-sp');
            speed.innerHTML = pokemon._stats[5].base_stat;
            barra_sp.style.height = `${pokemon._stats[5].base_stat}px`;

        } else {
            const noPokemon = document.getElementById('caja-error');
            noPokemon.style.display = 'block';

            const caja = document.getElementById('caja');
            caja.style.display = 'none';
        }

    } catch (error) {

        const noPokemon = document.getElementById('caja-error');
        noPokemon.style.display = 'block';

        const caja = document.getElementById('caja');
        caja.style.display = 'none';

        console.error("Error al cargar el Pokémon", error);
    }

}

export async function mostrarControles(pokemon) {
    const siguiente = document.getElementById('siguiente');
    const anterior = document.getElementById('anterior');

    siguiente.dataset.siguiente = pokemon._id + 1;
    anterior.dataset.anterior = pokemon._id - 1;
}

function activarcargando() {
    document.querySelectorAll("[data-cargar]")
        .forEach((e) => {
            e.classList.add('cargando');
        });

    document.getElementById('cargar-imagen').classList.add('cargando-imagen');

}

function desactivarCargando() {
    document.querySelectorAll("[data-cargar]")
        .forEach((e) => {
            e.classList.remove("cargando");
        });
    const ocultarCargandoImagen = document.getElementById('cargar-imagen');
    ocultarCargandoImagen.classList.remove("cargando-imagen");
}