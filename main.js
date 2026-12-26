require('dotenv').config()
const express=require('express')
const connectD=require('./services/connectdb')
const workShopRouter=require('./routers/workShopRouter')
const regStudentRouter=require('./routers/regStudentRouter')
const globalError=require('./midelware/error')
const app=express()

app.use(express.json())
connectD()
app.use('/',regStudentRouter)

app.use('/',workShopRouter)
app.use((req,res,next)=>{
    res.status(404).json({
        success:false,
        message:"page not found"
    })

})
app.use(globalError)

app.listen(3000,()=>{
    console.log('ok')
})