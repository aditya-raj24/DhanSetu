const express = require("express");
const { authMiddleware } = require("../middleware/auth.middleware");
const accountController = require("../controllers/account.controller");

const router = express.Router();

/**
 * - post => /api/account/
 * - description => create new account
 * - auth => true
 */
router.post("/", authMiddleware, accountController.createAccountController);

/**
 * - GET /api/accounts/
 * - Get all accounts of the logged-in user
 * - Protected Route
 */
router.get("/", authMiddleware, accountController.getUserAccountsController);

/**
 * - GET /api/accounts/balance/:accountId
 * - Get account balance
 * - Protected Route
 */
router.get("/balance/:accountId", authMiddleware, accountController.getAccountBalanceController);

/**
 * - GET /api/accounts/history/:accountId
 * - Get account transaction history
 * - Protected Route
 */
router.get("/history/:accountId", authMiddleware, accountController.getAccountHistoryController);

module.exports = router;
