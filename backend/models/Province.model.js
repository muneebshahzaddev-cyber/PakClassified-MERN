const { Schema, SchemaTypes, model } = require('mongoose')

const Province_SChema = new Schema({
    Name: {
        type: SchemaTypes.String,
        require: true,
        minLength: 3,
        maxLength: 50
    },
    CountryId: {
        type: SchemaTypes.ObjectId,
        require: true,
        ref: 'country'
    }
})

const province=model('province',Province_SChema)
module.exports=province