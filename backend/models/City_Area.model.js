
const {Schema,SchemaTypes,model}=require('mongoose')

const City_Area_Schema=new Schema({
     Name : {
            type : SchemaTypes.String,
            require : true ,
            minLength : 3,
            maxLength : 50
        },
        CityID:{
            type:SchemaTypes.ObjectId,
            // require:true,
            ref:'cites'
        }
})

const city_Area=model('city_Area',City_Area_Schema)
module.exports=city_Area