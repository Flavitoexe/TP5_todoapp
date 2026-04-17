const express = require('express')
const app = express()

const port = 3000

const cors = require('cors')
app.use(cors({origin: '*'}))
app.use(express.json())

const router = require('./router/todoapp')
app.use(router)

app.listen(port, () => console.log(`Server listening on port ${port}`))

module.exports = port