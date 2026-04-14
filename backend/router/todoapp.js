const express = require('express')
const router = express.Router()
const controllers = require('../controllers/todoapp')

router.get('/getAllTasks', controllers.getAllTasks)
router.get('/getTask/:id', controllers.getTaskById)
router.post('/addTask', controllers.addTask)
router.delete('/deleteTask', controllers.deleteTask)
router.put('/updateTask', controllers.updateTask)

module.exports = router