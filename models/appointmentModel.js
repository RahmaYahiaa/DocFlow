import mongoose from "mongoose";
import crypto from "crypto";
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;
const IV_LENGTH = 16;

const appointmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    docId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "doctor",
      required: true,
      index: true,
    },
    slotDate: {
      type: String,
      required: true,
      index: true,
      validate: {
        validator: function (v) {
          return /^\d{4}-\d{2}-\d{2}$/.test(v);
        },
        message: "slotDate must be in YYYY-MM-DD format",
      },
    },
    slotTime: {
      type: String,
      required: true,
      validate: {
        validator: function (v) {
          return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
        },
        message: "slotTime must be in HH:MM format",
      },
    },
    userData: {
      type: {
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, default: null },
      },
      required: false,
    },
    docdata: {
      type: {
        name: { type: String, required: true },
        speciality: { type: String, required: true },
        fees: { type: Number, required: true },
      },
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: [0, "Amount cannot be negative"],
    },
    date: {
      type: Date,
      default: Date.now,
      required: true,
    },
    cancelled: {
      type: Boolean,
      default: false,
    },
    payment: {
      type: Boolean,
      default: false,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    doctorNotes: {
      type: String,
      default: "",
      set: (value) => {
        if (!value) return "";
        const iv = crypto.randomBytes(IV_LENGTH);
        const cipher = crypto.createCipheriv(
          "aes-256-cbc",
          Buffer.from(ENCRYPTION_KEY),
          iv
        );
        let encrypted = cipher.update(value);
        encrypted = Buffer.concat([encrypted, cipher.final()]);
        return iv.toString("hex") + ":" + encrypted.toString("hex");
      },
      get: (value) => {
        if (!value) return "";
        const parts = value.split(":");
        const iv = Buffer.from(parts[0], "hex");
        const encryptedText = Buffer.from(parts[1], "hex");
        const decipher = crypto.createDecipheriv(
          "aes-256-cbc",
          Buffer.from(ENCRYPTION_KEY),
          iv
        );
        let decrypted = decipher.update(encryptedText);
        decrypted = Buffer.concat([decrypted, decipher.final()]);
        return decrypted.toString();
      },
    },
    diagnosis: {
      type: String,
      default: "",
    },
  },
  {
    toJSON: { getters: true },
    toObject: { getters: true },
  }
);

const appointmentModel =
  mongoose.models.appointment ||
  mongoose.model("appointment", appointmentSchema);
export default appointmentModel;
