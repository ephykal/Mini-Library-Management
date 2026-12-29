import mongoose from "mongoose";
import config from "./config.env.js";
import { Logger } from "./logger.js";

export async function connectToDB() {
  try {
    const conn = await mongoose.connect(config.MONGO_URL, {
      dbName: "Raim-lib",
    });
    Logger.info("MongoDB connected: ", conn.connection.host);
  } catch (error) {
    Logger.error("Error connect to DB", error.message);
    process.exit(1);
  }
}
