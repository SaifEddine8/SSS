require('dotenv').config()
const express=require('express')
const connectD=require('./services/connectdb')
const workShopRouter=require('./routers/workShopRouter')
const regStudentRouter=require('./routers/regStudentRouter')
const app=express()

app.use(express.json())
connectD()
app.use('/students',regStudentRouter)

app.use('/workshops',workShopRouter)



app.listen(3000,()=>{
    console.log('ok')
})