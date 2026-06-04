const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

// this is middleware ( used to read the data of req.body())
app.use(express.json());
app.use(cookieParser());

// routes
const authRouter = require("./routes/auth.routes");
const accountRouter = require("./routes/account.routes");
const transactionRoutes = require("./routes/transaction.routes");

// using routes
app.use("/api/auth", authRouter);
app.use("/api/account", accountRouter);
app.use("/api/transaction", transactionRoutes);

module.exports = app;

// nNskD4Pbj4LnSsmY    database atlas password
