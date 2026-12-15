import apiResponse from "../utils/apiResponse.js";
import {User} from "../models/user.models.js"
import apiError from "../utils/apiError.js"


const generateAccessTokenANDfreshToken =  async (userID)=>{
    try {
        const user = await User.findByID(userID);
        const AccesToken  = user.generateAccessToken();
        const RefreshToken = user.generaterefreshToken();

        user.refreshToken = RefreshToken
        await user.save({validateBeforSave : false})
        return {AccesToken  , RefreshToken};
    }
    catch{
        throw new apiError(500 , "Something went wrong with TokenGeneration" ,[]);
    }
} 
 
const RegisterUser = async (req, res)=>{
    try{
       const {email , username , password , role }  = req.body

       const exitedUser = await User.findOne({
        $or: [{email} , {username}]
       })

       if(exitedUser){
        throw new apiError(409, "User with email or username already exists" , []);
       }

       const user = await User.create({
        email, 
        username, 
        password, 
        role,
        isEmailVerified: false
       })

       
       const{UnHashedToken , hashedToken , expiryDate} = user.generateTempToken();


    }
    catch(error){
        console.log("auth error" , error);
    }
}
export default authCheck;