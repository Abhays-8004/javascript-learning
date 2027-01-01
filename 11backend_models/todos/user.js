import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercases: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercases: true
    }

    password: {
         type: String,
         required: true // [true,"password is required"],
    }
},{timestamps: true});

export const  User = mongoose.model("User",userSchema);//that USER become - so when we connet the schemma from monodo db 
//it will make that schema into plural like users and into lowercases