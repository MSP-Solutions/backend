// import * as authService from "../services/auth.service.js";

// export const createSubAdmin = async (req, res) => {
//   try {
//     const { username, email, password } = req.body;

//     const user = await authService.createUser(
//       username,
//       email,
//       password,
//       "SUB_ADMIN",
//     );

//     res.json({
//       id: user.id,
//       username: user.username,
//       email: user.email,
//       role: user.role,
//     });
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };

// export const getAllSubAdmins = async (req, res) => {
//   const users = await authService.getAllSubAdmins();
//   res.json(users);
// };

// export const deleteSubAdmin = async (req, res) => {
//   await authService.deleteSubAdmin(req.params.id);
//   res.json({ message: "SubAdmin deleted" });
// };

// export const resetSubAdminPassword = async (req, res) => {
//   const newPassword = await authService.resetPassword(req.params.id);
//   res.json({
//     message: "Password reset successfully",
//     newPassword,
//   });
// };
