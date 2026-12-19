const e = require('express');
const workShop=require('../models/workshop')
exports.createWorShop=async(req,res)=>{
    const query=req.body
    try{
        const newWork=workShop({
            title:query.title,
            capacity:query.capacity,
            instructor:query.instructor
            
        })
        await newWork.save();
        res.status(200).json(newWork)

    }catch(e){
         res.status(500).json({
            message: e.message
        });
    }
}


exports.getAllWorkShop=async(req,res)=>{
    try{
        const workShops=await workShop.find()
        res.status(200).json(workShops)
    }catch(e){
        res.status(404).json({
            "mass":"not found workShops"
        })

    }
}


exports.findWorkshop=async(req,res)=>{
    try{
        const workshop=await workShop.findById(req.params.id)
        if(!workshop)
        { 
           return res.status(404).send()
            
        }
        
          return res.status(200).json(workshop)
        
        
        
    }catch(e){
        res.status(500).send()
    }
}


exports.updateWorkshop=async(req,res)=>{
    try{
        const workshop=await workShop.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})
        if(!workshop){
            
           return res.status(404).json({
                'mass':'not found workShop'
            })

        }
        else{
            return res.status(200).json(workshop)
            
        }
    }catch(e){
        res.status(500).send()
    }
}




exports.deleteWorkShop=async(req,res)=>{
    try{
        const workshop=await workShop.findByIdAndDelete(req.params.id)
        if(workshop)
        {
            
            res.status(200).json(workshop)
        }
        else{
            res.status(404).json({
                'mass':'not found workShop'
            })
        }
    }catch(e){
        res.status(500).send()
    }
}


exports.createRegister=async(req,res)=>{
    try{
        const workshop=await workShop.findById(req.params.id)
        if(workshop)
        {
            if(workshop.capacity>0)
            {
                workshop.capacity=workshop.capacity-1
                workshop.registeredStudents.push(req.body.studentName)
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

exports.getRegisteredStudents=async(req,res)=>{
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
