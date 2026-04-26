import rateLimit from "express-rate-limit";

export const generalLimiter = rateLimit({
    windowMs : 10 * 60 * 1000 ,        // 10 minutes
    max : 80 ,                         // Limit each IP to make 80 requests per windowMs
    message : {
        status : false ,
        message: "Too many requests , please try again after 10 minutes."
    },
    standardHeaders : true ,
    legacyHeaders : false
})


export const authLimiter = rateLimit({
    windowMs : 10 * 60 * 1000 ,       // 10 minutes
    max : 10 ,                        // Limit each IP to make 7 requests per windowMs
    message  : {
        status : false ,
        message : "Too many requests , please try again after 10 minutes."
    }
})