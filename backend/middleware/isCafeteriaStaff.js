const isCafeteriaStaff = (req, res, next) => {
  if (req.user && (req.user.role === "cafeteria_staff" || req.user.role === "admin")) {
    return next();
  }
  return res.status(403).json({ message: "Access denied. Cafeteria staff only." });
};

module.exports = isCafeteriaStaff;
