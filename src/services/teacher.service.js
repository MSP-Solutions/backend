import { Op } from "sequelize";
import Teacher from "../models/teacher.model.js";
import {
  uploadFile,
  deleteFile,
  extractPublicIdFromUrl,
} from "../helpers/upload.js";

// ADD Teacher
export const addTeacher = async (name, subject, teacher_role, teachingClasses, imageFile) => {
  if (!imageFile) throw new Error("Please provide an image file");

  const imageUrl = await uploadFile(imageFile.path, "teacher", imageFile.originalname);

  return await Teacher.create({
    name,
    subject,
    teacher_role,
    teachingClasses,
    image: imageUrl,
  });
};

// GET Teachers with Pagination + Search
export const getTeachers = async (page = 0, size = 10, name) => {
  const offset = page * size;

  const where = name
    ? { name: { [Op.like]: `%${name}%` } }
    : {};

  const result = await Teacher.findAndCountAll({
    where,
    limit: size,
    offset,
    order: [["createdAt", "DESC"]],
  });

  return {
    teachers: result.rows,
    page,
    size,
    totalElements: result.count,
    totalPages: Math.ceil(result.count / size),
    numberOfElements: result.rows.length,
    first: page === 0,
    last: offset + size >= result.count,
  };
};

// GET Teacher by ID
export const getTeacherById = async (id) => {
  const teacher = await Teacher.findByPk(id);
  if (!teacher) throw new Error("Teacher not found");
  return teacher;
};

// UPDATE Teacher
export const updateTeacher = async (
  id,
  name,
  subject,
  teacher_role,
  teachingClasses,
  imageFile
) => {
  const teacher = await getTeacherById(id);

  teacher.name = name;
  teacher.subject = subject;
  teacher.teacher_role = teacher_role;
  teacher.teachingClasses = teachingClasses;

  if (imageFile) {
    if (teacher.image) {
      const publicId = extractPublicIdFromUrl(teacher.image, "teacher");
      await deleteFile(publicId);
    }

    const newImageUrl = await uploadFile(imageFile.path, "teacher", imageFile.originalname);
    teacher.image = newImageUrl;
  }

  await teacher.save();
  return teacher;
};

// DELETE Teacher
export const deleteTeacher = async (id) => {
  const teacher = await getTeacherById(id);

  if (teacher.image) {
    const publicId = extractPublicIdFromUrl(teacher.image, "teacher");
    await deleteFile(publicId);
  }

  await teacher.destroy();
};

// COUNT Teachers (Dashboard)
export const countTeachers = async () => {
  return await Teacher.count();
};

// GET Recent Teachers
export const getRecentTeachers = async (limit) => {
  return await Teacher.findAll({
    limit,
    order: [["createdAt", "DESC"]],
  });
};
