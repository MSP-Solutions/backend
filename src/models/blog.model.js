import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Blog = sequelize.define("Blog", {
  title: { type: DataTypes.STRING },
  publishDate: { type: DataTypes.STRING },
  description: { type: DataTypes.TEXT, allowNull: false },
  author: { type: DataTypes.STRING, allowNull: false },
  image: { type: DataTypes.STRING, allowNull: false }, // full Cloudinary URL
});

export default Blog;
