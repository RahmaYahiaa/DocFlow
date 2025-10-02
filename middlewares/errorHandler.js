const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  switch (err.name) {
    case "ValidationError":
      return res.status(400).json({ success: false, message: err.message });
    case "MongoServerError":
      if (err.code === 11000) {
        return res
          .status(400)
          .json({ success: false, message: "Email already exists" });
      }
      return res
        .status(500)
        .json({ success: false, message: "Database error" });
    case "JsonWebTokenError":
      return res
        .status(401)
        .json({ success: false, message: "Invalid token. Login Again" });
    case "TokenExpiredError":
      return res
        .status(401)
        .json({ success: false, message: "Token expired. Login Again" });
    default:
      return res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
      });
  }
};

export default errorHandler;
