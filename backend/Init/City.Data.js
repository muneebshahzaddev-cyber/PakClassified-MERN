const path = require('path');
const dotenv = require('dotenv');


dotenv.config({ path: path.resolve(__dirname, '../.env') });




const mongoose=require('mongoose')
const cites=require('../models/Cities.model')

const connectDB=async () => {
   await mongoose.connect(process.env.MONGO_URI)
    
}
connectDB().then(()=>{
    console.log('database connect succsesfully')
}).catch((error)=>{
console.log(`data base not connect ${error}`)
})

const data=[
  { "Name": "Karachi" },
  { "Name": "Lahore" },
  { "Name": "Islamabad" },
  { "Name": "Rawalpindi" },
  { "Name": "Faisalabad" },
  { "Name": "Multan" },
  { "Name": "Hyderabad" },
  { "Name": "Peshawar" },
  { "Name": "Quetta" },
  { "Name": "Sialkot" },
  { "Name": "Gujranwala" },
  { "Name": "Bahawalpur" },
  { "Name": "Sukkur" },
  { "Name": "Abbottabad" },
  { "Name": "Mardan" },
  { "Name": "Larkana" },
  { "Name": "Sheikhupura" },
  { "Name": "Mirpur" },
  { "Name": "Okara" },
  { "Name": "Kasur" }
]

const initDB=async () => {
    await cites.deleteMany({});
    await cites.insertMany(data)
    console.log('data was intialze success fully')

}

initDB()