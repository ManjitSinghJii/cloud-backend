import mongoose from "mongoose";

const connectDB  = async ()=>{
    try{
        await mongoose.connect(process.env.DB)
        console.log("Db connected...")
    }
    catch(err){
        console.log("Db connection failed..." + err.message)
        process.exit(1)
    }
}

export default connectDB