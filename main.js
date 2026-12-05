const express=require('express')
const {connectD}=require('./services/connectdb')
const workShop=require('./models/workshopDB')
const app=express()
app.use(express.json())
connectD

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
            "mass":"not found users"
        })

    }
})
app.listen(3000,()=>{
    console.log('ok')
})