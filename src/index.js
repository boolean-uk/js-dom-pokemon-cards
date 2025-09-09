const cards = document.querySelector(".cards");

let sprites = {};


function extract(object) {
    if (object == null) {
        return object;
    }

    // Check if dictionary
    if (object.constructor === Object) {
        Object.keys(object).forEach((key) => {
            extract(object[key]);
        })
    } else {
        return object;
    }
}

function createImageElement(name, source) {
    let img = document.createElement("img");
    img.classList.add("card-img");
    img.alt = name;
    img.width = 256;
    img.src = source;
    return img;
}

function getCurrentSlide(name) {
    return sprites[name].sprites[sprites[name].currentSlide];
}

function loadCurrentSlide(name) {
    return createImageElement(name, getCurrentSlide(name, sprites));
}


data.map((d) => {
    let el = document.createElement("div");
    el.classList.add("card");

    let title = document.createElement("h2");
    title.classList.add("card--title");
    title.textContent = d.name;
    el.appendChild(title);

    let slideshowContainer = document.createElement("div");
    slideshowContainer.classList.add("card--slideshow");
    slideshowContainer.width = 256;

    sprites[d.name] = {
        currentSlide: 2,
        sprites: [],
    };

    Object.keys(d.sprites).forEach((key) => {
        let imgSrc = extract(d.sprites[key]);
        if (imgSrc != null) {
            sprites[d.name].sprites.push(imgSrc);
        }
    });
    
    let img = loadCurrentSlide(d.name);
    slideshowContainer.appendChild(img);


    let previousButton = document.createElement("a");
    previousButton.classList.add("prev");
    previousButton.textContent = "Previous";
    previousButton.onclick = () => {
        if (sprites[d.name].currentSlide > 0) {
            sprites[d.name].currentSlide -= 1;
            let img = loadCurrentSlide(d.name);
            slideshowContainer.textContent = "";
            slideshowContainer.appendChild(img);
        }
    };
    el.appendChild(previousButton);

    let nextButton = document.createElement("a");
    nextButton.classList.add("next");
    nextButton.textContent = "Next";
    nextButton.onclick = () => {
        if (sprites[d.name].currentSlide < sprites[d.name].sprites.length - 1) {
            sprites[d.name].currentSlide += 1;
            let newImg = loadCurrentSlide(d.name);
            slideshowContainer.textContent = "";
            slideshowContainer.appendChild(newImg);
        }
    };
    el.appendChild(nextButton);

    el.appendChild(slideshowContainer);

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