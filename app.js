import "./index.js";
import sequelize from "./database.js";

sequelize.sync({ force: false })
  .then(() => console.log("Database synced ✔"))
  .catch(err => console.log(err));