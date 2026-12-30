const express=require('express')
const workshopController=require('../controllers/workshop_controller')
const validator=require('../midelware/validator')
const createLec=require('../validators/create_lec')
const router=express.Router()
const api=process.env.API_URL
router.route(`${api}`).get(workshopController.getAllWorkShop).post(validator(createLec),workshopController.createWorShop)
router.route(`${api}/deleted`).get(workshopController.getAllDeletedWorkShop)
router.route(`${api}/filter`).get(workshopController.getFilterWorkShop)
router.route(`${api}/:id`).get(workshopController.findOneWorkshop).patch(workshopController.updateWorkshop).delete(workshopController.deleteWorkShop)

module.exports=router