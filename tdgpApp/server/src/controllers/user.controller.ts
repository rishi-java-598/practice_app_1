import { Post } from "../models/Post";
import { User } from "../models/User";

type postschema={
  title:string;
  content:string;
  userId:string;
}

export const createUser = async (data:{name:string,email:string})=>{
    return await User.create(data);
}

export const getUsers= async ()=>{
    return await User.find();
}

export const getUserById = async (id:string)=>{
    return await User.findById(id);
}

export const updateUser = async (id:string,data:{name?:string,email?:string})=>{

//   const user  = await User.findById(id);
   
  return await User.findByIdAndUpdate(id, data, { new: true });
}

export const deleteUser = async(id: string) => {

  return await User.findByIdAndDelete(id);
};





export const getPosts = async()=>{
  return await Post.find();
}

export const getPostByID = async(id:string)=>{
  return await Post.findById(id);
}

export const addPost = async (post: postschema) => {
  return await Post.create(post);
};

export const delPost = async(id:string)=>{
  const delp = await Post.findByIdAndDelete(id);
  return delp;
}

export const updatePost = async(id:string,post:{userId?:string,title?:string,content?:string})=>{

  return await Post.findByIdAndUpdate(id,post,{new:true});

}