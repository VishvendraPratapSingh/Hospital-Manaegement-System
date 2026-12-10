import express from "express";
import {
  getAllMessages,
  replyMessage,
  sendMessage,
} from "../controller/messageController.js";
import { isAdminAuthenticated } from "../middlewares/auth.js";
const router = express.Router();

router.post("/send", sendMessage);
router.get("/getall", isAdminAuthenticated, getAllMessages);
router.put("/reply/:id", isAdminAuthenticated, replyMessage);

export default router;
