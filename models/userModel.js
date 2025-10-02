import mongoose from "mongoose";

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;
const IV_LENGTH = 16;

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      default: "../../Frontend/src/assets/profile_pic.png",
    },
    address: {
      type: {
        line1: { type: String, default: "" },
        line2: { type: String, default: "" },
        city: { type: String, default: "" },
        country: { type: String, default: "" },
      },
      default: {
        line1: "",
        line2: "",
        city: "",
        country: "",
      },
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Not selected"],
      default: "Not selected",
    },
    dob: {
      type: Date,
      default: null,
    },
    phone: {
      type: String,
      default: null,
      validate: {
        validator: function (v) {
          return v ? /^\d{10,15}$/.test(v) : true;
        },
        message: "Phone number must be between 10 and 15 digits",
      },
    },
    role: {
      type: String,
      enum: ["patient", "admin"],
      default: "patient",
      index: true,
    },
    medicalHistory: [
      {
        visitDate: { type: Date, default: Date.now },
        diagnosis: { type: String, default: "" },
        notes: {
          type: String,
          default: "",
          //     set: (value) => {
          //         if (!value) return '';
          //         const iv = crypto.randomBytes(IV_LENGTH);
          //         const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
          //         let encrypted = cipher.update(value);
          //         encrypted = Buffer.concat([encrypted, cipher.final()]);
          //         return iv.toString('hex') + ':' + encrypted.toString('hex');
          //     },
          //     get: (value) => {
          //         if (!value) return '';
          //         const parts = value.split(':');
          //         const iv = Buffer.from(parts[0], 'hex');
          //         const encryptedText = Buffer.from(parts[1], 'hex');
          //         const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
          //         let decrypted = decipher.update(encryptedText);
          //         decrypted = Buffer.concat([decrypted, decipher.final()]);
          //         return decrypted.toString();
          //     }
        },
      },
    ],
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date },
    otpCode: { type: String },
    otpExpires: { type: Date },
    isVerified: { type: Boolean, default: false },
  },
  { toJSON: { getters: true }, toObject: { getters: true } }
);
const userModel = mongoose.models.User || mongoose.model("User", userSchema);
export default userModel;
