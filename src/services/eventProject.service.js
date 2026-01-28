import { Op } from "sequelize";
import EventProject from "../models/eventProject.model.js";
import { uploadFile, deleteFile, extractPublicIdFromUrl } from "../helpers/upload.js";

// ADD Event/Project
export const addEventProject = async (
  title,
  description,
  projectDate,
  address,
  filesArray
) => {
  let fileUrls = [];

  if (filesArray && filesArray.length > 0) {
    for (const file of filesArray) {
      const url = await uploadFile(file.path, "events", file.originalname);
      fileUrls.push(url);
    }
  }

  return await EventProject.create({
    title,
    description,
    projectDate,
    address,
    files: fileUrls,
  });
};

// GET ALL with Pagination + Search
export const getAllEvents = async (page, size, title) => {
  const offset = page * size;

  const where = {
    title: { [Op.like]: `%${title || ""}%` },
  };

  const { count, rows } = await EventProject.findAndCountAll({
    where,
    limit: size,
    offset,
    order: [["createdAt", "DESC"]],
  });

  return {
    events: rows,
    page,
    size,
    totalElements: count,
    totalPages: Math.ceil(count / size),
    numberOfElements: rows.length,
    first: page === 0,
    last: offset + size >= count,
  };
};

// GET BY ID
export const getEventById = async (id) => {
  const event = await EventProject.findByPk(id);
  if (!event) throw new Error("Event/Project not found");
  return event;
};

// UPDATE Event/Project
export const updateEventProject = async (
  id,
  title,
  description,
  projectDate,
  address,
  filesArray
) => {
  const event = await getEventById(id);

  event.title = title;
  event.description = description;
  event.projectDate = projectDate;
  event.address = address;

  if (filesArray && filesArray.length > 0) {
    // delete old files from Cloudinary
    if (event.files && event.files.length > 0) {
      for (const url of event.files) {
        const publicId = extractPublicIdFromUrl(url, "events");
        if (publicId) await deleteFile(publicId);
      }
    }

    // upload new files
    const newUrls = [];
    for (const file of filesArray) {
      const url = await uploadFile(file.path, "events", file.originalname);
      newUrls.push(url);
    }
    event.files = newUrls;
  }

  await event.save();
  return event;
};

// DELETE Event/Project
export const deleteEventProject = async (id) => {
  const event = await getEventById(id);

  if (event.files && event.files.length > 0) {
    for (const url of event.files) {
      const publicId = extractPublicIdFromUrl(url, "events");
      if (publicId) await deleteFile(publicId);
    }
  }

  await event.destroy();
};

// COUNT EVENTS (Dashboard)
export const countEvents = async () => {
  return await EventProject.count();
};

// GET Recent Events
export const getRecentEvents = async (limit) => {
  return await EventProject.findAll({
    limit,
    order: [["createdAt", "DESC"]],
  });
};
