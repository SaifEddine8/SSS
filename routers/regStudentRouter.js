const express=require('express')
const appController=require('../controllers/workshop_controller')
const router=express.Router()
const api=process.env.API_URL

router.post(`${api}/register`, appController.createRegister).get(`${api}/register`, appController.getRegisteredStudents)
router.get(`${api}/register`, appController.registeredStudentByName).patch(`${api}/register/:id`, appController.updateRegisteredStudent).delete(`${api}/register/:id`, appController.updateRegisteredStudent)

module.exports=router