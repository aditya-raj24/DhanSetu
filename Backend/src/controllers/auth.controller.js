const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const emailService = require("../services/email.service");
const tokenBlackListModel = require("../models/blackList.model");

/**
 * - user register controller
 * - route: POST /api/auth/register
 */
async function userRegisterController(req, res) {
  const { name, email, password } = req.body;
  const isExist = await userModel.findOne({ email: email });
  if (isExist) {
    return res
      .status(422)
      .json({ message: "User already exists", status: "failed" });
  }
  const user = await userModel.create({ name, email, password });
  const accountModel = require("../models/account.model");
  const account = await accountModel.create({ userId: user._id });

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
  res.cookie("token", token);
  res.status(201).json({
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
    account: account,
    token,
  });
}

/**
 * - user login controller
 * - route: POST /api/auth/login
 */
async function userLoginController(req, res) {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email: email }).select("+password"); // why select use bcz password ko hide krna h
  if (!user) {
    return res
      .status(422)
      .json({ message: "User not found", status: "failed" });
  }
  const isValidPassword = await user.comparePassword(password);
  if (!isValidPassword) {
    return res
      .status(422)
      .json({ message: "Invalid password", status: "failed" });
  }
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
  res.cookie("token", token);
  res.status(200).json({
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
    token,
  });
  await emailService.sendRegistrationEmail(user.email, user.name); // email send kr rha h login ke turant baad
}

/**
 * - user logout controller
 * - route: POST /api/auth/logout
 */
async function userLogoutController(req, res) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res
      .status(200)
      .json({ message: "User already logged out", status: "success" });
  }
  res.clearCookie("token");
  await tokenBlackListModel.create({ token });
  res.status(200).json({
    message: "User logged out successfully",
    status: "success",
  });
}

module.exports = {
  userRegisterController,
  userLoginController,
  userLogoutController,
};
