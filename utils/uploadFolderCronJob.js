import fs from "fs" ;
import path from "path" ;
import cron from "node-cron";

const cleanUploadFolder = () => {

    const directory = "./uploads" ;

    if(fs.existsSync(directory)){
        const files = fs.readdirSync(directory) ;

        for (let file of files){
            const fullPath = path.join(directory , file);

            try {
                const stats = fs.statSync(fullPath);
                if(Date.now() - stats.ctimeMs > 3600000){
                    fs.unlinkSync(fullPath);
                    console.log(`Cron: Deleted 1 Hour Old file: ${file}`);
                }

            }
            catch (error) {
                console.error(`Cron failed to process file ${file}:`, error.message);
            }
        }
    }
}


export const startCronForUploadFolder = ()=>{
    cron.schedule('0 * * * *' , ()=>{
        console.log("Cron Job Triggered , Run Every Hour!")
        cleanUploadFolder()
    });
}