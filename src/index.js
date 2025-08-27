
console.log(data);

//You can start simple and just render a single 
//pokemon card from the first element
console.log(data[0]);

const cardHolder = document.querySelector(".cards")

function extractUrls(obj) {
  let urls = [];
  for (const value of Object.values(obj)) {
    if (typeof value === "string" && value.startsWith("http")) {
      urls.push(value);
    } else if (typeof value === "object" && value !== null) {
      urls = urls.concat(extractUrls(value));
    }
  }
  return urls;
}

function onImageClicked(image, card) {
    const sprites = extractUrls(card.sprites)
    image.setAttribute('src', sprites[Math.floor(Math.random() * 8)])
}

function createImage(card) {
    const image = document.createElement("img")
    image.setAttribute('class', 'card--img')
    image.setAttribute('src', card.sprites.other?.["official-artwork"]?.front_default)
    image.setAttribute('width', '256')
    image.addEventListener('click', () => {onImageClicked(image, card)})
    return image
}

function createStats(card) {
    const cardText = document.createElement("ul")
    cardText.setAttribute('class', 'card--text')
    card.stats.forEach(stat => {
        const statli = document.createElement("li")
        statli.textContent = stat.stat.name.toUpperCase() + ": " + stat.base_stat
        cardText.appendChild(statli)
    })
    return cardText
}

function createGames(card) {
    const cardText = document.createElement("ul")
    cardText.setAttribute('class', 'card--text')
    const gameli = document.createElement("li")
    gameli.textContent = "Appears in games: "
    card.game_indices.forEach(game => {
        gameli.textContent = gameli.textContent + game.version.name + ", "
    })
    cardText.appendChild(gameli)
    return cardText
}

function createCard(card) {
    const listItem = document.createElement("li")
    listItem.setAttribute('class', 'card')
    const title = document.createElement("h2")
    title.setAttribute('class', 'card--title')
    title.textContent = card.name
    listItem.appendChild(title)
    listItem.appendChild(createImage(card))
    listItem.appendChild(createStats(card))
    listItem.appendChild(createGames(card))
    return listItem
}

function renderCards(){
    data.forEach(card => {
        cardHolder.appendChild(createCard(card))
    });
}

renderCards()