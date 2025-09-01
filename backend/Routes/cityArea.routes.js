const express = require('express');
const router = express.Router();

const city_area = require('../Controller/City_Area.controller');

router.post('/' , city_area.createCityArea);
router.get('/' , city_area.getCityArea);
router.get('/:id' , city_area.getCityAreaById);
router.put('/:id' , city_area.updateCityArea);
router.delete('/:id' , city_area.deleteCityArea);


module.exports = router ;