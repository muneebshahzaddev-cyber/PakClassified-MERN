// const sub_catagory = require('../models/Sub_Catergory.model')


// initSubCategories.js
const mongoose = require('mongoose');

// const SubCategory = require('./models/Sub_Catergory.model');
const advertismentCatagory=require('../models/Advertisment_Catagory.model')
const subCatagory=require('../models/Sub_Catergory.model')



mongoose.connect('mongodb://localhost:27017/pakClassified32')
    .then(async () => {
        console.log('Connected to DB');

        // Step 1: Find Category IDs
        const suv = await advertismentCatagory.findOne({ Name: 'SUV' });
        const sedan = await advertismentCatagory.findOne({ Name: 'Sedan' });
        console.log(suv)
        console.log(sedan)
        if (!suv || !sedan) {
            throw new Error("Required categories not found. Please insert categories first.");
        }

        // Step 2: Prepare Subcategories
        const subCatagoryData = [
          {
            Name: 'Toyota Fortuner',
            Description: 'Spacious and powerful SUV for all terrains.',
            Img: 'https://i.ytimg.com/vi/GUqGcwTDrQE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAhh85i7Y26RO9aEEBAL-fM6LTUhA',
            adevertisement_catagory_id: suv._id
          },
          {
            Name: 'KIA Sportage',
            Description: 'Stylish and compact family SUV.',
            Img: 'https://static1.topspeedimages.com/wordpress/wp-content/uploads/2023/04/feature-2.jpg',
            adevertisement_catagory_id: suv._id
          },
          {
            Name: 'Honda Civic',
            Description: 'Reliable and fuel-efficient sedan.',
            Img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3mMqcRYCJDeEBVysy-BNQ07cXezqh7bf-LQ&s',
            adevertisement_catagory_id: sedan._id
          },
          {
            Name: 'Toyota Corolla',
            Description: 'Elegant and comfortable city sedan.',
            Img: 'https://images.hindustantimes.com/auto/auto-images/mg/rc6/exterior_mg-rc6_front-left-side_600x400.jpg?imwidth=420',
            adevertisement_catagory_id: sedan._id
          }
        ];

        // Step 3: Save to DB
        await subCatagory.deleteMany({}); // optional clear
        await subCatagory.insertMany(subCatagoryData);

        console.log('Subcategories inserted successfully!');
        process.exit(0);
    })
    .catch(err => {
        console.error('Error inserting subcategories:', err.message);
        process.exit(1);
    });
