const country = require('../models/Country.model');

exports.createCountry = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }

        const count = new country(req.body)
        await count.save();
        res.status(200).json(count)
    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}

// get country

exports.getCountry = async (req, res) => {
    try {
        const getCount = await country.find();
        if (!getCount) {
            res.status(404).json({ error: "country is not define" })
        }
        res.status(200).json(getCount)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}
//  get by id country
exports.getByIdCountry = async (req, res) => {
    try {
        const id = req.params.id;
        const getByIdCount = await country.findById(id);
        if (!getByIdCount) {
            res.status(404).json({ error: "country is not define" })
        }
        res.status(200).json(getByIdCount)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}
// update country

exports.updateCoutry=async (req,res) => {
    try {
        const id=req.params.id;
         const {Name}=req.body;
         const updatecount= await country.findByIdAndUpdate(id,{Name},{new:true,upsert:false});
         if(!updatecount){
             res.status(404).json({ error: "country is not define" })
         }
         res.status(200).json(updatecount)
    } catch (e) {
          res.status(400).json({ error: e.message })
    }
    
}

// delte 
exports.deleteCountry = async (req, res) => {
    try {
        const id = req.params.id;
        const delcount = await country.findByIdAndDelete(id);
        if (!delcount) {
            res.status(404).json({ error: "country is not define" })
        }
        res.status(200).json(`country is delte successfully and this id is: ${id}`)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}