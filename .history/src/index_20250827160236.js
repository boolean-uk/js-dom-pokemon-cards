
console.log(data);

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
        const task = data[i]
        const taskLi = document.createElement('li')
        taskLi.setAttribute('id', task.id)
        taskLi.innerText = task.title
        taskLi.appendChild(createCard(task))
        pokemonListUL.appendChild(taskLi)

    }
} 



// Call the initial render
function main() {
    renderTasks()
}

main()

console.log(data[0]);