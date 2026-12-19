const express=require('express')
const appController=require('../controllers/workshop_controller')
const router=express.Router()
const api=process.env.API_URL
router.get(`${api}`,appController.getAllWorkShop).post(`${api}`,appController.createWorShop)
router.get(`${api}/:id`,appController.findWorkshop).patch(`${api}/:id`,appController.updateWorkshop).delete(`${api}/:id`,appController.deleteWorkShop)

module.exports=router