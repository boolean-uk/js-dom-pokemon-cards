const cardsDocument = document.querySelector('.cards');
const cardImages = [];

function drawCard(cardIndex){
    const card = document.createElement('li');
    card.classList.add('card');
    const cardTitle = document.createElement('h2');
    cardTitle.classList.add('card--title');
    cardTitle.textContent = data[cardIndex].name;
    const cardImage = document.createElement('img');
    cardImage.classList.add('card--img');
    cardImage.width = 256;
    cardImage.src = data[cardIndex].sprites.front_default;
    const cardInfo = document.createElement('ul');
    cardInfo.classList.add('card--text');
    data[cardIndex].stats.forEach((stat) => {
        const statItem = document.createElement('li');
        statItem.textContent = `${stat.stat.name.toUpperCase()}: ${stat.base_stat}`;
        cardInfo.appendChild(statItem);
    });
    const firstAppeared = document.createElement('li');
    firstAppeared.textContent = `Appears in: ${appearsIn(cardIndex)}`;

    card.appendChild(cardTitle);
    card.appendChild(cardImage);
    card.appendChild(cardInfo);
    card.appendChild(firstAppeared);
    cardsDocument.appendChild(card);
    cardImages.push(cardImage);
    cardImage.addEventListener('click', () => {
        useNextSprite(cardIndex);
    });
}

function initCompleteSpriteArray(cardIndex){
    const completeSpriteArray = [];

    const defaultSprites = Object.values(data[cardIndex].sprites);
    defaultSprites.forEach((sprite) => {
        if(typeof sprite === 'string'){
            completeSpriteArray.push(sprite);
        }
    });
    const dreamWorldSprites = Object.values(data[cardIndex].sprites.other.dream_world);
    dreamWorldSprites.forEach((sprite) => {
        if(typeof sprite === 'string'){
            completeSpriteArray.push(sprite);
        }
    });
    const versionSprites = Object.keys(data[cardIndex].sprites.versions)
    versionSprites.forEach((generation) => {
        const generationSprites = Object.values(data[cardIndex].sprites.versions[generation]);
        generationSprites.forEach((sprite) => {
            Object.values(sprite).forEach((sprite) => {
                if(typeof sprite === 'string'){
                    completeSpriteArray.push(sprite);
                }
            });
        });
    });
    return completeSpriteArray;
}

function useNextSprite(cardIndex){
    const pokemon = data[cardIndex];
    pokemon.spriteIndex++;
    cardImages[cardIndex].src = pokemon.completeSpriteArray[pokemon.spriteIndex];
}

function init(){
    data.forEach((pokemon) => {
        drawCard(data.indexOf(pokemon));
        pokemon.spriteIndex = 0;
        pokemon.completeSpriteArray = initCompleteSpriteArray(data.indexOf(pokemon));
    });
}

function appearsIn(cardIndex){
    let games = '';
    data[cardIndex].game_indices.forEach((game) => {
        games += `${game.version.name}, `;
    });
    return games.slice(0, -2);
}


init();
