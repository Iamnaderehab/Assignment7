import users from "./users.js";
import posts from "./posts.js";
import comments from "./comments.js";
import { title } from "node:process";
import sequelize from "./database.js";

//create posts
export const createPost=async(req,res)=>{
    try {
        const {title,content,userId}=req.body;
        const post=await posts.create({title,content,userId});
        res.status(201).json({message:"post created succesfully",post});
    } catch (error) {
        console.log(error);
        
        res.status(500).json({message:"didn't create post",error:error.message});
    }
}


//Delete posts
export const deletePost=async(req,res)=>{
    try {
        const {postId}=req.params;
        const {userId}=req.body;

        const post=await posts.findOne({where:{id:postId}});

        if(!post){
            return res.status(404).json({message:"post not found"});

        }
        if(post.userId!==Number(userId)){
            return res.status(403).json({message:"you are not authorized to delete this post"});
    
        }

        await post.destroy();
        return res.status(200).json({message:"post deleted successfully"});


    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"failed to delete post",error:error.message});
    }
}

//retrieve posts
export const getPosts= async(req,res)=>{
    try {
        const allposts=await posts.findAll({
            attributes:["id","title"],
            include:[
                {
                    model:users,
                    attributes:["id","name"]
                },
                {
                    model:comments,
                    attributes:["id","content"],
                }
            ]

        })
        res.status(200).json({message:"All posts retrieved successfully",posts:allposts});
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Failed to retrieve posts",error:error.message});
    }
}



//retrieve all + count comment
export const commentCount=async(req,res)=>{
    try {
        const commentCounts= await posts.findAll({
            attributes: [
                "id",
                "title",
                [sequelize.fn("COUNT",sequelize.col("comments.id")),"commentsCount"]
            ],
            include:[
                {
                    model: comments,
                    attributes: [],
                }
            ],
            group:["postId"]
        })
        res.status(200).json({message:"Comment count retrieved successfully",commentCounts});



    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Failed to retrieve comment count",error:error.message});
    }

}