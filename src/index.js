

const pokemonCard = document.createElement('ul');
pokemonCard.className = 'cards';

data.forEach(pokemon => {
    const card = document.createElement('ul');
    card.className = 'card';

    const name = document.createElement('h2');
    name.className = 'card--title';
    name.textContent = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

    const img = document.createElement('img');
    img.className = 'card--img';
    img.width = 256;
    img.src = pokemon.sprites.other['official-artwork'].front_default;

    const statsList = document.createElement('ul');
    statsList.className = 'card--text';
    pokemon.stats.forEach(stat => {
        const stats = document.createElement('li');
        stats.textContent = `${stat.stat.name.toUpperCase()}: ${stat.base_stat}`;
        statsList.appendChild(stats);
    });

    card.appendChild(name);
    card.appendChild(img);
    card.appendChild(statsList);

    pokemonCard.appendChild(card);
});


document.body.appendChild(pokemonCard);