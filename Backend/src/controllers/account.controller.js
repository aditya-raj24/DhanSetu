const accountModel = require("../models/account.model");

/**
 * - create account controller
 * - route: POST /api/account/
 */
async function createAccountController(req, res) {
  const user = req.user;
  const account = await accountModel.create({
    userId: user._id,
  });
  res.status(201).json({
    account,
  });
}

async function getUserAccountsController(req, res) {
  const accounts = await accountModel.find({ userId: req.user._id });
  res.status(200).json({
    accounts,
  });
}

async function getAccountBalanceController(req, res) {
  const { accountId } = req.params;
  const account = await accountModel.findOne({
    _id: accountId,
    userId: req.user._id,
  });
  if (!account) {
    return res.status(404).json({ message: "Account not found" });
  }
  const balance = await account.getBalance();
  res.status(200).json({
    balance,
  });
}

async function getAccountHistoryController(req, res) {
  const { accountId } = req.params;
  const account = await accountModel.findOne({
    _id: accountId,
    userId: req.user._id,
  });
  if (!account) return res.status(404).json({ message: "Account not found" });

  const ledgerModel = require("../models/ledger.model");
  const history = await ledgerModel
    .find({ account: accountId })
    .populate({
      path: "transaction",
      populate: [
        {
          path: "fromAccount",
          select: "userId",
          populate: { path: "userId", select: "name email" },
        },
        {
          path: "toAccount",
          select: "userId",
          populate: { path: "userId", select: "name email" },
        },
      ],
    })
    .sort({ _id: -1 }); // Sort newest first

  res.status(200).json({ history });
}

module.exports = {
  createAccountController,
  getUserAccountsController,
  getAccountBalanceController,
  getAccountHistoryController,
};
