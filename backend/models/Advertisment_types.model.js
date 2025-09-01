const { Schema,SchemaTypes,model } = require("mongoose");

const advertisment_type_schema=new Schema(
    {
        Name:{
            type:SchemaTypes.String,
            required:true,
            minLength:3,
            maxLength:50
        }
    }
)

const advertismentType=model('advertismentType',advertisment_type_schema)

module.exports=advertismentType