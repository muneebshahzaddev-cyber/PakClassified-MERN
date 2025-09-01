const cites = require('../models/Cities.model')

exports.createCity = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }

        const city = new cites(req.body)
        await city.save();
        res.status(200).json(city)

    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}

// get city 
exports.getCity = async (req, res) => {
    try {


        const city = await cites.find()
        if (!city) {
            res.status(404).json({ error: 'city not found' })
        }
        res.status(200).json(city)

    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}

// get by id 
exports.getCityById = async (req, res) => {
    try {

        const id = req.params.id;
        const city = await cites.findById(id)
        if (!city) {
            res.status(404).json({ error: 'city not found' })
        }
        res.status(200).json(city)

    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}

// update 
exports.updateCity = async (req, res) => {
    try {

        const id = req.params.id;
        const { Name } = req.body;
        const city = await cites.findByIdAndUpdate(id, { Name }, { new: true, upsert: false })
        if (!city) {
            res.status(404).json({ error: 'city not found' })
        }
        res.status(200).json(city)

    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}
// delete 
exports.deleteCity = async (req, res) => {
    try {

        const id = req.params.id;
    
        const city = await cites.findByIdAndDelete(id);
        if (!city) {
            res.status(404).json({ error: 'city not found' })
        }
        res.status(200).json(city)

    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}