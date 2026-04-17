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


module.exports = {writeInFile, readInFile}