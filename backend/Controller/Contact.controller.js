const contactModel = require('../models/Contact.model')

exports.CreateContact = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: "request body is empty" })
        }

        const newcontact = new contactModel(req.body)
        await newcontact.save()
        return res.status(200).json(newcontact)
    } catch (err) {
        return res.status(400).json(err.message)

    }

}