import express from "express";
import {
  doctorList,
  changeAvailability,
  manageAppointment,
  getDoctorAppointments,
} from "../controllers/doctorController.js";
import authUser from "../middlewares/authUser.js";

const doctorRouter = express.Router();
doctorRouter.get("/list", doctorList);
doctorRouter.post("/change-availability", authUser, changeAvailability);
doctorRouter.post("/manage-appointment", authUser, manageAppointment);
doctorRouter.get("/appointments", authUser, getDoctorAppointments);

export default doctorRouter;
