const province = require('../models/Province.model');

exports.createProvince = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }

        const Province = new province(req.body);
        await Province.save();
        res.status(200).json(Province)
    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}

// get province 
exports.getProvince = async (req, res) => {
    try {
        const getprov = await province.find().populate(
            {
                path: "CountryId",
                select: "Name"
            }
        )
        if (!getprov) {
            return res.status(404).json({ error: "Province not found" })
        }
        res.status(200).json(getprov)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}

// gett by id 

exports.getProvinceById = async (req, res) => {
    try {
        const id = req.params.id;

        const getprov = await province.findById(id).populate(
            {
                path: "CountryId",
                select: "Name"
            }
        )
        if (!getprov) {
            return res.status(404).json({ error: "Province not found" })
        }
        res.status(200).json(getprov)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}

// update 

exports.updateProvince = async (req, res) => {
    try {
        const id = req.params.id;
        const { Name } = req.body
        const getprov = await province.findByIdAndUpdate(id, { Name }, { new: true, upsert: false })

        if (!getprov) {
            return res.status(404).json({ error: "Province not found" })
        }
        res.status(200).json(getprov)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}

// delete 

exports.deleteProvince = async (req, res) => {
    try {
        const id = req.params.id;

        const getprov = await province.findByIdAndDelete(id)

        if (!getprov) {
            return res.status(404).json({ error: "Province not found" })
        }
        res.status(200).json(`province is delte successful and id is:${id}`)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}