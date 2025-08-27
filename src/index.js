console.log(data[0].sprites)

const rootCardList = document.getElementsByClassName('cards')[0];

data.forEach(poke_ob => {
    // Children in card element.
    const li = document.createElement('li');
    const h2 = document.createElement('h2');
    const img = document.createElement('img');
    const ul = document.createElement('ul');
    const p = document.createElement('p');

    // li
    li.className = 'card';

    // h2
    h2.textContent = capitalize(poke_ob.name);
    h2.className = 'card--title';
    li.appendChild(h2);

    // img
    let spriteIndex = 0;
    const sprites = [
        poke_ob.sprites.other["official-artwork"].front_default,
        ...Object.values(poke_ob.sprites).filter(v => typeof v === "string")
    ];
    img.addEventListener("click", () => {
        spriteIndex = (spriteIndex + 1) % sprites.length;
        img.src = sprites[spriteIndex];
    });

    img.width = '256';
    img.className = 'card--img';
    img.src = poke_ob.sprites.other["official-artwork"].front_default;
    li.appendChild(img);

    // ul
    ul.className = 'card--text';
    poke_ob.stats.forEach(poke_stat => {
        const stat_li = document.createElement('li');
        stat_li.textContent = (poke_stat.stat.name + ": " + poke_stat.base_stat).toUpperCase();
        ul.appendChild(stat_li);
    })
    li.appendChild(ul);

    //p
    p.className = 'card--text'
    p.textContent = "Appeared in Pokemon "
    let games = [];
    poke_ob.game_indices.forEach(poke_game => {
        games.push(capitalize(poke_game.version.name));
    })
    p.textContent += arrayToStringWithAnd(games) + "."

    li.appendChild(p)

    rootCardList.appendChild(li)
});

var nextImg = ((sprites) => {
    var currImg = sprites.values();

    return () => {
        console.log(currImg);
    }

})

function capitalize(s) {
    return String(s).charAt(0).toUpperCase() + String(s).slice(1);
}

function arrayToStringWithAnd(arr) {
    return new Intl.ListFormat('en-US', { style: 'long', type: 'conjunction' }).format(arr);
}
