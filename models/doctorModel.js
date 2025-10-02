import mongoose from "mongoose";
import crypto from "crypto";

const ENCRYPTION_KEY =
  process.env.ENCRYPTION_KEY ||
  (() => {
    throw new Error(
      "ENCRYPTION_KEY must be defined in .env and must be 32 bytes"
    );
  })();
const IV_LENGTH = 16;

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    password: { type: String, required: true },
    image: { type: String, required: true },
    speciality: {
      type: String,
      required: true,
      index: true,
    },
    degree: { type: String, required: true },
    experience: {
      type: Number,
      required: true,
      min: [0, "Experience cannot be negative"],
    },
    about: {
      type: String,
      required: true,
      // set: (value) => {
      //   if (!value) return '';
      //   const iv = crypto.randomBytes(IV_LENGTH);
      //   const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
      //   let encrypted = cipher.update(value);
      //   encrypted = Buffer.concat([encrypted, cipher.final()]);
      //   return iv.toString('hex') + ':' + encrypted.toString('hex');
      // },
      // get: (value) => {
      //   if (!value) return '';
      //   const parts = value.split(':');
      //   const iv = Buffer.from(parts[0], 'hex');
      //   const encryptedText = Buffer.from(parts[1], 'hex');
      //   const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
      //   let decrypted = decipher.update(encryptedText);
      //   decrypted = Buffer.concat([decrypted, decipher.final()]);
      //   return decrypted.toString();
      // }
    },
    available: {
      type: Boolean,
      default: true,
      index: true,
    },
    fees: {
      type: Number,
      required: true,
      min: [0, "Fees cannot be negative"],
    },
    address: {
      type: {
        line1: { type: String, required: true },
        line2: { type: String, default: "" },
        city: { type: String, required: true },
        country: { type: String, required: true },
      },
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
      required: true,
    },
    slots_booked: {
      type: Object,
      default: {},
      required: false,
    },
    role: {
      type: String,
      enum: ["doctor", "admin"],
      default: "doctor",
      index: true,
    },
  },
  {
    minimize: false,
    toJSON: { getters: true },
    toObject: { getters: true },
  }
);

const doctorModel =
  mongoose.models.doctor || mongoose.model("doctor", doctorSchema);
export default doctorModel;
