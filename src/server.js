import dotenv from "dotenv";
dotenv.config(); // MUST be at the very top

import bcrypt from "bcryptjs";
import cors from "cors";
import express from "express";
import sequelize, { connectDB } from "./config/db.js";
import User from "./models/user.model.js";

// Routes & middleware
import { updatePassword } from "./controllers/auth.controller.js";
import { protect } from "./middlewares/auth.middleware.js";
import aboutUsRoutes from "./routes/aboutUs.routes.js";
import alumniRoutes from "./routes/alumni.routes.js";
import authRoutes from "./routes/auth.routes.js";
import blogRoutes from "./routes/blog.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import eventProjectRoutes from "./routes/eventProject.routes.js";
import noticeRoutes from "./routes/notice.routes.js";
import teacherRoutes from "./routes/teacher.routes.js";
// import adminProfileRoutes from "./routes/adminProfile.routes.js";
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Auth routes → POST /auth/login
app.use("/auth", authRoutes);

// Password update
app.post("/update-password", protect, updatePassword);

// all Routes here call
app.use(
  "/",
  teacherRoutes,
  blogRoutes,
  alumniRoutes,
  aboutUsRoutes,
  noticeRoutes,
  eventProjectRoutes,
  contactRoutes,
  dashboardRoutes,
  // adminProfileRoutes
);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Create default admin
const createDefaultAdmin = async () => {
  const existingAdmin = await User.findOne({
    where: { email: "admin@gmail.com" },
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("Admin!@#2026", 10);
    await User.create({
      username: "ADMIN",
      email: "admin@gmail.com",
      password: hashedPassword,
      role: "ADMIN",
    });
    console.log("Default Admin created: admin@gmail.com");
  }
};

// Start server
const startServer = async () => {
  try {
    await connectDB();
    await sequelize.sync({ alter: true });
    await createDefaultAdmin();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error.message);
  }
};

startServer();
