import apiResponse from "../utils/apiResponse.js"

const healthCheck = (req , res)=>{
    try{
        res.status(200)
        .json( new apiResponse(200, {message:"Server is running"}))
    }
    catch(error){
        console.log("Something went wrong in health check", error);
    }
}

export default healthCheck;