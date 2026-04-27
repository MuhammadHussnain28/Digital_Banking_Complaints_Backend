import dotenv from "dotenv";
import { urlencoded } from "express";
import express from "express" ;
import cors from "cors" ;
import dbConnection from "./config/db.js";
import authRoute from "./routes/authRoutes.js";
import complaintRoute from "./routes/complaintRoutes.js";
import { cloudinaryConfig } from "./config/cloudinary.js";
import { authLimiter , generalLimiter } from "./middlewares/rateLimitMiddleware.js";
import adminRoute from "./routes/adminRoutes.js";
import { startCronForUploadFolder } from "./utils/uploadFolderCronJob.js";


dotenv.config()

// console.log("Gemini API Key: " , process.env.GEMINI_API_KEY)

const app = express() ;
const PORT = process.env.PORT || 3000;

dbConnection()
cloudinaryConfig()
startCronForUploadFolder()

app.use(generalLimiter)

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({extended : true}));

app.use("/api/auth" , authLimiter , authRoute);
app.use("/api/complaint" , complaintRoute);
app.use("/api/admin" , adminRoute);

app.get("/" , (req , res)=>{
    res.json({
        "message" : "Server Listening 👽"
    })
})


app.listen(PORT , ()=>{
    console.log(`Server Listening On: http://localhost:${PORT}`)
})

export default app;