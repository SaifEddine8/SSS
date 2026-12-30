const ErrorClass=require('../shared/error_class')
const validator=(schema)=>async(req,res,next)=>{
    try{
        const check=await schema.validate(req.body,{abortEarly:false})
        if(check)
            next()
    }catch(errors){
        const err=errors.errors.join(" , ")
        next(new ErrorClass(err,400))

    }
}

module.exports=validator