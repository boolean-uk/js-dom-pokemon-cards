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

    newCard.appendChild(cardTitle)
    newCard.appendChild(cardImage)
    newCard.appendChild(cardStatList)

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