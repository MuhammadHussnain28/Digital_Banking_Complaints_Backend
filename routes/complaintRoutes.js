import express from "express"
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { createComplaintController, getAllComplaintsController, getComplaintsController, officerGetComplaintsController, officerUpdateComplaintController } from "../controllers/complaintControllers.js";
import uploadPicMiddleware from "../middlewares/multerMiddleware.js";

const complaintRoute = express.Router();

// CUSTOMER SPECIFIC APIs
complaintRoute.get("/getComplaints" , authMiddleware , getComplaintsController);
complaintRoute.post("/createComplaint" , authMiddleware , uploadPicMiddleware.single("media") , createComplaintController);

// BANK OFFICER SPECIFIC APIs
complaintRoute.get("/bankComplaints" , authMiddleware , officerGetComplaintsController )
complaintRoute.put("/updateComplaint/:_id" , authMiddleware , officerUpdateComplaintController)

// SBP ADMIN SPECIFIC API
complaintRoute.get("/getAllComplaints" , authMiddleware , getAllComplaintsController)



export default complaintRoute;