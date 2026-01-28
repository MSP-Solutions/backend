import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const EventProject = sequelize.define(
  "EventProject",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    projectDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    files: {
      type: DataTypes.JSON, // store array of file URLs
      allowNull: true,
    },
  },
  {
    tableName: "events_projects",
    timestamps: true,
  }
);

export default EventProject;
