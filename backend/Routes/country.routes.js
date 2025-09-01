const express = require('express');
const router = express.Router();

const country = require('../Controller/Country.controller');

router.post('/' , country.createCountry);
router.get('/' , country.getCountry);
router.get('/:id' , country.getByIdCountry);
router.put('/:id' , country.updateCoutry);
router.delete('/:id' , country.deleteCountry);
module.exports = router;