import express from "express" ;
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { createBankController, createOfficerACController, getAllBanksController, getBankOfficersController } from "../controllers/adminControllers.js";

const adminRoute = express.Router() ;

adminRoute.post("/createBank" , authMiddleware , createBankController);
adminRoute.post("/createOfficerAC" , authMiddleware , createOfficerACController);
adminRoute.get("/getAllBanks" , authMiddleware , getAllBanksController);
adminRoute.get("/getBankOfficers" , authMiddleware , getBankOfficersController)

export default adminRoute;