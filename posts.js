import { DataTypes } from "sequelize";
import sequelize from "./database.js";

const posts =sequelize.define('posts',{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    title:{
        type:DataTypes.STRING

    },
    content:{
         type:DataTypes.TEXT
    },
    userId:{
         type:DataTypes.INTEGER,
         allowNull:false,
            references: {
                model:'users',
                key:'id',
            },
        onDelete:'cascade',
        onUpdate:'cascade',
    },
},
{
    timestamps:true,
    paranoid: true,

});

export default posts;