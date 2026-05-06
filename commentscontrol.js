import { Where } from "sequelize/lib/utils";
import comments from "./comments.js";
import posts from "./posts.js";
import users from "./users.js"; 
import{Op} from "sequelize";
//create comment
export const createComment=async(req,res)=>{
    try {
        const {content,postId,userId}=req.body;
        const post=await posts.findOne({where:{id:postId}});
        if(!post){
            return res.status(404).json({message:"post not found"});
        }
        const user =await users.findOne({where:{id:userId}});
        if(!user){
            return res.status(400).json({message:"user not found"})

        }
        const comment = await comments.create({
            content,
            postId,
            userId,
        })
        return res.status(201).json({message:"comment created successfully",comment});

    }  catch (error) {
        return res.status(500).json({message:"failed to create comment",error:error.message});
    }
}


//update comment
export const updateComment=async(req,res)=>{

    try {
        const {commentId}=req.params;
        const{content,userId}=req.body;
        const comment=await comments.findOne({where:{id:commentId}});
        if(!comment){
            return res.status(404).json({message:"comment not found"});
        }
        if(comment.userId!==Number(userId)){
            return res.status(403).json({message:"you are not authorized to update this comment"});
        }
        comment.content=content;
        await comment.save();
        return res.status(200).json({message:"comment updated successfully",comment});




    } catch (error) {
        return res.status(500).json({message:"failed to update comment",error:error.message})
    }



}

//find or create comment
export const findOrCreateComment=async (req,res)=>{
    try{
        const {content,postId,userId}=req.body;
        const [comment ,created]=await comments.findOrCreate({
            where:{content,postId,userId},
            defaults:{content,postId,userId},
        })
        return res.status(200).json({message:created?"comment created successfully":"comment found successfully",comment    })

    }catch(error){
        return res.status(500).json({message:"failed to find or create comment",error:error.message})
    }
}


//find and count word in comments
export const countWord=async(req,res)=>{
    try {
        const {word}=req.query;
        const count=await comments.count({
            where:{content:{
                [Op.like]:`%${word}%`
            }}
        })
        return res.status(200).json({message:"word count retrieved successfully",count})

    } catch (error) {
        return res.status(500).json({message:"failed to count word",error:error.message})
    }


}


//get new comment for post
export const getNewComments=async(req,res)=>{
    try {
        const {postId}=req.params;
        const comment =await comments.findAll({
            Where:{postId},
            order:[["createdAt","DESC"]],
            limit:3,
        })
        return res.status(200).json({message:"new comments retrieved successfully",comment})

    } catch (error) {
        return res.status(500).json({message:"failed to get new comments",error:error.message})
    }
}

//get comments by id 
export const commentsById=async(req,res)=>{
    try {
        const {id}=req.params;
        const comment=await comments.findByPk(id,{
            include:[{
                model:users,
                attributes:["id","name","email"]
            },
            {
                model:posts,
                attributes:["id","title","content"]
            }
            ]

        })
        if(!comment){
            return res.status(404).json({message:"comment not found"})
        }
        res.status(200).json({message:"retrieve successfully ",comment})

    } catch (error) {
        return res.status(500).json({message:"failed to get comment by id",error:error.message})
    }
}