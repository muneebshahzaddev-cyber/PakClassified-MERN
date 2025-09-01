const mongoose = require("mongoose");
const advertisement = require('../models/Advertisment.model')

exports.creatAdvertisement = async (req, res) => {
  try {
    if (!req.file || !req.file.filename) {
      return res.status(400).json({ error: 'Image file is required' });
    }

    // Server URL ke sath Img save karo
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    req.body.Img = imageUrl;

    const advertisementData = new advertisement(req.body);
    await advertisementData.save();

    res.status(201).json(advertisementData);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};



// get advertismetn 

exports.getAdvertisment = async (req, res) => {
    try {
        const getadvertisment = await advertisement.find().populate(
            [


                {
                    path: "Type_ID",
                    select: "Name"
                },
                {
                    path: "Catagory_ID",
                    select: "Name"
                },
                {
                    path: "City_ID",
                    select: "Name"
                },

            ]
        )
        if (!getadvertisment) {
            return res.status(404).json({ error: 'Advertisement not found' })
        }
        res.status(200).json(getadvertisment)
    } catch (e) {
        res.status(400).json({ error: e.message });
    }

}


// get by id 

exports.getByIdAdvertisment = async (req, res) => {
    try {
        const id = req.params.id;

        const getadvertisment = await advertisement.findById(id)
            .populate("City_ID", "Name")
            .populate("Catagory_ID", "Name")
            .populate("Type_ID", "Name");
        if (!getadvertisment || getadvertisment.length === 0) {
            return res.status(404).json({ message: "Advertisement not found" });
        }

        res.status(200).json(getadvertisment); // aggregation ek array deta hai
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




// update Advertisement

exports.UpdateAdvertisement = async (req, res) => {
    try {
        const id = req.params.id;
        const { Name, Description, Img, adevertisement_catagory_id } = req.body;
        const Advertisement = await advertisement.findByIdAndUpdate(id, { Name, Description, Img, adevertisement_catagory_id }, { new: true, upsert: false });
        if (!Advertisement) {
            return res.status(404).json({ error: 'Advertisement not found' })
        }
        res.status(200).json(Advertisement)
    } catch (e) {
        res.status(400).json(e.message)
    }
}


exports.deletAdvertisment = async (req, res) => {
    try {
        const id = req.params.id;
        const Advertisement = await advertisement.findByIdAndDelete(id);
        if (!Advertisement) {
            return res.status(404).json({ error: 'Advertisment not found' })
        }
        res.status(200).json({ message: `Advertisment with id ${id} ` })
    } catch (e) {
        res.status(400).json(e.message)
    }
}

exports.getAdvertismentbyCategoryId = async (req, res) => {
    try {
        const catId = req.params.id;
        const adv = await advertisement.find({ Catagory_ID: catId }).populate([
            { path: "Type_ID", select: "Name" },
            { path: "Catagory_ID", select: "Name" },
            { path: "City_ID", select: "Name" }
        ])

        if (!adv) {
            res.status(404).json({ error: "advertisment not found  for this category" })
        }
        res.status(200).json(adv)

    } catch (err) {
        res.status(400).json(err.message)
    }

}


// latest posting 
 
exports.latestPost=async (req,res) => {

    try {
        const latAdv= await advertisement.find().populate([
            { path: "Type_ID", select: "Name" },
            { path: "Catagory_ID", select: "Name" },
            { path: "City_ID", select: "Name" }
        ]).sort({createdAt:-1}).limit(4)

        if(!latAdv){
           return res.status(404).json({error:'latest advertisment not found'})
        }
       return res.status(200).json(latAdv)
    } catch (err) {
       return res.status(400).json(err.message)
        
    }
}



// Get all ads posted by a specific user
exports.getUserAdvertisements = async (req, res) => {
    try {
        const userId = req.params.userId; // URL se user ka ID le rahe hain

        // Find ads where user_ID matches
        const ads = await advertisement.find({ user_ID: userId })
            .populate("Type_ID")
            .populate("Catagory_ID")
            .populate("City_ID");

        res.status(200).json(ads);
    } catch (error) {
        console.error("Error fetching user ads:", error);
        res.status(500).json({ message: "Server error" });
    }
};



// Get advertisements by user ID
exports.getAdvertisementsByUser = async (req, res) => {
    try {
        const ads = await advertisement.find({ user_ID: req.params.userId })
            .populate("user_ID", "Name Email User_img") // optional: user data
            .populate("Catagory_ID", "Name")            // optional: category data
            .populate("City_ID", "Name");               // optional: city name

        res.json(ads);
    } catch (err) {
        console.error("Error fetching user ads:", err);
        res.status(500).json({ message: err.message });
    }
};

// Search advertisements by keyword, category, and city

exports.searchAdvertisements = async (req, res) => {
  try {
    const { keyword, category, city } = req.query;
    let filter = {};

    if (keyword) {
      filter.$or = [
        { Name: { $regex: keyword, $options: "i" } },       
        { Description: { $regex: keyword, $options: "i" } }, 
        { Feature: { $regex: keyword, $options: "i" } },    
      ];
    }

    if (category) {
      filter.Catagory_ID = category;   
    }

    if (city) {
      filter.City_ID = city;
    }

    const ads = await advertisement.find(filter).populate([
      { path: "Type_ID", select: "Name" },
      { path: "Catagory_ID", select: "Name" },
      { path: "City_ID", select: "Name" }
    ]);

    res.status(200).json(ads);
  } catch (err) {
    console.error("Search API error:", err);
    res.status(500).json({ error: err.message });
  }
};


