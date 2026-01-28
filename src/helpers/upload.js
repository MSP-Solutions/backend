import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();

/**
 * ✅ Cloudinary configuration (THIS WAS MISSING)
 */
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// =========================
// Upload file to Cloudinary
// =========================
export const uploadFile = async (filePath, folderType = "default", fileName) => {
  try {
    const folderMap = {
      default: process.env.CLOUDINARY_FOLDER_NAME,
      notice: process.env.CLOUDINARY_NOTICE_IMAGES_FOLDER,
      about: process.env.CLOUDINARY_ABOUT_IMAGES_FOLDER,
      events: process.env.CLOUDINARY_EVENTS_IMAGES_FOLDER,
      blog: process.env.CLOUDINARY_BLOG_IMAGES_FOLDER,
      project: process.env.CLOUDINARY_PROJECT_IMAGES_FOLDER,
      teacher: process.env.CLOUDINARY_TEACHER_IMAGES_FOLDER,
      alumni: process.env.CLOUDINARY_ALUMNI_IMAGES_FOLDER,
    };

    const uploadOptions = {
      folder: folderMap[folderType] || folderMap.default,
      resource_type: "auto",
    };

    if (fileName) {
      uploadOptions.public_id = fileName.replace(/\.[^/.]+$/, "");
    }

    const result = await cloudinary.uploader.upload(filePath, uploadOptions);
    return result.secure_url;
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    throw err;
  }
};

// =========================
// Delete file from Cloudinary
// =========================
export const deleteFile = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error("Cloudinary delete error:", err);
    throw err;
  }
};

// ===================================
// Extract public ID from Cloudinary URL
// ===================================
export const extractPublicIdFromUrl = (url, folderType = "default") => {
  const folderMap = {
    default: process.env.CLOUDINARY_FOLDER_NAME,
    notice: process.env.CLOUDINARY_NOTICE_IMAGES_FOLDER,
    about: process.env.CLOUDINARY_ABOUT_IMAGES_FOLDER,
    events: process.env.CLOUDINARY_EVENTS_IMAGES_FOLDER,
    blog: process.env.CLOUDINARY_BLOG_IMAGES_FOLDER,
    project: process.env.CLOUDINARY_PROJECT_IMAGES_FOLDER,
    teacher: process.env.CLOUDINARY_TEACHER_IMAGES_FOLDER,
    alumni: process.env.CLOUDINARY_ALUMNI_IMAGES_FOLDER,
  };

  const folder = folderMap[folderType] || folderMap.default;

  const fileWithExt = url.split("/").pop();
  const fileName = fileWithExt.split(".")[0];

  return `${folder}/${fileName}`;
};
