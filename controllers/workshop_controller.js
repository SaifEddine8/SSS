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
    // try{
        const workShops=await workShop.find({isDeleted:false})
        res.status(200).json(workShops)
    // }catch(e){
        // res.status(404).json({
        //     "mass":"not found workShops"
        // })
    //     next(e)

    // }
}

exports.getAllDeletedWorkShop=async(req,res)=>{
    try{
        const workShops=await workShop.find({isDeleted:true})
        res.status(200).json(workShops)
    }catch(e){
        res.status(404).json({
            "mass":"not found workShops"
        })

    }
}

exports.getFilterWorkShop=async(req,res)=>{
    try{
        const result=await workShop.aggregate([
           {
            $match:{
            capacity:{$gt:10}
            }
        },
        {
            $sort:{
                registeredStudents:1
            }
        },
        {
            $group:{
                _id:"$instructor",
                totalCourse:{$sum:1},
                highestWorkShop:{$first:"$$ROOT"},
            }
        }
        ])
        res.status(200).json(result)
    }catch(e){
        res.status(404).json({
            "mass":"not found workShops"
        })

    }
}
exports.findOneWorkshop=async(req,res,next)=>{
    const id=req.params.id
    try{
        const workshop=await workShop.findOne({_id:id,isDeleted:false})
        if(!workshop)
        { 
        //    return res.status(404).send()
            
        }
        
        //   return res.status(200).json(workshop)
        
        
        
    }catch(e){
    //     res.status(500).send()
    next(e)
    }
}
// exports.findWorkshop=async(req,res)=>{
//     try{
//         const workshop=await workShop.findById(req.params.id,{isDeleted:false})
//         if(!workshop)
//         { 
//            return res.status(404).send()
            
//         }
        
//           return res.status(200).json(workshop)
        
        
        
//     }catch(e){
//         res.status(500).send()
//     }
// }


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



