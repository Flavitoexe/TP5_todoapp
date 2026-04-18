const utils = require('./utils')
const fs = require('fs')

const dataFile = "./data.json"

const getAllTasks = (req, res) => {
    console.log("entrée dans controller.getalltask")
    const tasksList = utils.strToObject(dataFile)

    res.json({
        status: 200,
        message: "Tasks found",
        tasksNb: tasksList.length,
        tasksList
    })
}

const getTaskById = (req, res) => {

    const id = parseInt(req.params.id)
    if (id === -1 || id === undefined) {
        res.status(500).json({
            status: 500,
            message: 'Error with id'
        })
        return
    }

    const currentTodos = utils.strToObject(dataFile)
    const task = currentTodos.find( task => task.id === id )
    console.log(task)
    if (!task || task === undefined) {
        res.status(404).json({
            status: 404,
            message: 'Task not found'
        })
        return
    } else {
        res.status(200).json({
            status: 200,
            message: "Task found",
            task
        })
    }

}

const addTask = (req, res) => {
    console.log('entrée dans controller.addtask')

    const fileData = utils.readInFile(dataFile)

    let currentTodos = JSON.parse(fileData)

    req.body.id = Date.now()
    req.body.date = utils.formatDate(Date.now())

    currentTodos.push(req.body)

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
    console.log('Entrée dans controllers.deleteTask : ')

    const idToDelete = parseInt(req.params.id)
    if (idToDelete === -1 || idToDelete === undefined) {
        res.status(500).json({
            status: 500,
            message: 'Error with id'
        })
        return
    }

    const currentTodos = utils.strToObject(dataFile)
    const task = currentTodos.find( task => task.id === idToDelete )
    if (task === undefined) {
        res.status(404).json({
            status: 404,
            message: 'Task not found'
        })
        return
    }

    currentTodos.splice(currentTodos.indexOf(task), 1)
    console.log(currentTodos)

    const error = utils.writeInFile(dataFile, currentTodos)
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
    console.log('Entrée dans controllers.updatetask : ')

    const idToUpdate = parseInt(req.params.id)
    if (idToUpdate === -1 || idToUpdate === undefined) {
        res.status(500).json({
            status: 500,
            message: 'Error with id'
        })
        return
    }

    const currentTodos = utils.strToObject(dataFile)
    const task = currentTodos.find( task => task.id === idToUpdate )
    if (task === undefined) {
        res.status(404).json({
            status: 404,
            message: 'Task not found'
        })
        return
    }

    const newVariables = req.body
    console.log("Données reçues du Front :", newVariables);

    // const fileData = utils.readInFile(dataFile)

    // let currentTodos = JSON.parse(fileData)

    let updatedTask = currentTodos.find( task => task.id === req.body.id)
    console.log('updatedtask avant changment : ', updatedTask)

    updatedTask.task = newVariables.newName
    updatedTask.desc = newVariables.newDesc
    updatedTask.date = utils.formatDate(Date.now())
    console.log('updatedtask après changment : ', updatedTask)

    console.log('currentodos : ', currentTodos)

    const error = utils.writeInFile(dataFile, currentTodos)
    if (error) {
        res.status(500).json({
            status: 500,
            message: 'Error writing in file'
        })
    } else {
        res.status(200).json({
            status: 200,
            message: 'Task updated successfully'
        })
    }

}



module.exports = {getAllTasks, getTaskById, addTask, deleteTask, updateTask}