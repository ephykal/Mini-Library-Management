import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    image: { type: String, required: [true, "Please add and image"] },
    title: { type: String, required: [true, "Title is required"] },
    subtitle: { type: String },
    author: { type: String, required: [true, "Book author is required"] },
    link: { type: String, required: [true, "Please add a link"] },
    review: { type: String },
    user: { type: mongoose.SchemaTypes.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const Book = mongoose.models.Book || mongoose.model("Book", bookSchema);

export default Book;
