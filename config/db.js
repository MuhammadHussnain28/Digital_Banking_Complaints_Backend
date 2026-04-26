import mongoose from "mongoose";

const dbConnection = async ()=>{
    try {
        const connecting = await mongoose.connect(process.env.URI);
        console.log("MongoDB connected!")
    }
    catch (error) {
        console.log(error.message || "DB not connected!")
    }
}

export default dbConnection;