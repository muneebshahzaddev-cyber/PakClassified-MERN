const { Schema, SchemaTypes,  model } = require('mongoose')

const user_schema = new Schema(
    {
        Name: {
            type: SchemaTypes.String,
            required: true,
            minLength: 3,
            maxLength: 50
        },
        Email: {
            type: SchemaTypes.String,
            required: true
        },
        Password: {
            type: SchemaTypes.String,
            required: true
        },
        DOB:{
            type:SchemaTypes.Date,
            required:true
        },
        ContactNumber:{
            type:SchemaTypes.String,
            required:true

        },
         User_img : {
            type : SchemaTypes.String,
            required : true 
        },
        isVerified:{
            type:SchemaTypes.Boolean,
            default:false
        },
        verificationCode:{
            type:SchemaTypes.String,
            
        }
     
    }
)

const User = model('User', user_schema)
module.exports =  User 