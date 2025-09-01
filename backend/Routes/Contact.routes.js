const express=require('express')
const router=express.Router()
const contact=require('../Controller/Contact.controller')

router.post('/',contact.CreateContact)
module.exports=router
