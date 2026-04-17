const express = require('express')
const router = express.Router()
const controllers = require('../controllers/todoapp')

router.get('/getAllTasks', controllers.getAllTasks)
router.get('/getTaskById/:id', controllers.getTaskById)
router.post('/addTask', controllers.addTask)
router.delete('/deleteTask/:id', controllers.deleteTask)
router.put('/updateTask/:id', controllers.updateTask)

router.post('/test', (req, res) => {
    console.log("Test body :", req.body);
    res.send("Check ta console serveur");
});

module.exports = router