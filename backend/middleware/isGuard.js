const isGuard = (req, res, next) => {
  if (req.user && (req.user.role === "guard" || req.user.role === "admin")) {
    return next();
  }
  return res.status(403).json({ message: "Access denied. Guard only." });
};

module.exports = isGuard;
