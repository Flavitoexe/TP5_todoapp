// const port = require('../backend/app')

const urlApi = `http://localhost:3000/`
const taskList = document.getElementById('task-list')


window.addEventListener('load', displayAllTasks)
async function getAllTasks() {

    try {
        const response = await fetch(urlApi + 'getAllTasks')
        if (!response.ok) { throw new Error(`Response status : ${response.status}`) }

        const data = await response.json()
        console.log('data :',data)
        console.log('data.tasks :',data.tasks)
        console.log('data.taskNb :',data.tasksNb)

        return data

    } catch (error) {
        console.error(error.message)
        return
    }
}

function displayAllTasks() {

    const data = getAllTasks()

    const tasks = data.tasksList
    const nbTasks = data.tasksNb

    console.log('tasks :',tasks)
    console.log('tasksNb:',tasksNb)

    for(let i = 0; i < nbTasks; i++) {
        taskList.innerHTML =+ `
            <div class="task">
                <div class="left-task">
                    <h3>${tasks[i].name}</h3>
                    <div class="checkbox">
                        <input type="checkbox" id="done" name="done"/>
                        <label for="done">Effectuée</label>
                    </div>
                </div>
                <div class="right-task">
                    <button class="update-task">Mettre à jour</button>
                    <button class="delete-task">Supprimer</button>
                </div>
            </div>
        `
    }

}




const checkbox = document.getElementById('done')
// checkbox.addEventListener('click', updateTask)