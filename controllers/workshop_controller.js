const workShop=require('../models/workshop')
const tryCatch=require('../shared/try_catch')
exports.createWorShop=async(req,res,next)=>{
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
        //  res.status(500).json({
        //     message: e.message
        // });
next(e)
    }
}


exports.getAllWorkShop=tryCatch(async(req,res,next)=>{
        const workShops=await workShop.find({isDeleted:false})
        res.status(200).json(workShops)
        // res.status(404).json({
        //     "mass":"not found workShops"
        // })

    
})

exports.getAllDeletedWorkShop=tryCatch(async(req,res,next)=>{
        const workShops=await workShop.find({isDeleted:true})
        res.status(200).json(workShops)
   
        // res.status(404).json({
        //     "mass":"not found workShops"
        // })

})

exports.getFilterWorkShop=tryCatch(async(req,res,next)=>{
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
    
})
exports.findOneWorkshop=tryCatch(async(req,res,next)=>{
    const id=req.params.id
    
        const workshop=await workShop.findOne({_id:id,isDeleted:false})
        if(!workshop)
        { 
           return res.status(404).send()
            
        }
        
          return res.status(200).json(workshop)
        
        
        
    
})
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


exports.updateWorkshop=tryCatch(async(req,res,next)=>{
 
        const workshop=await workShop.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})
        if(!workshop){
            
           return res.status(404).json({
                'mass':'not found workShop'
            })

        }
        else{
            return res.status(200).json(workshop)
            
        }
   
})




exports.deleteWorkShop=tryCatch(async(req,res,next)=>{
 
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
    
})



