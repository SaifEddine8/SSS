const mongoose=require('mongoose')
const connectD=async()=>{
    mongoose.connect("mongodb://saifbnyslamh12_db_user:app1@ac-45hm50f-shard-00-00.mkzwhw3.mongodb.net:27017,ac-45hm50f-shard-00-01.mkzwhw3.mongodb.net:27017,ac-45hm50f-shard-00-02.mkzwhw3.mongodb.net:27017/backend?ssl=true&replicaSet=atlas-guecsb-shard-0&authSource=admin")
console.log('db')
}
module.exports=connectD