import { DataTypes } from "sequelize";
import sequelize from "./database.js";

const users = sequelize.define("users", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING,
    unique: true,
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: {
        args: [6],
        msg: "Password must be at least 6 characters",
      },
    },
  },

  role: {
    type: DataTypes.ENUM("admin", "user"),
  },
}, {
  timestamps: true,
  hooks: {
    beforeCreate(user) {
      if (user.name.length < 3) {
        throw new Error("Name must be at least 3 characters");
      }
    },
  },
});

export default users;