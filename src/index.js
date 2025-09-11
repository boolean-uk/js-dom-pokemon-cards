// Select the container for the cards
const cardsContainer = document.querySelector('.cards');

function createCard(pokemon) {
	// Create card element
	const card = document.createElement('li');
	card.className = 'card';

	// Title
	const title = document.createElement('h2');
	title.className = 'card--title';
	title.textContent = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
	card.appendChild(title);

	// Image
	const img = document.createElement('img');
	img.className = 'card--img';
	img.width = 256;
	img.src = pokemon.sprites.other["official-artwork"].front_default;
	img.alt = pokemon.name;
	card.appendChild(img);

	// Stats list
	const statsList = document.createElement('ul');
	statsList.className = 'card--text';
	pokemon.stats.forEach(statObj => {
		const statItem = document.createElement('li');
		statItem.textContent = `${statObj.stat.name.replace('-', ' ').toUpperCase()}: ${statObj.base_stat}`;
		statsList.appendChild(statItem);
	});
	card.appendChild(statsList);

	// Games section (extended requirement)
	if (pokemon.game_indices && pokemon.game_indices.length > 0) {
		const gamesSection = document.createElement('div');
		gamesSection.className = 'card--games';
		const gamesTitle = document.createElement('strong');
		gamesTitle.textContent = 'Games:';
		gamesSection.appendChild(gamesTitle);
		const gamesList = document.createElement('ul');
		gamesList.style.margin = '0';
		gamesList.style.padding = '0 0 0 1em';
		pokemon.game_indices.forEach(game => {
			const gameItem = document.createElement('li');
			gameItem.textContent = game.version.name;
			gamesList.appendChild(gameItem);
		});
		gamesSection.appendChild(gamesList);
		card.appendChild(gamesSection);
	}

	return card;
}

// Render all cards
data.forEach(pokemon => {
	const card = createCard(pokemon);
	cardsContainer.appendChild(card);
});
