// ye file transaction ko handle krega
const { Router } = require("express");
const {
  authMiddleware,
  authSystemUserMiddleware,
} = require("../middleware/auth.middleware");
const transactionController = require("../controllers/transaction.controller");

const transactionRoutes = Router();

/**
 * POST => /api/transactions/
 * description => create new transaction
 * auth => true
 */
transactionRoutes.post(
  "/",
  authMiddleware,
  transactionController.createTransaction,
);

/**
 * POST => /api/transaction/system/initial-funds
 * description => create initial fund transaction from system user
 * auth => true
 */
transactionRoutes.post(
  "/system/initial-funds",
  authMiddleware,
  transactionController.createInitialFundsTransaction,
);

module.exports = transactionRoutes;
