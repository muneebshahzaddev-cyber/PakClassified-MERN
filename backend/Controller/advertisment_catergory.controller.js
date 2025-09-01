const advertismentCatagory = require('../models/Advertisment_Catagory.model');

 
//  create a catergory
exports.createCategory = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            res.status(400).json({ error: "body is empty" })
        }
        const catergory= new advertismentCatagory(req.body);
        await catergory.save();
        res.status(200).json(catergory)
    } catch (e) {
        res.status(400).json({ error: e.message });


    }

}

// get a catergory

exports.getCategory = async (req, res) => {
    try {
        const getCatagory = await advertismentCatagory.find();
        if (!getCatagory) {
            res.status(404).json({ error: "no data exits" })
        }
        res.status(200).json(getCatagory)
    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}
// get by id a caterrgory

exports.getIdByCategory = async (req, res) => {
    try {
        const id = req.params.id;
        const catergory = await advertismentCatagory.findById(id);
        if (!catergory) {
            res.status(404).json({ error: "category not found" })
        }
        res.status(200).json(catergory)
    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}

// update a catergory
exports.updateCategory = async (req, res) => {
    try {
        const id = req.params.id;
        const { Name } = req.body;
        const catagory = await advertismentCatagory.findByIdAndUpdate(id, { Name }, { new: true, upsert: false });
        if (!catagory) {
            res.status(404).json({ error: "category not found" })
        }
        res.status(200).json(catagory)
    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}

// delte a category
exports.deleteCategory = async (req, res) => {
    try {
        const id = req.params.id;
        const catagory = await advertismentCatagory.findByIdAndDelete(id)
        if (!catagory) {
            res.status(404).json({ error: "user not found" })
        }
        res.status(200).json({ message: `category deleted successful and this is id is:${id}` })
    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}