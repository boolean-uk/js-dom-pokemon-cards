console.log(data[0])

const allCards = document.querySelector(".cards")

function createOnePokemon(onePokemonObject) {
    const newCard = document.createElement('li')
    newCard.classList.add("card", 'no-list-style')

    const cardTitle = document.createElement('h1')
    cardTitle.classList.add('card--title')
    cardTitle.textContent = onePokemonObject.name.charAt(0).toUpperCase() + onePokemonObject.name.slice(1)

    const cardImage = document.createElement('img')
    cardImage.classList.add('card--img')
    cardImage.setAttribute('src', onePokemonObject.sprites.other["official-artwork"].front_default)

    const cardStatList = document.createElement('ul')
    for(const stats of onePokemonObject.stats) {
        const statListItem = document.createElement('li')
        statListItem.classList.add('card--text', 'no-list-style')
        statListItem.textContent = stats.stat.name.toUpperCase() + ": " + stats.base_stat
        cardStatList.appendChild(statListItem)
    }

    const cardGameList = document.createElement('ul')

    for (const games of onePokemonObject.game_indices) {
        const gameListItem = document.createElement('li')
        gameListItem.classList.add('card--text')
        gameListItem.textContent = games.version.name.toUpperCase() + ": " + games.game_index
        cardGameList.appendChild(gameListItem)
    }

    newCard.appendChild(cardTitle)
    newCard.appendChild(cardImage) 
    newCard.appendChild(cardStatList)
    newCard.appendChild(cardGameList)

    allCards.appendChild(newCard)
}

function createAllPokemon(allPokemonObject) {
    allCards.innerHTML = ""
    for (const pokemon of allPokemonObject) {
        createOnePokemon(pokemon)
    }
}

function main() {
    createAllPokemon(data)
}

main()