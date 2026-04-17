const tasksList = require('../data.json')
const utils = require('./utils')
const fs = require('fs')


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
const dataFile = "./data.json"
let tasksNb = 2

const getAllTasks = (req, res) => {
    console.log("entrée dans controller.getalltask")
    const data = utils.readInFile(dataFile)
    const tasksList = JSON.parse(data)
    // let currentTodos = JSON.parse(dataFile)

    res.json({
        status: 200,
        message: "Tasks found",
        tasksNb: tasksList.length,
        tasksList
    })
}

// const getTaskById = (req, res) => {

//     const id = parseInt(req.params.id)
//     const tasks = data
//     const task = tasks.find( task => task.id === id )

//     if (!task) {
//         res.status(404).json({
//             status: 404,
//             message: "Task not found"
//         })
//     } else {
//         res.status(200).json({
//             status: 200,
//             message: "Task found",
//             task
//         })
//     }

// }

const addTask = (req, res) => {
    console.log('entrée dans controller.addtask')

    const fileData = utils.readInFile(dataFile)

    let currentTodos = JSON.parse(fileData)
    console.log('currentTodos from controllers.addTask : ', currentTodos)

    
    req.body.id = currentTodos.length
    // console.log('req.body : ', req.body)

    // console.log('currenttodos length from controllers.addTask before push: ', currentTodos.length)
    currentTodos.push(req.body)
    tasksNb = currentTodos.length
    // console.log('currenttodos length from controllers.addTask after push: ', currentTodos.length)


    console.log('currentTodos after push : ', currentTodos)
    const error = utils.writeInFile(dataFile, currentTodos)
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



module.exports = {getAllTasks, addTask, deleteTask, updateTask}
// module.exports = {getAllTasks, getTaskById, addTask, deleteTask, updateTask}