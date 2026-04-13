const data = require('../data.json')

const getAllTasks = (req, res) => {
    res.json(data)
}

const addTask = (req, res) => {
    
}

const deleteTask = (req, res) => {

}

const updateTask = (req, res) => {

}



module.exports = {getAllTasks, addTask, deleteTask, updateTask}