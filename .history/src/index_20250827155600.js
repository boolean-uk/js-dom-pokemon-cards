
console.log(data);

//You can start simple and just render a single 
//pokemon card from the first element

const pokemonListUL = document.querySelector(".cards")

// Create card element
function createTaskCheckBox(id) {
    const checkBox = document.createElement("input")
    checkBox.setAttribute('type', 'checkbox')
    checkBox.checked = task.isDone
    checkBox.addEventListener('click', () => {handleTaskClicked(task)})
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
        taskLi.appendChild(createTaskCheckBox(i + 1))
        pokemonListUL.appendChild(taskLi)

    }
} 



// Call the initial render
function main() {
    renderTasks()
}

main()

console.log(data[0]);