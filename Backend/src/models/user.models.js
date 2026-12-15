import mongoose, { Schema } from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";
import dotenv from "dotenv"
import { randomBytes , createHash } from "crypto";

dotenv.config({
    path: "./.env"
})
const UserSchema = mongoose.Schema({
    avatar: {
        type: {
            url: String,
            localPath: String
        },
        default: {
            url: "https://placehold.co/200x200",
            localPath: ""
        }
    },
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    fullName: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: [true, "Password is required"]
    },
    isemailVerified: {
        type: Boolean,
        default: false
    },
    refreshToken: {
        type: String
    },
    forgetPasswordToken: {
        type: String
    },
    forgetPasswordExpiry: {
        type: Date
    },
    emailVerificationToken: {
        type: String
    },
    emailVerificationExpiry: {
        type: Date
    }
},
    {
        timestamps: true
    }
)

UserSchema.pre("save", async function (next) {
    if (!this.isModified("password"))
        return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
})

UserSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password);
}

UserSchema.methods.generateAccessToken = function () {
    return jwt.sign({
        _id: this._id,
        username: this.username,
        email: this.email
    },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRY });
}

UserSchema.methods.generaterefreshToken = function () {
    return jwt.sign({
        _id: this._id,
        username: this.username,
        email: this.email
    },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: process.env.REFRESH_TOKEN_EXPIRY});
}

UserSchema.methods.generateTempToken = function (){
    const UnHashedToken = randomBytes(32).toString('hex');

    const hashedToken = createHash('sha256').update(UnHashedToken).digest('hex');
    
    const expiryDate = Date.now() + (20 * 60 * 1000);

    return {UnHashedToken , hashedToken , expiryDate}; 

}
//Schema - > model (user)-> document (user1 user2)
//method is applied on doc and static on model  
export const User = mongoose.model("User", UserSchema)
