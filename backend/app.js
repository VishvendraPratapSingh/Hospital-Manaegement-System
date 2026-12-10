import express from "express";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";
import { dbConnection } from "./database/dbConnection.js";
import { config } from "dotenv";
import cloudinary from "cloudinary";
import cookieParser from "cookie-parser";
import cors from "cors";
import fileUpload from "express-fileupload";
import { errorMiddleware } from "./middlewares/error.js";
import messageRouter from "./router/messageRouter.js";
import userRouter from "./router/userRouter.js";
import appointmentRouter from "./router/appointmentRouter.js";

const app = express();
config({ path: "./config.env" });

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

app.use(
  cors({
    origin: true,
    methods: ["GET", "POST", "DELETE", "PUT"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: os.tmpdir(),
  })
);
app.use("/api", async (_req, _res, next) => {
  try {
    await dbConnection();
    next();
  } catch (err) {
    next(err);
  }
});

app.use("/api/v1/message", messageRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/appointment", appointmentRouter);

dbConnection();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dashboardDist = path.join(__dirname, "..", "dashboard", "dist");
const frontendDist = path.join(__dirname, "..", "frontend", "dist");

app.use("/admin", express.static(dashboardDist));
app.get("/admin", (_req, res) => {
  res.sendFile(path.join(dashboardDist, "index.html"));
});
app.get("/admin/*", (_req, res) => {
  res.sendFile(path.join(dashboardDist, "index.html"));
});

app.use(express.static(frontendDist));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  res.sendFile(path.join(frontendDist, "index.html"));
});

app.use(errorMiddleware);
export default app;
