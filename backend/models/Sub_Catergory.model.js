const { Schema, SchemaTypes, model } = require('mongoose')

const sub_Caategory_Schema = new Schema({
    Name: {
        type: SchemaTypes.String,
        require: true,
        minLength: 3,
        maxLength: 50
    },
    Description: {

        type: SchemaTypes.String,
        require: true,
        minLength: 15,
        maxLength: 200
    },
    Img: {
        type: SchemaTypes.String,
        require: true
    },
    adevertisement_catagory_id: {
        type: SchemaTypes.ObjectId,
        require: true,
        ref: "advertismentCatagory"
    }
})

const sub_catagory = model('sub_catagory', sub_Caategory_Schema)
module.exports = sub_catagory  