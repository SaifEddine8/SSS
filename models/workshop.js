const mongoose=require('mongoose')

const workshopSchema=mongoose.Schema({
    title:{
        required:true,
        type:String,
        
    },
    instructor:{
        required:true,
        type:String
    },
    capacity:{
        required:true,
        type:Number,
        min:0,
        
        

    },
    registeredStudents:
        {
            type:[String],
            default:[]
            

        },

        isDeleted:{
            type:Boolean,
            default:false,
            select:false
        },
        

        

    
})

const workShop=mongoose.model('WorkShop',workshopSchema)

module.exports = workShop;
