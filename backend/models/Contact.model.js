const { Schema, SchemaTypes, model } = require("mongoose")

const contactSchema = new Schema({

    Name: {
        type: SchemaTypes.String,
        required: true,
        minLength: 3,
        maxLength: 50
    },
    Email: {
        type: SchemaTypes.String,
        required: true,
      

    },
    Subject: {
        type: SchemaTypes.String,
        required: true,
        minLength: 10,

    },
    Description: {
        type: SchemaTypes.String,
        required: true,
        minLength: 10,

    },

})

const contactModel=model('contactModel',contactSchema)

module.exports=contactModel