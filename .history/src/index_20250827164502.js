
//console.log(data);

//You can start simple and just render a single 
//pokemon card from the first element

const pokemonListUL = document.querySelector(".cards")

// Create card element
function createCard(pokemon) {
    const card = document.createElement("li")
    const title = document.createElement("h2")
    const image = document.createElement("img")
    const info = document.createElement("ul")

    title.innerHTML = pokemon.name

    card.appendChild(title)

    /*
    checkBox.setAttribute('type', 'checkbox')
    checkBox.checked = task.isDone
    checkBox.addEventListener('click', () => {handleTaskClicked(task)}) */
    return checkBox
}

function renderTasks() {
    console.log("In renderTasks")
    console.log(data)
    pokemonListUL.innerHTML = "";

    // Loop through the data and build the list item for it, and append it to the task list
    for (let i = 0; i < data.length; i++) {
        const pokemon = data[i]

        // Create card
        const pokemonLi = document.createElement('li')
        pokemonLi.className = "card"

        // Title
        const title = document.createElement("h2")
        title.innerText = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)
        pokemonLi.appendChild(title)
        
        // Image
        const image = document.createElement("img")
        image.src = pokemon.sprites.front_default
        pokemonLi.appendChild(image)

        // Stats list
        const statsUl = document.createElement("ul")

        // Stats elements
        
        for (let y = 0; y < pokemon.stats.length; y++) {
            const stat = pokemon.stats[y]
            const statLi = document.createElement('li')
            console.log(stat.stat)
            statLi.innerText = stat.stat.name.toUpperCase() + ": " + stat.base_stat
            statsUl.appendChild(statLi)
        }

        // Append statsList
        pokemonLi.appendChild(statsUl)

        // Append card object to list
        pokemonListUL.appendChild(pokemonLi)

    }
} 



// Call the initial render
function main() {
    renderTasks()
}

main()

console.log(data[0]);