

//You can start simple and just render a single 
//pokemon card from the first element
console.log(data[0]);




function renderTasks() {
    const container = document.querySelector(".cards");

    data.forEach(pokemon => {
       const card = document.createElement("p");
       card.classList.add("card");

       
       const name = document.createElement("h2");
       name.classList.add("card--title");
       name.innerText = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

       const image = document.createElement("img");
       image.classList.add("card--img");
       image.src = pokemon.sprites.other["official-artwork"].front_default;
       image.width = 256;

       const cardText = document.createElement("ul");
       cardText.classList.add("card--text");
    
        card.appendChild(name);
        card.appendChild(image);
        card.appendChild(cardText);

        
       pokemon.stats.forEach(stat => {
        const text = document.createElement("li");
        text.innerText = stat.stat.name.toUpperCase() + ": " + stat.base_stat

        cardText.appendChild(text);

       });


       const appeardIn = document.createElement("li")
       appeardIn.innerText = "Appeared in games:";
       cardText.appendChild(appeardIn)
       const games = document.createElement("ul");
       
        pokemon.game_indices.forEach(game => {
            const gameName = document.createElement("li");
            gameName.innerText = game.version.name.toUpperCase();

            
            games.appendChild(gameName);
        });
        cardText.appendChild(games);


        container.appendChild(card);

    });
    data.map((d) => {
        console.log(d);
        el = document.createElement("li");
        el.innerHTML = d.name;
        console.log(document.getElementById("pokemon"));
        document.getElementById("pokemon").appendChild(el);
    });

}
console.log("pokemon", data)
renderTasks();
function main() {}