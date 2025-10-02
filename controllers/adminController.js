import validator from "validator";
import bcrypt from "bcrypt";
import doctorModel from "../models/doctorModel.js";
import userModel from "../models/userModel.js";
import appointmentModel from "../models/appointmentModel.js";

const addDoctor = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      image,
      speciality,
      degree,
      experience,
      about,
      fees,
      address,
      available,
    } = req.body;
    const missingFields = [];
    if (!name) missingFields.push("name");
    if (!email) missingFields.push("email");
    if (!password) missingFields.push("password");
    if (!image) missingFields.push("image");
    if (!speciality) missingFields.push("speciality");
    if (!degree) missingFields.push("degree");
    if (!experience && experience !== 0) missingFields.push("experience");
    if (!about) missingFields.push("about");
    if (!fees && fees !== 0) missingFields.push("fees");
    if (!address) missingFields.push("address");
    if (address && !address.line1) missingFields.push("address.line1");
    if (address && !address.city) missingFields.push("address.city");
    if (address && !address.country) missingFields.push("address.country");

    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(", ")}`);
    }

    if (!validator.isEmail(email)) {
      throw new Error("Enter a valid email");
    }
    if (password.length < 8) {
      throw new Error("Password should be at least 8 characters long");
    }
    if (!validator.isNumeric(String(fees)) || fees < 0) {
      throw new Error("Fees must be a non-negative number");
    }
    if (!validator.isNumeric(String(experience)) || experience < 0) {
      throw new Error("Experience must be a non-negative number");
    }

    const existingDoctor = await doctorModel.findOne({ email });
    if (existingDoctor) {
      throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const doctorData = {
      name,
      email,
      password: hashedPassword,
      image,
      speciality,
      degree,
      experience,
      about,
      fees,
      address,
      available: available !== undefined ? available : true,
      slots_booked: {},
      role: "doctor",
      date: new Date(),
    };
    const newDoctor = new doctorModel(doctorData);
    await newDoctor.save();

    res.status(201).json({
      success: true,
      message: "Doctor added successfully",
      doctorId: newDoctor._id,
    });
  } catch (error) {
    next(error);
  }
};

const listUsers = async (req, res, next) => {
  try {
    const users = await userModel.find({}).select(["-password"]);
    res.json({ success: true, users });
  } catch (error) {
    next(error);
  }
};

const listAppointments = async (req, res, next) => {
  try {
    const appointments = await appointmentModel.find({});
    res.json({ success: true, appointments });
  } catch (error) {
    next(error);
  }
};

const cancelAppointmentAdmin = async (req, res, next) => {
  try {
    const { appointmentId } = req.body;
    if (!appointmentId) {
      return res.json({
        success: false,
        message: "Appointment ID is required",
      });
    }
    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.json({ success: false, message: "Appointment not found" });
    }
    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true,
    });
    const { docId, slotDate, slotTime } = appointment;
    const docData = await doctorModel.findById(docId);
    let slots_booked = docData.slots_booked || {};
    if (slots_booked[slotDate]) {
      slots_booked[slotDate] = slots_booked[slotDate].filter(
        (t) => t !== slotTime
      );
      await doctorModel.findByIdAndUpdate(docId, { slots_booked });
    }
    res.json({ success: true, message: "Appointment cancelled by admin" });
  } catch (error) {
    next(error);
  }
};

const getSystemStats = async (req, res, next) => {
  try {
    const totalUsers = await userModel.countDocuments();
    const totalDoctors = await doctorModel.countDocuments();
    const totalAppointments = await appointmentModel.countDocuments();
    const completedAppointments = await appointmentModel.countDocuments({
      isCompleted: true,
    });
    const cancelledAppointments = await appointmentModel.countDocuments({
      cancelled: true,
    });
    res.json({
      success: true,
      stats: {
        totalUsers,
        totalDoctors,
        totalAppointments,
        completedAppointments,
        cancelledAppointments,
      },
    });
  } catch (error) {
    next(error);
  }
};

export {
  addDoctor,
  listUsers,
  listAppointments,
  cancelAppointmentAdmin,
  getSystemStats,
};
