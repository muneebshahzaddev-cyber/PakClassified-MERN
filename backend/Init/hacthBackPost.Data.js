import mongoose from 'mongoose';
import advertismentCatagory from '../models/Advertisment_Catagory.model.js';

import advertisement from'../models/Advertisment.model.js';
const connectDB=async () => {
    await mongoose.connect('mongodb://localhost:27017/pakClassified32')   
}

connectDB().then(()=>{console.log('data base conect succesfully')})
.catch(()=>{console.log(`database not connect`)})
 







const initDb=async () => {
  await advertisement.deleteMany({});

  console.log('data was save')
}

initDb()