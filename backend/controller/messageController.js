import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";
import { Message } from "../models/messageSchema.js";

export const sendMessage = catchAsyncErrors(async (req, res, next) => {
  const { firstName, lastName, email, phone, message } = req.body;
  if (!firstName || !lastName || !email || !phone || !message) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }
  await Message.create({ firstName, lastName, email, phone, message });
  res.status(200).json({
    success: true,
    message: "Message Sent!",
  });
});

export const getAllMessages = catchAsyncErrors(async (req, res, next) => {
  const messages = await Message.find();
  res.status(200).json({
    success: true,
    messages,
  });
});

export const replyMessage = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const { reply } = req.body;
  if (!reply || !reply.trim()) {
    return next(new ErrorHandler("Please Write A Reply!", 400));
  }
  const messageDoc = await Message.findById(id);
  if (!messageDoc) {
    return next(new ErrorHandler("Message Not Found!", 404));
  }
  messageDoc.reply = reply.trim();
  messageDoc.repliedAt = new Date();
  await messageDoc.save();

  res.status(200).json({
    success: true,
    message: "Reply Sent!",
    data: messageDoc,
  });
});
