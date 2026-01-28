import { Op } from "sequelize";
import Blog from "../models/blog.model.js";
import {
  uploadFile,
  deleteFile,
  extractPublicIdFromUrl,
} from "../helpers/upload.js";

// =======================
// ADD Blog
// =======================
export const addBlog = async (title, publishDate, description, author, imageFile) => {
  if (!imageFile) {
    throw new Error("Please provide an image file");
  }

  const imageUrl = await uploadFile(
    imageFile.path,
    "blog",
    imageFile.originalname
  );

  return await Blog.create({
    title,
    publishDate,
    description,
    author,
    image: imageUrl,
  });
};

// =======================
// GET Blogs with Pagination + Search
// =======================
export const getBlogs = async (page = 0, size = 10, keyword) => {
  const offset = page * size;

  const where = keyword
    ? {
        [Op.or]: [
          { title: { [Op.like]: `%${keyword}%` } },
          { author: { [Op.like]: `%${keyword}%` } },
        ],
      }
    : {};

  const result = await Blog.findAndCountAll({
    where,
    limit: size,
    offset,
    order: [["createdAt", "DESC"]],
  });

  return {
    blogs: result.rows,
    page,
    size,
    totalElements: result.count,
    totalPages: Math.ceil(result.count / size),
    numberOfElements: result.rows.length,
    first: page === 0,
    last: offset + size >= result.count,
  };
};

// =======================
// GET Blog by ID
// =======================
export const getBlogById = async (id) => {
  const blog = await Blog.findByPk(id);
  if (!blog) throw new Error("Blog not found");
  return blog;
};

// =======================
// UPDATE Blog
// =======================
export const updateBlog = async (
  id,
  title,
  publishDate,
  description,
  author,
  imageFile
) => {
  const blog = await getBlogById(id);

  blog.title = title;
  blog.publishDate = publishDate;
  blog.description = description;
  blog.author = author;

  if (imageFile) {
    if (blog.image) {
      const publicId = extractPublicIdFromUrl(blog.image, "blog");
      await deleteFile(publicId);
    }

    const newImageUrl = await uploadFile(
      imageFile.path,
      "blog",
      imageFile.originalname
    );
    blog.image = newImageUrl;
  }

  await blog.save();
  return blog;
};

// =======================
// DELETE Blog
// =======================
export const deleteBlog = async (id) => {
  const blog = await getBlogById(id);

  if (blog.image) {
    const publicId = extractPublicIdFromUrl(blog.image, "blog");
    await deleteFile(publicId);
  }

  await blog.destroy();
};

// =======================
// COUNT Blogs (Dashboard)
// =======================
export const countBlogs = async () => {
  return await Blog.count();
};

// =======================
// GET Recent Blogs
// =======================
export const getRecentBlogs = async (limit) => {
  return await Blog.findAll({
    limit,
    order: [["createdAt", "DESC"]],
  });
};
