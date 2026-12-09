import mongoose ,{ Schema } from "mongoose";
import bcrypt from "bcrypt";
const UserSchema = mongoose.Schema({
    avatar:{
        type:{
            url:String,
            localPath: String
        },
        default:{
            url:"https://placehold.co/200x200",
            localPath:""
        }
    }, 
    username:{
        type: String, 
        required:true,
        unique:true,
        lowercase: true,
        trim:true,
        index:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
    },
    fullName: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: [true , "Password is required"]
    },
    isemailVerified:{
        type:Boolean,
        default: false
    },
    refreshToken:{
        type:String
    },
    forgetPasswordToken:{
        type:String
    },
    forgetPasswordExpiry:{
        type:Date
    },
    emailVerificationToken:{
        type:String
    },
    emailVerificationExpiry:{
        type:Date
    }
},
    {
        timestamps:true 
    }
)

UserSchema.pre("save", async function(next){
    if(!this.isModified("password")) 
        return next();
    this.password = await bcrypt.hash(this.password , 10);
        next();
})

UserSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password , this.password);
}

//Schema - > model (user)-> document (user1 user2)
//method is applied on doc and static on model 
export const User = mongoose.model("User",UserSchema)
    