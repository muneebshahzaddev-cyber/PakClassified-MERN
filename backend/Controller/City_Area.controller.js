const city_Area = require('../models/City_Area.model');

exports.createCityArea = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }
        const cityArea = new city_Area(req.body)
        await cityArea.save();
        res.status(200).json(cityArea)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }
}

exports.getCityArea = async (req, res) => {
    try {

        const cityArea = await city_Area.find().populate({
            path: "CityID",
            select: "Name"
        })
        if (!cityArea) {
            res.status(404).json({ error: 'city are not found' })
        }
        res.status(200).json(cityArea)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }
}

exports.getCityAreaById = async (req, res) => {
    try {
        const id = req.params.id;
        const cityArea = await city_Area.findById(id).populate({
            path: "CityID",
            select: "Name"
        })
        if (!cityArea) {
            res.status(404).json({ error: 'city are not found' })
        }
        res.status(200).json(cityArea)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }
}

exports.updateCityArea = async (req, res) => {
    try {
        const id = req.params.id;
        const { Name } = req.body;
        const cityArea = await city_Area.findByIdAndUpdate(id,{Name},{new:true,upsert:false});
        if (!cityArea) {
            res.status(404).json({ error: 'city are not found' })
        }
        res.status(200).json(cityArea)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }
}

exports.deleteCityArea = async (req, res) => {
    try {
        const id = req.params.id;
        
        const cityArea = await city_Area.findByIdAndDelete(id);
        if (!cityArea) {
            res.status(404).json({ error: 'city are not found' })
        }
        res.status(200).json(cityArea)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }
}