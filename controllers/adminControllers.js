import bankModel from "../models/bankSchema.js";
import userModel from "../models/userSchema.js";
import bcrypt from "bcryptjs";


export const createBankController = async (req , res)=>{
    try {
        const role = req.tokenData.role ;   
        if(role !== "sbp_admin"){
            return res.status(403).json({
                status : false ,
                message : "Access Denied ❌ , Unauthorized Role."
            })
        }

        const { bankName } = req.body ;
        if(!bankName){
            return res.status(400).json({
                message : "Kindly Provide The Bank Name..." ,
                status : false
            });
        }

        const findingBankInDB = await bankModel.findOne({ bankName });
        if(findingBankInDB){
            console.log("findingBankInDB: " , findingBankInDB)
            return res.status(400).json({
                status : false ,
                message : "This bank is already registered."
            })
        }

        const creatingBankInDB = await bankModel.create({ bankName });
        console.log("creatingBankInDB: " , creatingBankInDB);

        return res.status(201).json({
            status : true ,
            message : `${creatingBankInDB.bankName} is successfully created 🎉` ,
            newBank : creatingBankInDB
        })

    }
    catch (error) {
        console.error("Create Bank Error: ", error);
        return res.status(500).json({
            message : `${error.message} , Internal Server Error` ,
            status : false
        });
    }
} 


export const createOfficerACController = async (req , res)=>{
    try {
        const role = req.tokenData.role ;   
        if(role !== "sbp_admin"){
            return res.status(403).json({
                status : false ,
                message : "Access Denied ❌ , Unauthorized Role."
            })
        }

        const {name , email , password , bank_id} = req.body ;
        if(!name || !email || !password || !bank_id){
            return res.status(400).json({
                message : "Kindly Fill All The Fields.." ,
                status : false
            });
        }

        const findingUserInDB = await userModel.findOne({ bank_id });
        if(findingUserInDB){
            console.log("findingUserInDB: " , findingUserInDB);
            console.log("Already Officer Exist For This Bank...");
            return res.status(400).json({
                status : false ,
                message : "Already Officer Exist For This Bank... ."
            })
        }

        const hashPassword = await bcrypt.hash(String(password) , 10 );
        console.log("hashPassword :", hashPassword);

        const creatingUserInDB = await userModel.create({
            name ,
            email ,
            password : hashPassword ,
            bank_id ,
            role : "bank_officer"
        });

        console.log("creatingUserInDB: " , creatingUserInDB) ;

        const officerForFrontend = creatingUserInDB.toObject()
        delete officerForFrontend.password ;

        return res.status(201).json({
            status : true ,
            message : `${creatingUserInDB.name}'s Account Is Created As A Bank Officer...` ,
            bankOfficer : officerForFrontend
        })

    }
    catch (error) {
        console.error("Create Bank Officer Error: ", error);
        return res.status(500).json({
            message : `${error.message} , Internal Server Error` ,
            status : false
        });
    }
}


export const getAllBanksController = async (req , res)=>{
    try {
        const allBanksFromDB = await bankModel.find({})
        .sort({ bankName : 1 })
        .select("_id bankName createdAt");

        console.log("allBanksFromDB: " , allBanksFromDB)

        if(allBanksFromDB.length === 0){
            return res.status(404).json({
                status : false ,
                message : "No Banks Found..."
            })
        }

        return res.status(200).json({
            status : true , 
            message : "All Banks Retrieved....." ,
            banks : allBanksFromDB
        })
        
    }
    catch (error) {
        console.error("Getting All Banks Error: ", error);
        return res.status(500).json({
            message : `${error.message} , Internal Server Error` ,
            status : false
        });
    }
}



// ── Get Recent Bank Officers ──────────────────────────────────────────────
export const getBankOfficersController = async (req, res) => {
  try {

    const role = req.tokenData.role ;   
    if(role !== "sbp_admin"){
        return res.status(403).json({
            status : false ,
            message : "Access Denied ❌ , Unauthorized Role."
        })
    }

    const officers = await userModel.find({ role: "bank_officer" })
      .populate("bank_id" , "bankName")
      .sort({createdAt : -1})
      .select("-password");
      
    console.log("officers: " , officers)

    return res.status(200).json({
      success: true,
      message: "Recent officers retrieved successfully.",
      officers: officers,
    });

  }
  catch (error) {
    // 3. The Error Catch
    console.error("Error in getBankOfficersController: ", error);
    return res.status(500).json({
      status : false,
      message : `${error.message} , Internal Server Error` ,

    });
  }
};