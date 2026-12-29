import express from "express";
import {
  getAllUsers,
  registerUser,
  loginUser,
  fetchUser,
  logoutUser,
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", getAllUsers);
router.get("/fetch-user", fetchUser);
router.post("/signup", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

export default router;
