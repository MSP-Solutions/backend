import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Alumni = sequelize.define(
  "Alumni",
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    batch: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    workingAs: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true, // Cloudinary URL
    },
  },
  {
    tableName: "alumni",
    timestamps: true,
  }
);

export default Alumni;
