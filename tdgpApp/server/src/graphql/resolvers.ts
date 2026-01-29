import { Query } from "mongoose"
import * as UC from "../controllers/user.controller"
import { Ipost, Post } from "../models/Post";
import { IUser, User } from "../models/User";

type PostInput = {
  title: string;
  content: string;
  userId: string; // incoming GraphQL ID
};


export const resolvers={


    Query:{

        users: ()=> UC.getUsers(),
        user:(_:unknown,{id}:{id:string})=>{ return UC.getUserById(id)},
        post:(_:unknown,{id}:{id:string})=>{ return UC.getPostByID(id)},
        posts:()=>UC.getPosts(),
    
    },

    Mutation:{

        addUser:(_:unknown,data:{name:string,email:string})=>{
            return UC.createUser(data);
        },
        delUser:(_:unknown,{id}:{id:string})=>{
            return UC.deleteUser(id);
        },
        updateUser: (_:unknown,{id,...data}:{id:string,name?:string,email?:string})=>{
            return UC.updateUser(id,data);
        },




      addPost: (
      _: unknown,
     {add}:{add:{title:string,content:string,userId:string}}
    ) => {
        console.log();
        
      return UC.addPost(add);
    }
,

    delPost: (_: unknown, { id }: { id: string }) =>
      UC.delPost(id),

    updatePost: (_: unknown, { id, edits }: any) =>
      UC.updatePost(id, edits),
    },

    User: {
    posts: async(parent:any) => {
      return await Post.find({ userId: parent.id });
    },
  },

  Post: {
    user: async(parent:any) => {
      return await User.findById(parent.userId);
    },
  },




}