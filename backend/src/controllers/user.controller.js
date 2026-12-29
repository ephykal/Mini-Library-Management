import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { Logger } from "../config/logger.js";
import config from "../config/config.env.js";

const getAllUsers = async (req, res) => {
  try {
    const user = await User.find();
    if (!user) {
      Logger.warn("No user found");
      return res.status(404).json({ message: "No user found" });
    }
    return res.status(200).json({ user });
  } catch (error) {
    Logger.error("No user found", error.message);
    res
      .status(500)
      .json({ message: "An error occured", details: error.message });
  }
};

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    if (!username || !email || !password) {
      throw new Error("All fields are required");
    }

    const emailExists = await User.findOne({ email });

    if (emailExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const usernameExists = await User.findOne({ username });
    if (usernameExists) {
      return res
        .status(400)
        .json({ message: "User with this username already exists" });
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(req.body.password)) {
      return res.status(400).json({
        error:
          "Password must include uppercase, lowercase, number, special character, and be at least 8 characters.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userDoc = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    if (userDoc) {
      const token = jwt.sign({ id: userDoc._id }, config.JWT_SECRET, {
        expiresIn: "1d",
      });
      res.cookie("token", token, {
        httpOnly: true,
        secure: config.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 1 * 24 * 60 * 60 * 1000,
      });
    }

    return res
      .status(200)
      .json({ user: userDoc, message: "User created successfully" });
  } catch (error) {
    Logger.error(`Error in Register: ${error.message}`);
    return res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const userDoc = await User.findOne({ email });

    if (!userDoc) {
      Logger.error("Invalid credentials");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compareSync(
      password,
      userDoc.password
    );

    if (!isPasswordValid) {
      Logger.error("Invalid credentials");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    //jwt
    if (userDoc) {
      const token = jwt.sign({ id: userDoc._id }, config.JWT_SECRET, {
        expiresIn: "1d",
      });
      res.cookie("token", token, {
        httpOnly: true,
        secure: config.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 1 * 24 * 60 * 60 * 1000,
      });
    }

    return res
      .status(200)
      .json({ user: userDoc, message: "Logged in successfully" });
  } catch (error) {
    Logger.error(`Error in logging in user: ${error.message}`);
    return res.status(500).json({ message: error.message });
  }
};

const fetchUser = async (req, res) => {
  const { token } = req.cookies;
  if (!token) {
    Logger.warn("No token provided");
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    if (!decoded) {
      Logger.error("Invalid token");
      return res.status(401).json({ message: "Invalid token" });
    }

    const userDoc = await User.findById(decoded.id).select("-password");

    if (!userDoc) {
      Logger.error("User not found");

      return res.status(400).json({ message: "User not found" });
    }

    return res.status(200).json({ user: userDoc });
  } catch (error) {
    Logger.error("An error occured while fetching user", error.message);
    res.status(500).json({ message: error.message });
  }
};

const logoutUser = async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ message: "Logged out successfully" });
};

export { getAllUsers, registerUser, loginUser, fetchUser, logoutUser };
