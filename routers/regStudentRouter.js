const express=require('express')
const studentController=require('../controllers/student_controller')
const router=express.Router()
const api=process.env.API_URL

router.route(`${api}/register/:id`).post(studentController.createRegister).get(studentController.getRegisteredStudents).get(studentController.registeredStudentByName).patch(studentController.updateRegisteredStudent).delete(studentController.deleteRegisteredStudent)


module.exports=router