import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const changeAvailability = async (req, res, next) => {
  try {
    const { docId } = req.body;
    const doctor = await doctorModel.findById(docId);
    if (!doctor) {
      return res.json({ success: false, message: "Doctor not found" });
    }
    await doctorModel.findByIdAndUpdate(docId, {
      available: !doctor.available,
    });
    res.json({ success: true, message: "Doctor's availability changed" });
  } catch (error) {
    next(error);
  }
};

const doctorList = async (req, res, next) => {
  try {
    const { speciality, available } = req.query;
    const query = {};
    if (speciality) query.speciality = speciality;
    if (available !== undefined) query.available = available === "true";
    const doctors = await doctorModel
      .find(query)
      .select(["-password", "-email"]);
    res.json({ success: true, doctors });
  } catch (error) {
    next(error);
  }
};

const manageAppointment = async (req, res, next) => {
  try {
    const { docId, appointmentId, action } = req.body;
    if (!docId || !appointmentId || !action) {
      return res.json({ success: false, message: "Missing Details" });
    }
    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.json({ success: false, message: "Appointment not found" });
    }
    if (appointment.docId.toString() !== docId) {
      return res.json({ success: false, message: "Unauthorized action" });
    }
    if (action === "confirm") {
      await appointmentModel.findByIdAndUpdate(appointmentId, {
        isCompleted: true,
      });
    } else if (action === "decline") {
      await appointmentModel.findByIdAndUpdate(appointmentId, {
        cancelled: true,
      });
      const docData = await doctorModel.findById(docId);
      let slots_booked = docData.slots_booked || {};
      if (slots_booked[appointment.slotDate]) {
        slots_booked[appointment.slotDate] = slots_booked[
          appointment.slotDate
        ].filter((t) => t !== appointment.slotTime);
        await doctorModel.findByIdAndUpdate(docId, { slots_booked });
      }
    } else {
      return res.json({ success: false, message: "Invalid action" });
    }
    await sgMail.send({
      to: appointment.userData.email,
      from: "rahmahamam521@gmail.com",
      subject: `Appointment ${action === "confirm" ? "Confirmed" : "Declined"}`,
      text: `Your appointment with Dr. ${appointment.docdata.name} on ${
        appointment.slotDate
      } at ${appointment.slotTime} has been ${
        action === "confirm" ? "confirmed" : "declined"
      }.`,
    });

    res.json({
      success: true,
      message: `Appointment ${action}ed successfully`,
    });
  } catch (error) {
    next(error);
  }
};

const getDoctorAppointments = async (req, res, next) => {
  try {
    const { docId } = req.body;
    if (!docId) {
      return res.json({ success: false, message: "Doctor ID is required" });
    }
    const appointments = await appointmentModel.find({ docId });
    if (appointments.length === 0) {
      return res.json({ success: false, message: "No appointments found" });
    }
    res.json({ success: true, appointments });
  } catch (error) {
    next(error);
  }
};

export {
  changeAvailability,
  doctorList,
  manageAppointment,
  getDoctorAppointments,
};
