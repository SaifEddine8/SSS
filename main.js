require('dotenv').config()
const express=require('express')
const connectD=require('./services/connectdb')
const workShop=require('./models/workshop')
const workShopRouter=require('./routers/router')
const app=express()
app.use(express.json())

connectD()


const api=process.env.API_URL
app.listen(3000,()=>{
    console.log('ok')
})