const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const tokenBlackListModel = require("../models/blackList.model");

async function authMiddleware(req, res, next) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1]; // token ko check kr rha h
  if (!token) {
    return res.status(401).json({ message: "Unauthorized, token not found" });
  }
  const isBlacklisted = await tokenBlackListModel.findOne({ token });
  if (isBlacklisted) {
    return res.status(401).json({ message: "Unauthorized, token is blacklisted" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // token ko verify kr rha h
    const user = await userModel.findById(decoded.userId); // user ko find kr rha h
    if (!user) {
      return res.status(401).json({ message: "Unauthorized, user not found" });
    }
    req.user = user; // user ko req me attach kr rha h
    return next(); // next middleware ko call kr rha h
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}
async function authSystemUserMiddleware(req, res, next) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1]; // token ko check kr rha h
  if (!token) {
    return res.status(401).json({ message: "Unauthorized, token not found" });
  }
  const isBlacklisted = await tokenBlackListModel.findOne({ token });
  if (isBlacklisted) {
    return res.status(401).json({ message: "Unauthorized, token is blacklisted" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // token ko verify kr rha h
    const user = await userModel.findById(decoded.userId).select("+systemUser"); // user ko find kr rha h and select use for check system user who (admin or any other)
    if (!user) {
      return res.status(401).json({ message: "Unauthorized, user not found" });
    }
    if (!user.systemUser) {
      return res.status(403).json({ message: "Forbidden, you are not a system user" });
    }
    req.user = user; // user ko req me attach kr rha h
    return next(); // next middleware ko call kr rha h
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { authMiddleware, authSystemUserMiddleware };
