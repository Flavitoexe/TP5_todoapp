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
            const data = await response.json()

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
    // Recuperer les données à modifier
    const newName = document.getElementById('task-name').value
    const newDesc = document.getElementById('task-desc').value

    if (!newName && !newDesc) return

    const task = getTaskById(id)

    if (!task) {
        console.error(`Error getting task with id: ${id}`)
        return
    }

    if (!newName) newName = task.task
    if (!newDesc) newDesc = task.desc

    const newVariables = {
        id: id,
        newName: newName,
        newDesc: newDesc
    }

    try {
        
        const response = fetch(`${urlApi}updateTask/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newVariables)
        })

        if (response.ok) {
            const data = await response.json()

            console.log('truc a suppcupdatetask',document.querySelector('.single-task'))
            document.querySelector('.single-task').remove()

            await displayAllTasks()
            return data
        } else {
            throw new Error(`Error : updateTask. Response status : ${response.status}`)
        }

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

                <input class='submit-btn' type="submit" value="Ajouter">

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
                    <h3 onclick='displayTaskById(${tasks[i].id})'>${tasks[i].task}</h3>
                    <div class="checkbox">
                        <input type="checkbox" id="done-${tasks[i].id}" name="done-${tasks[i].id}"/>
                        <label for="done-${tasks[i].id}">Effectuée</label>
                    </div>
                </div>
                <div class="right-task">
                    <button class="update-task task-btn" onclick="updateTask(${tasks[i].id})">Mettre à jour</button>
                    <button class="delete-task task-btn" onclick="deleteTask(${tasks[i].id})">Supprimer</button>
                </div>
            </div>
        `
    }

}

async function displayTaskById(id) {

    const taskData = await getTaskById(id)
    const task = taskData.task
    console.log(task)

    let singleTask = document.createElement('div')
    singleTask.id = `task-${id}`
    singleTask.innerHTML = `
        <div class='single-task'>
            <div class='upper-single-task'>
                <h2>${task.task}</h2>
                <p class='date'>${task.date}</p>
            </div>

            <p>${task.desc}</p>

            <div class='lower-single-task'>
                <button class='single-task-btn' onclick='displayUpdateTask(${task.id})'>Modifier</button>
            </div>

        </div>
    `

    document.getElementById('main').append(singleTask)
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.preventDefault()
            singleTask.remove()
        }
    })

}

async function displayUpdateTask(id) {

    let data = await getTaskById(id)
    let task = data.task
    console.log('task passée en param :', task)
    let singleTask = document.querySelector('.single-task')
    // let singleTask = document.getElementById(`task-${task.id}`)
    console.log('task récupérée',singleTask)
    singleTask.innerHTML = `
        <div class='single-task'>
            <form action="" method="PUT" id="update-task-form">
                <div class="add-task-labels">
                    <input type="text" name="task-name" class="add-task-inputs" id="task-name" placeholder='${task.task}' required>
                    <input type="text" name="task-desc" class="add-task-inputs" id="task-desc" placeholder='${task.desc}'>
                </div>
                <input class='submit-btn' type="submit" value="Modifier">

            </form>

        </div>
    `

    document.getElementById('update-task-form').addEventListener('submit', (event) => {
        event.preventDefault()
        updateTask(task.id)
    })
}



const checkbox = document.getElementById('done')
// checkbox.addEventListener('click', updateTask)