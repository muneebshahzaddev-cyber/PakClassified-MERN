const express = require('express');
const router = express.Router();

const roles = require('../controller/Role.controller');

router.post('/', roles.createRole);
router.get('/', roles.getRole);
router.get('/:id', roles.getRoleById);
router.put('/:id', roles.getRoleByIdUpdate);
router.delete('/:id', roles.getRoleByIdDelete);

module.exports = router;