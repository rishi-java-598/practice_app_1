import mongoose, { Schema,Document,model, Types } from "mongoose";


export interface Ipost extends Document{
    title:string;
    content : string; 
  userId: Types.ObjectId;
}


export const postSchema = new Schema<Ipost>({
        title:{type:String,required:true},
        content:{type:String,required:true},
        userId:{type:mongoose.Types.ObjectId,ref:"User",required:true}
},    {timestamps:true}
)

export const Post = model<Ipost>("post",postSchema)