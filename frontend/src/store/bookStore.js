import { create } from "zustand";
import axios from "axios";
const api = "http://localhost:5000/api/library/v1";

axios.defaults.withCredentials = true;

export const useBookStore = create((set) => ({
  // initial state
  book: null,
  books: [],
  isLoading: false,
  error: null,
  message: null,

  // functions
  addBook: async (image, title, subtitle, author, link, review) => {
    set({ isLoading: true, error: null, message: null });

    try {
      const response = await axios.post(`${api}/books/add-book`, {
        image,
        title,
        subtitle,
        author,
        link,
        review,
      });

      const { message, book } = response.data;

      set({ book, message, isLoading: false });

      return { message, book };
    } catch (error) {
      set({
        isLoading: false,
        error: error.response.data.message || "Error adding book",
      });
      throw error;
    }
  },

  fetchBooks: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${api}/books/fetch-books`);
      set({ books: response.data.books, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response.data.message || "Error fetching books",
      });
      throw error;
    }
  },

  searchBooks: async (searchTerm) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${api}/books/search?${searchTerm}`);

      set({ books: response.data.books, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response.data.message || "Error searching book",
      });
      throw error;
    }
  },

  fetchBook: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${api}/books/fetch-book/${id}`);
      set({ book: response.data.book, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response.data.message || "Error fetching book",
      });
      throw error;
    }
  },
}));
