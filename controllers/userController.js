import validator from "validator";
import bcrypt from "bcrypt";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import appointmentModel from "../models/appointmentModel.js";
import paymentModel from "../models/paymentModel.js";
import doctorModel from "../models/doctorModel.js";
import { v2 as cloudinary } from "cloudinary";
import Stripe from "stripe";
import sgMail from "@sendgrid/mail";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.json({ success: false, message: "Missing Details" });
    }
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Enter a valid Email" });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Password should be at least 8 characters long",
      });
    }
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.json({ success: false, message: "Email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = Date.now() + 10 * 60 * 1000;
    const userData = {
      name,
      email,
      password: hashedPassword,
      otpCode,
      otpExpires,
      isVerified: false,
    };
    const newUser = new userModel(userData);
    await newUser.save();

    await sgMail.send({
      to: email,
      from: "rahmahamam521@gmail.com",
      subject: "Verify Your Email",
      text: `Your OTP code is ${otpCode}. It will expire in 10 minutes.`,
    });
    res.json({
      success: true,
      message: "User registered. Please verify your email with the OTP sent.",
    });
  } catch (error) {
    next(error);
  }
};

const verifyUser = async (req, res, next) => {
  try {
    const { email, otpCode } = req.body;
    if (!email || !otpCode) {
      return res.json({ success: false, message: "Missing email or OTP code" });
    }
    const user = await userModel.findOne({
      email,
      otpCode,
      otpExpires: { $gt: Date.now() },
    });
    if (!user) {
      return res.json({ success: false, message: "Invalid or expired OTP" });
    }
    await userModel.findByIdAndUpdate(user._id, {
      isVerified: true,
      otpCode: null,
      otpExpires: null,
    });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.json({ success: true, message: "Email verified successfully", token });
  } catch (error) {
    next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({ success: false, message: "Missing Details" });
    }
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    if (!user.isVerified) {
      return res.json({
        success: false,
        message: "Email not verified. Please verify your email.",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }
    const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "7d" }
    );
    res.json({
      success: true,
      message: "User logged in successfully",
      accessToken,
      refreshToken,
    });
  } catch (error) {
    next(error);
  }
};

const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.json({ success: false, message: "Refresh token is required" });
    }
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await userModel.findById(decoded.id);
    if (!user) {
      return res.json({ success: false, message: "Invalid refresh token" });
    }
    const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.json({ success: true, accessToken });
  } catch (error) {
    next(error);
  }
};

const logoutUser = async (req, res, next) => {
  try {
    res.json({ success: true, message: "User logged out successfully" });
  } catch (error) {
    next(error);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email || !validator.isEmail(email)) {
      return res.json({ success: false, message: "Enter a valid email" });
    }
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
    await userModel.findByIdAndUpdate(user._id, {
      resetPasswordToken: resetCode,
      resetPasswordExpires: Date.now() + 3600000,
    });
    await sgMail.send({
      to: email,
      from: "rahmahamam521@gmail.com",
      subject: "Reset Your Password",
      text: `Your password reset code is ${resetCode}. It will expire in 1 hour.`,
    });
    res.json({
      success: true,
      message: "Password reset code sent to your email",
    });
  } catch (error) {
    next(error);
  }
};

const verifyResetCode = async (req, res, next) => {
  try {
    const { email, resetCode } = req.body;
    if (!email || !resetCode) {
      return res.json({
        success: false,
        message: "Missing email or reset code",
      });
    }
    const user = await userModel.findOne({
      email,
      resetPasswordToken: resetCode,
      resetPasswordExpires: { $gt: Date.now() },
    });
    if (!user) {
      return res.json({
        success: false,
        message: "Invalid or expired reset code",
      });
    }
    res.json({
      success: true,
      message: "Reset code verified. You can now reset your password.",
    });
  } catch (error) {
    next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { email, resetCode, newPassword } = req.body;
    if (!email || !resetCode || !newPassword) {
      return res.json({
        success: false,
        message: "Missing email, reset code, or new password",
      });
    }
    if (newPassword.length < 8) {
      return res.json({
        success: false,
        message: "Password should be at least 8 characters long",
      });
    }
    const user = await userModel.findOne({
      email,
      resetPasswordToken: resetCode,
      resetPasswordExpires: { $gt: Date.now() },
    });
    if (!user) {
      return res.json({
        success: false,
        message: "Invalid or expired reset code",
      });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await userModel.findByIdAndUpdate(user._id, {
      password: hashedPassword,
      resetPasswordToken: null,
      resetPasswordExpires: null,
    });
    res.json({ success: true, message: "Password reset successfully" });
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const userData = await userModel.findById(userId).select("-password");
    res.json({ success: true, userData });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const { userId, name, phone, address, dob, gender } = req.body;
    const imageFile = req.file;
    if (!name || !phone || !gender || !dob) {
      return res.json({ success: false, message: "Missing Details" });
    }
    await userModel.findByIdAndUpdate(userId, {
      name,
      phone,
      address: JSON.parse(address),
      dob,
      gender,
    });
    if (imageFile) {
      const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
        resource_type: "image",
      });
      const imageUrl = imageUpload.secure_url;
      await userModel.findByIdAndUpdate(userId, { image: imageUrl });
    }
    res.json({ success: true, message: "Profile updated successfully" });
  } catch (error) {
    next(error);
  }
};

