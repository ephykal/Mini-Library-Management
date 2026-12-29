import jwt from "jsonwebtoken";
import config from "../config/config.env.js";
import Book from "../models/book.model.js";
import User from "../models/user.model.js";

import { v2 as cloudinary } from "cloudinary";
import { Logger } from "../config/logger.js";

cloudinary.config({
  cloud_name: config.CLOUD_NAME,
  api_key: config.API_KEY,
  api_secret: config.API_SECRET,
});

console.log("cloudinary config:", {
  cloud_name: config.CLOUD_NAME,
  cloud_api_key: config.API_KEY,
  cloud_api_secret: config.API_SECRET,
});

const createBook = async (req, res) => {
  const { image, title, subtitle, link, author, review } = req.body;

  const { token } = req.cookies;
  if (!token) {
    Logger.error("No token provided");
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    if (!decoded) {
      Logger.error("Invalid token");
      return res.status(401).json({ message: "Invalid token" });
    }
    // Image processes

    const imageResponse = await cloudinary.uploader.upload(image, {
      folder: "/Raim-Lib",
    });
    console.log("ImageResponse:", imageResponse);
    const userDoc = await User.findById(decoded.id).select("-password");

    console.log({
      image: imageResponse.secure_url,
      title,
      subtitle,
      author,
      link,
      review,
      user: userDoc,
    });

    const book = await Book.create({
      image: imageResponse.secure_url,
      title,
      subtitle,
      author,
      link,
      review,
      user: userDoc,
    });

    return res.status(200).json({ book, message: "Book added successfully" });
  } catch (error) {
    Logger.error("Error creating book:", error.message);
    res.status(500).json({ message: error.message });
  }
};

const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    if (!books) {
      Logger.warn("No book found");
      return res.status(404).json({ message: "No book found" });
    }
    return res.status(200).json({ books });
  } catch (error) {
    Logger.error("Error getting book:", error.message);
    res.status(500).json({ message: error.message });
  }
};

const searchBooks = async (req, res) => {
  try {
    const searchTerm = req.query.searchTerm || "";
    const books = await Book.find({
      title: { $regex: searchTerm, $options: "i" },
      // author: { $regex: searchTerm, $options: "i" },
    }).sort({ createdAt: -1 });

    if (!books) {
      Logger.error("No book found");
      return res.status(404).json({ message: "No book found" });
    }
    return res.status(200).json({ books });
  } catch (error) {
    Logger.error("Error searching book:", error.message);
    res.status(500).json({ message: error.message });
  }
};

const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      Logger.error("Invalid ID");
      return res.status(404).json({ message: "Invalid ID" });
    }

    const book = await Book.findById(id).populate("user", ["username"]);
    if (!book) {
      Logger.error("No book found with the given ID");
      return res
        .status(404)
        .json({ message: "No book found with the given ID" });
    }
    return res.status(200).json({ book });
  } catch (error) {
    Logger.error("Error getting book by ID:", error.message);
    res.status(500).json({ message: error.message });
  }
};

export { createBook, getBooks, searchBooks, getBookById };
