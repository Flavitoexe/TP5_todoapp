const fs = require('fs')

const writeInFile = (dataFile, content) => {

    const jsonContent = JSON.stringify(content)

    fs.writeFile(dataFile, jsonContent, 'utf-8', (error) => {
        if (error) {
            console.error('Error writing in file : ', error)
            return error
        }
        console.log('File written successfully')
    })

}

module.exports = {writeInFile}