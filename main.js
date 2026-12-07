require('dotenv').config()
const express=require('express')
const connectD=require('./services/connectdb')
const workShop=require('./models/workshopDB')
const app=express()
app.use(express.json())
connectD()


const api=process.env.API_URL
app.post(`${api}`,async(req,res)=>{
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
})

app.get(`${api}`,async(req,res)=>{
    try{
        const workShops=await workShop.find()
        res.status(200).json(workShops)
    }catch(e){
        res.status(404).json({
            "mass":"not found workShops"
        })

    }
})
app.get(`${api}/:id`,async(req,res)=>{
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
})
app.put(`${api}/:id`,async(req,res)=>{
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
})
app.delete(`${api}/:id`,async(req,res)=>{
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
})
app.post(`${api}/:id/register`,async(req,res)=>{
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
})
app.listen(3000,()=>{
    console.log('ok')
})