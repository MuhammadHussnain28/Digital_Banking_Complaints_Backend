import jwt from "jsonwebtoken" ;
import userModel from "../models/userSchema.js";
import bcrypt from "bcryptjs";

export const registerController = async (req , res)=>{
    try {
        const {name , email , password } = req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                message : "Kindly Fill All The Fields.." ,
                status : false
            });
        }

        const findingUser = await userModel.findOne({ email }) ;
        if (findingUser){
            console.log("Already Account Exist With This Email...");
            console.log("findingUser from Register: " , findingUser);
            return res.status(400).json({
                message : "Already Account Exist With This Email..." ,
                status : false
            })
        }


        const hashPassword = await bcrypt.hash(String(password) , 10);
        console.log("hashPassword :", hashPassword);

        const finalUserObj = {
            name ,
            email ,
            password : hashPassword
        } 

        const sendingToDB = await userModel.create(finalUserObj);
        console.log("sendingToDB: " , sendingToDB);

        const dataForFrontend = sendingToDB.toObject();
        delete dataForFrontend.password;


        return res.status(201).json({
            message : `🎉 ${name} , Your Account Is Created Successfully! 🎉` ,
            status : true ,
            dataForFrontend
        })

    }
    catch (error) {
        console.error("Register Error:", error);
        return res.status(500).json({
            message : `${error.message} , Internal Server Error` ,
            status : false
        });
    }
}
    

export const loginController = async (req , res)=>{
    try {
        const {email , password} = req.body ;
        if (!email || !password) {
          return res.status(400).json({
            message: "Kindly fill all the fields",
            status: false,
          });
        }

        const findingUser = await userModel.findOne({email}).populate("bank_id" , "bankName") ;
        console.log("findingUser: ", findingUser);

        if (!findingUser) {
          return res.status(401).json({
            message: "Invalid Email or Password 🚫",
            status: false,
          });
        }

        const checkingPassword = await bcrypt.compare(String(password) , findingUser.password);
        console.log("checkingPassword: " , checkingPassword)

        if (!checkingPassword) {
          return res.status(401).json({
            message: "Invalid Credentials 🚫",
            status: false,
          });
        }

        const token = jwt.sign(
        {
            _id : findingUser._id ,
            role : findingUser.role ,
            bank_id : findingUser.bank_id,
            name : findingUser.name
        },
        process.env.JWT_SECRET_KEY ,
        {
            expiresIn : "24h"
        }
    );       

    console.log("token: ", token);

    const userForFrontend = {
        name : findingUser.name ,
        email : findingUser.email ,
        role : findingUser.role,
        bank_id : findingUser.bank_id ,
        _id : findingUser._id
    }

    return res.status(200).json({
        message: `Welcome back, ${findingUser.name}! 🎉`,
        status : true ,
        data : userForFrontend ,
        token
    })
 

    }
    catch (error) {
        console.error("Login Error: " , error)
        res.status(500).json({
            message : `${error.message} , Internal Server Error` ,
            status : false
        });
    }
}