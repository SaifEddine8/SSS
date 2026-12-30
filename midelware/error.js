const ErrorClass = require("../shared/error_class")
const globalError = (err, req, res , next) => {
    
    const statusCode = err.statusCode || 500;
    if(err.kind === 'ObjectId'){
        err=new ErrorClass('id must be 24 char',400)
    }
    if(err.name === 'MongoServerError'){
        err=new ErrorClass('duplicate',400)
    }
    if(err.name === 'TypeError'){
        err=new ErrorClass('TypeError',400)
    }
    if(err.name === 'ValidationError'){
       let errors= Object.values(err.errors).map(e=>e.message).join(" , ")
       err=new ErrorClass(errors,400)
    }
    return res.status(err.statusCode||500).json({
        success : false ,
        // statusCode : statusCode,
        // stack:err.stack,
        message :  err.message||"Internal server error"
    })
}

module.exports = globalError;