import { Op } from "sequelize";
import Alumni from "../models/alumni.model.js";
import {
  uploadFile,
  deleteFile,
  extractPublicIdFromUrl,
} from "../helpers/upload.js";

// ADD Alumni
export const addAlumni = async (name, batch, workingAs, imageFile) => {
  if (!imageFile) {
    throw new Error("Please provide an image file");
  }

  const imageUrl = await uploadFile(
    imageFile.path,
    "alumni",
    imageFile.originalname
  );

  return await Alumni.create({
    name,
    batch,
    workingAs,
    image: imageUrl,
  });
};

// GET Alumni with Pagination + Filters
export const getAlumni = async (page, size, name, batch, workingAs) => {
  const offset = page * size;

  const where = {
    name: { [Op.like]: `%${name || ""}%` },
    batch: { [Op.like]: `%${batch || ""}%` },
    workingAs: { [Op.like]: `%${workingAs || ""}%` },
  };

  const result = await Alumni.findAndCountAll({
    where,
    limit: size,
    offset,
    order: [["createdAt", "DESC"]],
  });

  return {
    alumni: result.rows,
    page,
    size,
    totalElements: result.count,
    totalPages: Math.ceil(result.count / size),
    numberOfElements: result.rows.length,
    first: page === 0,
    last: offset + size >= result.count,
  };
};

// GET BY ID
export const getAlumniById = async (id) => {
  const alumni = await Alumni.findByPk(id);
  if (!alumni) throw new Error("Alumni not found");
  return alumni;
};

// UPDATE Alumni
export const updateAlumni = async (
  id,
  name,
  batch,
  workingAs,
  imageFile
) => {
  const alumni = await getAlumniById(id);

  alumni.name = name;
  alumni.batch = batch;
  alumni.workingAs = workingAs;

  if (imageFile) {
    if (alumni.image) {
      const publicId = extractPublicIdFromUrl(alumni.image, "alumni");
      await deleteFile(publicId);
    }

    const newImageUrl = await uploadFile(
      imageFile.path,
      "alumni",
      imageFile.originalname
    );
    alumni.image = newImageUrl;
  }

  await alumni.save();
  return alumni;
};

// DELETE Alumni
export const deleteAlumni = async (id) => {
  const alumni = await getAlumniById(id);

  if (alumni.image) {
    const publicId = extractPublicIdFromUrl(alumni.image, "alumni");
    await deleteFile(publicId);
  }

  await alumni.destroy();
};

// COUNT Alumni (Dashboard)
export const countAlumni = async () => {
  return await Alumni.count();
};

// GET Recent Alumni
export const getRecentAlumni = async (limit) => {
  return await Alumni.findAll({
    limit,
    order: [["createdAt", "DESC"]],
  });
};
