const yup=require('yup')
const createLecSchema=yup.object({
    title:yup.string().required(),
    capacity:yup.number().required().min(0),
    instructor:yup.string().required(),
    registeredStudents:yup.array().of(yup.string()).default([]),
})
module.exports=createLecSchema