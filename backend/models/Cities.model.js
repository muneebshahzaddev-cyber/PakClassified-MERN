const { Schema, SchemaTypes,  model } = require('mongoose')

const cites_Schema = new Schema({
    Name: {
        type: SchemaTypes.String,
        required: true,
        minLength: 3,
        maxLength: 50
    },
    // ProvinceID: {
    //     type: SchemaTypes.ObjectId,
    //     // require: true,
    //     ref: "province"
    // }
})

const cites = model('cites', cites_Schema)
module.exports =  cites 