import AboutUs from "../models/aboutUs.model.js";
import {
  uploadFile,
  deleteFile,
  extractPublicIdFromUrl,
} from "../helpers/upload.js";

// Add About Us
export const addAboutUs = async (title, description, imageFile) => {
  if (!imageFile) {
    throw new Error("Please provide an image file");
  }

  const imageUrl = await uploadFile(
    imageFile.path,
    "about",
    imageFile.originalname
  );

  return await AboutUs.create({
    title,
    description,
    image: imageUrl,
  });
};

// Get all About Us
export const getAllAboutUs = async () => {
  return await AboutUs.findAll({
    order: [["createdAt", "DESC"]],
  });
};

// Edit About Us
export const editAboutUs = async (id, title, description, imageFile) => {
  const aboutUs = await AboutUs.findByPk(id);
  if (!aboutUs) throw new Error("About Us entry not found");

  aboutUs.title = title;
  aboutUs.description = description;

  if (imageFile) {
    if (aboutUs.image) {
      const publicId = extractPublicIdFromUrl(aboutUs.image, "about");
      await deleteFile(publicId);
    }

    const newImageUrl = await uploadFile(
      imageFile.path,
      "about",
      imageFile.originalname
    );
    aboutUs.image = newImageUrl;
  }

  await aboutUs.save();
  return aboutUs;
};

// Delete About Us
export const deleteAboutUs = async (id) => {
  const aboutUs = await AboutUs.findByPk(id);
  if (!aboutUs) throw new Error("About Us entry not found");

  if (aboutUs.image) {
    const publicId = extractPublicIdFromUrl(aboutUs.image, "about");
    await deleteFile(publicId);
  }

  await aboutUs.destroy();
};
