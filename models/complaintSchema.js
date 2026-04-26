import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
    {
        description : {
            type : String ,
            required : true ,
        },
        media : {
            type : String ,
            default : null
        },
        status : {
            type : String ,
            enum : ["pending" , "in_progress" , "resolved" , "rejected"] ,
            default : "pending" ,
            required : true
        },
        customerID : {
            type : mongoose.Schema.Types.ObjectId ,
            ref : "User" ,
            required : true 
        },
        bankID : {
            type : mongoose.Schema.Types.ObjectId ,
            ref : "Bank" ,
            required : true
        },
        trackingID : {
            type : String ,
            unique : true ,
            required : true
        },
        category : {
            type : String ,
            required : true
        },
        priority : {
            type : String ,
            enum : ["low" , "medium" , "high"] ,
            default : "medium"
        },
        remarks : [
            {
                officerName : String ,
                note : String ,
                timestamp : {type : Date , default : Date.now}
            }
        ]

    } ,
    {
        timestamps : true
    }
);

const complaintModel = mongoose.model("Complaint" , complaintSchema);
export default complaintModel;