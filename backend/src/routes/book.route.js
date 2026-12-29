import express from "express";
import {
  createBook,
  getBooks,
  searchBooks,
  getBookById,
} from "../controllers/book.controller.js";

const router = express.Router();

router.get("/fetch-books", getBooks);
router.get("/search", searchBooks);
router.get("/fetch-book/:id", getBookById);
router.post("/add-book", createBook);

export default router;
