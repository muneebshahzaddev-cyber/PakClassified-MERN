const { Schema, SchemaTypes, model } = require('mongoose')

const Country_SChema = new Schema({
    Name: {
        type: SchemaTypes.String,
        require: true,
        minLength: 3,
        maxLength: 50
    },
    Country_Code: {
        type: SchemaTypes.String,
        require: true,
    }
})

const country = model('country', Country_SChema)
module.exports =  country 