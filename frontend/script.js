const port = require('../backend/app')

const urlApi = `https://localhost:${port}`



window.addEventListener('load', getAllTasks)
function getAllTasks() {
    fetch(urlApi + '/')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error fetching data : ', error))
}


