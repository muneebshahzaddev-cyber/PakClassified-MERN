const { Schema, SchemaTypes, model } = require('mongoose')

const advertisment_Catagory_Schema = new Schema({
    Name: {
        type: SchemaTypes.String,
        required: true,
        minLength: 3,
        maxLength: 50
    },
    Img: {
        type: SchemaTypes.String,
        required: true
    }
})

const advertismentCatagory = model("advertismentCatagory", advertisment_Catagory_Schema)
module.exports = advertismentCatagory 