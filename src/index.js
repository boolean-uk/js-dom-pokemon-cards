function createCard(pokemon)
{
    const games = pokemon.game_indices.map(game => game.version.name.replace(/-/g, ' ')).join(', ');

    return `
        <li class="card">
            <h2 class="card--title">${pokemon.name}</h2>
            <img
                width="256"
                class="card--img"
                src="${pokemon.sprites.other['official-artwork'].front_default}"
            />
            <ul class="card--text no-bullets">
                <li>HP: ${pokemon.stats[0].base_stat}</li>
                <li>ATTACK: ${pokemon.stats[1].base_stat}</li>
                <li>DEFENSE: ${pokemon.stats[2].base_stat}</li>
                <li>SPECIAL-ATTACK: ${pokemon.stats[3].base_stat}</li>
                <li>SPECIAL-DEFENSE: ${pokemon.stats[4].base_stat}</li>
                <li>SPEED: ${pokemon.stats[5].base_stat}</li>
            </ul>
            <div class="card--text">
                <strong>Appears in:</strong> ${games}
            </div>

        </li>
    `;
}

function renderCards(){

    data.map((pokemon) => {
        el = document.createElement("li");
        el.innerHTML = createCard(pokemon);
        document.getElementById("cards-list").appendChild(el);
    });
}

renderCards();
