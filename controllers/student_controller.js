const workShop=require('../models/workshop')

exports.createRegister=async(req,res)=>{
    try{
        const workshop=await workShop.findById(req.params.id)
        if(workshop)
        {
            if(workshop.capacity>0)
            {
                const registeredStudent=req.body.registeredStudent
                workshop.capacity=workshop.capacity-registeredStudent.length
                for(let counter=0;counter<registeredStudent.length;counter++)
                {
                    workshop.registeredStudents.push(registeredStudent[counter])
                }
                await workshop.save()
                return res.status(200).json(workshop)
            }
            if(workshop.capacity<=0)
            {
               return res.status(400).json({
                    'mass':'workshop is full'
                })
            }
            
        }
        else{
           return res.status(404).json({
                'mass':'not found workShop'})
            }
    }catch(e){
        res.status(500).send()

    }
}

exports.getRegisteredStudents=async(req,res,next)=>{
    if(req.query.name)
    {
        return next()
    }
    try{
        const workshop=await workShop.findById(req.params.id)
        if(!workshop){
            return res.status(404).json({
                'mass':'not found workShop'}
            )
        }
        return res.status(200).json(workshop.registeredStudents)
    }catch(e){
        res.status(500).send()
    }
}

exports.registeredStudentByName=async(req,res)=>{
    try{
        const workshop=await workShop.findById(req.params.id)
        if(!workshop){
            return res.status(404).json({
                'mass':'not found workShop'}
            )
        }
        const student=workshop.registeredStudents.find(student=>student.name==req.query.name)
        if(!student){
            return res.status(404).json({
                'mass':'not found student'}
            )
        }
        return res.status(200).json(student)
    }catch(e){
        res.status(500).send()
    }
}

exports.deleteRegisteredStudent=async(req,res)=>{
    try{
        const workshop=await workShop.findById(req.params.id)
        if(!workshop){
            return res.status(404).json({
                'mass':'not found workShop'}
            )
        }
        const studentIndex=workshop.registeredStudents.findIndex(student=>student.name==req.query.name)
        if(studentIndex==-1){
            return res.status(404).json({
                'mass':'not found student'}
            )
        }
        workshop.registeredStudents.splice(studentIndex, 1)
        await workshop.save()
        return res.status(200).json({
            'mass':'student deleted successfully'}
        )
    }catch(e){
        res.status(500).send()
    }
}

exports.updateRegisteredStudent=async(req,res)=>{
    try{
        const workshop=await workShop.findById(req.params.id)
        if(!workshop){
            return res.status(404).json({
                'mass':'not found workShop'}
            )
        }
        const student=workshop.registeredStudents.find(student=>student.name==req.query.name)
        if(!student){
            return res.status(404).json({
                'mass':'not found student'}
            )
        }
        student.name=req.body.name || student.name
        await workshop.save()
        return res.status(200).json(student)
    }catch(e){
        res.status(500).send()
    }
}