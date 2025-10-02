import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

const authAdmin = async (req, res, next) => {
  try {
    const { atoken } = req.headers;
    if (!atoken) {
      return res.json({
        success: false,
        message: "Not Authorized. Login Again",
      });
    }
    const token_decode = jwt.verify(atoken, process.env.JWT_SECRET);
    const user = await userModel.findById(token_decode.id);
    if (!user || user.role !== "admin") {
      return res.json({
        success: false,
        message: "Not Authorized. Admin access required",
      });
    }
    req.body.userId = token_decode.id;
    next();
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

export default authAdmin;
