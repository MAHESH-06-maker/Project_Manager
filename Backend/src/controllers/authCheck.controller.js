import apiResponse from "../utils/apiResponse.js";

const authCheck = (req, res)=>{
    try{
        res.status(200)
        .json( new apiResponse(200,{message:"this is auth page"}));
    }
    catch(error){
        console.log("auth error" , error);
    }
}
export default authCheck;