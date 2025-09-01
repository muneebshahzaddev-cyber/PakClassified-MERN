const express = require('express')
const router = express.Router();

const status = require('../Controller/advertisment_status.controller');


router.post('/', status.create_Status);
router.get('/', status.get_status)
router.get('/:id', status.getStatusById);
router.put('/:id', status.updateStatus)
router.delete('/:id', status.delete_status)

module.exports = router ;