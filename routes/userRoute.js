import express from "express";
import authUser from "../middlewares/authUser.js";
import {
  registerUser,
  verifyUser,
  loginUser,
  refreshToken,
  logoutUser,
  forgotPassword,
  verifyResetCode,
  resetPassword,
  getProfile,
  updateProfile,
  bookAppointment,
  rescheduleAppointment,
  cancelAppointment,
  listAppointment,
  addMedicalHistory,
  getMedicalHistory,
  processPayment,
  getRecommendations,
  getPayments,
} from "../controllers/userController.js";
import upload from "../middlewares/multer.js";

const userRouter = express.Router();
userRouter.post("/register", registerUser);
userRouter.post("/verify", verifyUser);
userRouter.post("/login", loginUser);
userRouter.post("/refresh", refreshToken);
userRouter.delete("/logout", authUser, logoutUser);
userRouter.post("/forgot-password", forgotPassword);
userRouter.post("/verify-reset-code", verifyResetCode);
userRouter.put("/reset-password", resetPassword);
userRouter.get("/get-profile", authUser, getProfile);
userRouter.put(
  "/update-profile",
  upload.single("image"),
  authUser,
  updateProfile
);
userRouter.post("/book-appointment", authUser, bookAppointment);
userRouter.get("/appointments", authUser, listAppointment);
userRouter.post("/cancel-appointment", authUser, cancelAppointment);
userRouter.post("/reschedule-appointment", authUser, rescheduleAppointment);
userRouter.post("/add-medical-history", authUser, addMedicalHistory);
userRouter.get("/get-medical-history", authUser, getMedicalHistory);
userRouter.post("/process-payment", authUser, processPayment);
userRouter.get("/recommendations", authUser, getRecommendations);
userRouter.get("/payments", authUser, getPayments);

export default userRouter;
