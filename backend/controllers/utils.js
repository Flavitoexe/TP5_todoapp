const fs = require('fs')

const writeInFile = (dataFile, content) => {

    const jsonContent = JSON.stringify(content)

    fs.writeFileSync(dataFile, jsonContent, 'utf-8', (error) => {
        if (error) {
            console.error('Error writing in file : ', error)
            return error
        }
        console.log('File written successfully')
    })

}

const readInFile = (dataFile) => {

    const fileData = fs.readFileSync(dataFile, 'utf-8', (error, data) => {
        if (error) { 
            console.error('Error reading file (controllers.addTask)', error)
        } else {
            return data
        }
    })

    return fileData
}

const strToObject = (dataFile) => {

    const data = readInFile(dataFile)
    const tasksList = JSON.parse(data)
    return tasksList
}

const formatDate = (time) => {

    const date = new Date(time)

    const pad = (n) => n.toString().padStart(2, '0')

    const hours = pad(date.getHours())
    const minutes = pad(date.getMinutes())
    const seconds = pad(date.getSeconds())
    
    const day = pad(date.getDate())
    const month = pad(date.getMonth() + 1)
    const year = date.getFullYear()

    return `${hours}:${minutes}:${seconds} ${day}/${month}/${year}`

}

module.exports = {writeInFile, readInFile, strToObject, formatDate}