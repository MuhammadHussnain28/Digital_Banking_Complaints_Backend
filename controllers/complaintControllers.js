import { cloudinaryUploader } from "../config/cloudinary.js";
import complaintModel from "../models/complaintSchema.js";
import fs from "fs" ;
import categoryAIGeneration from "../utils/geminiAI.js";

export const createComplaintController = async (req , res)=>{
    try {
        console.log("tokenData: " , req.tokenData)
        const role = req.tokenData.role ;   
        if(role !== "customer"){
            return res.status(403).json({
                status : false ,
                message : "Access Denied ❌ , Unauthorized Role."
            })
        }

        const {description , bankID} = req.body
        if(!description || !bankID){
            return res.status(400).json({
                status : false ,
                message : "Kindly Fill All The Fields..."
            })
        }

        const customerID = req.tokenData._id ;
        const category = await categoryAIGeneration(description)
        console.log("category: " , category)

        const trackingID = `CMP-${Date.now()}` ;
        console.log("trackingID: " , trackingID)

        const objForDB = {
            description,
            bankID, 
            customerID,
            category,
            trackingID
        }

        const mediaFile =  req.file;
        console.log("mediaFile: " , mediaFile);

        if(mediaFile){
            console.log("Image Found . Uploading to Cloudinary...");
            try {
                const cloudResponse = await cloudinaryUploader.upload(
                    mediaFile.path , 
                    {
                        folder : "bank-complaints-media"
                    }
                );

                console.log("cloudResponse: " , cloudResponse)

                objForDB.media = cloudResponse.secure_url;

            }
            catch (imgUploadError) {
                fs.unlinkSync(mediaFile.path);
                return res.status(500).json({
                    status : false ,
                    message : `Image Upload Failed , ${imgUploadError.message}`
                })
            }

        }


        const complaintInDB = await complaintModel.create(objForDB)

        console.log("complaintInDB: " , complaintInDB);

        return res.status(201).json({
            status : true ,
            message : "Complaint Registered Successfully , Will Considered Soon!" ,
            dataForFrontend : complaintInDB
        })

    }
    catch (error) {
        console.error("Creating Complaint Error:", error);
        return res.status(500).json({
            message : `${error.message} , Internal Server Error` ,
            status : false
        });
    }
}


export const getComplaintsController = async (req , res)=>{
    try {
        const customerID = req.tokenData._id;
        console.log("customerID: " , customerID);

        const userComplaints = await complaintModel.find({ customerID })
        .populate("bankID" , "bankName")
        .sort({ createdAt : -1 });

        console.log("userComplaints: " , userComplaints)
        
        return res.status(200).json({
            status : true ,
            message : "Complaints Retrieved Successfully!!" ,
            complaintsForFrontend : userComplaints
        })

    }
    catch (error) {
        console.error("Retrieving Complaints Error:", error);
        return res.status(500).json({
            message : `${error.message} , Internal Server Error` ,
            status : false
        });
    }
}


export const officerGetComplaintsController = async (req , res)=>{
    try {
        const bankID = req.tokenData.bank_id;
        console.log("bankID: " , bankID);

        const officerSpecificComplaints = await complaintModel.find({ bankID })
        .populate("customerID" , "name email")
        .populate("bankID" , "bankName")
        .sort({ createdAt : -1 });

        console.log("officerSpecificComplaints: " , officerSpecificComplaints)


        return res.status(200).json({
            status : true ,
            message : "Successfully Retrieve Officer Specific Complaints!!" ,
            bankComplaints : officerSpecificComplaints 
        })

    }
    catch (error) {
        console.error("Retrieving Officer Specific Complaints Error:", error);
        return res.status(500).json({
            message : `${error.message} , Internal Server Error` ,
            status : false
        });
    }
}


export const officerUpdateComplaintController = async (req , res)=>{
    try {
        const {status , priority , note} = req.body ;
        const { _id } = req.params ;
        if(!status || !priority || !note ){
            return res.status(400).json({
                status : false ,
                message : "Kindly fill all the fields..."
            })
        }

        const name = req.tokenData.name ;

        const updatingComplaint = await complaintModel.findByIdAndUpdate(
            _id,
            {
                $set : {
                    status,
                    priority
                },
                $push : {
                    remarks : {
                        officerName : name ,
                        note 
                    }
                }
            },
            { new : true}
        )

        if (!updatingComplaint) {
            return res.status(404).json({
                status: false,
                message: "Complaint not found. Invalid ID."
            });
        }

        console.log("updatingComplaint: " , updatingComplaint) ;

        return res.status(200).json({
            status : true ,
            message : `Complaint ${updatingComplaint.trackingID} is Updated!!` ,
            updatedComplaint : updatingComplaint 
        })
    
    }
    catch (error) {
        console.error("Update Officer Specific Complaint Error:", error);
        return res.status(500).json({
            message : `${error.message} , Internal Server Error` ,
            status : false
        });
    }
}


export const getAllComplaintsController = async (req, res)=>{
    try {
        const role = req.tokenData.role ;
        if(role !== "sbp_admin"){
            return res.status(403).json({
                status : false ,
                message : "Access Denied ❌ , Unauthorized Role."
            })
        }

        const allComplaints = await complaintModel.find({})
        .populate("bankID" , "bankName")
        .populate("customerID" , "name email")
        .sort({ createdAt : -1 });

        console.log("allComplaints: " , allComplaints)


        return res.status(200).json({
            status : true ,
            message : "All Complaints Retrieved , Successfully !!" ,
            allComplaints
        })


    }
    catch (error) {
        console.error("Retrieving All Complaints Error:", error);
        return res.status(500).json({
            message : `${error.message} , Internal Server Error` ,
            status : false
        });
    }
}