const bookAppointment = async (req, res, next) => {
  try {
    const { userId, docId, slotDate, slotTime } = req.body;
    if (!userId || !docId || !slotDate || !slotTime) {
      return res.json({ success: false, message: "Missing Details" });
    }
    const docData = await doctorModel.findById(docId).select("-password");
    if (!docData) {
      return res.json({ success: false, message: "Doctor not found" });
    }
    if (!docData.available) {
      return res.json({ success: false, message: "Doctor not available" });
    }
    let slots_booked = docData.slots_booked || {};
    if (slots_booked[slotDate]) {
      if (slots_booked[slotDate].includes(slotTime)) {
        return res.json({ success: false, message: "Slot not available" });
      } else {
        slots_booked[slotDate].push(slotTime);
      }
    } else {
      slots_booked[slotDate] = [];
      slots_booked[slotDate].push(slotTime);
    }
    const userData = await userModel.findById(userId).select("-password");
    const appointmentData = {
      userId,
      docId,
      slotDate,
      slotTime,
      userData: {
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
      },
      docdata: {
        name: docData.name,
        speciality: docData.speciality,
        fees: docData.fees,
      },
      amount: docData.fees,
      date: new Date(),
      cancelled: false,
      payment: false,
      isCompleted: false,
    };
    const newAppointment = new appointmentModel(appointmentData);
    await newAppointment.save();
    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    await sgMail.send({
      to: userData.email,
      from: "rahmahamam521@gmail.com",
      subject: "Appointment Confirmation",
      text: `Your appointment with Dr. ${docData.name} on ${slotDate} at ${slotTime} has been booked successfully.`,
    });

    res.json({ success: true, message: "Appointment booked successfully" });
  } catch (error) {
    next(error);
  }
};

const rescheduleAppointment = async (req, res, next) => {
  try {
    const { userId, appointmentId, slotDate, slotTime } = req.body;
    if (!userId || !appointmentId || !slotDate || !slotTime) {
      return res.json({ success: false, message: "Missing Details" });
    }
    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.json({ success: false, message: "Appointment not found" });
    }
    if (appointment.userId.toString() !== userId) {
      return res.json({ success: false, message: "Unauthorized action" });
    }
    const docData = await doctorModel.findById(appointment.docId);
    if (!docData.available) {
      return res.json({ success: false, message: "Doctor not available" });
    }
    let slots_booked = docData.slots_booked || {};
    if (slots_booked[slotDate]?.includes(slotTime)) {
      return res.json({ success: false, message: "Slot not available" });
    }
    slots_booked[appointment.slotDate] = slots_booked[
      appointment.slotDate
    ].filter((t) => t !== appointment.slotTime);
    slots_booked[slotDate] = slots_booked[slotDate] || [];
    slots_booked[slotDate].push(slotTime);
    await doctorModel.findByIdAndUpdate(appointment.docId, { slots_booked });
    await appointmentModel.findByIdAndUpdate(appointmentId, {
      slotDate,
      slotTime,
    });

    await sgMail.send({
      to: appointment.userData.email,
      from: "rahmahamam521@gmail.com",
      subject: "Appointment Rescheduled",
      text: `Your appointment with Dr. ${appointment.docdata.name} has been rescheduled to ${slotDate} at ${slotTime}.`,
    });

    res.json({
      success: true,
      message: "Appointment rescheduled successfully",
    });
  } catch (error) {
    next(error);
  }
};

