import mongoose from "mongoose";
import { nanoid } from 'nanoid';


const userSchema = new mongoose.Schema({
    userId: { type: String, default: () => nanoid(4), unique: true, index: true },
    username:{
        type: String,
        required: true,
        unique:true
    },
    gmail:{
        type: String,
        required: true,
        unique:true
    },
    password:{
        type:String,
        required: true
    },
    refreshTokens: [
      {
        token: { type: String },
        createdAt: { type: Date, default: Date.now }
      }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    },
});

const User =  mongoose.models?.User || mongoose.model("User", userSchema);

export default User;