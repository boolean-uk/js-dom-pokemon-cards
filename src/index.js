function getAllUrls(pokeObject) {
        let urls = [];

        function recurse(obj) {
            for (let key in obj) {
                if (typeof obj[key] === "string") {
                    urls.push(obj[key]); // collect URL string
                } else if (typeof obj[key] === "object" && obj[key] !== null) {
                    recurse(obj[key]); // go deeper
                }
        }
    }

  recurse(pokeObject);
  return urls;
}

function loadPokemon() {
    const cards = document.getElementById("cardsList")

for(const el of data) {
    let games = "";
    for (const game of el.game_indices) {
        games += game.version.name + " ";
    }
    let imgs = getAllUrls(el.sprites)
    let numImgs = imgs.length;
    let imgNr = 0;
    let img = imgs[imgNr]

    let pokemonCard = document.createElement("li");
    pokemonCard.className = "card"
    pokemonCard.innerHTML =
    `
        <h2 class="card--title">${el.name}</h2>
        <img id ="${el.name}" width="256" class="card--img" src="${img}"/>
        <ul class="card--text">
            <li>HP: ${el.stats.find(a => a.stat.name == "hp").base_stat}</li>
            <li>ATTACK: ${el.stats.find(a => a.stat.name == "attack").base_stat}</li>
            <li>DEFENSE: ${el.stats.find(a => a.stat.name == "defense").base_stat}</li>
            <li>SPECIAL-ATTACK: ${el.stats.find(a => a.stat.name == "special-attack").base_stat}</li>
            <li>SPECIAL-DEFENSE: ${el.stats.find(a => a.stat.name == "special-defense").base_stat}</li>
            <li>SPEED: ${el.stats.find(a => a.stat.name == "speed").base_stat}</li>
        </ul>
        <p>${games}</p>
    `;

    
    pokemonCard.addEventListener("click", function() {
        imgNr++;
        img = imgs[imgNr]
        const currentImage = document.getElementById(el.name)
        currentImage.src = img;
    }); 
    cards.appendChild(pokemonCard);
}
}

loadPokemon();