const cancelAppointment = async (req, res, next) => {
  try {
    const { userId, appointmentId } = req.body;
    if (!userId || !appointmentId) {
      return res.json({
        success: false,
        message: "Missing user ID or appointment ID",
      });
    }
    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.json({ success: false, message: "Appointment not found" });
    }
    if (appointment.userId.toString() !== userId) {
      return res.json({ success: false, message: "Unauthorized action" });
    }
    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true,
    });
    const { docId, slotDate, slotTime } = appointment;
    const docData = await doctorModel.findById(docId);
    let slots_booked = docData.slots_booked || {};
    if (slots_booked[slotDate]) {
      slots_booked[slotDate] = slots_booked[slotDate].filter(
        (e) => e !== slotTime
      );
      await doctorModel.findByIdAndUpdate(docId, { slots_booked });
    }

    await sgMail.send({
      to: appointment.userData.email,
      from: "rahmahamam521@gmail.com",
      subject: "Appointment Cancelled",
      text: `Your appointment with Dr. ${appointment.docdata.name} on ${slotDate} at ${slotTime} has been cancelled.`,
    });

    res.json({ success: true, message: "Appointment Cancelled" });
  } catch (error) {
    next(error);
  }
};

const listAppointment = async (req, res, next) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      return res.json({ success: false, message: "User ID is required" });
    }
    const appointments = await appointmentModel.find({ userId });
    if (appointments.length === 0) {
      return res.json({ success: false, message: "No appointments found" });
    }
    res.json({ success: true, appointments });
  } catch (error) {
    next(error);
  }
};

const addMedicalHistory = async (req, res, next) => {
  try {
    const { userId, diagnosis, notes } = req.body;
    if (!userId || !diagnosis || !notes) {
      return res.json({ success: false, message: "Missing Details" });
    }
    const user = await userModel.findById(userId);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    user.medicalHistory.push({ diagnosis, notes });
    await user.save();
    res.json({ success: true, message: "Medical history added" });
  } catch (error) {
    next(error);
  }
};

const getMedicalHistory = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const user = await userModel.findById(userId).select("medicalHistory");
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    res.json({ success: true, medicalHistory: user.medicalHistory });
  } catch (error) {
    next(error);
  }
};

const processPayment = async (req, res, next) => {
  try {
    const { appointmentId, amount } = req.body;
    if (!appointmentId || !amount) {
      return res.json({ success: false, message: "Missing Details" });
    }
    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.json({ success: false, message: "Appointment not found" });
    }
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: "usd",
      metadata: { appointmentId },
    });
    const paymentData = {
      appointmentId,
      userId: appointment.userId,
      amount,
      paymentIntentId: paymentIntent.id,
      status: paymentIntent.status === "succeeded" ? "completed" : "pending",
    };
    const newPayment = new paymentModel(paymentData);
    await newPayment.save();
    await appointmentModel.findByIdAndUpdate(appointmentId, {
      payment: paymentIntent.status === "succeeded",
    });

    await sgMail.send({
      to: appointment.userData.email,
      from: "rahmahamam521@gmail.com",
      subject: "Payment Confirmation",
      text: `Your payment of $${amount} for the appointment with Dr. ${appointment.docdata.name} has been confirmed.`,
    });

    res.json({ success: true, clientSecret: paymentIntent.client_secret });
  } catch (error) {
    next(error);
  }
};

const getPayments = async (req, res, next) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      return res.json({ success: false, message: "User ID is required" });
    }
    const payments = await paymentModel
      .find({ userId })
      .populate("appointmentId");
    if (payments.length === 0) {
      return res.json({ success: false, message: "No payments found" });
    }
    res.json({ success: true, payments });
  } catch (error) {
    next(error);
  }
};

const getRecommendations = async (req, res, next) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      return res.json({ success: false, message: "User ID is required" });
    }
    const appointments = await appointmentModel.find({ userId });
    const specialities = [
      ...new Set(appointments.map((a) => a.docdata.speciality)),
    ];
    const doctors = await doctorModel
      .find({
        speciality: { $in: specialities },
        available: true,
      })
      .select(["-password", "-email"]);
    res.json({ success: true, doctors });
  } catch (error) {
    next(error);
  }
};

export {
  registerUser,
  loginUser,
  verifyUser,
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
};
