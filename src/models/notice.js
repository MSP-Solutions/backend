import { DataTypes } from "sequelize";
import sequelize from "../config/db.js"; // make sure this exports your sequelize instance

const Notice = sequelize.define(
  "Notice",
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "notices",
    timestamps: true, // createdAt and updatedAt
  },
);

export default Notice;
