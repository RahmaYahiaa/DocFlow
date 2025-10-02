import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  try {
    const token = req.header("atoken");
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "No token provided. Login Again" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.body.userId = decoded.id;
    next();
  } catch (error) {
    console.error(error);
    res
      .status(401)
      .json({ success: false, message: "Not Authorized. Login Again" });
  }
};

export default authUser;
