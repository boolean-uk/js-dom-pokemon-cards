const cards = document.querySelector(".cards");

data.map((d) => {
    let el = document.createElement("div");
    el.classList.add("card");
    
    let title = document.createElement("h2");
    title.classList.add("card--title");
    title.textContent = d.name;
    el.appendChild(title);
    
    let img = document.createElement("img");
    img.classList.add("card-img");
    img.width = 256;
    img.src = d.sprites.other["official-artwork"].front_default;
    el.appendChild(img);
    
    let text = document.createElement("ul");
    text.classList.add("card--text");
    d.stats.map((stat) => {
        let statEl = document.createElement("li");
        statEl.textContent = stat.stat.name.toLocaleUpperCase() + ": " + stat.base_stat;
        text.appendChild(statEl);
    });
    el.appendChild(text);
    
    let gameListHeading = document.createElement("h3");
    gameListHeading.textContent = "Featured Games";
    el.appendChild(gameListHeading);
    
    let gameList = document.createElement("div");
    gameList.classList.add("card--game-list");
    
    d.game_indices.map((game) => {
       let gameEl = document.createElement("ul");
       gameEl.textContent = game.version.name;
       gameEl.classList.add("game-list-item");
       gameList.appendChild(gameEl);
    });
    el.appendChild(gameList);
    
    
    
    cards.appendChild(el);
});