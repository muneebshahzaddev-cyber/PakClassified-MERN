const {Schema , SchemaTypes , model } = require("mongoose")

const Advertisiment_status_schena = new Schema(
    {

        Name: {
            type: SchemaTypes.String,
            require: true,
            minLength: 3,
            maxLength: 50
        }
    }
)

const advertismentStatus =model("advertismentStatus", Advertisiment_status_schena);

module.exports =  advertismentStatus 