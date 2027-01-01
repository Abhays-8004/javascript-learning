import mongoose from "mongoose";

const subTodoSchema = new mongoose.Schema(
{
   content: {
    type: String,
    required: true
   },

   complete: {
    type: Boolean,
    default: false
   },

   createdBY: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
   }
},{timestamps: true});

export const  SubTodo = mongoose.model("SubTodo",subTodoSchema);//that USER become - so when we connet the schemma from monodo db 
//it will make that schema into plural like users and into lowercases