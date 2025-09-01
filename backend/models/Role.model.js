const { Schema, SchemaTypes, model } = require('mongoose')
const role_Schema = new Schema(
    {
        Name: {
            type: SchemaTypes.String,
            require: true,
            minLength: 3,
            maxLength: 50
        },
        Rank: {
            type: SchemaTypes.Number,
            require: true
        }
    }
)
const Roles=model('Roles',role_Schema)

module.exports=Roles