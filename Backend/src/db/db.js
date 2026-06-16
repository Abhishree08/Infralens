const mongoose=require("mongoose");

async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI)
    console.log("database connected")
    }catch(err){
     console.err(`Somethings is worng with db connection ${err}`)
    }
    
}
module.exports=connectDB