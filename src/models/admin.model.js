// // models/admin.model.js
// import { DataTypes } from "sequelize";
// import sequelize from "../config/db.js"; // your sequelize instance

// const Admin = sequelize.define("Admin", {
//   id: {
//     type: DataTypes.INTEGER,
//     primaryKey: true,
//     autoIncrement: true,
//   },
//   username: {
//     type: DataTypes.STRING,
//     allowNull: false,
//     unique: true,
//   },
//   email: {
//     type: DataTypes.STRING,
//     allowNull: false,
//     unique: true,
//   },
//   password: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },
//   profileImage: {
//     type: DataTypes.STRING, // store URL or path
//     allowNull: true,
//   },
// }, {
//   tableName: "admins",
//   timestamps: true,
// });

// export default Admin;
