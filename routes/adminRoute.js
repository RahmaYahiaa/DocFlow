import express from "express";
import {
  addDoctor,
  listUsers,
  listAppointments,
  cancelAppointmentAdmin,
  getSystemStats,
} from "../controllers/adminController.js";
import upload from "../middlewares/multer.js";
import authAdmin from "../middlewares/authAdmin.js";

const adminRouter = express.Router();
adminRouter.post("/add-doctor", authAdmin, upload.single("image"), addDoctor);
adminRouter.get("/users", authAdmin, listUsers);
adminRouter.get("/appointments", authAdmin, listAppointments);
adminRouter.post("/cancel-appointment", authAdmin, cancelAppointmentAdmin);
adminRouter.get("/system-stats", authAdmin, getSystemStats);

export default adminRouter;
