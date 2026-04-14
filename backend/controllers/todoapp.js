const tasksList = require('../data.json')
const utils = require('./utils')

let todos = [
    {
        "id": 0,
        "task": "test task",
        "done": false,
        "desc": "Ceci est une task test pour voir si ca marche"
    },
    {
        "id": 1,
        "task": "test task 2",
        "done": false,
        "desc": "Ouai voila"
    }
]
const dataFile = "../data.json"

const getAllTasks = (req, res) => {
    // res.send(data)
    res.json({
        status: 200,
        message: "Tasks found",
        tasksNb: todos.length,
        tasksList
    })
}

const getTaskById = (req, res) => {

    const id = parseInt(req.params.id)
    const tasks = tasksList
    const task = tasks.find( task => task.id === id )

    if (!task) {
        res.status(404).json({
            status: 404,
            message: "Task not found"
        })
    } else {
        res.status(200).json({
            status: 200,
            message: "Task found",
            task
        })
    }

}

const addTask = (req, res) => {

    // req = nouvel objet envoyé par l'user
    // res = message, status, ce qui est renvoyé en json
    req.id = todos.length - 1
    todos.push(req)

    const error = utils.writeInFile(dataFile, todos)
    if (error) {
        res.status(500).json({
            status: 500,
            message: 'Error writing in file'
        })
    } else {
        res.status(200).json({
            status: 200,
            message: 'Task added successfully'
        })
    }

}

const deleteTask = (req, res) => {

    // req contient un id (pour l'instant)
    const task = data.find( task => task.id === req )
    todos.splice(todos.indexOf(task), 1)

    const error = utils.writeInFile(dataFile, todos)
    if (error) {
        res.status(500).json({
            status: 500,
            message: 'Error writing in file'
        })
    } else {
        res.status(200).json({
            status: 200,
            message: 'Task removed successfully'
        })
    }
}

const updateTask = (req, res) => {

}



module.exports = {getAllTasks, getTaskById, addTask, deleteTask, updateTask}