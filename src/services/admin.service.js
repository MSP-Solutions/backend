// // services/admin.service.js
// import Admin from "../models/admin.model.js";
// import { uploadFile, deleteFile } from "../helpers/upload.js"; // if using Cloudinary

// // GET Admin Profile by ID
// export const getAdminProfile = async (id) => {
//   const admin = await Admin.findByPk(id);
//   if (!admin) throw new Error("Admin not found");
//   return admin;
// };

// // UPDATE Admin Profile
// export const updateAdminProfile = async (id, { username, email, password }, file) => {
//   const admin = await getAdminProfile(id);

//   if (username) admin.username = username;
//   if (email) admin.email = email;
//   if (password) admin.password = password; // ideally hash before saving

//   if (file) {
//     // delete old file if exists
//     if (admin.profileImage) {
//       const publicId = admin.profileImage.split("/").pop().split(".")[0]; // example
//       await deleteFile(publicId);
//     }
//     const imageUrl = await uploadFile(file.path, "admin");
//     admin.profileImage = imageUrl;
//   }

//   await admin.save();
//   return admin;
// };
