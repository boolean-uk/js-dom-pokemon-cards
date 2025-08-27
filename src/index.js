
console.log(data);

//You can start simple and just render a single 
//pokemon card from the first element
console.log(data[0]);

function getLeafString(pokemonObj){
    let urls = []

    function recFindLeaf(obj){
        for (const key in obj){
            value = obj[key]
            if (value != null && typeof value == "string"){
                urls.push(value)
            }
            else if (value != null && typeof value == "object"){
                recFindLeaf(value)
            }
        }

    }
    recFindLeaf(pokemonObj)
    return urls
}

function getRandomNr(roof){
    return Math.floor(Math.random()*(roof+1))
}

function renderCards() {
    const cards = document.getElementsByClassName("cards")[0];
    data.map((p) => {
        let games = p.game_indices.map(g => g.version.name).join(", ");
        let sprites = getLeafString(p.sprites)
        //console.log("sprites",sprites)
        let numberOfSprites = sprites.length;
        //let clickCounter = 0;
        let sprite = sprites[getRandomNr(numberOfSprites)]
        pokemonCard = document.createElement("li");
        pokemonCard.className = "card";
        pokemonCard.innerHTML = `
        <h2 class="card--title">${p.name}</h2>
        <img 
            width="256"
            class="card--img"
            src="${sprite}"
            id="${p.name}"
        />
        <ul class="card--text">
            <li><b>HP:</b> ${p.stats.find(s => s.stat.name == "hp").base_stat}</li>
            <li><b>ATTACK:</b> ${p.stats.find(s => s.stat.name == "attack").base_stat}</li>
            <li><b>DEFENSE:</b> ${p.stats.find(s => s.stat.name == "defense").base_stat}</li>
            <li><b>SPECIAL-ATTACK:</b> ${p.stats.find(s => s.stat.name == "special-attack").base_stat}</li>
            <li><b>SPECIAL-DEFENSE:</b> ${p.stats.find(s => s.stat.name == "special-defense").base_stat}</li>
            <li><b>SPEED:</b> ${p.stats.find(s => s.stat.name == "speed").base_stat}</li>
            <li><b><i>GAMES:</i></b> <br>
            <i>${games}</i></li>
        </ul>
        `
        pokemonCard.addEventListener("click", function(){
            //clickCounter ++
            sprite = sprites[getRandomNr(numberOfSprites)]
            //console.log(clickCounter)
            console.log(sprite)
            const img = document.getElementById(p.name);
            img.src = sprite;
            
            console.log(img)
            //renderCards()
        })
        //console.log(document.getElementsByClassName("cards"))
        console.log(pokemonCard)
        cards.appendChild(pokemonCard);


    });
}

renderCards();

function main() {}