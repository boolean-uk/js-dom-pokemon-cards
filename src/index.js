

console.log(data);

//You can start simple and just render a single 
//pokemon card from the first element
console.log(data[0]);

const cards = document.querySelector(".cards")

function getImageArray(curr){
    imageArray = []
    if(typeof curr === "string"){
        imageArray.push(curr)
    } else if(typeof curr === "object" && curr != null) {
        getImageArray(curr)
    }
}

function generateImageArray(sprites, acc){ //Fetching the image array every time is not very efficient, but hey, we are using javascript, nothing is.
    if(typeof sprites === "string"){
        acc.push(sprites)
    } else if(typeof sprites === "object" && sprites !== null){
        for(const key in sprites){
            generateImageArray(sprites[key], acc)
        }
    }
    return acc;
}

function imageListener(image, cardData){
    const imageArray = generateImageArray(cardData.sprites, [])
    const index = imageArray.indexOf(image.src)
    image.src = imageArray[(index+1)%imageArray.length];
}


function renderCard(cardData){
    const newCard = document.createElement("li")
    newCard.className = "card"

    const title = document.createElement("h2")
    const name = cardData.name[0].toUpperCase() + cardData.name.slice(1)
    title.innerText = name
    title.className = "card--title"
    newCard.appendChild(title)

    const image = document.createElement("img")
    image.width = "256"
    image.className = "card--img"
    image.src = cardData.sprites.other?.["official-artwork"]?.front_default
    image.addEventListener("click", () => imageListener(image, cardData))
    newCard.appendChild(image)

    const stats = document.createElement("ul")
    stats.className = "card--text"

    const statNumbers = cardData.stats

    for(var i = 0; i < statNumbers.length; i++){
        const entry = document.createElement("li")
        entry.innerText = `${statNumbers[i].stat.name.toUpperCase()}: ${statNumbers[i].base_stat}`
        stats.appendChild(entry)
    }
    newCard.append(stats)

    const gameIndices = cardData.game_indices
    const games = document.createElement("p")
    games.className = "card--text"
    for(var i = 0; i < gameIndices.length; i++){
        games.innerText = games.innerText + `, ${gameIndices[i].version.name}`
    }
    games.innerText = games.innerText.slice(2) //Remove comma and space at the start

    newCard.appendChild(games)


    cards.appendChild(newCard)
}

function main(){
    for(let i = 0; i < data.length; i++){
        renderCard(data[i])
    }
    getImageArray(data.sprites)
    
}

main()