import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const AboutUs = sequelize.define(
  "AboutUs",
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT("long"),
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: false, // Cloudinary URL
    },
  },
  {
    tableName: "about_us",
    timestamps: true,
  }
);

export default AboutUs;
