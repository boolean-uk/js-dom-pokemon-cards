
//You can start simple and just render a single 
//pokemon card from the first element

function createPokemonCards() {
    const cardContainer = document.querySelector('.cards');
  
    data.forEach(pokemon => {
      const sprite = pokemon.sprites.other["official-artwork"].front_default;
  
      const stats = pokemon.stats.map(stat => ({
        name: stat.stat.name.toUpperCase(),
        value: stat.base_stat
      }));
  
      const card = document.createElement('li');
      card.classList.add('card');
  
      const cardTitle = document.createElement('h2');
      cardTitle.classList.add('card--title');
      cardTitle.textContent = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1); // Capitalize name
  
      const cardImg = document.createElement('img');
      cardImg.classList.add('card--img');
      cardImg.src = sprite;
      cardImg.width = 256;
  
      const cardText = document.createElement('ul');
      cardText.classList.add('card--text');
  
      // Add stats to the card
      stats.forEach(stat => {
        const statItem = document.createElement('li');
        statItem.textContent = `${stat.name}: ${stat.value}`;
        cardText.appendChild(statItem);
      });
  
      card.appendChild(cardTitle);
      card.appendChild(cardImg);
      card.appendChild(cardText);
  
      cardContainer.appendChild(card);
    });
  }
  
createPokemonCards();
