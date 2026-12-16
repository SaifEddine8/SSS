const express=require('express')
const bd=require('../models/workshop')
const appController=require('../controllers/workshop_controller')
const router=express.Router

router.route(bd).get(appController.getAllWorkShop).get(appController.findWorkshop).post(appController.createRegister).post(appController.createWorShop).update(appController.updateWorkshop).delete(appController.deleteWorkShop)