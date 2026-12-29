import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
// import { v2 as cloudinary } from "cloudinary";
import config from "./src/config/config.env.js";

import userRouter from "./src/routes/user.route.js";
import bookRouter from "./src/routes/book.route.js";

const api = config.API_URL;

const app = express();

app.use(express.json({ limit: "20mb" }));
app.use(cors({ origin: config.CLIENT_URL, credentials: true }));
app.use(helmet());
app.use(cookieParser());

// cloudinary.config({
//   cloud_name: config.CLOUD_NAME,
//   cloud_api_key: config.CLOUD_API_KEY,
//   cloud_api_secret: config.CLOUD_API_SECRET,
// });

app.use(`${api}/users`, userRouter);
app.use(`${api}/books`, bookRouter);

export default app;
