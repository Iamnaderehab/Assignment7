import { DataTypes } from "sequelize";
import sequelize from "./database.js";
import users  from "./users.js";
import posts from "./posts.js";

const comments =sequelize.define('comments',{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    content:{
        type: DataTypes.TEXT,
        allowNull: false,
    },
    postId:{
        type: DataTypes.INTEGER,
        references:{
            model:posts,
            key:"id",
        },
        onDelete:'cascade',
        onupdate:'cascade', 
        },
    userId:{
         type: DataTypes.INTEGER,
        references:{
            model:users,
            key:"id",
        },
        onDelete:'cascade',
        onUpdate:'cascade', 
    },
},
{
    timestamps:true,
    paranoid: true,
}




);
export default comments;