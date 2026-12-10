import express from "express";
import {
  deleteAppointment,
  getAllAppointments,
  getDoctorAppointments,
  postAppointment,
  updateAppointmentStatus,
  updateDoctorAppointment,
} from "../controller/appointmentController.js";
import {
  isAdminAuthenticated,
  isDoctorAuthenticated,
  isPatientAuthenticated,
} from "../middlewares/auth.js";

const router = express.Router();

router.post("/post", isPatientAuthenticated, postAppointment);
router.get("/getall", isAdminAuthenticated, getAllAppointments);
router.put("/update/:id", isAdminAuthenticated, updateAppointmentStatus);
router.delete("/delete/:id", isAdminAuthenticated, deleteAppointment);
router.get("/doctor/my", isDoctorAuthenticated, getDoctorAppointments);
router.put("/doctor/update/:id", isDoctorAuthenticated, updateDoctorAppointment);

export default router;
