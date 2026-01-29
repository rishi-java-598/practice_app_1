import {gql} from "graphql-tag";

export const typeDefs = gql`

    type User {
        id:ID!
        name:String!
        email:String!
        createdAt:String!
        updatedAt:String!
        posts:[Post!]!
    }

    type Post {
        id:ID!
        title:String!
        content:String!
        createdAt:String!
        user:User!
        updatedAt:String!
    }

    type Query{
        users : [User!]!
        user(id:ID!):User 
        posts:[Post!]!
        post(id:ID!):Post
    }

    type Mutation{
        addUser(name:String!,email:String!): User!
        delUser(id:ID!):User
        updateUser(id:ID!,edits:EditInput):User

        addPost(add:postInput): Post!
        delPost(id:ID!):Post
        updatePost(id:ID!,edits:postEInput):Post
    }
    input EditInput{
        name:String
        email:String
    }
    input postInput{
        title:String!
        userId:ID!
        content:String!
    }
    input postEInput{
        title:String
        userId:ID
        content:String
    }

`;