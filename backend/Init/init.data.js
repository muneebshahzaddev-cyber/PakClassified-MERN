const path=require('path')
const dotenv = require('dotenv');
dotenv.config({ path: path.resolve(__dirname, '../.env') });


const mongoose = require('mongoose')
const advertismentcategory = require('../models/Advertisment_Catagory.model');

const ConnectDB = async (params) => {
    await mongoose.connect(process.env.MONGO_URI)
}

ConnectDB().then(() => {
    console.log("data base connect sucessfully")
}).catch(() => {
    console.log('Error data base not connect')
})

const data = [
    {
        Name: 'SUV',
        Img: 'https://i.ytimg.com/vi/GUqGcwTDrQE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAhh85i7Y26RO9aEEBAL-fM6LTUhA'
    },
    {
        Name: 'Sedan',
        Img: 'https://images.hindustantimes.com/auto/auto-images/mg/rc6/exterior_mg-rc6_front-left-side_600x400.jpg?imwidth=420'
    },
    {
        Name: 'Hatchback',
        Img: 'https://imgcdn.sayaratbay.com/medium/gallery/exterior/39/410/suzuki-swift-93613.jpg'
    },
    {
        Name: 'Crossover',
        Img: 'https://static.pakwheels.com/2020/08/Toyota-Corolla-Cross-1-1-750x430-1.jpg'
    },
    {
        Name: 'Wagon',
        Img: 'https://static1.topspeedimages.com/wordpress/wp-content/uploads/2023/01/mercedes-g-wagen.jpg'
    },
    {
        Name: 'Sports',
        Img: 'https://car-images.bauersecure.com/wp-images/3550/best_sportscar_514.jpg'
    },
    {
        Name: 'Electric',
        Img: 'https://images.pistonheads.com/nimg/49143/blobid0.jpg'
    },
    {
        Name: 'Convertible',
        Img: 'https://i.pinimg.com/736x/70/fd/34/70fd34ac31504febd6c895080ad18a5e.jpg'
    }
];


const initDB = async () => {
    await advertismentcategory.deleteMany({})
    await advertismentcategory.insertMany(data);
    console.log("data was initalize")

}



initDB()



ConnectDB();