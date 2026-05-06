
import users from "./users.js"
import posts from "./posts.js"
import comments from "./comments.js"
import { findByEmail, signup, update,findByID, getAllUsers } from "./userscontrol.js";
import { commentCount, createPost, deletePost ,getPosts} from "./postscontrol.js";
import { createComment ,updateComment ,findOrCreateComment , countWord,getNewComments ,commentsById} from "./commentscontrol.js";
import express from "express";
import { create } from "domain";

const app=express();
app.use(express.json());
const port=3000;

//users routes
app.post("/users/signup",signup);
app.put("/users/:id",update);
app.get("/users/findByEmail",findByEmail);
app.get("/users/:id",findByID);

app.get("/users",getAllUsers);


//posts routes
app.post("/posts",createPost);
app.delete("/posts/:postId",deletePost)
app.get("/posts",getPosts);
app.get("/posts/comments",commentCount);


//comments routes
app.post("/comments",createComment);
app.put("/comments/:commentId",updateComment);
app.post("/comments/findOrCreate",findOrCreateComment);
app.get("/comments/count",countWord);
app.get("/comments/getNewComments/:postId",getNewComments);
app.get("/comments/commentsById/:id",commentsById)


//relations
users.hasMany(posts,{
    foreignKey:"userId",
});
posts.belongsTo(users,{
    foreignKey:"userId",
});


users.hasMany(comments,{
    foreignKey:"userId"
});
comments.belongsTo(users,{
    foreignKey:"userId",
});

posts.hasMany(comments,{
    foreignKey:"postId",
});
comments.belongsTo(posts,{
    foreignKey:"postId",
});


app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})