import multer from "multer";
import fs from "fs" ;

const storage = multer.diskStorage({
    destination : (req , file , cb ) => {

        if(!fs.existsSync("./uploads/")){
            fs.mkdirSync("./uploads/")
        }
        cb(null , "./uploads/")
        
    },

    filename : (req , file , cb) => {
        const uniqueFileName = `${Date.now()}-${file.originalname}`;
        console.log("uniqueFileName: " , uniqueFileName);
        cb(null , uniqueFileName)
    }

});

// console.log("storage: " , storage)


const fileFilter = (req , file , cb) => {
    if(file.mimetype === "image/jpeg" || file.mimetype === "image/png"){
        cb(null , true)
    }
    else{
        cb(new Error("Only JPG and PNG images are allowed") , false)
    }
}

// console.log("fileFilter: " , fileFilter)



const uploadPicMiddleware = multer({
    storage ,
    fileFilter ,
    limits : {
        fileSize : 1024 * 1024 * 5
    }
});

// console.log("uploadPicMiddleware: " , uploadPicMiddleware)


export default uploadPicMiddleware;