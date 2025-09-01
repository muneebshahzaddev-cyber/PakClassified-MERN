const Roles = require('../models/Role.model')

exports.createRole = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }

        const role = new Roles(req.body)
        await role.save();
        res.status(200).json(role)

    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}

exports.getRole = async (req, res) => {
    try {
        const role = await Roles.find();
        if (!role) {
            res.status(404).json({ error: 'role not found' })
        }

        res.status(200).json(role)

    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}

exports.getRoleById = async (req, res) => {
    try {

        const id = req.params.id;
        const role = await Roles.findById(id);
        if (!role) {
            res.status(404).json({ error: 'role not found' })
        }

        res.status(200).json(role)

    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}
exports.getRoleByIdUpdate = async (req, res) => {
    try {

        const id = req.params.id;
        const { Name } = req.body;
        const role = await Roles.findByIdAndUpdate(id, { Name }, { new: true, upsert: false });
        if (!role) {
            res.status(404).json({ error: 'role not found' })
        }

        res.status(200).json(role)

    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}

exports.getRoleByIdDelete= async (req, res) => {
    try {

        const id = req.params.id;
        
        const role = await Roles.findByIdAndDelete(id);
        if (!role) {
            res.status(404).json({ error: 'role not found' })
        }

        res.status(200).json(role)

    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}