const advertismentType = require('../models/Advertisment_types.model');

// create a category type
exports.createCategoryType = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            res.status(400).json({ error: "request body is empty" })
        }

        const catergoryType = new advertismentType(req.body)
        await catergoryType.save();
        res.status(200).json(catergoryType)
    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}
// get a category type
exports.getCategoryType = async (req, res) => {
    try {
        const type = await advertismentType.find();
        if (!type) {
            res.status(404).json({ error: 'no such Advertismetn type found' })
        }
        res.status(200).json(type)
    } catch (e) {
        res.status(400).json({ error: e.message });

    }

}

// get by id  
exports.getByIdType = async (req, res) => {
    try {
        const id = req.params.id;
        const type = await advertismentType.findById(id);
        if (!type) {
            res.status(404).json({ error: "Advertisment type not found" })
        }
        res.status(200).json(type)
    } catch (e) {
        res.status(400).json({ error: e.message });
    }

}
// get by id and update

exports.updateById = async (req, res) => {
    try {
        const id = req.params.id;
        const { Name } = req.body;
        const type = await advertismentType.findByIdAndUpdate(id, { Name }, { new: true, upsert: false });
        if (!type) {

            res.status(404).json({ error: "Advertisment type not found" })
        }
        res.status(200).json(type)

    } catch (e) {
        res.status(400).json({ error: e.message });
    }

}

// get by id and delte 
exports.deleteType = async (req, res) => {
    try {
        const id = req.params.id;
        const type = await advertismentType.findByIdAndDelete(id);
        if (!type) {
            res.status(404).json({ error: "catergory type not found" })
        }
        res.status(200).json(type)
    } catch (e) {
        res.status(400).json({ error: e.message });
    }

}