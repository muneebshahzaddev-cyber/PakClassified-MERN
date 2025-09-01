const { Schema, SchemaTypes, model } = require("mongoose")

const advertisement_sechema = new Schema(
    {
        Name: {
            type: SchemaTypes.String,
            required: true,
            minLength: 3,
            maxLength: 50
        },
        Price: {
            type: SchemaTypes.Number,
            required: true
        },
        Description: {
            type: SchemaTypes.String,
            required: true,
            minLength: 10,

        },
        Feature: {
            type: SchemaTypes.String,
            required: true
        },
        user_ID: {
            type: SchemaTypes.ObjectId,
            required: true,
            ref: "User"
        },
        starts_on: {
            type: SchemaTypes.Date,
            required: true
        },
        Ends_on: {
            type: SchemaTypes.Date,
            required: true
        },
        Type_ID: {
            type: SchemaTypes.ObjectId,
            required: true,
            ref: "advertismentType"
        },
        Catagory_ID: {
            type: SchemaTypes.ObjectId,
            required: true,
            ref: "advertismentCatagory"
        },
        City_ID: {
            type: SchemaTypes.ObjectId,
            required: true,
            ref: "cites"
        },
        Img: {
            type: SchemaTypes.String,
            required: true
        }

    }, { timestamps: true }
)

const advertisement = model("advertisement", advertisement_sechema)
module.exports = advertisement