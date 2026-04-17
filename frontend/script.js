// const port = require('../backend/app')

const urlApi = `http://localhost:3000/`
const taskList = document.getElementById('task-list')


window.addEventListener('load', displayAllTasks)
async function getAllTasks() {

    try {
        const response = await fetch(urlApi + 'getAllTasks')
        if (!response.ok) { throw new Error(`Error : getAllTasks. Response status : ${response.status}`) }

        const data = await response.json()

        return data

    } catch (error) {
        console.error(error.message)
        return
    }
}

async function getTaskById(id) {

    try {
        const response = await fetch(`${urlApi}getTaskById/${id}`)
        if (!response.ok) { throw new Error(`Error : getTaskById. Response status : ${response.status}`) }

        const data = await response.json()
        console.log('task by id : ', data)

        return data

    } catch (error) {
        console.error(error.message)
        return
    }
}

async function addTask() {

    const newName = document.getElementById('task-name')
    const newDesc = document.getElementById('task-desc')

    if (newName.value.trim() === '') {
        alert('Le nom de la tâche ne peut pas être vide')
        return
    }

    const newTask = {
        id: -1,
        task: newName.value,
        done: false,
        desc: newDesc.value,
        date: ''
    }

    try {
        
        // const newDate = new Date()
        const response = await fetch(urlApi + 'addTask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTask)
        })
        if (response.ok) {
            await response.json()

            document.getElementById('active-menu').remove()

            await displayAllTasks()
        } else {
            throw new Error(`Error : addTask. Response status : ${response.status}`)
        }

    } catch (error) {
        console.error(error)
        return
    }

}

async function deleteTask(id) {

    if (!confirm("Supprimer cette tâche ?")) return

    try {
        
        const response = await fetch(`${urlApi}deleteTask/${id}`, {
            method: 'DELETE'
        })
        if (response.ok) {
            await response.json()

            await displayAllTasks()
        } else {
            throw new Error(`Error : deleteTask. Response status : ${response.status}`)
        }

    } catch (error) {
        console.error(error)
        return
    }
}

async function updateTask(id) {

    // const data = document.getElementById('data')

    try {
        
        const response = fetch(`${urlApi}updateTask/${id}`, {
            method: 'PUT',
            body: JSON.stringify()
        })

    } catch (error) {
        console.error(error)
        return
    }
}

const add = document.querySelector('.add-task')
add.addEventListener('click', () => {
    displayAddTaskMenu()
})


function displayAddTaskMenu() {

    let addTaskMenu = document.createElement('div')
    addTaskMenu.id = 'active-menu'
    addTaskMenu.innerHTML = `
        <div class="add-task-menu">
            <h3>Ajout d'une tâche</h3>

            <form action="" method="POST" id="add-task-form">
                <div class="add-task-labels">
                    <label for="task-name">Nom de la tâche : </label>
                    <input type="text" name="task-name" class="add-task-inputs" id="task-name" required>
                </div>

                <div class="add-task-labels">
                    <label for="task-desc">Description de la tâche : </label>
                    <input type="text" name="task-desc" class="add-task-inputs" id="task-desc">
                </div>

                <input type="submit" value="Ajouter">

            </form>
        </div>
    `

    document.getElementById('main').appendChild(addTaskMenu)

    document.getElementById('add-task-form').addEventListener('submit', (event) => {
        event.preventDefault()
        addTask()
    })
}


async function displayAllTasks() {

    const data = await getAllTasks()
    const tasks = data.tasksList
    taskList.innerHTML = ''


    for(let i = 0; i < tasks.length; i++) {
        console.log(`task number ${i} : `, tasks[i])
        taskList.innerHTML += `
            <div class="task" id='${tasks[i].id}'>
                <div class="left-task">
                    <h3>${tasks[i].task}</h3>
                    <div class="checkbox">
                        <input type="checkbox" id="done" name="done"/>
                        <label for="done">Effectuée</label>
                    </div>
                </div>
                <div class="right-task">
                    <button class="update-task" onclick="updateTask(${tasks[i].id})">Mettre à jour</button>
                    <button class="delete-task" onclick="deleteTask(${tasks[i].id})">Supprimer</button>
                </div>
            </div>
        `
    }

}



const checkbox = document.getElementById('done')
// checkbox.addEventListener('click', updateTask)