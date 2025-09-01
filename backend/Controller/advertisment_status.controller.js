const { advertismentStatus } = require('../models/Advertisiment_Status.model')

//  i create a status 
exports.create_Status = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body) === 0) {
            return res.status(400).json({ error: "request body is empty" })
        }
        const status = new advertismentStatus(req.body);
        await status.save();
        return res.status(200).json(status)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }
}

// get the status

exports.get_status = async (req, res) => {
    try {
        const getStatus = await advertismentStatus.find();
        if (!getStatus) {
            res.status(404).json({ error: "Advertisment status is not define" })
        }
        res.status(200).json(getStatus)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }


}

// get the status using id

exports.getStatusById = async (req, res) => {

    try {
        const id = req.params.id;

        const status = await advertismentStatus.findById(id)
        if (!status) {
            res.status(404).json({ error: "No such user find" })
        }
        res.status(200).json(status)
    } catch (e) {
        res.status(400).json({ error: e.message })
    }


}
// update the status

exports.updateStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { Name } = req.body;
        const latestStatus = await advertismentStatus.findByIdAndUpdate(id, { Name }, { new: true, upsert: false })
        if (!latestStatus) {
            res.status(404).json({ error: "no user found" })
        }
        res.status(200).json(latestStatus)
    } catch (e) {
        res.status(400).json({ error: e.message })

    }

}
// Delte the status

exports.delete_status = async (req, res) => {
    try {
        const id = req.params.id;
        const delStatus = await advertismentStatus.findByIdAndDelete(id);
        if (!delStatus) {
            res.status(404).json({ error: "no user found" })
        }
        res.status(200).json({ message: `advertisement status of id ${id} deleted successful` })
    } catch (e) {
        res.status(400).json({ error: e.message })
    }

}