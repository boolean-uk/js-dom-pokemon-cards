console.log("index.js loaded");

const cardsList = document.querySelector(".cards");

console.log("data length:", data.length);
console.log(data[0]);

function createCard(pokemon) {
    const li = document.createElement("li");
    li.className = "card";

    const title = document.createElement("h2");
    title.className = "card--title";
    title.textContent = pokemon.name;
    li.appendChild(title);

    const img = document.createElement("img");
    img.className = "card--img";
    img.width = 256;
    img.src = pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default;
    li.appendChild(img);

    const statsList = document.createElement("ul");
    statsList.className = "card--text";
    pokemon.stats.forEach(statObj => {
        const liStat = document.createElement("li");
        liStat.textContent = `${statObj.stat.name.toUpperCase()}: ${statObj.base_stat}`;
        statsList.appendChild(liStat);
    });
    li.appendChild(statsList);

    return li;
}

data.forEach(pokemon => {
    const card = createCard(pokemon);
    cardsList.appendChild(card);
});
