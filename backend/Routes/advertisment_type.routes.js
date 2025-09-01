const express =require('express')
const router=express.Router();
const types = require('../Controller/advertismetn_type.controller')

router.post('/' , types.createCategoryType);
router.get('/', types.getCategoryType);
router.get('/:id', types.getByIdType);
router.put('/:id', types.updateById);
router.delete('/:id', types.deleteType);
module.exports=router