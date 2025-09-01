const express=require('express')
const router=express.Router()


const city = require('../Controller/Cities.controller');

router.post('/' , city.createCity);
router.get('/', city.getCity);
router.get('/:id', city.getCityById);
router.put('/:id', city.updateCity);
router.delete('/:id' , city.deleteCity);


module.exports=router;
