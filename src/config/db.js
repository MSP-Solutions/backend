// src/config/db.js
import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config(); //  must be at the top

const sequelize = new Sequelize(
  process.env.DB_NAME, // database name
  process.env.DB_USER, // database username
  process.env.DB_PASSWORD, // database password
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: false, // optional
  },
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log(" MySQL connected successfully");
  } catch (error) {
    console.error(" MySQL connection failed:", error.message);
  }
};

export default sequelize;
