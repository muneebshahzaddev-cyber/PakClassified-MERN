const express = require('express')
const router = express.Router()

const catagory = require('../Controller/advertisment_catergory.controller')

router.post('/', catagory.createCategory);
router.get('/', catagory.getCategory);
router.get('/:id', catagory.getIdByCategory);
router.put('/:id', catagory.updateCategory);
router.delete('/:id', catagory.deleteCategory);

module.exports = router