const express = require("express");
const router = express.Router();

const province = require("../Controller/province.controller");
router.post('/' , province.createProvince);
router.get('/' , province.getProvince);
router.get('/:id', province.getProvinceById);
router.put('/:id', province.updateProvince);
router.delete('/:id', province.deleteProvince);


module.exports = router;