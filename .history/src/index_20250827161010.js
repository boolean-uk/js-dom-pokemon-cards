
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
        const pokemon = data[i + 1]

        // Create card
        const pokemonLi = document.createElement('li')

        // Title
        const title = document.createElement("h2")
        title.textContent = pokemon.name.toString
        console.log(pokemon.name)

        
        /*
        const image = document.createElement("img")
        const info = document.createElement("ul") */


        pokemonListUL.appendChild(pokemonLi)

    }
} 



// Call the initial render
function main() {
    renderTasks()
}

main()

console.log(data[0]);