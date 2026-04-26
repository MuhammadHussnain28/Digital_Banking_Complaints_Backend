import jwt from "jsonwebtoken";

export const authMiddleware = (req , res , next)=>{
    try {
        if(!req.headers.authorization || !req.headers.authorization.startsWith("Bearer ")){
            return res.status(401).json({
                status : false ,
                message : "No token provided or invalid format!"
            })
        };

        const token = req.headers.authorization.split(" ")[1];
        console.log("Token , Before Proceeding Any Request : ", token);

        const verifyingToken = jwt.verify(token , process.env.JWT_SECRET_KEY);
        console.log("Decoded Payload After VerifyingToken: " , verifyingToken)

        if(verifyingToken._id){
            req.tokenData = verifyingToken;
            next()
        }
        else{
            return res.status(401).json({
                status : false ,
                message : "Tampered Token , UnAuth User!"
            })
        }

    }
    catch (error) {
        return res.status(401).json({
        message : "Invalid or Expired Token" ,
        status : false 
    })
  }
}